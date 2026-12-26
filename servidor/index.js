// Servidor de salas do Caso da Vez: uma conexão WebSocket por pessoa, tudo em memória
import http from 'node:http';
import { WebSocketServer } from 'ws';
import { Sala, novoCodigo, limpaNome } from './sala.js';

const PORTA = process.env.PORT || 8787, salas = new Map();
const ORIGENS = (process.env.ORIGENS || '').split(',').filter(Boolean);
const origemOk = o => !o || o === 'null' ? process.env.NODE_ENV !== 'production' : ORIGENS.includes(o) || /^https:\/\/mesa-pa-drois[a-z0-9-]*\.vercel\.app$/.test(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);

const http1 = http.createServer((q, r) => { r.writeHead(q.url === '/' || q.url.startsWith('/saude') ? 200 : 404, { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'cache-control': 'no-store' }); r.end(JSON.stringify({ ok: true, salas: salas.size })) });
const wss = new WebSocketServer({ server: http1, maxPayload: 4096, verifyClient: ({ origin }) => origemOk(origin) });

const manda = (ws, o) => ws.readyState === 1 && ws.send(JSON.stringify(o));
const atualiza = s => wss.clients.forEach(ws => { if (ws.sala === s && ws.g) manda(ws, s.visao(ws.g)) });

wss.on('connection', ws => {
  ws.viva = true; ws.fichas = 30; ws.on('pong', () => { ws.viva = true }); ws.on('error', () => {});
  ws.on('message', dado => {
    if (--ws.fichas < 0) return ws.close(1008, 'Muitas mensagens');
    let m; try { m = JSON.parse(dado) } catch { return } if (!m || typeof m !== 'object') return;
    try {
      if (m.t === 'oi') return manda(ws, { t: 'oi' });
      if (m.t === 'criar' || m.t === 'entrar') {
        const uid = String(m.uid || ''), nome = limpaNome(m.nome) || (m.telao ? 'Telão' : ''); if (!/^[\w-]{16,64}$/.test(uid)) throw new Error('Recarregue a página e tente de novo.'); if (!nome) throw new Error('Escreva o seu nome.');
        let s;
        if (m.t === 'criar') { if (salas.size >= 400) throw new Error('O servidor está cheio. Tente daqui a pouco.'); const c = novoCodigo(c => salas.has(c)); s = new Sala(c); salas.set(c, s) }
        else { s = salas.get(String(m.sala || '').toUpperCase().trim()); if (!s) { manda(ws, { t: 'semsala' }); throw new Error('Não achei essa sala. Confira o código.') } if (s.fase !== 'sala' && !s.acha(uid) && !m.telao) throw new Error('A investigação já começou. Peça para o mestre voltar à sala.') }
        const g = s.entra(uid, nome, m.telao && m.t !== 'criar'); wss.clients.forEach(o => { if (o !== ws && o.sala === s && o.g === g) { o.g = null; o.close(4001, 'Aberto em outro lugar') } });
        ws.sala = s; ws.g = g; s.usada = Date.now(); return atualiza(s);
      }
      const { sala: s, g } = ws; if (!s || !g) return; s.usada = Date.now();
      if (m.t === 'config') s.config(g, m); else if (m.t === 'comecar') s.comeca(g); else if (m.t === 'ato') s.proximoAto(g); else if (m.t === 'mostrar') s.mostra(g, m.id); else if (m.t === 'nota') s.nota(g, m.txt);
      else if (m.t === 'acusar') s.vota(g, m); else if (m.t === 'encerrar') s.encerra(g); else if (m.t === 'voltar') s.volta(g); else if (m.t === 'repartir') s.reparte(g);
      else if (m.t === 'sair') { s.sai(g); ws.g = ws.sala = null; if (!s.gente.length) salas.delete(s.codigo) } else return;
      atualiza(s);
    } catch (e) { manda(ws, { t: 'erro', msg: e.message }) }
  });
  ws.on('close', () => {
    const { sala: s, g } = ws; if (!s || !g) return; g.on = false; atualiza(s);
    // o comando só passa adiante se a pessoa não voltar em 45 segundos
    setTimeout(() => { if (!g.on && s.mestre === g.id) { s.passaMestre(); atualiza(s) } if (!g.on && s.fase === 'sala') { s.sai(g); atualiza(s) } }, 45000).unref();
  });
});
setInterval(() => wss.clients.forEach(ws => { ws.fichas = Math.min(30, ws.fichas + 10) }), 1000).unref();
setInterval(() => wss.clients.forEach(ws => { if (!ws.viva) return ws.terminate(); ws.viva = false; ws.ping() }), 25000).unref();
setInterval(() => salas.forEach((s, c) => { const parada = Date.now() - s.usada; if (parada > 4 * 36e5 || parada > 40 * 6e4 && !s.gente.some(g => g.on)) salas.delete(c) }), 6e4).unref();
http1.listen(PORTA, () => console.log('Caso da Vez na porta', PORTA));
