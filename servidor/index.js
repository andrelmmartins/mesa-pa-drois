// Servidor de salas do Caso da Vez: uma conexão WebSocket por pessoa, tudo em memória
import http from 'node:http';
import { WebSocketServer } from 'ws';
import { Sala, novoCodigo, limpaNome } from './sala.js';
import { BingoSala } from './bingo.js';
import { FingeSala } from './finge.js';
import { guarda, busca } from './contas.js';

const PORTA = process.env.PORT || 8787, salas = new Map(), bingos = new Map(), finges = new Map();
const ORIGENS = (process.env.ORIGENS || '').split(',').filter(Boolean);
const origemOk = o => !o || o === 'null' ? process.env.NODE_ENV !== 'production' : ORIGENS.includes(o) || /^https:\/\/(mesadaturma|mesa-pa-drois)[a-z0-9-]*\.vercel\.app$/.test(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);

const http1 = http.createServer((q, r) => { r.writeHead(q.url === '/' || q.url.startsWith('/saude') ? 200 : 404, { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'cache-control': 'no-store' }); r.end(JSON.stringify({ ok: true, salas: salas.size, bingos: bingos.size, finges: finges.size })) });
const wss = new WebSocketServer({ server: http1, maxPayload: 16384, verifyClient: ({ origin }) => origemOk(origin) });

const manda = (ws, o) => ws.readyState === 1 && ws.send(JSON.stringify(o));
// partidas longas vão para a conta de quem joga, no máximo a cada 8 s
const salva = s => { if (s.fase !== 'dossie' || s.agendada) return; s.agendada = setTimeout(() => { s.agendada = null; const ws = [...wss.clients].find(w => w.sala === s && w.chave); if (ws) guarda(s.codigo, s.tira(), ws.chave) }, 8000); s.agendada.unref() };
const atualiza = s => { salva(s); wss.clients.forEach(ws => { if (ws.sala === s && ws.g) manda(ws, s.visao(ws.g)) }) };
const atualizaBingo = s => wss.clients.forEach(ws => { if (ws.bingo === s && ws.g) manda(ws, s.visao(ws.g)) });
const codigoLivre = c => !salas.has(c) && !bingos.has(c) && !finges.has(c);
const doFinge = (s, g) => [...wss.clients].find(w => w.finge === s && w.g === g);
const atualizaFinge = s => s.gente.forEach(g => { const w = doFinge(s, g); if (w) manda(w, s.visao(g)) });

wss.on('connection', ws => {
  ws.viva = true; ws.fichas = 30; ws.on('pong', () => { ws.viva = true }); ws.on('error', () => {});
  ws.on('message', async dado => {
    if ((ws.fichas -= ws.finge ? .4 : 1) < 0) return ws.close(1008, 'Muitas mensagens');
    let m; try { m = JSON.parse(dado) } catch { return } if (!m || typeof m !== 'object') return;
    try {
      if (m.t === 'oi') return manda(ws, { t: 'oi' });
      if (m.t === 'fc-criar' || m.t === 'fc-entrar') {
        const uid = String(m.uid || ''), nome = limpaNome(m.nome); if (!/^[\w-]{16,64}$/.test(uid)) throw new Error('Recarregue a página e tente de novo.'); if (!nome) throw new Error('Escreva o seu nome.');
        let s;
        if (m.t === 'fc-criar') { if (finges.size >= 60) throw new Error('O servidor está cheio. Tente daqui a pouco.'); const c = novoCodigo(c => !codigoLivre(c)); s = new FingeSala(c, (g, o) => { const w = doFinge(s, g); if (w && (o.t !== 'fc-q' || w.bufferedAmount < 60000)) manda(w, o) }, () => atualizaFinge(s)); finges.set(c, s) }
        else { s = finges.get(String(m.sala || '').toUpperCase().trim()); if (!s) { manda(ws, { t: 'semsala' }); throw new Error('Não achei essa sala. Confira o código.') } }
        const g = s.entra(uid, nome); wss.clients.forEach(o => { if (o !== ws && o.finge === s && o.g === g) { o.g = null; o.finge = null; o.close(4001, 'Aberto em outro lugar') } });
        ws.sala = ws.bingo = null; ws.finge = s; ws.g = g; s.usada = Date.now(); return atualizaFinge(s);
      }
      if (ws.finge && ws.g && String(m.t || '').startsWith('fc-')) {
        const s = ws.finge, g = ws.g; s.usada = Date.now();
        if (m.t === 'fc-sair') { ws.g = ws.finge = null; s.sai(g); if (!s.gente.length) finges.delete(s.codigo); else atualizaFinge(s); return }
        return s.trata(g, m);
      }
      if (m.t === 'bingo-criar' || m.t === 'bingo-entrar') {
        const uid = String(m.uid || ''), nome = limpaNome(m.nome); if (!/^[\w-]{16,64}$/.test(uid)) throw new Error('Recarregue a página e tente de novo.'); if (!nome) throw new Error('Escreva o seu nome.');
        let s;
        if (m.t === 'bingo-criar') { if (bingos.size >= 400) throw new Error('O servidor está cheio. Tente daqui a pouco.'); const c = novoCodigo(c => !codigoLivre(c)); s = new BingoSala(c); bingos.set(c, s) }
        else { const cod = String(m.sala || '').toUpperCase().trim(); s = bingos.get(cod); if (!s) { manda(ws, { t: 'semsala' }); throw new Error('Não achei essa sala de bingo. Confira o código.') } }
        const g = s.entra(uid, nome); wss.clients.forEach(o => { if (o !== ws && o.bingo === s && o.g === g) { o.g = null; o.bingo = null; o.close(4001, 'Aberto em outro lugar') } });
        ws.sala = ws.finge = null; ws.bingo = s; ws.g = g; s.usada = Date.now(); return atualizaBingo(s);
      }
      if (ws.bingo && ws.g && String(m.t || '').startsWith('bingo-')) {
        const s = ws.bingo, g = ws.g; s.usada = Date.now();
        if (m.t === 'bingo-config') s.config(g, m); else if (m.t === 'bingo-prepara') s.prepara(g); else if (m.t === 'bingo-troca') s.troca(g, m.i); else if (m.t === 'bingo-mais') s.mais(g); else if (m.t === 'bingo-tira') s.tira(g, m.i);
        else if (m.t === 'bingo-comeca') s.comeca(g); else if (m.t === 'bingo-sorteia') { const n = s.sorteia(g); atualizaBingo(s); if (n) wss.clients.forEach(o => { if (o.bingo === s) manda(o, { t: 'bingo-canto', n, nums: s.nums }) }); return }
        else if (m.t === 'bingo-marca') s.marca(g, m.i, m.n);
        else if (m.t === 'bingo-grita') { if (s.grita(g, m.i)) { atualizaBingo(s); wss.clients.forEach(o => { if (o.bingo === s) manda(o, { t: 'bingo-grito', nome: g.nome }) }) } return }
        else if (m.t === 'bingo-volta') s.volta(g); else if (m.t === 'bingo-sair') { s.sai(g); ws.g = ws.bingo = null; if (!s.gente.length) bingos.delete(s.codigo); else atualizaBingo(s); return }
        else return;
        return atualizaBingo(s);
      }
      if (m.t === 'criar' || m.t === 'entrar') {
        const uid = String(m.uid || ''), nome = limpaNome(m.nome) || (m.telao ? 'Telão' : '' ); if (!/^[\w-]{16,64}$/.test(uid)) throw new Error('Recarregue a página e tente de novo.'); if (!nome) throw new Error('Escreva o seu nome.');
        let s;
        if (m.t === 'criar') { if (salas.size >= 400) throw new Error('O servidor está cheio. Tente daqui a pouco.'); const c = novoCodigo(c => !codigoLivre(c)); s = new Sala(c); salas.set(c, s) }
        else { const cod = String(m.sala || '').toUpperCase().trim(); s = salas.get(cod); if (!s && /^[A-Z]{4}$/.test(cod) && typeof m.chave === 'string') { const x = await busca(cod, m.chave); if (x && !salas.has(cod)) salas.set(cod, Sala.de(x)); s = salas.get(cod) } if (!s) { manda(ws, { t: 'semsala' }); throw new Error('Não achei essa sala. Confira o código.') } if (!['sala', 'dossie'].includes(s.fase) && !s.acha(uid) && !m.telao) throw new Error('A investigação já começou. Peça para o mestre voltar à sala.') }
        const g = s.entra(uid, nome, m.telao && m.t !== 'criar'); wss.clients.forEach(o => { if (o !== ws && o.sala === s && o.g === g) { o.g = null; o.close(4001, 'Aberto em outro lugar') } });
        if (typeof m.chave === 'string' && m.chave.length < 100) ws.chave = m.chave; if (m.feitos && typeof m.feitos === 'object') g.feitos = Object.fromEntries(Object.entries(m.feitos).filter(([k, v]) => /^[a-z0-9-]{2,30}$/.test(k) && ['andamento', 'resolvido', 'revelado'].includes(v)).slice(0, 60)); if (s.mestre === null && !g.telao) s.mestre = g.id; ws.bingo = ws.finge = null; ws.sala = s; ws.g = g; s.usada = Date.now(); return atualiza(s);
      }
      const { sala: s, g } = ws; if (!s || !g) return; s.usada = Date.now();
      if (m.t === 'config') s.config(g, m); else if (m.t === 'comecar') s.comeca(g); else if (m.t === 'ato') s.proximoAto(g); else if (m.t === 'mostrar') s.mostra(g, m.id); else if (m.t === 'nota') s.nota(g, m.txt);
      else if (m.t === 'acusar') s.vota(g, m); else if (m.t === 'encerrar') s.encerra(g); else if (m.t === 'voltar') s.volta(g); else if (m.t === 'repartir') s.reparte(g);
      else if (m.t === 'ler') return manda(ws, { t: 'item', id: m.id, item: s.le(g, m.id) }); else if (m.t === 'abrir') { const r = s.abre(g, m); if (!r) return; manda(ws, { t: 'trava', id: m.id, ok: r.ok }); if (r.ok) wss.clients.forEach(o => { if (o.sala === s && o !== ws) manda(o, { t: 'abriu', nome: r.nome, por: g.nome }) }) }
      else if (m.t === 'previa') { const v = s.previa(m.caso); if (v) manda(ws, { t: 'previa', previa: v }); return }
      else if (m.t === 'mostrarun') { const r = s.mostraUnidade(g, m.id); if (r) wss.clients.forEach(o => { if (o.sala === s && o !== ws) manda(o, { t: 'abriu', nome: r.nome, por: r.por }) }) } else if (m.t === 'teoria') await s.teoria(g, m.txt, () => atualiza(s)); else if (m.t === 'ajuda') s.ajuda(g); else if (m.t === 'revelar') s.revela(g);
      else if (m.t === 'sair') { s.sai(g); ws.g = ws.sala = null; if (!s.gente.length) salas.delete(s.codigo) } else return;
      atualiza(s);
    } catch (e) { manda(ws, { t: 'erro', msg: e.message }) }
  });
  ws.on('close', () => {
    if (ws.finge && ws.g) {
      const s = ws.finge, g = ws.g; s.cai(g); atualizaFinge(s);
      setTimeout(() => { if (g.on || !s.gente.includes(g)) return; if (s.mestre === g.id) s.passaMestre(); if (s.fase === 'sala') s.sai(g); atualizaFinge(s); if (!s.gente.length) finges.delete(s.codigo) }, 30000).unref();
      return;
    }
    if (ws.bingo && ws.g) {
      const s = ws.bingo, g = ws.g; g.on = false; atualizaBingo(s);
      setTimeout(() => { if (!g.on && s.mestre === g.id) { s.passaMestre(); atualizaBingo(s) } if (!g.on && s.fase === 'sala') { s.sai(g); atualizaBingo(s); if (!s.gente.length) bingos.delete(s.codigo) } }, 45000).unref();
      return;
    }
    const { sala: s, g } = ws; if (!s || !g) return; g.on = false; atualiza(s);
    // o comando só passa adiante se a pessoa não voltar em 45 segundos
    setTimeout(() => { if (!g.on && s.mestre === g.id) { s.passaMestre(); atualiza(s) } if (!g.on && s.fase === 'sala') { s.sai(g); atualiza(s) } }, 45000).unref();
  });
});
setInterval(() => wss.clients.forEach(ws => { ws.fichas = Math.min(30, ws.fichas + 10) }), 1000).unref();
setInterval(() => wss.clients.forEach(ws => { if (!ws.viva) return ws.terminate(); ws.viva = false; ws.ping() }), 25000).unref();
setInterval(() => salas.forEach(s => { if (s.fase === 'dossie' && !s.d.fim && s.gente.some(g => g.on)) { s.d.minutos++; salva(s) } }), 6e4).unref();
setInterval(() => salas.forEach((s, c) => { const parada = Date.now() - s.usada; if (parada > 4 * 36e5 || parada > 40 * 6e4 && !s.gente.some(g => g.on)) salas.delete(c) }), 6e4).unref();
setInterval(() => bingos.forEach((s, c) => { const parada = Date.now() - s.usada; if (parada > 4 * 36e5 || parada > 40 * 6e4 && !s.gente.some(g => g.on)) bingos.delete(c) }), 6e4).unref();
setInterval(() => finges.forEach((s, c) => { const parada = Date.now() - s.usada; if (parada > 36e5 || parada > 10 * 6e4 && !s.gente.some(g => g.on)) { s.para(); finges.delete(c) } }), 6e4).unref();
http1.listen(PORTA, () => console.log('Caso da Vez na porta', PORTA));
