// Finge Costume: a turma se mistura aos figurantes do museu e o agente tenta achar quem é gente
(() => {
  'use strict';
  const SERVIDOR = ler('servidor', '') || 'wss://mesa-pa-drois-salas.onrender.com', SITE = 'https://mesadaturma.vercel.app';
  const T = telaJogo({
    id: 'finge', nome: 'Finge Costume', cor: '#8fd0b0',
    regras: ['Cada um entra na sala com o <b>próprio celular</b>. O museu está cheio de figurantes que andam sozinhos.', '<b>Visitante:</b> aja como figurante. Cada missão vale 25 pontos, e fazer o mesmo que alguém por perto vale 5. Parado demais não pontua.', '<b>Agente:</b> toque em quem parece gente e lance o dardo do sono. Acertou, ganha. Errou, perde 30 e fica marcado.', 'No fim, os visitantes votam em quem era o agente. Cada um tem a sua vez de ser agente, e vence quem somar mais pontos.'],
    prep: `<h2>Aja naturalmente</h2><p>Misture-se à multidão do museu. Alguém está procurando você.</p>
      <label for="f-nome">Seu nome</label><input id="f-nome" maxlength="14" autocomplete="off">
      <button class="b" id="f-criar">Criar uma sala</button>
      <form id="f-entra"><label for="f-cod">Já tem um código?</label><div><input id="f-cod" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD"><button class="b claro">Entrar na sala</button></div></form>
      <p id="f-aviso" role="status"></p>`,
    mesa: `<div id="f-corpo"></div><div id="f-pe"></div>
      <div id="f-campo" hidden><canvas id="f-tela" aria-label="Salão do museu"></canvas>
        <div id="f-topo"><b id="f-tempo">90</b><div id="f-missao" role="status"></div><b id="f-pontos">0</b></div>
        <div id="f-avisos" aria-live="polite"></div>
        <div id="f-bots"><button data-a="danca">Dançar</button><button data-a="pula">Pular</button><button data-a="acena">Acenar</button><button id="f-usa" data-a="usa" hidden></button><button id="f-dardo" hidden>Dardo</button></div></div>`
  });
  let uid = ler('uid', ''); if (!uid) { uid = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''); gravar('uid', uid) }
  let ws, E = null, M = null, sessao = null, quer = null, tenta = 0, lento, volta, chave = '';
  try { sessao = JSON.parse(sessionStorage.getItem('mpd-finge')) } catch {}
  const guarda = s => { sessao = s; try { s ? sessionStorage.setItem('mpd-finge', JSON.stringify(s)) : sessionStorage.removeItem('mpd-finge') } catch {} };
  const diz = (t = '') => { $('f-aviso').textContent = t };
  const recado = t => { document.querySelector('.b-recado')?.remove(); const d = document.createElement('p'); d.className = 'b-recado'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 3000) };
  const manda = o => { if (ws?.readyState === 1) ws.send(JSON.stringify(o)); else recado('Sem conexão. Tentando voltar...') };
  const bota = (el, html) => { if (el._h !== html) el.innerHTML = el._h = html };

  function liga(pedido) {
    if (/claude/.test(location.hostname)) return diz('Este jogo é online e só funciona no site: mesadaturma.vercel.app');
    quer = pedido; clearTimeout(volta); if (ws && ws.readyState < 2) { if (ws.readyState === 1) manda(pedido); return }
    ocupa(true); clearTimeout(lento); lento = setTimeout(() => { if (!E) diz('Acordando o servidor. Na primeira vez pode levar até um minuto.') }, 2500);
    const w = ws = new WebSocket(SERVIDOR);
    w.onopen = () => { tenta = 0; w.send(JSON.stringify(quer)) };
    w.onmessage = e => {
      let m; try { m = JSON.parse(e.data) } catch { return } clearTimeout(lento);
      if (m.t === 'fc-q') return quadro(m);
      if (m.t === 'fc-eu') { M = m; return painel() }
      if (m.t === 'fc-ev') return evento(m);
      if (m.t === 'erro') { ocupa(false); if (E) recado(m.msg); else { diz(m.msg); som.erro(); quer = null } }
      else if (m.t === 'semsala') { guarda(null); if (E) sai('Essa sala foi encerrada.'); else diz('Não achei essa sala. Confira o código.') }
      else if (m.t === 'fc') { ocupa(false); diz(); chega(m) }
    };
    w.onclose = e => { if (w !== ws) return; ws = null; clearTimeout(lento); if (e.code === 4001) return sai('Você abriu a sala em outra aba.');
      if (!quer) return ocupa(false); if (tenta++ > 14) return sai('Não consegui falar com o servidor. Tente de novo daqui a pouco.');
      if (E) $('finge').classList.add('caiu'); volta = setTimeout(() => liga(quer), Math.min(6000, 700 * tenta)) };
  }
  const ocupa = v => { $('f-criar').disabled = v; $('f-entra').querySelector('button').disabled = v };
  function sai(txt) { if (ws?.readyState === 1) ws.send('{"t":"fc-sair"}'); quer = null; clearTimeout(volta); clearTimeout(lento); const w = ws; ws = null; setTimeout(() => w?.close(), 200); E = M = null; chave = ''; pinta3(false); guarda(null); $('finge').classList.remove('caiu'); T.fecha(); ocupa(false); diz(txt || '') }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && quer && !ws) { tenta = 0; liga(quer) } });
  const meuNome = () => { const n = $('f-nome').value.trim(); if (!n) { diz('Escreva o seu nome primeiro.'); $('f-nome').focus(); return '' } gravar('bingo-nome', n); return n };
  $('f-criar').onclick = () => { const nome = meuNome(); if (nome) { som.tecla(); liga({ t: 'fc-criar', uid, nome }) } };
  $('f-entra').onsubmit = e => { e.preventDefault(); const sala = $('f-cod').value.trim().toUpperCase(); if (!/^[A-Z]{4}$/.test(sala)) { diz('O código tem 4 letras.'); return $('f-cod').focus() } const nome = meuNome(); if (nome) { som.tecla(); liga({ t: 'fc-entrar', sala, uid, nome }) } };
  $('f-cod').oninput = e => { e.target.value = e.target.value.toUpperCase().replace(/[^A-Z]/g, '') };

  let votoT;
  function chega(m) {
    const antes = E; E = m; $('finge').classList.remove('caiu'); if (m.meu) M = m.meu;
    quer = { t: 'fc-entrar', sala: m.sala, uid, nome: m.eu.nome }; guarda(quer);
    if ($('finge').hidden) location.hash = 'finge'; if (T.mesa.hidden) T.abre();
    if (antes?.fase === 'sala' && m.fase === 'sala' && m.gente.length > antes.gente.length) { som.pontos(1); vibra(15) }
    const noCampo = m.fase === 'papel' || m.fase === 'jogo';
    if (m.fase === 'papel' && antes?.fase !== 'papel') { zeraCampo(); $('f-avisos').replaceChildren(); som.acende() }
    if (m.fase === 'jogo' && antes?.fase === 'papel') { som.passa(); vibra(40) }
    if (m.fase === 'voto' && antes?.fase !== 'voto') { som.apaga(); let s = m.resta; clearInterval(votoT); votoT = setInterval(() => { const e = $('f-corpo').querySelector('.f-conta'); if (--s < 0 || !e) return clearInterval(votoT); e.textContent = s; if (s <= 5 && s) som.tique(s) }, 1000) }
    if (m.fase === 'placar' && antes?.fase !== 'placar') som.pontos(3);
    if (m.fase === 'final' && antes?.fase !== 'final') festa();
    pinta3(noCampo); if (noCampo) painel(); pinta();
  }

  /* telas de papel: sala, voto e placar */
  function sala() {
    const eu = E.eu;
    return `<div class="b-cod"><p>Código da sala</p><strong aria-label="${E.sala.split('').join(' ')}">${E.sala.split('').map(l => `<span>${l}</span>`).join('')}</strong>
      <button class="b claro" data-do="convidar">Convidar a turma</button>
      <button class="b-qr" data-do="qr" aria-label="Ampliar o QR Code da sala">${qrDaSala(E.sala)}<small>Aponte a câmera e entre na hora</small></button></div>
      <h3>Na sala</h3><ul class="b-lista">${E.gente.map(x => `<li class="${x.on ? '' : 'off'}">${avatar((x.id - 1) % 8, x.on ? 'feliz' : 'dorme')}<b>${esc(x.nome)}</b>${x.mestre ? '<small>mestre</small>' : ''}</li>`).join('')}</ul>
      <h3>Tempo de cada rodada</h3><div class="opcoes">${[[60, '1 min'], [90, '1 min e meio'], [120, '2 min']].map(([v, t]) => `<button data-seg="${v}" class="${E.seg === v ? 'on' : ''}" aria-pressed="${E.seg === v}" ${eu.mestre ? '' : 'disabled'}>${t}</button>`).join('')}</div>
      <p class="dica">${E.gente.length < 6 ? 'Um agente por rodada. Todos passam pela vez.' : 'Com 6 pessoas ou mais, são dois agentes por rodada.'}</p>
      <button class="b-sair" data-do="sair">Sair da sala</button>`;
  }
  const PARTES = [['vivo', 'Tempo disfarçado'], ['missao', 'Missões'], ['imita', 'Imitou bem'], ['fim', 'Ficou até o fim'], ['voto', 'Voto certo'], ['acerto', 'Achou gente'], ['erro', 'Dardo em figurante'], ['todos', 'Achou todo mundo'], ['oculto', 'Não foi descoberto']];
  const sinal = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);
  function voto() {
    const ag = M.papel === 'agente';
    return `<div class="f-voto"><h2>${ag ? 'Será que notaram você?' : 'Quem era o agente?'}</h2><p>${ag ? 'Os visitantes estão votando agora.' : 'Toque em quem lançava os dardos.'}</p><b class="f-conta">${E.resta}</b>
      <div class="f-fila">${E.fila.map((x, k) => `<button data-voto="${x.i}" class="${E.votou === x.i ? 'on' : ''}" aria-label="Suspeito ${k + 1}" aria-pressed="${E.votou === x.i}" ${ag ? 'disabled' : ''}><canvas width="180" height="210" data-fig="${x.i}" data-chapeu="${x.c}"></canvas></button>`).join('')}</div></div>`;
  }
  const MOTIVO = { todos: 'O agente achou todo mundo', tempo: 'O tempo acabou', saiu: 'O agente saiu da sala' };
  function placar() {
    const ord = [...E.gente].sort((a, b) => b.pontos - a.pontos), top = ord[0], ags = E.gente.filter(g => g.papel === 'agente');
    return `<div class="f-placar"><p>${MOTIVO[E.motivo] || ''}. ${ags.map(g => esc(g.nome)).join(' e ')} ${ags.length > 1 ? 'eram os agentes' : 'era o agente'}.</p><h2>${top.id === E.eu.id ? 'Você venceu a rodada!' : `${esc(top.nome)} venceu a rodada`}</h2>
      <ol class="f-res">${ord.map(g => `<li class="${g.id === E.eu.id ? 'eu' : ''}"><canvas width="120" height="140" data-traje="${g.traje?.join() || ''}" data-dorme="${g.dorme ? 1 : ''}"></canvas><div><b>${esc(g.nome)}</b><small>${g.papel === 'agente' ? 'agente' : g.dorme ? 'pego' : 'escapou'}</small><p>${PARTES.filter(([k]) => g.r?.[k]).map(([k, t]) => `<span>${t} <b>${sinal(g.r[k])}</b></span>`).join('') || '<span>Sem pontos</span>'}</p></div><strong>${g.pontos}</strong></li>`).join('')}</ol>${E.rodadas > 1 ? `<h3>Total da partida</h3>${geral()}` : ''}</div>`;
  }
  const geral = () => `<ol class="f-geral">${[...E.gente].sort((a, b) => b.total - a.total).map(g => `<li class="${g.id === E.eu.id ? 'eu' : ''}"><b>${esc(g.nome)}</b><strong>${g.total}</strong></li>`).join('')}</ol>`;
  function final() { const t = [...E.gente].sort((a, b) => b.total - a.total); const emp = t.filter(g => g.total === t[0].total); return `<div class="f-placar"><h2>${emp.length > 1 ? 'Empate no topo!' : t[0].id === E.eu.id ? 'Você venceu a partida!' : `${esc(t[0].nome)} venceu a partida!`}</h2><canvas class="f-campeao" width="260" height="300" data-traje="${t[0].traje?.join() || ''}"></canvas>${geral()}</div>` }
  function pinta() {
    if (!E) return; const c = $('f-corpo'), pe = $('f-pe'), k = E.fase; $('finge').dataset.fase = k;
    if (k !== chave) { c._h = null; c.scrollTop = 0; chave = k; reinicia(c, 'entra') }
    if (k === 'papel' || k === 'jogo') return;
    const s = c.scrollTop; bota(c, k === 'sala' ? sala() : k === 'voto' ? voto() : k === 'placar' ? placar() : final()); c.scrollTop = s;
    c.querySelectorAll('canvas').forEach(v => { const x = v.getContext('2d'), traje = v.dataset.fig ? E.trajes[v.dataset.fig] : v.dataset.traje ? v.dataset.traje.split(',').map(Number) : null; if (!traje) return; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, v.width, v.height); const z = v.height / 76; x.setTransform(z, 0, 0, z, v.width / 2, v.height - 9 * z); boneco(x, { traje, v: 0, a: v.dataset.dorme ? 9 : 0, it: +(v.dataset.chapeu || 0), t: 0 }) });
    const me = E.eu.mestre, n = E.gente.filter(x => x.on).length;
    bota(pe, k === 'sala' ? me ? `<button class="b" data-do="comeca" ${n < 2 ? 'disabled' : ''}>${n < 2 ? 'Esperando mais alguém' : 'Abrir o museu'}</button>` : '<p>Esperando o mestre abrir o museu.</p>'
      : k === 'voto' ? '' : k === 'placar' ? me ? `<button class="b" data-do="prox">${E.rodada >= E.rodadas ? 'Ver o resultado final' : `Rodada ${E.rodada + 1} de ${E.rodadas}`}</button>` : '<p>O mestre chama a próxima rodada.</p>'
      : me ? '<button class="b" data-do="volta">Jogar de novo</button>' : '<p>O mestre pode começar outra partida.</p>');
  }
  T.mesa.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t || t.disabled) return; const d = t.dataset;
    if (d.do === 'sair') return sai(); if (d.do === 'convidar') return convidar(); if (d.do === 'qr') return ampliaQR();
    if (d.do === 'comeca') { som.tecla(); return manda({ t: 'fc-comeca' }) } if (d.do === 'prox') { som.tecla(); return manda({ t: 'fc-prox' }) } if (d.do === 'volta') return manda({ t: 'fc-volta' });
    if (d.seg) { som.tecla(); return manda({ t: 'fc-config', seg: +d.seg }) }
    if (d.voto) { som.tecla(); vibra(15); return manda({ t: 'fc-voto', i: +d.voto }) }
  });

  /* o salão */
  const cv = $('f-tela'), cx = cv.getContext('2d'), INK = '#34111f';
  let figs = [], fundo = null, laco = 0, seg = 0, alvo = -1, cam = null, z = 1, efeitos = [], eu = null, dir = [0, 0], dirEnv = '', recargaAte = 0, papelAte = 0, relogio = 0;
  function zeraCampo() { figs = E.trajes.map((traje, i) => ({ i, traje, x: 0, y: 0, v: 0, a: 0, it: 0, fila: [], t: Math.random() * 9 })); alvo = -1; cam = null; efeitos = []; eu = null; dir = [0, 0]; dirEnv = ''; recargaAte = 0; fundo ??= desenhaFundo(E.mapa) }
  function quadro(m) {
    if (!E?.trajes) return; if (figs.length !== E.trajes.length) zeraCampo(); const agora = performance.now();
    figs.forEach((f, i) => { const c = m.c, k = i * 5, nova = { t: agora, x: c[k], y: c[k + 1] }; if (!f.fila.length) { f.x = nova.x; f.y = nova.y } f.fila.push(nova); if (f.fila.length > 6) f.fila.shift(); f.v = c[k + 2]; if (f.a !== c[k + 3]) { f.a = c[k + 3]; f.desde = agora } f.it = c[k + 4] });
    if (m.s !== seg) { seg = m.s; $('f-tempo').textContent = seg; $('f-tempo').classList.toggle('fim', E.fase === 'jogo' && seg <= 10); if (E.fase === 'jogo' && seg <= 5 && seg) som.tique(seg); if (E.fase === 'papel') painel() }
    $('f-pontos').textContent = m.p;
  }
  const toast = (txt, tipo = '') => { const p = document.createElement('p'); p.textContent = txt; p.className = tipo; $('f-avisos').append(p); while ($('f-avisos').children.length > 3) $('f-avisos').firstChild.remove(); setTimeout(() => p.remove(), 3200) };
  function evento(m) {
    const f = figs[m.i];
    if (m.e === 'missao') { som.acerto(); vibra(25); toast(`Missão cumprida, +${m.v}`, 'bom'); sobe(figs[M.i], '+' + m.v) }
    else if (m.e === 'imita') { som.pontos(1); sobe(figs[M.i], '+' + m.v) }
    else if (m.e === 'radio') { som.passa(); vibra([20, 40, 20]); toast(`Rádio: tem disfarçado perto de ${m.onde}`, 'radio') }
    else { sopro(0, .16, 3200, 700, .35); nota(300, .1, .4, 'sine', .25, 90); if (alvo === m.i) alvo = -1;
      if (m.e === 'pego') { const e = m.id === E.eu.id; if (e) { vibra([120, 60, 200]); som.apaga() } toast(e ? 'Pegaram você! Agora é só assistir.' : `${m.nome} caiu no sono`, e ? 'mau' : ''); if (M?.papel === 'agente') { som.acerto(); sobe(f, '+' + m.v) } }
      else { toast(M?.papel === 'agente' ? 'Era figurante, −30' : 'O agente acertou um figurante', M?.papel === 'agente' ? 'mau' : ''); if (M?.papel === 'agente') sobe(f, '−30') } }
  }
  const sobe = (f, txt) => f && efeitos.push({ x: f.x, y: f.y - 70, txt, t: performance.now() });
  function painel() {
    if (!M || !E) return; const ag = M.papel === 'agente', el = $('f-missao'), papel = E.fase === 'papel';
    if (M.recarga > 0) recargaAte = performance.now() + M.recarga * 1000;
    $('finge').dataset.papel = M.papel; $('f-dardo').hidden = !ag || papel; $('f-bots').hidden = papel || M.dorme;
    bota(el, papel ? '' : M.dorme ? '<b>Você dormiu</b><span>Arraste para passear pelo museu</span>' : ag ? `<b>Ache quem é gente</b><span>${M.pegou} de ${M.visitantes}, cada um vale ${M.vale}</span>` : `<b>${esc(M.missao.txt)}</b><span>Siga a seta sem dar bandeira</span>`);
    let p = $('f-campo').querySelector('.f-papel');
    if (papel) { if (!p) { p = document.createElement('div'); p.className = 'f-papel'; $('f-campo').append(p); reinicia(p, 'entra') }
      const par = M.par?.length; bota(p, `<small>Rodada ${E.rodada} de ${E.rodadas}</small><h2>${ag ? 'Você é o agente' : 'Você é visitante'}</h2><canvas width="220" height="250"></canvas><p>${ag ? `Há ${M.visitantes} ${M.visitantes > 1 ? 'pessoas' : 'pessoa'} no meio dos figurantes. ${par ? 'Seu parceiro aparece com uma seta azul.' : 'Dardo errado custa 30 pontos.'}` : 'Esta é a sua roupa. Ande e aja como os figurantes, e cumpra as missões.'}</p><b class="f-conta"></b>`);
      p.querySelector('.f-conta').textContent = seg || ''; const c = p.querySelector('canvas'), x = c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 220, 250); x.setTransform(3.3, 0, 0, 3.3, 110, 222); boneco(x, { traje: E.trajes[M.i], v: 0, a: 0, it: 0, t: 0 }) }
    else p?.remove();
  }
  function pinta3(v) { $('f-campo').hidden = !v; $('f-corpo').hidden = $('f-pe').hidden = v; if (v && !laco) { relogio = performance.now(); laco = requestAnimationFrame(roda) } else if (!v) { cancelAnimationFrame(laco); laco = 0; dir = [0, 0] } }
  function roda(t) {
    laco = requestAnimationFrame(roda); const d = Math.min(.05, (t - relogio) / 1000); relogio = t; if (!figs.length || !E?.mapa) return;
    const atras = t - 170; // mostra um pouco no passado para deslizar entre dois quadros
    figs.forEach(f => { f.t += d; const q = f.fila; let i = q.length - 1; while (i > 0 && q[i - 1].t > atras) i--; const a = q[Math.max(0, i - 1)], b = q[i]; if (!b) return; const k = b.t > a.t ? Math.max(0, Math.min(1, (atras - a.t) / (b.t - a.t))) : 1; f.x = a.x + (b.x - a.x) * k; f.y = a.y + (b.y - a.y) * k });
    const f = figs[M.i]; if (!f) return;
    // o próprio boneco responde na hora e se acerta com o servidor aos poucos
    const srv = f.fila.at(-1); if (srv && !M.dorme && E.fase === 'jogo') { eu ??= { x: f.x, y: f.y }; if ((dir[0] || dir[1]) && f.a < 2) { const v = E.mapa.vel * d, nx = eu.x + dir[0] * v, ny = eu.y + dir[1] * v; if (livre(nx, eu.y)) eu.x = nx; if (livre(eu.x, ny)) eu.y = ny; const dd = Math.hypot(srv.x - eu.x, srv.y - eu.y); if (dd > 45) { eu.x += (srv.x - eu.x) * .12; eu.y += (srv.y - eu.y) * .12 } f.a = 1 } else { const k = 1 - Math.pow(.0005, d); eu.x += (f.x - eu.x) * k; eu.y += (f.y - eu.y) * k } f.x = eu.x; f.y = eu.y }
    const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1), w = Math.round(r.width * dpr), h = Math.round(r.height * dpr); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h }
    z = Math.sqrt(w * h / (470 * 760)); const vw = w / z, vh = h / z;
    if (M.dorme && cam) { cam.x += dir[0] * 320 * d; cam.y += dir[1] * 320 * d } else { cam ??= { x: f.x, y: f.y }; const k = 1 - Math.pow(.001, d); cam.x += (f.x - cam.x) * k; cam.y += (f.y - 20 - cam.y) * k }
    const prende = (c, v, m) => v >= m ? m / 2 : Math.max(v / 2, Math.min(m - v / 2, c)); cam.x = prende(cam.x, vw, E.mapa.w); cam.y = prende(cam.y, vh, E.mapa.h);
    const ox = cam.x - vw / 2, oy = cam.y - vh / 2; cx.setTransform(1, 0, 0, 1, 0, 0); cx.fillStyle = '#241018'; cx.fillRect(0, 0, w, h); cx.setTransform(z, 0, 0, z, -ox * z, -oy * z);
    cx.drawImage(fundo, 0, 0, E.mapa.w, E.mapa.h); pista(cx, t);
    if (alvo >= 0 && figs[alvo]) { const o = figs[alvo], perto = Math.hypot(o.x - f.x, o.y - f.y) <= E.mapa.alcance; cx.strokeStyle = perto ? '#e5484d' : 'rgba(52,17,31,.45)'; cx.lineWidth = 5; cx.setLineDash([12, 8]); cx.lineDashOffset = -t / 40; cx.beginPath(); cx.ellipse(o.x, o.y, 27, 13, 0, 0, 7); cx.stroke(); cx.setLineDash([]) }
    if (!M.dorme) { cx.strokeStyle = '#fff'; cx.lineWidth = 4; cx.beginPath(); cx.ellipse(f.x, f.y, 24, 11, 0, 0, 7); cx.stroke() }
    const lista = [...figs.filter(o => o.x > ox - 50 && o.x < ox + vw + 50 && o.y > oy - 20 && o.y < oy + vh + 110), ...PECAS]; lista.sort((a, b) => a.y - b.y);
    for (const o of lista) if (o.des) { cx.save(); o.des(cx, t); cx.restore() } else { cx.save(); cx.translate(o.x, o.y); boneco(cx, { ...o, t: o.t, d: t - (o.desde || 0) }); cx.restore() }
    if (!M.dorme) seta(f.x, f.y - 84 + Math.sin(t / 220) * 4, '#fff'); M.par?.forEach(i => figs[i] && seta(figs[i].x, figs[i].y - 84, '#3aa5ec'));
    efeitos = efeitos.filter(e => t - e.t < 1300); efeitos.forEach(e => { const k = (t - e.t) / 1300; cx.globalAlpha = 1 - k * k; cx.font = '800 26px Grandstander,sans-serif'; cx.textAlign = 'center'; cx.lineWidth = 6; cx.lineJoin = 'round'; cx.strokeStyle = INK; cx.fillStyle = e.txt[0] === '+' ? '#ffd23f' : '#ff9a8a'; cx.strokeText(e.txt, e.x, e.y - k * 40); cx.fillText(e.txt, e.x, e.y - k * 40); cx.globalAlpha = 1 });
    if (M.papel === 'visitante' && !M.dorme && E.fase === 'jogo') guia(f, ox, oy, vw, vh, t);
    acoes(f, t);
  }
  const livre = (x, y) => [...E.mapa.paredes, ...E.mapa.moveis].every(([a, b, w, h]) => x < a - 17 || x > a + w + 17 || y < b - 17 || y > b + h + 17);
  function seta(x, y, cor) { cx.fillStyle = cor; cx.strokeStyle = INK; cx.lineWidth = 3; cx.lineJoin = 'round'; cx.beginPath(); cx.moveTo(x - 10, y - 12); cx.lineTo(x + 10, y - 12); cx.lineTo(x, y + 2); cx.closePath(); cx.fill(); cx.stroke() }
  const destino = f => { const m = M.missao, mp = E.mapa; if (!m) return null; if (m.p >= 0) return mp.pontos[m.p]; if (m.p === -2) return mp.pista; if (m.k === 'senta') return mp.pontos.filter(p => p.k === 'senta').sort((a, b) => Math.hypot(a.x - f.x, a.y - f.y) - Math.hypot(b.x - f.x, b.y - f.y))[0]; return null };
  function guia(f, ox, oy, vw, vh, t) {
    const p = destino(f); if (!p) return; let x = p.x, y = p.y - (p.k === 'olha' ? 88 : p.k ? 74 : 0); const m = 34, cima = 100, baixo = 130, dentro = x > ox + m && x < ox + vw - m && y > oy + cima && y < oy + vh - baixo; const pul = Math.sin(t / 180) * 4;
    let a = Math.PI / 2; if (!dentro) { a = Math.atan2(p.y - f.y, p.x - f.x); x = Math.max(ox + m, Math.min(ox + vw - m, x)); y = Math.max(oy + cima, Math.min(oy + vh - baixo, y)) }
    cx.save(); cx.translate(x, y + (dentro ? pul : 0)); cx.rotate(a); cx.fillStyle = '#ffc928'; cx.strokeStyle = INK; cx.lineWidth = 4; cx.lineJoin = 'round'; cx.beginPath(); cx.moveTo(18, 0); cx.lineTo(-8, -16); cx.lineTo(-3, 0); cx.lineTo(-8, 16); cx.closePath(); cx.stroke(); cx.fill(); cx.restore();
  }
  const ROTULO = { olha: 'Admirar', chapeu: 'Pôr chapéu', cafe: 'Pegar café', balao: 'Pegar balão', foto: 'Tirar foto', senta: 'Sentar' };
  let rot = '';
  function acoes(f, t) {
    let p = null, md = 88; E.mapa.pontos.forEach(q => { const y = q.k === 'senta' ? q.y : q.y + 42, d = Math.hypot((q.x - f.x) * .9, y - f.y); if (d < md) { md = d; p = q } }); const novo = p && !M.dorme ? ROTULO[p.k] : '';
    if (novo !== rot) { rot = novo; $('f-usa').hidden = !novo; if (novo) $('f-usa').textContent = novo }
    if (M.papel === 'agente') { const falta = (recargaAte - t) / 1000, o = figs[alvo], b = $('f-dardo'), txt = falta > 0 ? `Dardo ${Math.ceil(falta)}` : !o ? 'Escolha alguém' : Math.hypot(o.x - f.x, o.y - f.y) > E.mapa.alcance ? 'Chegue perto' : 'Lançar dardo'; if (b.textContent !== txt) { b.textContent = txt; b.classList.toggle('pronto', txt === 'Lançar dardo') } }
  }
  /* controles: arrastar anda, toque curto caminha até o ponto ou escolhe o alvo */
  let dedo = null;
  const mandaDir = () => { const s = dir.map(v => v.toFixed(1)).join(); if (s === dirEnv) return; dirEnv = s; if (!M?.dorme && E?.fase === 'jogo') manda({ t: 'fc-dir', x: dir[0], y: dir[1] }) };
  let freio = 0; const mandaCalma = () => { const n = performance.now(); if (!dir[0] && !dir[1]) { clearTimeout(freio); freio = 0; return mandaDir() } if (!freio) { mandaDir(); freio = setTimeout(() => { freio = 0; mandaDir() }, 90) } };
  cv.addEventListener('pointerdown', e => { if (dedo) return; cv.setPointerCapture(e.pointerId); dedo = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), anda: false } });
  cv.addEventListener('pointermove', e => { if (dedo?.id !== e.pointerId) return; let x = e.clientX - dedo.x, y = e.clientY - dedo.y; const d = Math.hypot(x, y); if (!dedo.anda && d < 14) return; dedo.anda = true; dir = [x / d, y / d]; if (d > 60) { dedo.x = e.clientX - x / d * 60; dedo.y = e.clientY - y / d * 60 } mandaCalma() });
  const solta = e => { if (dedo?.id !== e.pointerId) return; const q = dedo; dedo = null; if (q.anda) { dir = [0, 0]; return mandaCalma() } if (e.type === 'pointercancel' || E?.fase !== 'jogo' || M.dorme || !cam) return;
    const r = cv.getBoundingClientRect(), k = cv.width / r.width / z, x = cam.x + (e.clientX - r.left - r.width / 2) * k, y = cam.y + (e.clientY - r.top - r.height / 2) * k;
    if (M.papel === 'agente') { let m = -1, md = 34; figs.forEach((f, i) => { if (i === M.i || f.a === 9 || M.par?.includes(i)) return; const d = Math.hypot(f.x - x, (f.y - 30 - y) * .7); if (d < md) { md = d; m = i } }); if (m >= 0) { alvo = m; som.estalo(1); return vibra(10) } }
    dirEnv = ''; efeitos.push({ x, y: y + 8, txt: '+', t: performance.now() - 700 }); manda({ t: 'fc-vai', x: Math.round(x), y: Math.round(y) }) };
  cv.addEventListener('pointerup', solta); cv.addEventListener('pointercancel', solta);
  const TECLA = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] }, apert = new Set();
  const noJogo = e => E?.fase === 'jogo' && !$('finge').hidden && !$('f-campo').hidden && !/INPUT/.test(e.target.tagName);
  const tecla = () => { let x = 0, y = 0; apert.forEach(k => { x += TECLA[k][0]; y += TECLA[k][1] }); const d = Math.hypot(x, y); dir = d ? [x / d, y / d] : [0, 0]; mandaCalma() };
  addEventListener('keydown', e => { if (!noJogo(e)) return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if (TECLA[k]) { e.preventDefault(); if (!apert.has(k)) { apert.add(k); tecla() } } else if (!e.repeat && ['1', '2', '3', 'e', 'f'].includes(k)) k === 'f' ? atira() : faz({ 1: 'danca', 2: 'pula', 3: 'acena', e: 'usa' }[k]) });
  addEventListener('keyup', e => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if (apert.delete(k)) tecla() });
  addEventListener('blur', () => { if (apert.size) { apert.clear(); tecla() } });
  const faz = a => { if (E?.fase !== 'jogo' || M.dorme || a === 'usa' && $('f-usa').hidden) return; dir = [0, 0]; dirEnv = '0.0,0.0'; vibra(10); som.solta(); manda({ t: 'fc-faz', a }) };
  const atira = () => { if (M?.papel !== 'agente' || E?.fase !== 'jogo') return; if (performance.now() < recargaAte) return; const f = figs[M.i], o = figs[alvo]; if (!o) return toast('Toque em alguém para escolher'); if (Math.hypot(o.x - f.x, o.y - f.y) > E.mapa.alcance) return toast('Chegue mais perto'); manda({ t: 'fc-dardo', i: alvo }) };
  toque($('f-dardo'), atira); $('f-bots').querySelectorAll('[data-a]').forEach(b => toque(b, () => faz(b.dataset.a)));

  /* desenho dos bonecos: pés na origem, uns 60 de altura */
  const PELE = ['#ffd9b8', '#f2bd8f', '#d99a68', '#b06f43', '#85502f', '#5c3420'], CAB = ['#2a1a1a', '#5a3220', '#a5622b', '#e3b04b', '#8d8d95', '#c2452d'], CAM = ['#e5484d', '#2b7fd0', '#ffc928', '#2b9e7a', '#ff8fab', '#7a55c7', '#ff8a4c', '#fff3d6', '#3c4a63', '#8fc74f'], CAL = ['#33415c', '#6b4a35', '#4a4a52', '#2f6b5e', '#8a3b52'];
  const FESTA = ['#ff8a4c', '#8fd0b0', '#ffc928'];
  function boneco(c, o) {
    const [p, corte, cab, cam_, cal] = o.traje, t = o.t, a = o.a, pele = PELE[p], cabelo = CAB[cab]; let y = 0, gira = 0, br = [.35, -.35], perna = 0, estica = 1;
    c.lineJoin = c.lineCap = 'round'; c.strokeStyle = INK;
    if (a === 9) { c.fillStyle = 'rgba(52,17,31,.2)'; c.beginPath(); c.ellipse(0, 0, 34, 10, 0, 0, 7); c.fill(); c.translate(-24, 2); c.rotate(-Math.PI / 2 * -1); c.translate(0, 0) }
    else { c.fillStyle = 'rgba(52,17,31,.2)'; c.beginPath(); c.ellipse(0, 0, 17, 7, 0, 0, 7); c.fill() }
    if (a === 1) { perna = Math.sin(t * 11) * 6; y = -Math.abs(Math.sin(t * 11)) * 2.5; br = [.35 + Math.sin(t * 11) * .5, -.35 + Math.sin(t * 11) * .5] }
    else if (a === 2) { const s = Math.sin(t * 9); y = -Math.abs(s) * 5; gira = s * .16; br = [2.2 + s * .7, -2.2 + s * .7]; perna = s * 4 }
    else if (a === 3) { const k = Math.min(1, (o.d || 0) / 700); y = -Math.sin(k * Math.PI) * 34; br = [2.4, -2.4]; estica = 1 + Math.sin(k * Math.PI) * .06 }
    else if (a === 4) br = [.35, -2.6 + Math.sin(t * 14) * .4]; else if (a === 5) { br = [.2, -.2]; gira = Math.sin(t * 1.6) * .05 } else if (a === 6) y = 6; else if (a === 7) br = [1.9, -2.7]; else if (a === 8) br = [.3, -1.6 + Math.sin(t * 9) * .3]; else if (a === 10) br = [.3, -1.55];
    else if (a !== 9) estica = 1 + Math.sin(t * 2.4) * .012;
    const lado = o.v === 1 ? -1 : 1, costas = o.v === 2; if (lado < 0) c.scale(-1, 1);
    if (o.it & 8 && a !== 9) { const bx = -20, by = -92 + Math.sin(t * 2) * 3; c.lineWidth = 2; c.beginPath(); c.moveTo(-15, -26 + y); c.quadraticCurveTo(-24, -50, bx, by + 18); c.stroke(); c.fillStyle = FESTA[p % 3]; c.lineWidth = 3; c.beginPath(); c.ellipse(bx, by, 14, 17, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(bx - 5, by - 6, 3, 5, .4, 0, 7); c.fill() }
    c.translate(0, y); c.rotate(gira); c.scale(1, estica); c.lineWidth = 3;
    c.fillStyle = CAL[cal]; for (const s of [-1, 1]) { const q = a === 6 ? 0 : perna * s; c.beginPath(); c.roundRect(s * 6 - 5, -15 + (q > 0 ? -q * .5 : 0), 10, 15 - (a === 6 ? 5 : 0), 4); c.fill(); c.stroke() }
    const braco = (s, an) => { c.save(); c.translate(s * 12, -30); c.rotate(an * (s > 0 ? 1 : 1)); c.fillStyle = CAM[cam_]; c.beginPath(); c.roundRect(-4, -2, 8, 13, 4); c.fill(); c.stroke(); c.fillStyle = pele; c.beginPath(); c.arc(0, 14, 4.6, 0, 7); c.fill(); c.stroke();
      if (s > 0 && o.it & 4) { c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-5, 13, 10, 10, 2); c.fill(); c.stroke(); c.fillStyle = '#6b3b1f'; c.fillRect(-3, 14, 6, 2) } if (s > 0 && a === 10) { c.fillStyle = INK; c.beginPath(); c.roundRect(-2.5, 14, 5, 16, 2); c.fill() } if (s > 0 && a === 7) { c.fillStyle = INK; c.beginPath(); c.roundRect(-5, 13, 10, 15, 2); c.fill() } c.restore() };
    if (costas) { braco(1, br[1]); braco(-1, br[0]) } else braco(-1, br[0]);
    c.fillStyle = CAM[cam_]; c.beginPath(); c.roundRect(-13, -36, 26, 24, [9, 9, 6, 6]); c.fill(); c.stroke();
    if (cam_ % 3 === 0) { c.save(); c.clip(); c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(-14, -28, 28, 4); c.fillRect(-14, -20, 28, 4); c.restore() }
    if (!costas) braco(1, br[1]);
    // cabeça
    c.translate(costas ? 0 : 1.5, -47); if (corte === 4 || corte === 5) { c.fillStyle = cabelo; c.beginPath(); c.roundRect(-16, -8, corte === 5 ? 32 : 31, 25, 9); c.fill(); c.stroke() } if (corte === 6) { c.fillStyle = cabelo; c.beginPath(); c.arc(0, -4, 19, 0, 7); c.fill(); c.stroke() }
    c.fillStyle = pele; c.beginPath(); c.arc(0, 0, 14.5, 0, 7); c.fill(); c.stroke();
    if (costas) { if (corte !== 0) { c.fillStyle = cabelo; c.beginPath(); c.arc(0, -1, 14.5, 0, 7); c.fill(); c.stroke() } if (corte === 3) { c.beginPath(); c.arc(0, -16, 6, 0, 7); c.fill(); c.stroke() } }
    else {
      c.fillStyle = INK; if (a === 9) { c.lineWidth = 2.4; for (const s of [-1, 7]) { c.beginPath(); c.arc(s, 1, 2.8, .2, 2.9); c.stroke() } } else for (const s of [-1.5, 7.5]) { c.beginPath(); c.arc(s, 0, 2.1, 0, 7); c.fill() }
      c.lineWidth = 2.2; c.beginPath(); a === 2 || a === 3 || a === 4 || a === 7 ? c.arc(3, 5, 3.6, 0, 3.14) : c.arc(3, 4, 3.4, .5, 2.6); c.stroke(); c.lineWidth = 3;
      if (corte) { c.fillStyle = cabelo; c.beginPath(); if (corte === 1) { c.arc(0, 0, 14.5, 3.0, 6.1); c.quadraticCurveTo(4, -9, -14, -1) } else if (corte === 2) { c.arc(0, -1, 15, 2.8, 6.2); c.lineTo(9, -5); c.lineTo(4, -9); c.lineTo(-1, -4); c.lineTo(-7, -8); c.lineTo(-12, 3) } else { c.arc(0, 0, 14.5, 2.75, 6.2); c.quadraticCurveTo(8, -9, 2, -9); c.quadraticCurveTo(-10, -8, -12.5, 5) } c.closePath(); c.fill(); c.stroke(); if (corte === 3) { c.beginPath(); c.arc(-3, -17, 6, 0, 7); c.fill(); c.stroke() } }
    }
    const ch = o.it & 3; c.lineWidth = 3;
    if (ch === 1) { c.fillStyle = '#7a4b24'; c.beginPath(); c.ellipse(0, -8, 22, 6, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-11, -23, 22, 15, [8, 8, 0, 0]); c.fill(); c.stroke(); c.fillStyle = '#e5484d'; c.fillRect(-10, -13, 20, 4) }
    else if (ch === 2) { c.fillStyle = '#2b7fd0'; c.beginPath(); c.arc(0, -6, 14.5, 3.14, 6.28); c.closePath(); c.fill(); c.stroke(); if (!costas) { c.beginPath(); c.roundRect(5, -9, 18, 5, 3); c.fill(); c.stroke() } }
    else if (ch === 3) { c.fillStyle = INK; c.beginPath(); c.ellipse(0, -9, 19, 4.5, 0, 0, 7); c.fill(); c.beginPath(); c.roundRect(-11, -32, 22, 23, 2); c.fill(); c.fillStyle = '#ffc928'; c.fillRect(-11, -16, 22, 4) }
    if (lado < 0) c.scale(-1, 1); c.textAlign = 'center'; c.lineWidth = 5; c.strokeStyle = INK;
    if (a === 9 && o.d) { c.rotate(-Math.PI / 2); c.font = '800 18px Grandstander,sans-serif'; const k = (t * .6) % 1; c.fillStyle = '#fff'; c.globalAlpha = 1 - k; c.strokeText('z', 12 + k * 10, -14 - k * 22); c.fillText('z', 12 + k * 10, -14 - k * 22); c.globalAlpha = 1 }
    else if (o.it & 48) { const x = o.it & 16; c.font = '800 34px Grandstander,sans-serif'; c.fillStyle = x ? '#ff6f59' : '#fff'; c.strokeText('!', 0, -24); c.fillText('!', 0, -24) }
    else if (a === 5 && o.d) { c.fillStyle = '#fff'; c.lineWidth = 2.5; c.beginPath(); c.roundRect(10, -40, 30, 17, 8); c.fill(); c.stroke(); c.fillStyle = INK; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(18 + i * 7, -31.5, Math.floor(t * 3) % 3 >= i ? 2.2 : 1, 0, 7); c.fill() } }
    else if (a === 2 && o.d) { c.font = '800 17px sans-serif'; c.fillStyle = '#fff'; const k = t % 1; c.globalAlpha = 1 - k; c.lineWidth = 4; c.strokeText('♪', 22, -18 - k * 16); c.fillText('♪', 22, -18 - k * 16); c.globalAlpha = 1 }
    if (a === 7 && o.d > 900 && o.d < 1080) { c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(12, -8, 34, 0, 7); c.fill() }
  }

  /* cenário: o que não se mexe vai numa imagem só */
  function desenhaFundo(m) {
    const k = 1.5, cvs = document.createElement('canvas'); cvs.width = m.w * k; cvs.height = m.h * k; const c = cvs.getContext('2d'); c.scale(k, k); c.lineJoin = 'round';
    // piso de tacos
    c.fillStyle = '#e2b27a'; c.fillRect(0, 0, m.w, m.h); const cores = ['#dca96f', '#e7ba85', '#d7a166', '#e4b57e']; let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let y = 0; y < m.h; y += 20) for (let x = -(y / 20 % 2) * 40; x < m.w; x += 80) { c.fillStyle = cores[r() * 4 | 0]; c.fillRect(x + .7, y + .7, 78.6, 18.6) }
    // tapetes
    const tapete = (x, y, w, h, a, b) => { c.fillStyle = a; c.beginPath(); c.roundRect(x, y, w, h, 14); c.fill(); c.strokeStyle = b; c.lineWidth = 5; c.beginPath(); c.roundRect(x + 10, y + 10, w - 20, h - 20, 8); c.stroke() };
    tapete(400, 270, 300, 170, '#b5404f', '#f0c46a'); tapete(445, 700, 210, 175, '#2f7f78', '#f3e2b3'); tapete(850, 800, 224, 80, '#6b4a8c', '#e8c9f0');
    // luz sobre cada obra
    m.pontos.filter(p => p.k === 'olha').forEach(p => { const g = c.createRadialGradient(p.x, p.y + 20, 5, p.x, p.y + 30, 120); g.addColorStop(0, 'rgba(255,248,214,.62)'); g.addColorStop(1, 'rgba(255,248,214,0)'); c.fillStyle = g; c.fillRect(p.x - 130, p.y, 260, 160) });
    // paredes
    m.paredes.forEach(([x, y, w, h]) => { const face = h >= 90 && w > h; if (!face) { c.fillStyle = '#4b1c30'; c.fillRect(x, y, w, h); return }
      c.fillStyle = 'rgba(52,17,31,.22)'; c.fillRect(x, y + h, w, 12); c.fillStyle = '#2f6f69'; c.fillRect(x, y, w, h); c.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < w; i += 36) c.fillRect(x + i, y, 18, h); c.fillStyle = '#4b1c30'; c.fillRect(x, y, w, 20); c.fillStyle = '#f0c46a'; c.fillRect(x, y + 20, w, 4); c.fillStyle = '#23514d'; c.fillRect(x, y + h - 13, w, 13); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(x, y, w, h) });
    // quadros
    const moldura = (p, w, h, des) => { const x = p.x - w / 2, y = p.y - 80 + (62 - h) / 2 + 2; c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x - 3, y + 3, w + 12, h + 10); c.fillStyle = '#e8b63c'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.roundRect(x - 6, y - 6, w + 12, h + 12, 3); c.fill(); c.stroke(); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.translate(x, y); des(w, h); c.restore(); c.lineWidth = 2; c.strokeRect(x, y, w, h); c.fillStyle = '#fff3d6'; c.fillRect(p.x + w / 2 + 12, p.y - 42, 14, 10) };
    const cor = v => { c.fillStyle = v }, bola = (x, y, q, v) => { cor(v); c.beginPath(); c.arc(x, y, q, 0, 7); c.fill() }, forma = (v, ...pt) => { cor(v); c.beginPath(); pt.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.fill() };
    const P = Object.fromEntries(m.pontos.map(p => [p.nome, p]));
    moldura(P['Cuscuz ao Luar'], 86, 52, (w, h) => { cor('#1d2a5c'); c.fillRect(0, 0, w, h); bola(66, 14, 8, '#fff3c4'); cor('#3b2b57'); c.fillRect(0, 40, w, 12); cor('#ffc928'); c.beginPath(); c.arc(36, 42, 17, 3.14, 6.28); c.fill(); cor('#fff'); c.beginPath(); c.ellipse(36, 43, 25, 4, 0, 0, 7); c.fill() });
    moldura(P['Retrato do Boleto'], 50, 54, (w, h) => { cor('#8a3b52'); c.fillRect(0, 0, w, h); cor('#fffdf3'); c.fillRect(9, 9, 32, 40); cor(INK); for (let i = 0; i < 13; i++) c.fillRect(12 + i * 2, 38, i % 3 ? 1 : 1.6, 8); bola(20, 22, 2, INK); bola(30, 22, 2, INK); c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.arc(25, 33, 4, 3.4, 6); c.stroke() });
    moldura(P['O Gato Sério'], 54, 54, (w, h) => { cor('#d6843c'); c.fillRect(0, 0, w, h); cor('#2a2a35'); c.beginPath(); c.arc(27, 32, 15, 0, 7); c.fill(); c.fillRect(10, 44, 34, 12); forma('#2a2a35', [13, 27], [14, 9], [25, 18]); forma('#2a2a35', [41, 27], [40, 9], [29, 18]); bola(21, 30, 3.5, '#ffe58a'); bola(33, 30, 3.5, '#ffe58a'); bola(21, 30, 1.4, INK); bola(33, 30, 1.4, INK); cor('#ff8fab'); c.fillRect(25, 36, 4, 2) });
    moldura(P['Domingo na Laje'], 88, 50, (w, h) => { cor('#7cc9ee'); c.fillRect(0, 0, w, h); bola(16, 12, 7, '#ffd23f'); [['#e5484d', 0, 26, 24], ['#ffc928', 22, 20, 26], ['#2b9e7a', 46, 28, 20], ['#ff8a4c', 64, 18, 26]].forEach(([v, x, y, q]) => { cor(v); c.fillRect(x, y, q, 40); cor('#fff3d6'); c.fillRect(x + 6, y + 9, 6, 7) }); c.strokeStyle = INK; c.lineWidth = 1; c.beginPath(); c.moveTo(24, 19); c.quadraticCurveTo(45, 26, 66, 17); c.stroke(); cor('#fff'); c.fillRect(38, 21, 6, 8); cor('#e5484d'); c.fillRect(48, 21, 6, 8) });
    moldura(P['Cabra nº 3'], 70, 48, (w, h) => { cor('#f3d58a'); c.fillRect(0, 0, w, h); cor('#c97a3a'); c.fillRect(0, 36, w, 12); cor('#fff'); c.beginPath(); c.roundRect(18, 17, 28, 14, 6); c.fill(); c.fillRect(20, 28, 4, 12); c.fillRect(39, 28, 4, 12); c.beginPath(); c.ellipse(50, 14, 8, 6, .4, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(47, 9); c.quadraticCurveTo(43, 1, 38, 4); c.stroke(); bola(52, 13, 1.4, INK) });
    moldura(P['Moça do Ônibus'], 56, 54, (w, h) => { cor('#4a86b8'); c.fillRect(0, 0, w, h); cor('#ffc928'); c.fillRect(0, 0, w, 8); c.fillRect(0, 42, w, 12); cor('#5a3220'); c.beginPath(); c.ellipse(28, 26, 14, 17, 0, 0, 7); c.fill(); bola(29, 26, 10, '#d99a68'); bola(26, 25, 1.4, INK); bola(33, 25, 1.4, INK); c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.arc(30, 29, 3, .4, 2.6); c.stroke(); cor('#e5484d'); c.fillRect(16, 40, 26, 14) });
    moldura(P['Três Mangas'], 78, 48, (w, h) => { cor('#5b8f5a'); c.fillRect(0, 0, w, h); cor('#e9dcc0'); c.fillRect(0, 34, w, 14); [[20, '#ff9a3c'], [40, '#e5484d'], [59, '#ffc928']].forEach(([x, v]) => { cor(v); c.beginPath(); c.ellipse(x, 28, 11, 9, -.5, 0, 7); c.fill(); cor('#2f5f33'); c.fillRect(x + 4, 15, 3, 6) }) });
    moldura(P['Mar de Garrafas'], 82, 50, (w, h) => { cor('#f7b89a'); c.fillRect(0, 0, w, h); bola(41, 20, 10, '#ff6f59'); ['#2f7fb5', '#3c9ac9', '#1f5f8f'].forEach((v, i) => { cor(v); c.beginPath(); c.moveTo(0, 26 + i * 8); for (let x = 0; x <= 90; x += 10) c.quadraticCurveTo(x + 5, 20 + i * 8 + (x / 10 % 2) * 9, x + 10, 26 + i * 8); c.lineTo(90, 60); c.lineTo(0, 60); c.fill() }); cor('#bfe8c8'); c.save(); c.translate(58, 30); c.rotate(.5); c.fillRect(-4, -8, 8, 15); c.fillRect(-2, -13, 4, 6); c.restore() });
    // painel de fotos
    c.fillStyle = '#ff8fab'; c.strokeStyle = INK; c.lineWidth = 4;
    // bancos
    m.pontos.filter(p => p.k === 'senta').forEach(p => { c.fillStyle = 'rgba(52,17,31,.2)'; c.fillRect(p.x - 40, p.y + 6, 84, 9); c.lineWidth = 3; c.fillStyle = '#6b3b1f'; for (const x of [-34, 26]) { c.fillRect(p.x + x, p.y - 2, 8, 12); c.strokeRect(p.x + x, p.y - 2, 8, 12) } c.fillStyle = '#c2484f'; c.beginPath(); c.roundRect(p.x - 42, p.y - 18, 84, 20, 7); c.fill(); c.stroke() });
    c.fillStyle = '#7f2c3d'; c.beginPath(); c.roundRect(490, 1462, 120, 14, 4); c.fill();
    return cvs;
  }
  // o Chão que Canta: placas que acendem embaixo de quem dança
  function pista(c, t) { const p = E.mapa.pista, n = 6, q = p.r * 2 / n, cs = ['#ff6f59', '#ffc928', '#3dab6e', '#3aa5ec', '#b98af0']; c.save(); c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fillStyle = INK; c.fill(); c.clip(); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = p.x - p.r + i * q, y = p.y - p.r + j * q; c.globalAlpha = calmo ? .75 : .5 + .4 * Math.sin(t / 420 + i * 1.7 + j * 2.3); c.fillStyle = cs[(i * 2 + j * 3) % 5]; c.beginPath(); c.roundRect(x + 2, y + 2, q - 4, q - 4, 6); c.fill() } c.restore(); c.strokeStyle = '#f0c46a'; c.lineWidth = 6; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.stroke() }
  const base = (c, x, y, w, h, a = '#f3ead6', b = '#d9cbb0') => { c.lineWidth = 3; c.strokeStyle = INK; c.lineJoin = 'round'; c.fillStyle = 'rgba(52,17,31,.2)'; c.beginPath(); c.ellipse(x + w / 2, y + h, w * .56, 10, 0, 0, 7); c.fill(); c.fillStyle = b; c.beginPath(); c.roundRect(x, y + h - 30, w, 30, 4); c.fill(); c.stroke(); c.fillStyle = a; c.beginPath(); c.roundRect(x, y - 14, w, h - 14, 5); c.fill(); c.stroke() };
  const planta = (x, y) => ({ y, des(c, t) { c.translate(x, y); c.lineWidth = 3; c.strokeStyle = INK; c.lineJoin = 'round'; c.fillStyle = '#3f9a5c'; for (let i = -2; i <= 2; i++) { c.save(); c.translate(0, -24); c.rotate(i * .42 + Math.sin(t / 900 + i) * .03); c.beginPath(); c.ellipse(0, -20, 7, 24, 0, 0, 7); c.fill(); c.stroke(); c.restore() } c.fillStyle = '#ff8a4c'; c.beginPath(); c.moveTo(-16, -26); c.lineTo(16, -26); c.lineTo(11, 0); c.lineTo(-11, 0); c.closePath(); c.fill(); c.stroke() } });
  const PECAS = [
    { y: 356, des(c) { base(c, 455, 300, 190, 56); // esqueleto de calango
      c.lineCap = 'round'; const osso = f => { c.strokeStyle = INK; c.lineWidth = 10; f(); c.strokeStyle = '#fffaf0'; c.lineWidth = 5; f() };
      osso(() => { c.beginPath(); c.moveTo(470, 280); c.quadraticCurveTo(500, 230, 545, 240); c.quadraticCurveTo(585, 250, 600, 222); c.stroke() }); for (let i = 0; i < 6; i++) osso(() => { c.beginPath(); c.moveTo(512 + i * 11, 240); c.quadraticCurveTo(508 + i * 11, 258, 516 + i * 11, 268 - Math.abs(i - 2) * 2); c.stroke() });
      for (const [x, d] of [[520, -6], [540, 6], [572, -4], [588, 8]]) osso(() => { c.beginPath(); c.moveTo(x, 246); c.lineTo(x + d, 270); c.lineTo(x + d + 5, 290); c.stroke() });
      c.lineWidth = 3; c.strokeStyle = INK; c.fillStyle = '#fffaf0'; c.beginPath(); c.moveTo(590, 222); c.quadraticCurveTo(598, 196, 628, 204); c.lineTo(648, 218); c.lineTo(618, 222); c.lineTo(644, 230); c.quadraticCurveTo(610, 240, 590, 222); c.closePath(); c.fill(); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(611, 213, 4, 0, 7); c.fill() } },
    { y: 795, des(c, t) { base(c, 505, 745, 90, 50); c.translate(550, 690); c.lineWidth = 3.5; c.fillStyle = '#ff8a3c'; c.beginPath(); c.moveTo(-20, 32); c.quadraticCurveTo(-34, -26, -8, -32); c.quadraticCurveTo(0, -26, 9, -32); c.quadraticCurveTo(36, -22, 20, 32); c.quadraticCurveTo(0, 46, -20, 32); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-13, -8, 4, 13, .2, 0, 7); c.fill(); c.fillStyle = '#7d8a6a'; c.beginPath(); c.ellipse(4, -42, 17, 10, -.5, 0, 7); c.fill(); c.stroke() } },
    { y: 702, des(c) { c.translate(95, 702); c.lineWidth = 3; c.strokeStyle = INK; c.lineCap = 'round'; c.fillStyle = 'rgba(52,17,31,.2)'; c.beginPath(); c.ellipse(0, 0, 38, 9, 0, 0, 7); c.fill(); const pau = (...p) => { c.strokeStyle = INK; c.lineWidth = 11; const f = () => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke() }; f(); c.strokeStyle = '#8a5a36'; c.lineWidth = 5; f() }; pau([-30, -2], [0, -16], [30, -2]); pau([0, -8], [0, -100]); pau([-28, -84], [0, -70], [28, -84]); pau([-20, -58], [0, -46], [20, -58]); c.strokeStyle = INK; c.lineWidth = 3; const ch = (x, y, v) => { c.fillStyle = v; c.beginPath(); c.ellipse(x, y, 17, 5, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x - 9, y - 13, 18, 13, [6, 6, 0, 0]); c.fill(); c.stroke() }; ch(-29, -86, '#7a4b24'); ch(29, -86, '#2b7fd0'); ch(0, -102, '#34111f'); ch(-21, -58, '#e5484d'); ch(21, -58, '#ffc928') } },
    { y: 787, des(c, t) { c.lineWidth = 3; c.strokeStyle = INK; c.lineJoin = 'round'; // atendente atrás do balcão
      c.save(); c.translate(968, 740); boneco(c, { traje: [3, 3, 0, 7, 0], v: 0, a: 0, it: 0, t: t / 1000 }); c.restore(); c.lineWidth = 3; c.strokeStyle = INK; c.fillStyle = '#8a5a36'; c.beginPath(); c.roundRect(890, 735, 160, 52, 5); c.fill(); c.stroke(); c.fillStyle = '#fff3d6'; c.beginPath(); c.roundRect(884, 722, 172, 18, 5); c.fill(); c.stroke(); c.fillStyle = '#ffc928'; c.font = '800 22px Grandstander,sans-serif'; c.textAlign = 'center'; c.fillText('CAFÉ', 970, 771); c.fillStyle = '#c0c6cc'; c.beginPath(); c.roundRect(1008, 690, 34, 34, 5); c.fill(); c.stroke(); c.fillStyle = '#fff'; for (const x of [902, 918]) { c.beginPath(); c.roundRect(x, 712, 11, 11, 2); c.fill(); c.stroke() } } },
    { y: 1220, des(c, t) { c.lineWidth = 3; c.strokeStyle = INK; c.lineJoin = 'round'; ['#ff8a4c', '#8fd0b0', '#ffc928', '#ff8fab', '#3aa5ec'].forEach((v, i) => { const x = 126 + (i - 2) * 21, y = 1104 - (i % 2) * 24 + Math.sin(t / 700 + i) * 3; c.lineWidth = 1.5; c.beginPath(); c.moveTo(126, 1182); c.lineTo(x, y + 18); c.stroke(); c.lineWidth = 3; c.fillStyle = v; c.beginPath(); c.ellipse(x, y, 16, 20, 0, 0, 7); c.fill(); c.stroke() }); c.fillStyle = '#fff3d6'; c.beginPath(); c.roundRect(84, 1174, 84, 36, 6); c.fill(); c.stroke(); c.save(); c.clip(); c.fillStyle = '#e5484d'; for (let i = 0; i < 4; i++) c.fillRect(90 + i * 22, 1174, 11, 36); c.restore(); c.fillStyle = INK; for (const x of [100, 152]) { c.beginPath(); c.arc(x, 1214, 9, 0, 7); c.fill() } } },
    { y: 1186, des(c) { c.lineWidth = 4; c.strokeStyle = INK; c.lineJoin = 'round'; c.fillStyle = '#ff8fab'; c.beginPath(); c.roundRect(906, 1082, 116, 104, 8); c.fill(); c.stroke(); c.save(); c.clip(); c.fillStyle = '#ffd23f'; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(964, 1186); c.arc(964, 1186, 160, 3.14 + i * .524, 3.14 + i * .524 + .262); c.fill() } c.restore(); c.fillStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.roundRect(918, 1072, 92, 26, 8); c.fill(); c.stroke(); c.fillStyle = INK; c.font = '800 14px Grandstander,sans-serif'; c.textAlign = 'center'; c.fillText('FAÇA POSE', 964, 1091) } },
    planta(52, 160), planta(1048, 160), planta(52, 480), planta(1048, 480), planta(52, 1000), planta(1048, 1000), planta(52, 1460), planta(1048, 1460), planta(392, 588), planta(708, 588), planta(236, 1068), planta(864, 1068)
  ];

  const linkSala = sala => `${location.protocol === 'https:' && location.hostname.endsWith('vercel.app') ? location.origin : location.protocol === 'http:' && /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? location.origin + location.pathname : SITE}${location.pathname.endsWith('.html') ? '' : '/'}?sala=${sala}#finge`, qrFeito = {};
  const qrDaSala = sala => qrFeito[sala] ??= (() => { try { return QR.svg(linkSala(sala), { classe: 'b-qrimg', borda: 2, tinta: INK_QR }) } catch { return '' } })(); const INK_QR = '#34111f';
  function ampliaQR() { const el = document.createElement('div'); el.className = 'b-amplia'; el.innerHTML = `${qrDaSala(E.sala)}<p>${E.sala.split('').join(' ')}</p><button class="b claro">Fechar</button>`; document.body.appendChild(el); el.onclick = () => el.remove() }
  async function convidar() {
    const url = linkSala(E.sala), txt = `Entra no Finge Costume! Código ${E.sala}`;
    try { if (navigator.share) return await navigator.share({ title: 'Finge Costume', text: txt, url }) } catch (x) { if (x.name === 'AbortError') return }
    try { await navigator.clipboard.writeText(`${txt}: ${url}`); recado('Convite copiado. É só colar na conversa.') } catch { aviso('Convite', `<p>Peça para abrirem <b>${esc(url)}</b></p>`, [['Fechar']]) }
  }
  const conv = (x => /^[A-Z]{4}$/.test(x || '') ? x : '')(new URLSearchParams(location.search).get('sala')?.toUpperCase().replace(/[^A-Z]/g, '')); let entrou = false;
  document.addEventListener('tela', e => {
    if (e.detail !== 'finge') return pinta3(false); $('f-nome').value ||= ler('bingo-nome', '') || (/^Jogador/.test(nomes[0] || '') ? '' : nomes[0] || '');
    if (E) { T.abre(); pinta3(E.fase === 'papel' || E.fase === 'jogo'); return }
    T.prep.classList.toggle('convidado', !!conv); $('f-criar').hidden = !!conv; if (conv) $('f-cod').value ||= conv;
    fetch(SERVIDOR.replace(/^ws/, 'http') + '/saude').catch(() => {});
    if (sessao) { diz('Voltando para a sala...'); return liga(sessao) }
    if (conv && !entrou) { entrou = true; const nome = $('f-nome').value.trim(); if (nome) { diz(`Entrando na sala ${conv}...`); liga({ t: 'fc-entrar', sala: conv, uid, nome }) } else setTimeout(() => $('f-nome').focus(), 120) }
  });
})();
