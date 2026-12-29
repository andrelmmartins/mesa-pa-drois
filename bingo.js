// Bingo: o mestre canta as pedras, cada um marca a própria cartela
(() => {
  'use strict';
  const SERVIDOR = ler('servidor', '') || 'wss://mesa-pa-drois-salas.onrender.com', SITE = 'https://mesadaturma.vercel.app';
  const T = telaJogo({
    id: 'bingo', nome: 'Bingo', cor: '#ff8a4c',
    regras: ['Cada pessoa entra com o <b>próprio celular</b> na mesma sala.', 'O mestre escolhe cartela de <b>15</b> ou <b>24</b> números, se vale mais de uma cartela, se ele também joga e se há prêmio de linha.', 'O mestre sorteia e canta a pedra. A da vez fica grande; as cinco anteriores andam na fila.', 'Marque o número na sua cartela. Os outros não marcam sozinhos, para ninguém passar batido.', 'O mestre vê quem deixou passar um número. Se ele estiver jogando, a cartela dele marca sozinha.', 'Se o prêmio de linha estiver ligado, a linha completa brilha.', 'Fechou a cartela? Aparece o botão <b>BINGO!</b>. Quem apertar primeiro ganha. Se faltar número, o grito não vale.', 'O celular do mestre é o locutor: fala a pedra e o apelido dela. Dá para deixar o sorteio automático.'],
    prep: `<h2>Pedra cantada, cartela na mão</h2><p>O mestre sorteia. Cada um marca no próprio celular.</p>
      <label for="b-nome">Seu nome</label><input id="b-nome" maxlength="14" autocomplete="off">
      <button class="b" id="b-criar">Criar uma sala</button>
      <form id="b-entra"><label for="b-cod">Já tem um código?</label><div><input id="b-cod" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD"><button class="b claro">Entrar na sala</button></div></form>
      <p id="b-aviso" role="status"></p>`,
    mesa: '<div id="b-topo"></div><div id="b-corpo"></div><div id="b-pe"></div>'
  });
  let uid = ler('uid', ''); if (!uid) { uid = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''); gravar('uid', uid) }
  let ws, E = null, sessao = null, quer = null, tenta = 0, lento, volta, chave = '', vistas = 0, qrFeito = {}, verPainel = false;
  try { sessao = JSON.parse(sessionStorage.getItem('mpd-bingo')) } catch {}
  const guarda = s => { sessao = s; try { s ? sessionStorage.setItem('mpd-bingo', JSON.stringify(s)) : sessionStorage.removeItem('mpd-bingo') } catch {} };
  const diz = (t = '') => { $('b-aviso').textContent = t };
  const recado = t => { document.querySelector('.b-recado')?.remove(); const d = document.createElement('p'); d.className = 'b-recado'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 3600) };
  const manda = o => { if (ws?.readyState === 1) ws.send(JSON.stringify(o)); else recado('Sem conexão. Tentando voltar...') };
  const letra = n => 'BINGO'[n <= 15 ? 0 : n <= 30 ? 1 : n <= 45 ? 2 : n <= 60 ? 3 : 4];
  const corDe = n => ['var(--b-b)', 'var(--b-i)', 'var(--b-n)', 'var(--b-g)', 'var(--b-o)'][Math.min(4, (n - 1) / 15 | 0)];
  // cantos de salão: o locutor fala o apelido da pedra
  const CANTO = { 1: 'começou o jogo', 3: 'três é demais', 7: 'conta de mentiroso', 10: 'craque da camisa dez', 11: 'um atrás do outro', 13: 'sorte ou azar', 15: 'menina moça', 18: 'maioridade', 22: 'dois patinhos na lagoa', 33: 'idade de Cristo', 45: 'fim do primeiro tempo', 50: 'meio século', 51: 'uma boa ideia', 70: 'setentão', 75: 'última da fila' };
  const UN = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'catorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'], DZ = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta'];
  const extenso = n => n < 20 ? UN[n] : DZ[n / 10 | 0] + (n % 10 ? ' e ' + UN[n % 10] : '');
  let locutor = ler('bingo-locutor', true), auto = 0, autoT;
  const fala = n => {
    if (!locutor || mudo || !('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(`${letra(n)}. ${extenso(n)}${CANTO[n] ? '. ' + CANTO[n] : ''}!`);
    u.lang = 'pt-BR'; u.rate = .95; u.pitch = 1.05; const v = speechSynthesis.getVoices().find(v => /pt.BR/i.test(v.lang)); if (v) u.voice = v;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  };
  // cada marca de carimbo tem seu jeitinho: inclinação e deslocamento fixos por número
  const tinta = n => { const h = (n * 2654435761 >>> 0) % 997; return `--r:${h % 50 - 25}deg;--x:${(h >> 2) % 9 - 4}%;--y:${(h >> 4) % 9 - 4}%` };
  const bota = (el, html) => { if (el._h !== html) { const t = el.scrollTop; el.innerHTML = el._h = html; el.scrollTop = t } };
  const nomeDe = id => id === E.eu.id ? 'Você' : E.gente.find(x => x.id === id)?.nome || 'Alguém';
  const casa = (n, marcas, livre, brilha) => n == null ? '<i class="b-vazia"></i>' : n === 0 ? `<i class="b-livre marcada${brilha ? ' linha' : ''}" aria-label="Casa livre" style="${tinta(77)}">LIVRE</i>` : `<button type="button" class="b-num${marcas.includes(n) ? ' marcada' : ''}${brilha ? ' linha' : ''}" data-n="${n}" style="${tinta(n)}" aria-pressed="${marcas.includes(n)}" ${livre ? '' : 'disabled'}>${n}</button>`;

  function liga(pedido) {
    if (/claude/.test(location.hostname)) return diz('Este jogo é online e só funciona no site: mesadaturma.vercel.app');
    quer = pedido; clearTimeout(volta); if (ws && ws.readyState < 2) { if (ws.readyState === 1) manda(pedido); return }
    ocupa(true); clearTimeout(lento); lento = setTimeout(() => { if (!E) diz('Acordando o servidor. Na primeira vez pode levar até um minuto.') }, 2500);
    const w = ws = new WebSocket(SERVIDOR);
    w.onopen = () => { tenta = 0; w.send(JSON.stringify(quer)) };
    w.onmessage = e => {
      let m; try { m = JSON.parse(e.data) } catch { return } clearTimeout(lento);
      if (m.t === 'erro') { ocupa(false); if (E) recado(m.msg); else { diz(m.msg); som.erro() } }
      else if (m.t === 'semsala') { guarda(null); if (E) sai('Essa sala foi encerrada.'); else diz('Não achei essa sala. Confira o código.') }
      else if (m.t === 'bingo-canto') { som.passa(); vibra(20); if (E?.eu.mestre) fala(m.n) }
      else if (m.t === 'bingo-grito') { som.vitoria(); vibra([60, 40, 120]); if (locutor && !mudo && 'speechSynthesis' in window) { const u = new SpeechSynthesisUtterance(`Bingo! ${m.nome} ganhou!`); u.lang = 'pt-BR'; speechSynthesis.speak(u) } }
      else if (m.t === 'bingo') { ocupa(false); diz(); chega(m) }
    };
    w.onclose = e => { if (w !== ws) return; ws = null; clearTimeout(lento); if (e.code === 4001) return sai('Você abriu a sala em outra aba.');
      if (!quer) return; if (tenta++ > 14) { ocupa(false); return sai('Não consegui falar com o servidor. Tente de novo daqui a pouco.') }
      if (E) $('bingo').classList.add('caiu'); volta = setTimeout(() => liga(quer), Math.min(6000, 700 * tenta)) };
  }
  const ocupa = v => { $('b-criar').disabled = v; $('b-entra').querySelector('button').disabled = v };
  function sai(txt) { auto = 0; clearInterval(autoT); if (ws?.readyState === 1) ws.send('{"t":"bingo-sair"}'); quer = null; clearTimeout(volta); clearTimeout(lento); const w = ws; ws = null; setTimeout(() => w?.close(), 200); E = null; chave = ''; vistas = 0; guarda(null); $('bingo').classList.remove('caiu'); T.fecha(); ocupa(false); diz(txt || '') }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && quer && !ws) { tenta = 0; liga(quer) } });
  const meuNome = () => { const n = $('b-nome').value.trim(); if (!n) { diz('Escreva o seu nome primeiro.'); $('b-nome').focus(); return '' } gravar('bingo-nome', n); return n };
  $('b-criar').onclick = () => { const nome = meuNome(); if (nome) { som.tecla(); liga({ t: 'bingo-criar', uid, nome }) } };
  $('b-entra').onsubmit = e => { e.preventDefault(); const sala = $('b-cod').value.trim().toUpperCase(); if (!/^[A-Z]{4}$/.test(sala)) { diz('O código tem 4 letras.'); return $('b-cod').focus() } const nome = meuNome(); if (nome) { som.tecla(); liga({ t: 'bingo-entrar', sala, uid, nome }) } };
  $('b-cod').oninput = e => { e.target.value = e.target.value.toUpperCase().replace(/[^A-Z]/g, '') };

  function chega(m) {
    const antes = E; E = m; $('bingo').classList.remove('caiu');
    quer = { t: 'bingo-entrar', sala: m.sala, uid, nome: m.eu.nome }; guarda(quer);
    if ($('bingo').hidden) location.hash = 'bingo'; if (T.mesa.hidden) T.abre();
    if (m.fase === 'sala' && antes?.fase !== 'sala') vistas = 0;
    if (antes?.fase === 'sala' && m.fase === 'sala' && m.gente.length > antes.gente.length) { som.pontos(1); vibra(15) }
    if (m.cantadas.length > (antes?.cantadas.length || 0) && m.fase === 'jogo') vistas = m.cantadas.length;
    if (m.linha && !antes?.linha) { som.acerto(); recado(`${m.linha.de === m.eu.id ? 'Você fechou' : m.linha.nome + ' fechou'} uma linha!`) }
    if (m.fase === 'fim' && antes?.fase !== 'fim') { festa(); auto = 0; clearInterval(autoT) }
    pinta();
  }

  const bola = (n, cls = '') => n ? `<i class="b-bola ${cls}" style="--c:${corDe(n)}"><span><small>${letra(n)}</small><b>${n}</b></span></i>` : `<i class="b-bola vazia ${cls}"></i>`;
  const fila = () => {
    const c = E.cantadas, atual = c.at(-1), prev = c.slice(-6, -1).reverse();
    return `<div class="b-canto" aria-live="polite">${bola(atual, 'grande' + (atual ? ' nova' : ''))}
      <div class="b-lado"><p class="b-apelido">${atual ? (CANTO[atual] ? `“${CANTO[atual]}”` : `${letra(atual)} ${extenso(atual)}`) : 'Esperando a primeira pedra'}</p>
      <div class="b-fila" aria-label="Últimas pedras">${Array.from({ length: 5 }, (_, i) => bola(prev[i])).join('')}</div>
      <button class="b-painel-bt" data-do="painel">Ver as ${c.length} pedras</button></div></div>`;
  };
  const painel = () => `<div class="b-painel">${[...'BINGO'].map((l, k) => `<div class="b-col" style="--c:${corDe(k * 15 + 1)}"><b>${l}</b>${Array.from({ length: 15 }, (_, j) => { const n = k * 15 + j + 1; return `<i class="${E.cantadas.includes(n) ? 'sim' : ''}">${n}</i>` }).join('')}</div>`).join('')}</div>`;
  function cartelaHtml(c, i, pode) {
    const n = E.nums, brilho = E.premioLinha && E.linha?.de === E.eu.id && E.linha.i === i ? new Set(E.linha.casas) : null;
    const cab = `<div class="b-bingo" aria-hidden="true">${[...'BINGO'].map((l, k) => `<span style="--c:${corDe(k * 15 + 1)}">${l}</span>`).join('')}</div>`;
    const grade = `<div class="b-grade ${n === 24 ? 'n24' : 'n15'}">${c.casas.map((x, k) => casa(x, c.marcas, pode, brilho?.has(k))).join('')}</div>`;
    const acoes = E.fase === 'cartelas' ? `<div class="b-acoes"><button class="b claro" data-troca="${i}">Sortear de novo</button>${E.cartelas.length > 1 ? `<button class="b claro" data-tira="${i}">Tirar</button>` : ''}</div>` : '';
    const falta = E.fase === 'jogo' ? E.faltam?.[i] : null, pronta = E.fase === 'jogo' && E.prontas?.includes(i);
    const topo = E.cartelas.length > 1 || falta === 1 || falta === 2 ? `<p>${E.cartelas.length > 1 ? `Cartela ${i + 1}` : ''}${falta === 1 && !pronta ? '<span class="b-quase">Falta 1!</span>' : falta === 2 ? '<span class="b-quase morno">Faltam 2</span>' : ''}</p>` : '';
    return `<article class="b-cartela${pronta ? ' pronta' : ''}">${topo}${cab}${grade}${acoes}${pronta ? `<button class="b-grito" data-grita="${i}">BINGO!</button>` : ''}</article>`;
  }
  function sala() {
    const eu = E.eu, jogam = E.gente;
    return `<div class="b-cod"><p>Código da sala</p><strong aria-label="${E.sala.split('').join(' ')}">${E.sala.split('').map(l => `<span>${l}</span>`).join('')}</strong>
      <button class="b claro" data-do="convidar">Convidar a turma</button>
      <button class="b-qr" data-do="qr" aria-label="Ampliar o QR Code da sala">${qrDaSala(E.sala)}<small>Aponte a câmera e entre na hora</small></button></div>
      <h3>Na sala</h3><ul class="b-lista">${jogam.map(x => `<li class="${x.on ? '' : 'off'}">${avatar((x.id - 1) % 8, x.on ? 'feliz' : 'dorme')}<b>${esc(x.nome)}</b>${x.mestre ? '<small>mestre</small>' : ''}</li>`).join('')}</ul>
      <h3>Antes de começar</h3>
      <p>Números da cartela</p><div class="opcoes" id="b-nums"><button data-v="15" class="${E.nums === 15 ? 'on' : ''}" ${eu.mestre ? '' : 'disabled'}>15 números</button><button data-v="24" class="${E.nums === 24 ? 'on' : ''}" ${eu.mestre ? '' : 'disabled'}>24 números</button></div>
      <p class="dica">${E.nums === 15 ? 'Cartela 3×5 com BINGO, rodada mais breve, pedras de 1 a 75.' : 'Cartela 5×5 com BINGO, rodada mais longa, pedras de 1 a 75.'}</p>
      <p>Mais de uma cartela</p><div class="opcoes"><button data-c="varias" data-v="0" class="${E.varias ? '' : 'on'}" ${eu.mestre ? '' : 'disabled'}>Só uma</button><button data-c="varias" data-v="1" class="${E.varias ? 'on' : ''}" ${eu.mestre ? '' : 'disabled'}>Até 3</button></div>
      <p>O mestre joga?</p><div class="opcoes"><button data-c="mestreJoga" data-v="1" class="${E.mestreJoga ? 'on' : ''}" ${eu.mestre ? '' : 'disabled'}>Sim, também joga</button><button data-c="mestreJoga" data-v="0" class="${E.mestreJoga ? '' : 'on'}" ${eu.mestre ? '' : 'disabled'}>Só sorteia</button></div>
      <p>Prêmio de linha</p><div class="opcoes"><button data-c="premioLinha" data-v="0" class="${E.premioLinha ? '' : 'on'}" ${eu.mestre ? '' : 'disabled'}>Sem linha</button><button data-c="premioLinha" data-v="1" class="${E.premioLinha ? 'on' : ''}" ${eu.mestre ? '' : 'disabled'}>Horizontal ou vertical</button></div>
      <button class="b-sair" data-do="sair">Sair da sala</button>`;
  }
  function mesaMestre() {
    if (!E.mesa) return '';
    return `<h3>Quem passou batido</h3><ul class="b-mesa">${E.mesa.map(p => {
      const f = p.faltas.flat();
      return `<li class="${p.on ? '' : 'off'}"><b>${esc(p.nome)}</b>${f.length ? `<span>Faltou marcar ${f.join(', ')}</span>` : '<span>Em dia</span>'}</li>`;
    }).join('')}</ul>`;
  }
  function jogo() {
    const pode = E.fase === 'jogo' && E.eu.joga && !E.eu.mestre;
    const minhas = E.eu.joga ? E.cartelas.map((c, i) => cartelaHtml(c, i, pode)).join('') : '<p class="dica">Você está só sorteando nesta rodada.</p>';
    const extra = E.fase === 'cartelas' && E.eu.joga && E.varias && E.cartelas.length < 3 ? '<button class="b claro b-largo" data-do="mais">Mais uma cartela</button>' : '';
    const bg = E.bingo, fim = E.fase === 'fim' && bg ? `<div class="b-fim"><p class="b-grande">BINGO!</p><h3>${bg.de === E.eu.id ? 'Você ganhou!' : esc(bg.nome) + ' ganhou'}</h3><p>Com ${bg.pedras} pedras cantadas.${E.linha ? ` A linha foi de ${esc(E.linha.nome)}.` : ''}</p>
      <div class="b-cartela vence">${`<div class="b-bingo" aria-hidden="true">${[...'BINGO'].map((l, k) => `<span style="--c:${corDe(k * 15 + 1)}">${l}</span>`).join('')}</div>`}<div class="b-grade ${E.nums === 24 ? 'n24' : 'n15'}">${bg.casas.map(x => casa(x, bg.marcas, false, false)).join('')}</div></div></div>` : '';
    if (E.fase === 'fim') return fim;
    return `${E.fase !== 'cartelas' ? fila() + (verPainel ? painel() : '') : '<p class="dica">Sorteie a cartela até gostar. O sorteio ainda não começou.</p>'}${fim}${minhas}${extra}${E.eu.mestre ? mesaMestre() : ''}${E.linha && E.fase === 'jogo' ? `<p class="dica">Linha: ${esc(E.linha.nome)}. A rodada segue até o bingo.</p>` : ''}`;
  }
  function pinta() {
    if (!E) return; const corpo = $('b-corpo'), k = E.fase; if (k !== chave) { corpo._h = null; corpo.scrollTop = 0; chave = k; reinicia(corpo, 'entra') }
    bota($('b-topo'), `<div class="b-tit"><strong>${E.fase === 'sala' ? 'Sala' : E.nums + ' números'}</strong><span>${E.gente.filter(x => x.on).length} na sala</span></div><div class="b-gente">${E.gente.map(x => `<span class="${x.on ? '' : 'off'}">${esc(x.nome)}</span>`).join('')}</div>`);
    bota(corpo, E.fase === 'sala' ? sala() : jogo());
    const pe = $('b-pe');
    if (E.fase === 'sala') bota(pe, E.eu.mestre ? '<button class="b" data-do="prepara">Montar as cartelas</button>' : '<p>Esperando o mestre começar.</p>');
    else if (E.fase === 'cartelas') bota(pe, E.eu.mestre ? '<button class="b" data-do="comeca">Começar o sorteio</button>' : '<p>Quando todos tiverem cartela, o mestre começa.</p>');
    else if (E.fase === 'jogo') bota(pe, E.eu.mestre ? `<div class="b-mestre"><button class="b" data-do="sorteia" ${E.restam && !auto ? '' : 'disabled'}>${auto ? 'Sorteando sozinho...' : 'Sortear pedra'}</button><button class="b claro b-auto${auto ? ' on' : ''}" data-do="auto" aria-pressed="${!!auto}">${auto ? 'Pausar' : 'Automático'}</button></div>
      <div class="b-ops"><button data-do="locutor" aria-pressed="${locutor}">${locutor ? 'Locutor falando' : 'Locutor calado'}</button><small>${E.restam} pedras no saco</small></div>` : '<p>Marque a pedra cantada. Fechou a cartela? Grite BINGO!</p>');
    else bota(pe, E.eu.mestre ? '<button class="b" data-do="volta">Nova rodada</button>' : '<p>O mestre começa a próxima rodada.</p>');
    const bola = corpo.querySelector('.b-bola.grande.nova'); if (bola && E.cantadas.length !== vistas) { reinicia(bola, 'nova'); vistas = E.cantadas.length }
  }

  T.mesa.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.do === 'sair') return sai();
    if (t.dataset.do === 'convidar') return convidar();
    if (t.dataset.do === 'qr') return ampliaQR();
    if (t.dataset.do === 'prepara') return manda({ t: 'bingo-prepara' });
    if (t.dataset.do === 'comeca') return manda({ t: 'bingo-comeca' });
    if (t.dataset.do === 'sorteia') { som.tecla(); return manda({ t: 'bingo-sorteia' }) }
    if (t.dataset.do === 'auto') { auto = auto ? 0 : 8; clearInterval(autoT); if (auto) { telaAcesa?.(); manda({ t: 'bingo-sorteia' }); autoT = setInterval(() => { if (!E || E.fase !== 'jogo' || !E.restam) { auto = 0; clearInterval(autoT); return pinta() } manda({ t: 'bingo-sorteia' }) }, auto * 1000) } return pinta() }
    if (t.dataset.do === 'locutor') { locutor = !locutor; gravar('bingo-locutor', locutor); if (!locutor) speechSynthesis?.cancel(); return pinta() }
    if (t.dataset.do === 'painel') { verPainel = !verPainel; return pinta() }
    if (t.dataset.grita != null) { som.pontos(3); return manda({ t: 'bingo-grita', i: +t.dataset.grita }) }
    if (t.dataset.do === 'volta') return manda({ t: 'bingo-volta' });
    if (t.dataset.do === 'mais') return manda({ t: 'bingo-mais' });
    if (t.dataset.troca != null) { som.carta(); return manda({ t: 'bingo-troca', i: +t.dataset.troca }) }
    if (t.dataset.tira != null) return manda({ t: 'bingo-tira', i: +t.dataset.tira });
    if (t.dataset.n && t.classList.contains('b-num')) {
      const art = t.closest('.b-cartela'), i = [...$('b-corpo').querySelectorAll('.b-cartela')].indexOf(art);
      if (!E.cantadas.includes(+t.dataset.n)) { reinicia(t, 'erro'); som.erro(); return }
      som.tecla(); vibra(12); manda({ t: 'bingo-marca', i, n: +t.dataset.n });
    }
  });
  T.prep.addEventListener('click', () => {});
  T.mesa.addEventListener('click', e => {
    const n = e.target.closest('#b-nums [data-v]'); if (n && E?.eu.mestre) return manda({ t: 'bingo-config', nums: +n.dataset.v });
    const c = e.target.closest('[data-c]'); if (c && E?.eu.mestre) manda({ t: 'bingo-config', [c.dataset.c]: c.dataset.v === '1' });
  });

  const linkSala = sala => `${location.protocol === 'https:' && location.hostname.endsWith('vercel.app') ? location.origin : location.protocol === 'http:' && /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? location.origin + location.pathname : SITE}${location.pathname.endsWith('.html') ? '' : '/'}?sala=${sala}#bingo`;
  const qrDaSala = sala => qrFeito[sala] ??= (() => { try { return QR.svg(linkSala(sala), { classe: 'b-qrimg', borda: 2, tinta: '#34111f' }) } catch { return '' } })();
  function ampliaQR() {
    const sala = E.sala, el = document.createElement('div'); el.className = 'b-amplia'; el.innerHTML = `${qrDaSala(sala)}<p>${sala.split('').join(' ')}</p><button class="b claro">Fechar</button>`;
    document.body.appendChild(el); som.acende?.();
    const fecha = () => el.remove(); el.onclick = fecha; el.querySelector('button').onclick = fecha;
  }
  async function convidar() {
    const url = linkSala(E.sala), txt = `Entra no bingo! Código ${E.sala}`;
    try { if (navigator.share) return await navigator.share({ title: 'Bingo', text: txt, url }) } catch (x) { if (x.name === 'AbortError') return }
    try { await navigator.clipboard.writeText(`${txt}: ${url}`); recado('Convite copiado. É só colar na conversa.') } catch { aviso('Convite', `<p>Peça para abrirem <b>${esc(url)}</b></p>`, [['Fechar']]) }
  }

  const conv = (x => /^[A-Z]{4}$/.test(x || '') ? x : '')(new URLSearchParams(location.search).get('sala')?.toUpperCase().replace(/[^A-Z]/g, ''));
  let entrou = false;
  document.addEventListener('tela', e => {
    if (e.detail !== 'bingo') return; $('b-nome').value ||= ler('bingo-nome', '') || (/^Jogador/.test(nomes[0] || '') ? '' : nomes[0] || '');
    if (E) return T.abre();
    T.prep.classList.toggle('convidado', !!conv);
    $('b-criar').hidden = !!conv;
    if (conv && !$('b-cod').value) { $('b-cod').value = conv; $('b-entra').querySelector('button').textContent = 'Entrar na sala' }
    fetch(SERVIDOR.replace(/^ws/, 'http') + '/saude').catch(() => {});
    if (sessao) { diz('Voltando para a sala...'); liga(sessao); return }
    if (conv && location.hash === '#bingo' && !entrou) { entrou = true; const nome = $('b-nome').value.trim();
      if (nome) { gravar('bingo-nome', nome); diz(`Entrando na sala ${conv}...`); som.tecla(); liga({ t: 'bingo-entrar', sala: conv, uid, nome }) }
      else setTimeout(() => $('b-nome').focus(), 120) }
  });
})();
