// Caso da Vez: investigação online. Cada pessoa no seu aparelho, todas na mesma sala
(() => {
  'use strict';
  const SERVIDOR = ler('servidor', '') || 'wss://mesa-pa-drois-salas.onrender.com', SITE = 'https://mesadaturma.vercel.app';
  const CONTAS = ler('contas', '') || 'https://br-hidden-bread-blhdhkq1-contas.compute.c-17.us-east-1.aws.neon.tech';
  // conta: guarda os casos já resolvidos para não repetir a surpresa
  const conta = {
    chave: ler('conta-chave', ''), nome: ler('conta-nome', ''), feitos: ler('conta-feitos', {}),
    entrou() { return !!this.chave },
    grava(j) { this.chave = j.chave || this.chave; this.nome = j.nome; this.feitos = Object.fromEntries((j.casos || []).map(c => [c.caso, c.estado])); gravar('conta-chave', this.chave); gravar('conta-nome', this.nome); gravar('conta-feitos', this.feitos) },
    limpa() { this.chave = ''; this.nome = ''; this.feitos = {}; gravar('conta-chave', ''); gravar('conta-nome', ''); gravar('conta-feitos', {}) },
    async fala(rota, corpo) {
      const r = await fetch(`${CONTAS}/${rota}`, { method: 'POST', headers: this.chave ? { authorization: 'Bearer ' + this.chave } : {}, body: JSON.stringify(corpo || {}) });
      const j = await r.json().catch(() => ({})); if (!r.ok) { if (r.status === 401 && this.chave) this.limpa(); throw new Error(j.erro || 'Não consegui falar com o servidor.') } return j;
    },
    marca(caso, estado, extra) { if (!this.chave) { this.feitos[caso] = estado; gravar('conta-feitos', this.feitos); return } this.feitos[caso] = estado; gravar('conta-feitos', this.feitos); this.fala('caso', { caso, estado, ...extra }).catch(() => {}) }
  };
  const NIVEL = { 'Fácil': 1, 'Médio': 2, 'Difícil': 3 };
  const ICO = {
    policia: '<path d="M24 3l17 6v13c0 12-8 19-17 23C15 41 7 34 7 22V9z"/><path d="M24 13l3.3 7 7.7.8-5.8 5.1 1.7 7.6-6.9-4-6.9 4 1.7-7.6-5.8-5.1 7.7-.8z" class="v"/>',
    pericia: '<circle cx="20" cy="20" r="15"/><circle cx="20" cy="20" r="9.5" class="v"/><path d="M31 27l14 14-5 5-14-14z"/>',
    celular: '<rect x="11" y="2" width="26" height="44" rx="6"/><rect x="15" y="8" width="18" height="29" rx="2" class="v"/>',
    imprensa: '<path d="M4 8h34v32a4 4 0 0 0 6 0V16h-6M4 8v32q0 4 4 4h33"/><path d="M9 14h24v7H9zM9 25h10v13H9zM23 25h10v3H23zM23 32h10v3H23z" class="v"/>',
    financas: '<rect x="3" y="10" width="42" height="28" rx="5"/><circle cx="24" cy="24" r="8" class="v"/><circle cx="10" cy="17" r="2.5" class="v"/><circle cx="38" cy="31" r="2.5" class="v"/>',
    cameras: '<path d="M4 9l32 6-4 17-31-6z"/><path d="M36 18l9 3-2 9-9-3zM14 31h7v8h15v6H14z"/><circle cx="25" cy="22" r="4" class="v"/>',
    testemunhas: '<path d="M4 5h40v28H24L12 44V33H4z"/><path d="M11 13h26v4H11zM11 22h18v4H11z" class="v"/>',
    arquivo: '<path d="M3 9h16l5 6h21v27H3z"/><path d="M9 22h30v4H9z" class="v"/>'
  };
  const ico = a => `<svg viewBox="0 0 48 48" class="k-ico" aria-hidden="true">${ICO[a]}</svg>`;
  const FOTOS_JPG = new Set(["arraia-camera","balsa-camera","circo-rede","arraia-programa","arraia-fichas","balsa-nota","circo-cartaz","circo-testamento","brinde-laudo","brinde-nota","brinde-ficha","sanfona-bilhete","sanfona-recibo","sanfona-ficha","nina-bilhete","nina-cupom","corrida-multa","corrida-folha","corrida-chassi2","apagao-avisos","apagao-recorte","apagao-capa","botija-caderneta","botija-lista","botija-folheto","brinde-jornal","sanfona-jornal1","sanfona-jornal2","nina-jornal","corrida-jornal","apagao-jornal","maresia-jornal","maresia-camara","maresia-terraco","maresia-terno","maresia-lixo","maresia-caixa","maresia-cozinha","maresia-video1","maresia-video2","maresia-video3","brinde-copos","brinde-foto","brinde-camera","sanfona-vitrine","sanfona-botao","sanfona-camera1","sanfona-camera2","nina-show","nina-camera1","nina-camera2","corrida-objetos","corrida-oficina","corrida-guincho","apagao-sala","apagao-escada","apagao-helena","apagao-xadrez","botija-botas","botija-pote","botija-armario","botija-posto","botija-punhal","botija-cafe"]);
  const fotoSrc = nome => `casos/${nome}.${FOTOS_JPG.has(nome) ? 'jpg' : 'webp'}`;
  const T = telaJogo({
    id: 'caso', nome: 'Caso da Vez', cor: '#d9a066',
    regras: ['Cada pessoa entra com o <b>próprio celular</b> na mesma sala, pelo código.', 'Cada uma recebe um <b>cargo</b> e só vê as provas dele: o celular da vítima, os laudos, as câmeras, os jornais...', '<b>Contem o que acharam.</b> Em cada ato, cada pessoa pode pôr duas provas na mesa para todo mundo ver.', 'São dois atos. O segundo traz provas novas.', 'No fim, todos acusam: <b>quem foi, como e por quê</b>. Vale a resposta mais votada.', 'No modo Infiltrado, uma pessoa sabe a verdade e tenta enganar o grupo.'],
    prep: `<div id="k-lupa" aria-hidden="true"><svg viewBox="0 0 220 120"><g class="k-olha"><circle cx="92" cy="54" r="44" fill="#34111f"/><circle cx="92" cy="54" r="34" fill="#fff3d6"/><g class="k-olhos" fill="#34111f"><circle cx="80" cy="50" r="6"/><circle cx="104" cy="50" r="6"/></g><path d="M80 66q12 9 24 0" fill="none" stroke="#34111f" stroke-width="4.5" stroke-linecap="round"/><path d="M121 86l38 32" stroke="#34111f" stroke-width="17" stroke-linecap="round"/></g></svg></div>
      <h2>Um crime. Cada um com uma parte.</h2><p>De 1 a 8 pessoas, cada uma no seu celular. Casos de 20 minutos a 2 horas e meia. Histórias com morte, para maiores de 18.</p>
      <div id="k-conta"></div><p id="k-conv" class="k-convite"></p>
      <label for="k-nome">Seu nome</label><input id="k-nome" maxlength="14" autocomplete="off">
      <button class="b" id="k-criar">Criar uma sala</button><button class="k-sair" id="k-outra" type="button">Prefiro criar uma sala nova</button>
      <form id="k-entra"><label for="k-cod">Já tem um código?</label><div><input id="k-cod" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD"><button class="b claro">Entrar</button></div>
      <label class="k-telao"><input type="checkbox" id="k-telao"><span>Este aparelho é o telão da mesa</span></label></form><p id="k-aviso" role="status"></p>`,
    mesa: '<div id="k-topo"></div><div id="k-corpo"></div><form id="k-nota" hidden><input maxlength="160" autocomplete="off" aria-label="Escrever no mural" placeholder="Escreva uma suspeita..."><button class="b">Fixar</button></form><div id="k-manda"></div><nav id="k-abas" aria-label="Partes da investigação"></nav>'
  });
  document.body.insertAdjacentHTML('beforeend', '<div id="k-visor" role="dialog" aria-modal="true" hidden></div>');
  const visor = $('k-visor');
  let uid = ler('uid', ''); if (!uid) { uid = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''); gravar('uid', uid) }
  let ws, E = null, sessao = null, aba = 'provas', quer = null, tenta = 0, lento, volta, vistas = new Set(), voto = {}, chave = '', mostrouFim = '', abriu = '';
  try { sessao = JSON.parse(sessionStorage.getItem('mpd-sala')) } catch {}
  const guarda = s => { sessao = s; try { s ? sessionStorage.setItem('mpd-sala', JSON.stringify(s)) : sessionStorage.removeItem('mpd-sala') } catch {} };
  const diz = (t = '') => { $('k-aviso').textContent = t };
  const recado = t => { document.querySelector('.k-recado')?.remove(); const d = document.createElement('p'); d.className = 'k-recado'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 3600) };
  const manda = o => { if (ws?.readyState === 1) ws.send(JSON.stringify(o)); else recado('Sem conexão. Tentando voltar...') };
  const g = id => E.gente.find(x => x.id === id), nomeDe = id => id === E.eu.id ? 'Você' : g(id)?.nome || 'Alguém';
  const rosto = (id, h) => avatar((id - 1) % 8, h);

  // ---------- conexão
  function liga(pedido) {
    if (/claude/.test(location.hostname)) return diz('Este jogo é online e só funciona no site: mesadaturma.vercel.app');
    quer = pedido; clearTimeout(volta); if (ws && ws.readyState < 2) { if (ws.readyState === 1) manda(pedido); return }
    ocupa(true); clearTimeout(lento); lento = setTimeout(() => { if (!E) diz('Acordando o servidor. Na primeira vez pode levar até um minuto.') }, 2500);
    const w = ws = new WebSocket(SERVIDOR);
    w.onopen = () => { tenta = 0; w.send(JSON.stringify(quer)) };
    w.onmessage = e => { let m; try { m = JSON.parse(e.data) } catch { return } clearTimeout(lento);
      if (m.t === 'erro') { ocupa(false); if (E) recado(m.msg); else { diz(m.msg); som.erro() } }
      else if (m.t === 'semsala') { guarda(null); if (E) { sai('Essa sala foi encerrada.') } }
      else if (m.t === 'previa') { if (pedida === m.previa.id) mostraPrevia(m.previa) }
      else if (m.t === 'item') { if (abriu === m.id) pintaUnidade(m.item) }
      else if (m.t === 'trava') { const el = document.querySelector(`[data-trava]`); if (!m.ok) { reinicia(el?.closest('.k-lacre, .k-cel-tela'), 'nega'); som.erro(); vibra(60) } else { som.acerto(); vibra([40, 30, 80]) } }
      else if (m.t === 'abriu') { recado(`${m.por} pôs na mesa: ${m.nome}`); som.acende?.() }
      else if (m.t === 'estado') { ocupa(false); diz(); chega(m) } };
    w.onclose = e => { if (w !== ws) return; ws = null; clearTimeout(lento); if (e.code === 4001) return sai('Você abriu a sala em outra aba.');
      if (!quer) return; if (tenta++ > 14) { ocupa(false); return sai('Não consegui falar com o servidor. Tente de novo daqui a pouco.') }
      if (E) $('caso').classList.add('caiu'); volta = setTimeout(() => liga(quer), Math.min(6000, 700 * tenta)) };
  }
  const ocupa = v => { $('k-criar').disabled = v; $('k-entra').querySelector('button').disabled = v };
  function sai(txt) { if (ws?.readyState === 1) ws.send('{"t":"sair"}'); quer = null; clearTimeout(volta); clearTimeout(lento); const w = ws; ws = null; setTimeout(() => w?.close(), 200); E = null; chave = ''; abriu = mostrouFim = ''; guarda(null); vistas.clear(); voto = {}; fechaVisor(); $('caso').classList.remove('caiu', 'telao'); T.fecha(); ocupa(false); diz(txt || '') }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && quer && !ws) { tenta = 0; liga(quer) } });
  const meuNome = () => { const n = $('k-nome').value.trim(); if (!n) { diz('Escreva o seu nome primeiro.'); $('k-nome').focus(); return '' } gravar('caso-nome', n); return n };
  const podeConta = /^(mesadaturma|mesa-pa-drois)[\w-]*\.vercel\.app$/.test(location.hostname) || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  function pintaConta() {
    const n = Object.values(conta.feitos).filter(x => x !== 'andamento').length;
    if (!podeConta) return bota($('k-conta'), `<p class="k-dica">Esta é uma cópia do jogo. Os casos que vocês resolverem ficam guardados só neste aparelho. Para guardar na conta, joguem em <b>mesadaturma.vercel.app</b>.</p>`);
    $('k-conta').innerHTML = conta.entrou()
      ? `<div class="k-eu"><span><b>${esc(conta.nome)}</b><small>${n ? plural(n, 'caso encerrado', 'casos encerrados') : 'nenhum caso encerrado ainda'}</small></span><button class="b claro" data-conta="sair">Sair da conta</button></div>`
      : `<button class="b claro" data-conta="entrar">Entrar na minha conta</button><p class="k-dica">Com conta, os casos que você já resolveu ficam marcados em qualquer aparelho. Sem conta, só neste.</p>`;
    if (conta.nome && !$('k-nome').value) $('k-nome').value = conta.nome.slice(0, 14);
  }
  T.prep.addEventListener('click', e => {
    const q = e.target.closest('[data-conta]')?.dataset.conta; if (!q) return; som.tecla();
    if (q === 'sair') return aviso('Sair da conta?', '<p>Os casos resolvidos continuam guardados. É só entrar de novo.</p>', [['Sair', () => { conta.fala('sair').catch(() => {}); conta.limpa(); pintaConta() }], ['Ficar']]);
    formaConta(false);
  });
  function formaConta(criando) {
    aviso(criando ? 'Criar conta' : 'Entrar na conta', `<label for="c-u">Seu nome</label><input id="c-u" maxlength="14" autocomplete="username" value="${esc($('k-nome').value || conta.nome)}"><label for="c-s">Senha</label><input id="c-s" type="password" autocomplete="${criando ? 'new-password' : 'current-password'}"><p class="k-dica" id="c-erro">${criando ? 'Seis caracteres ou mais. Não use uma senha importante sua.' : 'É só um nome e uma senha. Nada de e-mail.'}</p>`,
      [[criando ? 'Criar conta' : 'Entrar', () => {}], [criando ? 'Já tenho conta' : 'Criar uma conta', () => formaConta(!criando)], ['Agora não']]);
    const b = $('av-b').firstChild, u = $('c-u'), p = $('c-s'), err = t => { $('aviso').hidden = false; $('c-erro').textContent = t; $('c-erro').classList.add('ruim'); som.erro(); b.disabled = false };
    setTimeout(() => (u.value ? p : u).focus(), 60);
    b.onclick = async () => {
      b.disabled = true; try { conta.grava(await conta.fala(criando ? 'criar' : 'entrar', { usuario: u.value, senha: p.value })); $('aviso').hidden = true; pintaConta(); recado(`Olá, ${conta.nome}!`); som.acerto() }
      catch (e) { err(e.message) }
    };
    p.onkeydown = e => { if (e.key === 'Enter') b.click() };
  }
  $('k-criar').onclick = () => { const nome = meuNome(); if (nome) { som.tecla(); liga({ t: 'criar', uid, nome, chave: conta.chave, feitos: conta.feitos }) } };
  $('k-entra').onsubmit = e => { e.preventDefault(); const telao = $('k-telao').checked, sala = $('k-cod').value.trim().toUpperCase(); if (!/^[A-Z]{4}$/.test(sala)) { diz('O código tem 4 letras.'); return $('k-cod').focus() } const nome = telao ? 'Telão' : meuNome(); if (nome) { som.tecla(); liga({ t: 'entrar', sala, uid, nome, telao, chave: conta.chave, feitos: conta.feitos }) } };
  $('k-cod').oninput = e => { e.target.value = e.target.value.toUpperCase().replace(/[^A-Z]/g, '') };
  $('k-outra').onclick = () => { som.tecla(); T.prep.classList.remove('convidado'); $('k-cod').value = ''; $('k-nome').focus() };
  $('k-nome').onkeydown = e => { if (e.key === 'Enter' && T.prep.classList.contains('convidado')) { e.preventDefault(); $('k-entra').requestSubmit() } };

  function chega(m) {
    const antes = E; E = m; $('caso').classList.remove('caiu'); $('caso').classList.toggle('telao', m.eu.telao);
    quer = { t: 'entrar', sala: m.sala, uid, nome: m.eu.nome, telao: m.eu.telao, chave: conta.chave, feitos: conta.feitos }; guarda(quer);
    if ($('caso').hidden) location.hash = 'caso'; if (T.mesa.hidden) T.abre();
    if (m.fase === 'sala' && antes?.fase !== 'sala') { vistas.clear(); voto = {}; abriu = mostrouFim = ''; aba = 'provas'; fechaVisor() }
    if (antes?.fase === 'sala' && m.fase === 'sala' && m.gente.length > antes.gente.length) { som.pontos(1); vibra(15) }
    if (m.fase === 'fim' && antes?.fase !== 'fim') aba = 'fim'; if (m.fase !== 'fim' && aba === 'fim') aba = 'provas';
    if (m.fase !== 'sala' && m.eu.telao && aba === 'provas') aba = 'mesa';
    if (m.fase === 'dossie') {
      if (antes?.fase !== 'dossie') { aba = 'dossie'; vistas.clear(); if (!m.d.fim) conta.marca(m.d.caso, 'andamento'); if (!ler('aberto', '').startsWith?.(m.sala + m.d.caso)) { gravar('aberto', m.sala + m.d.caso); E = m; setTimeout(abertura, 60) } }
      if (!ABAS_D.includes(aba)) aba = 'dossie';
      const c = m.d.chat, a = antes?.d?.chat;
      if (a && c.length > a.length) { const u = c.at(-1); if (u.de === 0) { u.novos ? (som.acerto(), vibra([30, 40, 60])) : som.carta() } else if (u.de !== m.eu.id) som.passa() }
      if (m.d.fim && !antes?.d?.fim) { fechaVisor(); aba = 'fim'; m.d.fim.como === 'resolvido' ? (som.vitoria(), festa()) : som.apaga(); conta.marca(m.d.caso, m.d.fim.como, { estrelas: m.d.fim.estrelas, minutos: m.d.fim.minutos, turma: m.gente.filter(g => !g.telao).map(g => g.nome).join(', '), sala: m.sala }) }
    }
    if (antes?.fase === 'jogo' && m.fase === 'jogo') {
      if (m.ato > antes.ato) { fechaVisor(); som.vitoria(); vibra([60, 40, 120]); aba = m.ato > m.caso.atos && !m.eu.telao ? 'acusar' : m.eu.telao ? 'mesa' : 'provas'; faixaAto() }
      if (m.mesa.length > antes.mesa.length) { const n = m.mesa.at(-1); som.carta(); if (n.de !== m.eu.id && visor.hidden) recado(`${nomeDe(n.de)} pôs uma prova na mesa: ${n.tit}`) }
      if (m.notas.length > antes.notas.length && m.notas.at(-1).de !== m.eu.id) som.passa();
    }
    pinta();
    if (m.fase === 'jogo' && abriu !== m.caso.id + m.sala && !ler('aberto', '').startsWith?.(m.sala + m.caso.id)) { abriu = m.caso.id + m.sala; gravar('aberto', m.sala + m.caso.id); abertura() }
    if (m.fase === 'sala') gravar('aberto', '');
    if (m.fase === 'fim' && mostrouFim !== m.sala + m.caso.id) { mostrouFim = m.sala + m.caso.id; fechaVisor(); m.resultado.certo.quem ? (som.vitoria(), festa()) : som.apaga(); $('k-corpo').scrollTop = 0 }
  }
  function faixaAto() { const f = document.createElement('div'); f.className = 'k-ato'; f.textContent = E.ato > E.caso.atos ? 'Hora de acusar' : `Ato ${E.ato}`; T.mesa.append(f); setTimeout(() => f.remove(), 1900) }

  // ---------- pintura
  const bota = (el, html) => { if (el._h !== html) { const t = el.scrollTop; el.innerHTML = el._h = html; el.scrollTop = t } };
  const cartao = (p, i, extra = '') => `<button class="k-prova ${p.tipo}${extra}" data-p="${p.id}" style="--r:${[-1.4, .9, -.6, 1.5][i % 4]}deg"><span class="k-foto">${p.tipo === 'img' ? `<img src="${fotoSrc(p.img)}" alt="" loading="lazy" width="960" height="720">` : p.tipo === 'audio' ? ondas(p.id) : p.tipo === 'chat' ? `<i class="ba">${esc(p.msgs[0][1])}</i><i class="bb">${esc(p.msgs[1][1])}</i>` : `<em>${esc(p.txt)}</em>`}</span><b>${esc(p.tit)}</b><small>${ico(p.area)}${esc(p.areaNome)}</small></button>`;
  const ondas = s => { let h = 7; for (const c of s) h = h * 31 + c.charCodeAt() >>> 0; return `<svg class="k-ondas" viewBox="0 0 120 40" preserveAspectRatio="xMinYMid" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => { h = h * 1103515245 + 12345 >>> 0; const a = 5 + (h >>> 16) % 30; return `<rect x="${i * 5}" y="${20 - a / 2}" width="3" height="${a}" rx="1.5"/>` }).join('')}</svg>` };
  function pinta() {
    if (!E) return; const { eu, fase } = E, corpo = $('k-corpo'), k = fase + aba; if (k !== chave) { corpo._h = null; corpo.scrollTop = 0; chave = k; reinicia(corpo, 'entra') }
    const forma = $('k-nota'); forma.hidden = !(fase === 'jogo' && aba === 'mesa' && !eu.telao);
    if (fase === 'sala') { bota($('k-topo'), ''); bota($('k-abas'), ''); bota(corpo, sala()) }
    else if (fase === 'dossie') return pintaDossie();
    else {
      const fora = E.gente.some(x => !x.on && x.areas.length);
      bota($('k-topo'), `<div class="k-tit"><strong>${esc(E.caso.titulo)}</strong><span>${fase === 'fim' ? 'Caso encerrado' : E.ato > E.caso.atos ? 'Acusação' : `Ato ${E.ato} de ${E.caso.atos}`}</span></div><div class="k-gente">${E.gente.filter(x => !x.telao).map(x => `<button data-g="${x.id}" class="${x.on ? '' : 'off'}${x.votou ? ' votou' : ''}" aria-label="${esc(x.nome)}, ${esc(x.areas.map(a => E.areas[a]).join(' e '))}${x.on ? '' : ', fora do ar'}">${rosto(x.id, x.on ? 'feliz' : 'dorme')}<span>${esc(x.nome)}</span></button>`).join('')}</div>`);
      const novas = E.provas.filter(p => !vistas.has(p.id)).length, itens = eu.telao ? [['mesa', 'Mesa'], ['suspeitos', 'Suspeitos']] : fase === 'fim' ? [['fim', 'A verdade'], ['provas', 'Minhas provas'], ['mesa', 'Mesa']] : [['provas', 'Provas', novas], ['mesa', 'Mesa', E.mesa.filter(p => !vistas.has(p.id)).length], ['suspeitos', 'Suspeitos'], ['acusar', 'Acusar']];
      bota($('k-abas'), fase === 'fim' && eu.telao ? '' : itens.map(([a, t, n]) => `<button data-a="${a}" class="${a === aba ? 'on' : ''}" ${a === aba ? 'aria-current="true"' : ''}>${t}${n ? `<i>${n}</i>` : ''}</button>`).join(''));
      bota(corpo, { provas, mesa, suspeitos, acusar, fim }[aba]() + (fora && eu.mestre && fase === 'jogo' ? '<button class="b claro k-largo" data-do="repartir">Alguém saiu? Passar as provas dessa pessoa para quem ficou</button>' : ''));
      forma.hidden = !(fase === 'jogo' && aba === 'mesa' && !eu.telao);
    }
    const votos = E.gente.filter(x => x.votou).length, total = E.gente.filter(x => !x.telao && x.on).length;
    bota($('k-manda'), fase === 'sala' ? eu.mestre ? '<button class="b" data-do="comecar">Começar a investigação</button>' : `<p>${eu.telao ? 'Este aparelho vai mostrar a mesa.' : 'Esperando quem criou a sala começar.'}</p>`
      : fase === 'fim' ? eu.mestre ? '<button class="b" data-do="voltar">Escolher outro caso</button>' : ''
      : !eu.mestre ? '' : E.ato < E.caso.atos ? '<button class="b" data-do="ato">Abrir o ato 2</button>' : E.ato === E.caso.atos ? '<button class="b" data-do="ato">Ir para a acusação</button>' : `<button class="b" data-do="encerrar" ${votos ? '' : 'disabled'}>Revelar a verdade (${votos} de ${total})</button>`);
  }
  function sala() {
    const { eu } = E, jogam = E.gente.filter(x => !x.telao), tel = E.gente.filter(x => x.telao).length;
    const trav = E.trancados || {};
    return `<div class="k-cod"><p>Código da sala</p><strong aria-label="${E.sala.split('').join(' ')}">${E.sala.split('').map(l => `<span>${l}</span>`).join('')}</strong><button class="b claro" data-do="convidar">Convidar a turma</button>
    <button class="k-qr" data-do="qr" aria-label="Ampliar o QR Code da sala">${qrDaSala(E.sala)}<small>Aponte a câmera e entre na hora</small></button></div>
    <h3>Na sala</h3><ul class="k-lista">${jogam.map(x => `<li class="${x.on ? '' : 'off'}">${rosto(x.id, x.on ? 'feliz' : 'dorme')}<b>${esc(x.nome)}</b>${x.mestre ? '<small>comanda</small>' : ''}</li>`).join('')}${tel ? `<li class="tel"><b>Telão ligado</b></li>` : ''}</ul>${jogam.length < 2 ? '<p class="k-dica">Dá para investigar sozinho, mas o bom é com 3 pessoas ou mais.</p>' : ''}
    ${[['Para uma noite', false, 'Uma sessão curta, com as provas repartidas pela turma.'], ['Para uma tarde inteira', true, 'Dossiê completo, celular para vasculhar e a central julgando a teoria de vocês.']].map(([tit, longo, sub]) => {
      const l = E.casos.filter(c => !!c.longo === longo); if (!l.length) return '';
      return `<h3>${tit}<small>${sub}</small></h3><div class="k-casos">${l.map((c, n) => { const q = trav[c.id]; return `<div class="k-caso"><button data-c="${c.id}" class="${c.id === E.caso ? 'on' : ''}${q ? ' trancado' : ''}" aria-pressed="${c.id === E.caso}" ${eu.mestre && !q ? '' : 'disabled'}><b><i class="k-n">${n + 1}</i>${esc(c.titulo)}${q ? `<svg viewBox="0 0 48 48" class="k-cad" aria-label="já resolvido">${ICO2.fechado}</svg>` : ''}</b><small class="k-meta"><i>${esc(c.nivel)}</i><i>${esc(c.tempo)}</i></small><p>${q ? `${esc(q.join(' e '))} já ${q.length > 1 ? 'sabem' : 'sabe'} como esse caso termina.` : esc(c.resumo)}</p></button><button class="k-previa" data-pv="${c.id}"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 8l26 16-26 16z"/></svg>Ouvir a chamada</button></div>` }).join('')}</div>` }).join('')}
    <h3>O jeito de jogar</h3>${E.longo
      ? `<div class="k-modos"><button data-x="aberto" class="${E.acesso === 'aberto' ? 'on' : ''}" aria-pressed="${E.acesso === 'aberto'}" ${eu.mestre ? '' : 'disabled'}><b>Tudo à mostra</b><p>Todo mundo lê todas as provas.</p></button><button data-x="dividido" class="${E.acesso === 'dividido' ? 'on' : ''}" aria-pressed="${E.acesso === 'dividido'}" ${eu.mestre ? '' : 'disabled'}><b>Cada um com a sua</b><p>As provas são repartidas. Para mostrar, tem que contar.</p></button></div>`
      : `<div class="k-modos"><button data-m="juntos" class="${E.modo === 'juntos' ? 'on' : ''}" aria-pressed="${E.modo === 'juntos'}" ${eu.mestre ? '' : 'disabled'}><b>Todos juntos</b><p>A turma inteira contra o mistério.</p></button><button data-m="infiltrado" class="${E.modo === 'infiltrado' ? 'on' : ''}" aria-pressed="${E.modo === 'infiltrado'}" ${eu.mestre ? '' : 'disabled'}><b>Infiltrado</b><p>Alguém da sala protege o culpado. De 4 pessoas para cima.</p></button></div>`}<button class="k-sair" data-do="sair">Sair da sala</button>`;
  }
  // crachá: o que esta pessoa cuida. Até três áreas viram etiquetas; mais que isso, uma frase
  function cracha(a) {
    if (!a?.length) return '';
    return `<div class="k-cracha">${a.length > 3
      ? '<p>Todas as áreas do caso são suas.</p>'
      : `<p>${a.length > 1 ? 'Suas áreas' : 'Sua área'}</p><ul class="k-chips">${a.map(x => `<li>${ico(x)}${esc(E.areas[x])}</li>`).join('')}</ul>`}</div>`;
  }
  function provas() {
    const f = E.eu, n = E.mesa.map(m => m.id);
    return (E.segredo ? `<button class="segredo mini k-seg" id="k-seg"></button>` : '') + (E.provas.length ? cracha(g(f.id).areas) + `<div class="k-grade">${[...E.provas].sort((x, y) => y.ato - x.ato).map((p, i) => cartao(p, i, (vistas.has(p.id) ? '' : ' nova') + (n.includes(p.id) ? ' posta' : ''))).join('')}</div>` : '<p class="k-dica">Você ficou sem provas próprias desta vez. Olhe a mesa e faça as perguntas certas.</p>') + (E.fase === 'jogo' && E.provas.length ? '<p class="k-dica">Só você vê estas provas. Leia, conte aos outros e escolha as que merecem ir para a mesa.</p>' : '');
  }
  function mesa() {
    return `<button class="k-abre" data-do="abertura"><b>Como tudo começou</b><span>Ler e ouvir de novo</span></button>` + (E.mesa.length ? `<div class="k-grade">${E.mesa.map((p, i) => cartao(p, i)).join('')}</div>` : '<p class="k-dica">A mesa está vazia. Abra uma prova sua e toque em Pôr na mesa.</p>')
      + `<h3>Mural da turma</h3>` + (E.notas.length ? `<ul class="k-notas">${E.notas.map((n, i) => `<li style="--c:${CORES8[(n.de - 1) % 8]};--r:${[-1.2, .8, -.5, 1.3][i % 4]}deg"><p>${esc(n.txt)}</p><small>${esc(nomeDe(n.de))}</small></li>`).join('')}</ul>` : '<p class="k-dica">Fixe aqui horários, álibis e suspeitas.</p>');
  }
  // retrato: silhueta própria de cada suspeito
  // retrato: foto do personagem quando o caso tem; senão, a silhueta desenhada
  const caso_id = () => E?.caso?.id || E?.d?.caso || '';
  const COM_FOTO = new Set(['arraia','balsa','circo','brinde', 'sanfona', 'nina', 'corrida', 'apagao', 'botija', 'maresia']);
  const retrato = i => COM_FOTO.has(caso_id()) ? `<img class="k-ret foto" src="casos/ret-${caso_id()}-${i}.jpg" alt="" width="360" height="360" loading="lazy">` : retratoDesenho(i);
  const retratoDesenho = i => { const c = CORES8[(i * 3 + 1) % 8], cab = ['<path d="M20 40Q14 8 40 8t20 32q6 20 0 30h-8V36q-12 6-24-4v38h-8q-6-10 0-30z"/>', '<path d="M22 32Q18 10 40 10t18 22q-4-8-10-10-14 6-20 2-4 2-6 8z"/>', '<circle cx="40" cy="7" r="8"/><path d="M21 34Q18 11 40 11t19 23q-8-14-19-14T21 34z"/>', '<path d="M22 34q-4-10 2-14l4 10zM58 34q4-10-2-14l-4 10z"/>', '<path d="M18 50Q8 10 40 8t22 42q4 8-2 12-4-24-8-32-12 2-22-2-6 10-8 34-6-4-4-12z"/>', '<path d="M14 24h52l-9-5Q56 6 40 6T23 19z"/>'][(E.caso?.suspeitos || E.d?.pessoas || [])[i]?.[3] ?? i % 6]; return `<svg viewBox="0 0 80 84" class="k-ret" aria-hidden="true"><rect width="80" height="84" fill="${c}"/><path d="M8 84q2-24 32-24t32 24z" fill="#34111f"/><circle cx="40" cy="36" r="19" fill="#fff3d6"/><g fill="#34111f">${cab}<circle cx="33" cy="37" r="2.6"/><circle cx="47" cy="37" r="2.6"/><path d="M35 46h10v2.400H35z"/></g></svg>` };
  const riscos = () => ler('riscos-' + E.sala + (E.caso?.id || E.d?.caso || ''), []);
  function suspeitos() { const r = riscos(); return `<ul class="k-sus">${E.caso.suspeitos.map(([n, i, t], k) => `<li class="${r.includes(k) ? 'fora' : ''}"><button data-s="${k}" aria-pressed="${r.includes(k)}">${retrato(k)}<span><b>${esc(n)}, ${i}</b><em>${esc(t)}</em></span></button></li>`).join('')}</ul><p class="k-dica">Toque para riscar quem você já descartou. Só você vê os riscos.</p>` }
  function acusar() {
    if (E.ato <= E.caso.atos) return `<div class="k-vazio"><svg viewBox="0 0 120 90" aria-hidden="true"><path d="M20 78h80v10H20z"/><path d="M34 62h52v12H34z"/><g class="k-martelo"><path d="M30 12h44v26H30z"/><path d="M72 21h42v8H72z"/></g></svg><p>A acusação abre depois do ato ${E.caso.atos}. Até lá, juntem as provas.</p></div>`;
    const v = E.voto && !voto.muda ? { ...E.voto } : voto; const op = (k, t, l) => `<fieldset><legend>${t}</legend>${l.map((x, i) => `<button type="button" data-v="${k}" data-i="${i}" class="${v[k] === i ? 'on' : ''}" aria-pressed="${v[k] === i}">${k === 'quem' ? retrato(i) : ''}<span>${esc(x)}</span></button>`).join('')}</fieldset>`;
    return `<div class="k-acusa">${op('quem', 'Quem matou?', E.caso.suspeitos.map(s => s[0]))}${op('como', 'Como?', E.caso.como)}${op('porque', 'Por quê?', E.caso.porque)}<button class="b k-largo" data-do="acusar" ${E.voto && !voto.muda || ['quem', 'como', 'porque'].some(k => v[k] == null) ? 'disabled' : ''}>${E.voto && !voto.muda ? 'Acusação registrada' : 'Assinar a acusação'}</button><p class="k-dica">${E.voto ? 'Dá para mudar até a verdade ser revelada.' : 'Vale a resposta mais votada pela turma.'}</p></div>`;
  }
  function fim() {
    const { r, certo, pontos, minutos } = E.resultado, c = E.caso, s = E.solucao, inf = E.infiltrado, linha = (k, t, a, b) => `<li class="${certo[k] ? 'sim' : 'nao'}"><small>${t}</small><b>${esc(b)}</b>${certo[k] ? '' : `<em>A turma disse: ${esc(a)}</em>`}</li>`;
    const frase = certo.quem ? pontos === 100 ? 'Caso resolvido por inteiro!' : 'Pegaram a pessoa certa!' : 'O crime ficou sem solução.';
    return `<div class="k-fim"><div class="k-culpa">${retrato(s.quem)}<span class="k-carimbo">Culpa confirmada</span></div><h2>${frase}</h2><p class="k-pontos"><b>${pontos}</b> de 100 pontos em ${minutos} min</p><ul class="k-verd">${linha('quem', 'Quem', c.suspeitos[r.quem][0], c.suspeitos[s.quem][0])}${linha('como', 'Como', c.como[r.como], c.como[s.como])}${linha('porque', 'Por quê', c.porque[r.porque], c.porque[s.porque])}</ul>
    ${inf ? `<p class="k-inf">${rosto(inf)}<span><b>${esc(nomeDe(inf))}</b> ${certo.quem ? 'protegia o culpado, mas não adiantou.' : 'protegia o culpado e venceu.'}</span></p>` : ''}<p class="k-hist">${esc(E.final)}</p><h3>O voto de cada um</h3><ul class="k-lista">${Object.entries(E.votos).map(([id, v]) => `<li>${rosto(+id, v.quem === s.quem ? 'feliz' : 'susto')}<b>${esc(nomeDe(+id))}</b><small>${esc(c.suspeitos[v.quem][0])}</small></li>`).join('')}</ul></div>`;
  }


  // ================= casos longos
  const ABAS_D = ['dossie', 'celular', 'central', 'quadro', 'fim'];
  const ICO2 = {
    doc: '<path d="M10 4h20l12 12v28H10z"/><path d="M30 4v12h12" class="v"/><path d="M17 26h20v3H17zM17 33h14v3H17z" class="v"/>',
    foto: '<rect x="4" y="10" width="40" height="30" rx="4"/><circle cx="24" cy="25" r="9" class="v"/><rect x="18" y="5" width="12" height="7" rx="2"/>',
    audio: '<path d="M26 6L14 16H6v16h8l12 10z"/><path d="M32 16q6 8 0 16M38 10q11 14 0 28" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    chat: '<path d="M4 6h40v28H22L10 44V34H4z"/><path d="M11 14h26v4H11zM11 23h17v4H11z" class="v"/>',
    fechado: '<rect x="9" y="21" width="30" height="23" rx="4"/><path d="M15 21v-6a9 9 0 0 1 18 0v6" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="24" cy="31" r="3.5" class="v"/>'
  };
  const ico2 = t => `<svg viewBox="0 0 48 48" class="k-ico" aria-hidden="true">${ICO2[t] || ICO2.doc}</svg>`;
  const D = () => E.d, meuD = u => !u.dono || u.posso;
  // marcador de quem cuida da prova
  const selo = u => !E.d || E.d.modo !== 'dividido' || !u.dono ? '' : u.posso && !u.aberto && u.dono === E.eu.id ? '<i class="k-meu">sua</i>' : u.aberto ? '<i class="k-meu aberta">na mesa</i>' : `<i class="k-dono" style="--c:${CORES8[(u.dono - 1) % 8]}">${esc(nomeDe(u.dono))}</i>`;
  function pintaDossie() {
    const d = D(), corpo = $('k-corpo'), k = 'd' + aba; if (k !== chave) { corpo._h = null; corpo.scrollTop = 0; chave = k; reinicia(corpo, 'entra') }
    bota($('k-topo'), `<div class="k-tit"><strong>${esc(d.titulo)}</strong><span>${d.fim ? 'encerrado' : d.minutos < 2 ? 'começando' : plural(d.minutos, 'minuto', 'minutos')}</span></div><div class="k-gente">${E.gente.filter(x => !x.telao).map(x => `<button data-g="${x.id}" class="${x.on ? '' : 'off'}">${rosto(x.id, x.on ? 'feliz' : 'dorme')}<span>${esc(x.nome)}</span></button>`).join('')}</div>`);
    const feitas = d.perguntas.filter(p => p.ok).length, itens = d.fim ? [['fim', 'A verdade'], ['dossie', 'Dossiê'], ['central', 'Central']]
      : [['dossie', 'Dossiê'], ...(d.aparelhos.length ? [['celular', d.aparelhos.length > 1 ? 'Aparelhos' : 'Celular']] : []), ['central', 'Central', d.pensando ? 0 : 0], ['quadro', 'Quadro', feitas]];
    bota($('k-abas'), itens.map(([a, t, n]) => `<button data-a="${a}" class="${a === aba ? 'on' : ''}" ${a === aba ? 'aria-current="true"' : ''}>${t}${n ? `<i>${n}</i>` : ''}</button>`).join(''));
    bota(corpo, { dossie: envelopes, celular: aparelhos, central: () => '', quadro, fim: fimDossie }[aba]());
    $('k-nota').hidden = true;
    const acaoCaso = d.fim
      ? (E.eu.mestre ? '<button class="b" data-do="voltar">Escolher outro caso</button>' : '')
      : aba === 'central' || !E.eu.mestre ? '' : '<button class="b claro k-largo" data-do="revelar">Desistir e ver a verdade</button>';
    bota($('k-manda'), acaoCaso + '<button class="b claro k-largo" data-do="sair">Cancelar e sair da sala</button>');
    if (aba === 'central') central(); else { $('caso').classList.remove('central'); document.getElementById('k-fala')?.remove() }
  }
  const capa = x => x.t === 'fechado' ? `<span class="k-foto fechada">${ico2('fechado')}</span>` : x.t === 'foto' && x.img ? `<span class="k-foto"><img src="${fotoSrc(x.img)}" alt="" loading="lazy" width="960" height="720"></span>` : `<span class="k-foto ${x.t}">${x.t === 'audio' ? ondas(x.id) : `<em>${esc(x.ini || '')}</em>`}</span>`;
  const carta2 = (x, i) => `<button class="k-prova ${x.t}${vistas.has(x.id) || !meuD(x) ? '' : ' nova'}${meuD(x) ? '' : ' alheia'}" data-un="${x.id}" style="--r:${[-1.3, .8, -.6, 1.4][i % 4]}deg">${capa(x)}<b>${esc(x.tit)}</b><small>${ico2(x.t)}${x.t === 'fechado' ? 'com outra pessoa' : x.papel ? esc(x.papel) : x.t === 'audio' ? 'áudio' : x.t === 'chat' ? 'conversa' : x.t === 'foto' ? 'foto' : 'documento'}</small>${selo(x)}</button>`;
  function envelopes() {
    const d = D();
    return `<button class="k-abre" data-do="abertura"><b>O caso</b><span>Ler e ouvir de novo</span></button>` + d.envelopes.map(e => e.trava
      ? `<div class="k-lacre"><h3>${ico2('fechado')}${esc(e.tit)}</h3><p>${esc(e.sub)}</p><form data-trava="${e.id}"><label for="t-${e.id}">${esc(e.trava.perg)}</label><div><input id="t-${e.id}" ${e.trava.num ? `inputmode="numeric" maxlength="${e.trava.num}"` : 'maxlength="30"'} autocomplete="off"><button class="b">Abrir</button></div>${e.trava.erros ? `<p class="k-erro">${plural(e.trava.erros, 'tentativa errada', 'tentativas erradas')}${e.trava.dica ? '. ' + esc(e.trava.dica) : ''}</p>` : ''}</form></div>`
      : `<h3>${esc(e.tit)}<small>${esc(e.sub)}</small></h3><div class="k-grade">${e.itens.map(carta2).join('')}</div>`).join('');
  }
  function aparelhos() {
    return D().aparelhos.map(a => a.trava
      ? `<div class="k-cel-tela ${a.fundo}"><div class="k-lock"><b>${esc(a.nome)}</b><form data-trava="${a.id}"><label for="t-${a.id}">${esc(a.trava.perg)}</label><div><input id="t-${a.id}" ${a.trava.num ? `inputmode="numeric" maxlength="${a.trava.num}"` : 'maxlength="30"'} autocomplete="off"><button class="b">Abrir</button></div>${a.trava.erros ? `<p class="k-erro">${plural(a.trava.erros, 'tentativa errada', 'tentativas erradas')}${a.trava.dica ? '. ' + esc(a.trava.dica) : ''}</p>` : ''}</form></div></div>`
      : `<div class="k-cel-tela ${a.fundo} aberto"><div class="k-hora"><b>${esc(a.hora)}</b><span>${esc(a.data)}</span></div><div class="k-apps">${a.apps.map(p => `<button data-un="${p.id}" class="${meuD(p) ? '' : 'alheia'}"><i class="${p.tipo}">${icoApp(p.tipo)}</i><span>${esc(p.nome)}</span>${p.n ? `<em>${p.n}</em>` : ''}${selo(p)}</button>`).join('')}</div><p class="k-nome-cel">${esc(a.nome)}</p></div>`).join('');
  }
  // ícones dos aplicativos, desenhados: nada de emoji
  const APPD = {
    conversas: 'M6 8h36v24H20L10 42V32H6z',
    fotos: 'M6 10h36v28H6zm4 4v20h28V14zm2 18l7-8 5 5 6-7 8 10zm3-9a3 3 0 1 1 0-6 3 3 0 0 1 0 6z',
    ligacoes: 'M15 6l7 9-5 5q4 8 11 12l5-5 9 7-5 8q-14-1-23-10T7 11z',
    notas: 'M10 5h22l8 8v30H10zM31 5v9h9|M17 22h16v3H17zM17 30h11v3H17z',
    banco: 'M5 10h38v28H5zm4 4v4h30v-4z|M9 27h12v5H9zM30 27h9v3h-9z',
    corridas: 'M10 23l4-11h20l4 11v13h-7v-4H17v4h-7zm7-9l-2 7h18l-2-7z|M17 29a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5zM31 29a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z',
    casa: 'M24 5L6 20h5v21h10V29h6v12h10V20h5z',
    arquivos: 'M5 10h14l4 5h20v26H5z',
    email: 'M5 11h38v26H5z|M7 14l17 12 17-12v3L24 30 7 17z',
    mapa: 'M24 4c-7 0-12 5-12 12 0 9 12 26 12 26s12-17 12-26c0-7-5-12-12-12z|M24 21a5 5 0 1 1 0-10 5 5 0 0 1 0 10z',
    trilha: 'M24 4c-7 0-12 5-12 12 0 9 12 26 12 26s12-17 12-26c0-7-5-12-12-12z|M24 21a5 5 0 1 1 0-10 5 5 0 0 1 0 10z'
  };
  const icoApp = t => { const d = (APPD[t] || APPD.arquivos).split('|'); return `<svg viewBox="0 0 48 48" aria-hidden="true"><path fill-rule="evenodd" d="${d[0]}"/>${d[1] ? `<path d="${d[1]}" class="v"/>` : ''}</svg>` };
  function quadro() {
    const d = D();
    return `<h3>O que a central já aceitou</h3><ul class="k-check">${d.perguntas.map(p => `<li class="${p.ok ? 'ok' : ''}"><i>${p.ok ? '✓' : ''}</i><span>${esc(p.txt)}</span></li>`).join('')}</ul>
    <h3>Quem é quem</h3><ul class="k-sus">${d.pessoas.map(([n, i, t], k) => { const r = riscos(); return `<li class="${r.includes(k) ? 'fora' : ''}"><button data-s="${k}" aria-pressed="${r.includes(k)}">${retrato(k)}<span><b>${esc(n)}, ${i}</b><em>${esc(t)}</em></span></button></li>` }).join('')}</ul><p class="k-dica">Toque para riscar quem você descartou. Só você vê.</p>
    <h3>Mural</h3>${E.notas?.length ? `<ul class="k-notas">${E.notas.map((n, i) => `<li style="--c:${CORES8[(n.de - 1) % 8]};--r:${[-1.2, .8, -.5, 1.3][i % 4]}deg"><p>${esc(n.txt)}</p><small>${esc(nomeDe(n.de))}</small></li>`).join('')}</ul>` : '<p class="k-dica">Nada fixado ainda. Escreva na Central com "nota:" para guardar aqui.</p>'}`;
  }
  function fimDossie() {
    const d = D(), f = d.fim, est = n => '★'.repeat(n) + '☆'.repeat(5 - n);
    return `<div class="k-fim"><div class="k-culpa">${retrato(f.culpa || 0)}<span class="k-carimbo">${f.como === 'resolvido' ? 'Caso encerrado' : 'Arquivado'}</span></div>
    <h2>${f.como === 'resolvido' ? 'Vocês fecharam o caso!' : 'A verdade, enfim'}</h2>
    <p class="k-pontos">${f.como === 'resolvido' ? `<b class="k-estrela">${est(f.estrelas)}</b><br>` : ''}${plural(f.minutos, 'minuto', 'minutos')} de investigação</p>
    <ul class="k-verd">${f.certos.map((c, i) => `<li class="${d.perguntas[i].ok ? 'sim' : 'nao'}"><small>${esc(d.perguntas[i].txt)}</small><b>${esc(c)}</b></li>`).join('')}</ul>
    ${f.img ? `<div class="k-img" style="margin-top:16px"><img src="${fotoSrc(f.img)}" alt="" width="960" height="720"></div>` : ''}
    ${f.som ? player(f.som[0], f.som[1]) + lerTxt(f.som[2]) : ''}
    <p class="k-hist">${esc(f.txt)}</p><button class="k-sair" data-do="sair">Sair da sala</button></div>`;
  }
  // conversa com a central
  function central() {
    const d = D(); $('caso').classList.add('central');
    const html = `<div class="k-conv">${d.chat.map(m => `<div class="k-msg2 ${m.de === 0 ? 'cen' : m.de === E.eu.id ? 'eu' : ''}">${m.de === 0 ? '<b>Central</b>' : m.nome ? `<b>${esc(m.nome)}</b>` : ''}<p>${esc(m.txt)}</p></div>`).join('')}${d.pensando ? '<div class="k-msg2 cen pensa"><b>Central</b><p><i></i><i></i><i></i></p></div>' : ''}</div>`;
    const c = $('k-corpo'), antes = c.scrollHeight - c.scrollTop - c.clientHeight; bota(c, html); if (antes < 90) c.scrollTop = 1e6;
    if (!document.getElementById('k-fala')) {
      const f = document.createElement('form'); f.id = 'k-fala'; f.innerHTML = `<textarea rows="1" maxlength="3000" placeholder="Conte a teoria completa..." aria-label="Escrever para a central"></textarea><button class="b" aria-label="Enviar">▲</button><button type="button" class="b claro" data-do="ajuda">Ajuda</button>`;
      T.mesa.insertBefore(f, $('k-manda'));
      const a = f.firstChild, cresce = () => { a.style.height = 'auto'; a.style.height = Math.min(150, a.scrollHeight) + 'px' };
      a.oninput = cresce; a.onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); f.requestSubmit() } };
      f.onsubmit = e => { e.preventDefault(); const txt = a.value.trim(); if (!txt || D().pensando) return; if (/^nota:/i.test(txt)) { manda({ t: 'nota', txt: txt.slice(5).trim() }); recado('Fixado no quadro.') } else manda({ t: 'teoria', txt }); a.value = ''; cresce(); som.carta() };
    }
    document.getElementById('k-fala').querySelector('button').disabled = !!d.pensando || !!d.fim;
  }
  // ---------- visor de provas
  let tocador = null; const para = () => { tocador?.pause(); tocador = null };
  const player = (arq, quem) => `<div class="k-player" data-som="${arq}"><button aria-label="Ouvir ${esc(quem)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="tocar" d="M6 3l15 9-15 9z"/><path class="parar" d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg></button><div><b>${esc(quem)}</b>${ondas(arq)}</div><output>0:00</output></div>`;
  const lerTxt = f => `<details><summary>Ler o que foi dito</summary><p>${esc(f)}</p></details>`;
  const seg = s => `${s / 60 | 0}:${String(Math.round(s % 60)).padStart(2, '0')}`;
  function abreVisor(html, cls = '') { para(); document.querySelector('.k-recado')?.remove(); visor.innerHTML = `<div class="k-folha ${cls}"><button class="ico k-x" aria-label="Fechar">×</button>${html}</div>`; visor.hidden = false; visor.querySelector('.k-x').focus({ preventScroll: true }) }
  function fechaVisor() { para(); visor.hidden = true; visor.innerHTML = '' }
  function abreProva(id) {
    const p = [...E.provas, ...E.mesa].find(x => x.id === id); if (!p) return; vistas.add(id); som.carta();
    const minha = E.provas.some(x => x.id === id), na = E.mesa.some(x => x.id === id), txt = t => esc(t).replace(/\n/g, '<br>');
    abreVisor(`<p class="k-de">${ico(p.area)}${esc(p.areaNome)}</p><h2>${esc(p.tit)}</h2>${{
      img: () => `<div class="k-img"><img src="${fotoSrc(p.img)}" alt="${esc(p.tit)}" width="960" height="720"></div><p class="k-obs">${txt(p.txt)}</p>`,
      texto: () => `<div class="k-doc"><p>${txt(p.txt)}</p></div>`,
      audio: () => `${player(p.audio, p.quem)}${lerTxt(p.fala)}<p class="k-obs">${txt(p.txt)}</p>`,
      chat: () => `<div class="k-cel"><header>${esc(p.contato)}</header>${p.msgs.map(([d, t, h, a]) => `<div class="k-msg${d === 'Eu' ? ' eu' : ''}">${d === 'Eu' || p.contato.startsWith(d) ? '' : `<b>${esc(d)}</b>`}${a ? player(a, 'Áudio') + lerTxt(t) : `<p>${esc(t)}</p>`}<small>${esc(h)}</small></div>`).join('')}</div>`
    }[p.tipo]()}${minha && E.fase === 'jogo' ? `<button class="b k-largo" data-por="${id}" ${na || !E.eu.uso ? 'disabled' : ''}>${na ? 'Já está na mesa' : E.eu.uso ? `Pôr na mesa (${E.eu.uso === 1 ? 'resta 1' : `restam ${E.eu.uso}`})` : 'Suas provas deste ato já foram para a mesa'}</button>` : ''}`, 'v-' + p.tipo); pinta();
  }
  let voltaPara = '';
  function abreUnidade(id) {
    if (!E.d) return; const d = D(), u = [...d.envelopes.flatMap(e => e.itens || []), ...d.aparelhos.flatMap(a => a.apps || [])].find(x => x.id === id);
    if (u?.t === 'fechado') return recado(`Essa parte está com ${nomeDe(u.dono)}. Peça para mostrar.`);
    if (u && !meuD(u)) return recado(`Quem cuida disso é ${nomeDe(u.dono)}. Peça para mostrar na mesa.`);
    vistas.add(id); som.carta(); abriu = id; abreVisor('<p class="k-de">Abrindo...</p>', 'v-' + (u?.t || 'doc')); manda({ t: 'ler', id });
  }
  const txtl = t => esc(t).replace(/\n/g, '<br>');
  function pintaUnidade(u) {
    if (!u) return fechaVisor();
    const mostrar = E.d?.modo === 'dividido' && u.dono === E.eu.id && !u.aberto ? `<button class="b k-largo" data-mostra="${u.id}">Mostrar isto para a turma</button>` : '';
    const corpo = {
      doc: () => `<div class="k-doc k-papel ${u.papelCls || ''}">${u.html}</div>`,
      foto: () => `<div class="k-img"><img src="${fotoSrc(u.img)}" alt="${esc(u.tit)}" width="960" height="720"></div>${u.txt ? `<p class="k-obs">${txtl(u.txt)}</p>` : ''}`,
      audio: () => `${player(u.audio, u.quem)}${lerTxt(u.fala)}${u.txt ? `<p class="k-obs">${txtl(u.txt)}</p>` : ''}`,
      chat: () => `<div class="k-cel"><header>${esc(u.com)}</header>${u.linhas.map(l => l.dia ? `<div class="k-dia">${esc(l.dia)}</div>` : `<div class="k-msg${l.eu ? ' eu' : ''}">${l.quem ? `<b>${esc(l.quem)}</b>` : ''}${l.audio ? player(l.audio, l.quem || 'Áudio') + lerTxt(l.txt) : l.img ? `<div class="k-img"><img src="${fotoSrc(l.img)}" alt="" loading="lazy" width="960" height="720"></div>${l.txt ? `<p>${esc(l.txt)}</p>` : ''}` : `<p>${esc(l.txt)}</p>`}<small>${esc(l.hora || '')}</small></div>`).join('')}</div>`,
      app: () => `<div class="k-app">${u.itens.map(x => `<button class="k-linha" data-abre="${x.id}">${ico2(x.t)}<span><b>${esc(x.tit)}</b><em>${esc(x.ini)}</em></span>${x.quando ? `<small>${esc(x.quando)}</small>` : ''}</button>`).join('')}</div>`
    }[u.t];
    abreVisor(`${voltaPara && voltaPara !== u.id ? '<button class="k-volta" data-volta>‹ Voltar</button>' : ''}<p class="k-de">${ico2(u.t)}${esc(u.papel || u.nome || u.com || '')}</p><h2>${esc(u.tit || u.nome)}</h2>${corpo ? corpo() : ''}${mostrar}`, 'v-' + u.t);
  }
  let pedida = '';
  function mostraPrevia(v) {
    const posso = E.eu.mestre && !(E.trancados || {})[v.id];
    abreVisor(`<p class="k-de">${ico2('doc')}Chamada do caso</p><h2>${esc(v.titulo)}</h2>
      <ul class="k-fichas"><li><b>${esc(v.nivel)}</b><span>dificuldade</span></li><li><b>${esc(v.tempo.replace(' a ', '–').replace(' min', ' min'))}</b><span>duração</span></li><li><b>${v.provas}</b><span>provas</span></li><li><b>${v.longo ? v.perguntas : v.atos}</b><span>${v.longo ? 'perguntas' : 'atos'}</span></li></ul>
      ${v.som ? player(v.som[0], v.som[1]) + lerTxt(v.som[2]) : ''}
      <div class="k-doc"><p>${txtl(v.abertura)}</p>${v.recado ? `<p class="k-obs">${txtl(v.recado)}</p>` : ''}</div>
      ${posso ? `<button class="b k-largo" data-pega="${v.id}">Investigar este caso</button>` : '<p class="k-dica">Quem criou a sala escolhe o caso.</p>'}`, 'v-previa');
  }
  function abertura() {
    if (E.fase === 'dossie') { const d = D(); return abreVisor(`<p class="k-de">${ico2('doc')}Abertura do caso</p><h2>${esc(d.titulo)}</h2><div class="k-doc"><p>${txtl(d.abertura)}</p></div>${d.som ? player(d.som[0], d.som[1]) + lerTxt(d.som[2]) : ''}<p class="k-obs">${txtl(d.recado)}</p><button class="b k-largo" data-fecha>Começar</button>`, 'v-abre') }
    const c = E.caso, a = g(E.eu.id).areas;
    abreVisor(`<p class="k-de">${ico('arquivo')}Relatório de abertura</p><h2>${esc(c.titulo)}</h2><div class="k-doc"><p>${esc(c.abertura)}</p></div>${player(c.som[0], c.som[1])}${lerTxt(c.som[2])}${E.eu.telao ? '' : a.length ? `<div class="k-cargo">${a.map(ico).join('')}<p>Você cuida de <b>${a.map(x => esc(E.areas[x])).join(', ').replace(/, ([^,]*)$/, ' e $1')}</b>. Só você vê essas provas.</p></div>` : ''}${E.segredo ? '<p class="k-obs">Você tem um papel secreto. Veja no alto da aba Provas, sem ninguém por perto.</p>' : ''}<button class="b k-largo" data-fecha>Começar</button>`, 'v-abre');
  }
  visor.onclick = e => {
    const t = e.target; if (t === visor || t.closest('.k-x,[data-fecha]')) return fechaVisor();
    const p = t.closest('[data-por]'); if (p) { manda({ t: 'mostrar', id: p.dataset.por }); return fechaVisor() }
    const mo = t.closest('[data-mostra]'); if (mo) { manda({ t: 'mostrarun', id: mo.dataset.mostra }); return fechaVisor() }
    const ab = t.closest('[data-abre]'); if (ab) { voltaPara = abriu; return abreUnidade(ab.dataset.abre) }
    const pg = t.closest('[data-pega]'); if (pg) { som.acerto(); manda({ t: 'config', caso: pg.dataset.pega }); return fechaVisor() }
    if (t.closest('[data-volta]')) return abreUnidade(voltaPara);
    const im = t.closest('.k-img'); if (im) { const z = im.classList.toggle('perto'); if (z) { const r = im.getBoundingClientRect(), x = (e.clientX - r.x) / r.width, y = (e.clientY - r.y) / r.height; im.scrollTo(im.scrollWidth * x - r.width / 2, im.scrollHeight * y - r.height / 2) } return }
    const b = t.closest('.k-player button'); if (b) toca(b.parentNode);
  };
  function toca(d) {
    const igual = tocador?.dono === d; if (igual) { tocador.paused ? tocador.play() : tocador.pause(); return }
    para(); const a = tocador = new Audio(`casos/${d.dataset.som}.mp3`), barras = [...d.querySelectorAll('rect')], o = d.querySelector('output'); a.dono = d;
    a.onplay = () => d.classList.add('toca'); a.onpause = a.onended = () => d.classList.remove('toca');
    a.ontimeupdate = () => { const f = a.currentTime / (a.duration || 1); barras.forEach((r, i) => r.classList.toggle('foi', i / 24 <= f)); o.textContent = seg(a.currentTime) };
    a.onerror = () => { d.classList.remove('toca'); recado('O áudio não carregou. Leia o que foi dito.'); d.parentNode.querySelector('details').open = true };
    a.play().catch(() => {});
  }
  addEventListener('keydown', e => { if (e.key === 'Escape' && !visor.hidden) fechaVisor() });

  // ---------- toques
  T.mesa.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !E) return; const d = b.dataset;
    try { toqueNaMesa(d) } catch (x) { console.error(x); diz('Deu um problema aqui. Tente de novo.') }
  });
  function toqueNaMesa(d) {
    if (d.v) { if (!voto.muda) voto = { ...(E.voto || {}), ...voto, muda: true }; voto[d.v] = +d.i; som.tecla(); return pinta() }
    if (d.p) return abreProva(d.p);
    if (d.un) return abreUnidade(d.un);
    if (d.a) { aba = d.a; som.tecla(); return pinta() }
    if (d.c) { som.tecla(); return manda({ t: 'config', caso: d.c }) }
    if (d.pv) { som.carta(); pedida = d.pv; abreVisor('<p class="k-de">Abrindo a pasta...</p>', 'v-previa'); return manda({ t: 'previa', caso: d.pv }) }
    if (d.m) { som.tecla(); return manda({ t: 'config', modo: d.m }) }
    if (d.x) { som.tecla(); return manda({ t: 'config', acesso: d.x }) }
    if (d.g) { const x = g(+d.g); return recado(`${x.nome}: ${x.areas.length ? x.areas.map(a => E.areas[a]).join(' e ') : 'sem provas próprias'}${x.on ? '' : ' (fora do ar)'}`) }
    if (d.s) { const k = +d.s, r = riscos(); gravar('riscos-' + E.sala + (E.caso?.id || E.d.caso), r.includes(k) ? r.filter(x => x !== k) : [...r, k]); som.risco?.(); return pinta() }
    ({
      qr: ampliaQR, comecar: () => manda({ t: 'comecar' }), repartir: () => manda({ t: 'repartir' }), voltar: () => manda({ t: 'voltar' }), abertura, convidar,
      ajuda: () => { som.tecla(); manda({ t: 'ajuda' }) },
      revelar: () => aviso('Desistir do caso?', '<p>A central conta a verdade inteira. O caso fica marcado como revelado e não dá para jogar de novo com estas contas.</p>', [['Contar tudo', () => manda({ t: 'revelar' })], ['Continuar investigando']]),
      ato: () => aviso(E.ato < E.caso.atos ? 'Abrir o ato 2?' : 'Encerrar as buscas?', E.ato < E.caso.atos ? '<p>Provas novas chegam para todo mundo. Confira se a turma já contou o que achou.</p>' : '<p>Não chegam mais provas, e cada pessoa faz a sua acusação.</p>', [['Seguir', () => manda({ t: 'ato' })], ['Ainda não']]),
      acusar: () => { const { quem, como, porque } = voto; voto = {}; som.acerto(); vibra(30); manda({ t: 'acusar', quem, como, porque }) },
      encerrar: () => { const f = E.gente.filter(x => !x.telao && x.on && !x.votou).length; f ? aviso('Revelar agora?', `<p>${f === 1 ? 'Uma pessoa ainda não acusou.' : `${f} pessoas ainda não acusaram.`}</p>`, [['Revelar', () => manda({ t: 'encerrar' })], ['Esperar']]) : manda({ t: 'encerrar' }) },
      sair: () => sai()
    })[d.do]?.();
  }
  T.mesa.addEventListener('submit', e => {
    const f = e.target.closest('[data-trava]'); if (!f) return; e.preventDefault();
    const i = f.querySelector('input'), v = i.value.trim(); if (!v) return; i.blur(); som.tecla(); manda({ t: 'abrir', id: f.dataset.trava, resp: v });
  });
  // papel secreto: só aparece enquanto o dedo segura
  T.mesa.addEventListener('pointerover', () => armaSegredo()); T.mesa.addEventListener('focusin', () => armaSegredo());
  const armaSegredo = () => { const s = document.getElementById('k-seg'); if (s && !s.onpointerdown && E?.segredo) segredo(s, 'Seu papel secreto', `Culpa de ${E.segredo.quem}. ${E.segredo.txt}`) };
  new MutationObserver(armaSegredo).observe($('k-corpo'), { childList: true });
  $('k-nota').onsubmit = e => { e.preventDefault(); const c = e.target.querySelector('input'), txt = c.value.trim(); if (!txt) return; manda({ t: 'nota', txt }); c.value = ''; som.carta(); setTimeout(() => { $('k-corpo').scrollTop = 1e6 }, 250) };
  const linkSala = sala => `${location.protocol === 'https:' && location.hostname.endsWith('vercel.app') ? location.origin : location.protocol === 'http:' && /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? location.origin + location.pathname : SITE}${location.pathname.endsWith('.html') ? '' : '/'}?sala=${sala}#caso`;
  // o QR é pesado de desenhar: guarda o de cada sala
  let qrFeito = {};
  const qrDaSala = sala => qrFeito[sala] ??= (() => { try { return QR.svg(linkSala(sala), { classe: 'k-qrimg', borda: 2, tinta: '#34111f' }) } catch { return '' } })();
  function ampliaQR() {
    const sala = E.sala, el = document.createElement('div'); el.className = 'k-amplia'; el.innerHTML = `${qrDaSala(sala)}<p>${sala.split('').join(' ')}</p><button class="b claro">Fechar</button>`;
    document.body.appendChild(el); telaAcesa?.(true); som.acende?.();
    const sai = () => { el.remove(); telaAcesa?.(false) };
    el.onclick = sai; el.querySelector('button').onclick = sai;
  }
  async function convidar() {
    const url = linkSala(E.sala), txt = `Entra na investigação! Código ${E.sala}`;
    try { if (navigator.share) return await navigator.share({ title: 'Caso da Vez', text: txt, url }) } catch (x) { if (x.name === 'AbortError') return }
    try { await navigator.clipboard.writeText(`${txt}: ${url}`); recado('Convite copiado. É só colar na conversa.') } catch { aviso('Convite', `<p>Peça para abrirem <b>${esc(url)}</b></p>`, [['Fechar']]) }
  }

  // ---------- chegada na tela
  const conv = (x => /^[A-Z]{4}$/.test(x || '') ? x : '')(new URLSearchParams(location.search).get('sala')?.toUpperCase().replace(/[^A-Z]/g, ''));
  let entrou = false;
  document.addEventListener('tela', e => {
    fechaVisor(); if (e.detail !== 'caso') return; $('k-nome').value ||= ler('caso-nome', '') || (/^Jogador/.test(nomes[0] || '') ? '' : nomes[0] || '');
    if (E) return T.abre();
    if (conv && !$('k-cod').value) { $('k-cod').value = conv; T.prep.classList.add('convidado'); $('k-conv').innerHTML = `Você foi convidado para a sala <b>${conv.split('').join(' ')}</b>`; $('k-entra').querySelector('button').textContent = `Entrar na sala ${conv}` }
    pintaConta(); if (podeConta && conta.entrou()) conta.fala('eu').then(j => { conta.grava(j); pintaConta() }).catch(() => pintaConta());
    if (sessao) { diz('Voltando para a sala...'); liga(sessao); return }
    fetch(SERVIDOR.replace(/^ws/, 'http') + '/saude').catch(() => {});
    // veio pelo QR: com nome guardado, entra sem perguntar nada
    if (conv && !entrou) { entrou = true; const nome = $('k-nome').value.trim() || conta.nome;
      if (nome) { gravar('caso-nome', nome); diz(`Entrando na sala ${conv}...`); som.tecla(); liga({ t: 'entrar', sala: conv, uid, nome, telao: false, chave: conta.chave, feitos: conta.feitos }) }
      else setTimeout(() => $('k-nome').focus(), 120); }
  });
})();
