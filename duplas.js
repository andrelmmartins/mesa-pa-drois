// Quem Sou Eu
{
  const cats = [...Object.keys(QUEM), 'Surpresa'], tiras = Object.fromEntries(Object.keys(QUEM).map(c => [c, baralho(QUEM[c])]));
  let cat, eu, vez, perg;
  const T = telaJogo({
    id: 'quemsou', nome: 'Quem Sou Eu', cor: '#4cc9b8',
    regras: ['Escolham a categoria. Cada um recebe um personagem que só os outros podem ver.', 'Segure o cartão de alguém para lembrar quem é. Não espie o seu!', 'Na sua vez, faça uma pergunta de sim ou não: "Eu ainda estou vivo?"', 'Se a resposta for sim, pergunte de novo. Se for não, passa a vez.', 'Acha que sabe? Toque em Descobri e diga em voz alta. Errar passa a vez.', 'Ganha quem descobrir primeiro.'],
    prep: `<h2>Quem está na sua testa?</h2><div class="turma"></div><p>Escolha a categoria</p><div id="q-cats" class="cats">${cats.map((c, i) => `<button style="--i:${i}" data-c="${c}">${c}</button>`).join('')}</div>`,
    mesa: `<div class="placar"></div><div class="testas"></div><p class="fala" aria-live="polite"></p><div class="bots"></div>`
  });
  const pega = () => tiras[cat === 'Surpresa' ? embaralha(Object.keys(QUEM))[0] : cat]();
  $('q-cats').onclick = e => { const c = e.target.dataset.c; if (c) { cat = c; som.tecla(); estouro(e.target, ['#fff', '#34111f']); comeca() } };
  const G = turma(T.prep, 2, 8), mesaT = T.q('.testas'), ainda = () => eu.map((_, i) => i).filter(i => !achou.includes(i)); let achou;
  function comeca() {
    eu = []; while (eu.length < G.n) { const p = pega(); if (!eu.includes(p)) eu.push(p) }
    vez = Math.random() * G.n | 0; perg = Array(G.n).fill(0); achou = []; T.abre(); som.carta(); mesaT.classList.toggle('muitas', G.n > 2);
    mesaT.replaceChildren(...eu.map((e, i) => { const c = document.createElement('button'); c.className = 'segredo'; segredo(c, `${quem(i)} é...`, e); c.style.setProperty('--i', i); reinicia(c, 'vira'); return c }));
    aviso(cat, G.n === 2 ? `<p>Cada um vê só o cartão do outro. ${esc(quem(1))} segura o cartão de ${esc(quem(0))}, e ${esc(quem(0))} segura o de ${esc(quem(1))}.</p>` : '<p>Cada pessoa sai de perto enquanto a turma segura o cartão dela e vê quem ela é. Ninguém olha o próprio!</p>', [['Vamos lá', turno]]);
  }
  const passaVez = () => { do vez = (vez + 1) % G.n; while (achou.includes(vez)) };
  function turno() {
    T.placar(eu.map((_, i) => [`${quem(i)}: ${achou.includes(i) ? `${achou.indexOf(i) + 1}º` : perg[i]}`, i === vez]));
    T.fala(`${quem(vez)}, faça uma pergunta de sim ou não.`);
    T.botoes(['Foi não', () => { perg[vez]++; passaVez(); som.pula(); turno() }, 'claro'], ['Foi sim', () => { perg[vez]++; som.acerto(); vibra(25); turno(); T.fala(`Boa! ${quem(vez)} pergunta de novo.`) }, 'claro'], ['Descobri!', chuta]);
  }
  function chuta() {
    som.acende();
    aviso('Diga em voz alta!', `<p>${G.n === 2 ? esc(quem(1 - vez)) + ' confere' : 'A turma confere'}: ${esc(quem(vez))} acertou quem é?</p>`, [['Acertou', () => {
      const q = vez; perg[q]++; achou.push(q); festa(); mesaT.children[q].disabled = true; mesaT.children[q].onpointerdown = null; mesaT.children[q].innerHTML = `<b>${esc(eu[q])}</b><small>${esc(quem(q))} descobriu</small>`;
      const r = ainda(), fim = [['Jogar de novo', comeca], ['Trocar categoria', () => T.fecha()]];
      aviso(`${quem(q)} descobriu!`, `<p>${esc(quem(q))} era <b>${esc(eu[q])}</b> e precisou de ${plural(perg[q], 'pergunta', 'perguntas')}.${r.length === 1 ? `<br>${esc(quem(r[0]))} era <b>${esc(eu[r[0]])}</b>.` : ''}</p>`, r.length > 1 ? [['Continuar sem essa pessoa', () => { passaVez(); turno() }], ...fim.slice(0, 1)] : fim);
    }], ['Errou', () => { perg[vez]++; passaVez(); som.erro(); turno() }]]);
  }
}
// Combinou?
{
  const TOTAL = 10; let modo = 'nos', n, certos, resp, pergunta, primeiro;
  const T = telaJogo({
    id: 'combinou', nome: 'Combinou', cor: '#c3adff',
    regras: ['Cada um responde em segredo, um de cada vez.', 'Em "Quem de nós", os dois apontam quem combina mais com a frase.', 'Em "Isso ou aquilo", um diz o que prefere e o outro tenta adivinhar.', 'Respostas iguais valem 1 ponto. São 10 perguntas.', 'Não combinou? A melhor parte é explicar por quê.'],
    prep: `<h2>Vocês pensam igual?</h2><div class="quem-joga"></div><p>Perguntas</p><div id="k-modo" class="opcoes"><button data-v="nos">Quem de nós</button><button data-v="prefere">Isso ou aquilo</button></div><p id="k-txt" class="dica"></p><button class="b" id="k-ir">Começar</button>`,
    mesa: `<div class="placar"></div><div class="palavrao pergunta"><b></b></div><div class="metades"><div></div><div></div></div><p class="fala" aria-live="polite"></p><div class="bots"></div>`
  });
  const tn = baralho(QUEM_DE_NOS), tp = baralho(PREFERE), mets = T.mesa.querySelectorAll('.metades>div');
  opcoesSemSom('k-modo', modo, v => { modo = v; $('k-txt').textContent = v === 'nos' ? 'Quem dorme primeiro no filme? Os dois respondem.' : 'Um escolhe o que prefere e o outro adivinha.' });
  $('k-ir').onclick = () => { n = 0; certos = 0; primeiro = 0; T.abre(); proxima() };
  function proxima() {
    n++; resp = []; pergunta = modo === 'nos' ? { t: `Quem de nós ${tn()}?`, o: [quem(0), quem(1)] } : (o => ({ t: `${o[0]} ou ${o[1]}?`, o }))(tp());
    T.q('.pergunta b').textContent = pergunta.t[0].toUpperCase() + pergunta.t.slice(1); reinicia(T.q('.pergunta'), 'vira'); som.carta();
    T.q('.metades').className = 'metades'; responde(primeiro);
  }
  function responde(i) {
    T.placar([[`Pergunta ${n} de ${TOTAL}`], [`Combinaram: ${certos}`, 1]]);
    [0, 1].forEach(k => { mets[k].innerHTML = `<small>${esc(quem(k))}</small><b>${resp[k] === undefined ? '...' : '?'}</b>`; mets[k].classList.toggle('foi', resp[k] !== undefined) });
    const adivinha = modo === 'prefere' && i !== primeiro;
    T.fala(adivinha ? `${quem(i)}, o que ${quem(primeiro)} escolheu?` : modo === 'prefere' ? `${quem(i)}, o que você prefere? Escolha escondido.` : `${quem(i)} responde escondido.`);
    T.botoes(...pergunta.o.map((x, k) => [x, () => {
      resp[i] = k; som.tecla(); vibra(18);
      if (i === primeiro) aviso(`Passe para ${quem(1 - i)}`, '<p>Resposta guardada.</p>', [[`Sou ${quem(1 - i)}`, () => responde(1 - i)]]); else revela();
    }, k ? '' : 'claro']));
  }
  function revela() {
    const ok = resp[0] === resp[1]; T.botoes(); T.fala('Será?');
    [0, 1].forEach(k => mets[k].innerHTML = `<small>${esc(quem(k))}</small><b>${esc(pergunta.o[resp[k]])}</b>`);
    const m = T.q('.metades'); m.classList.add('junta'); som.nuvem();
    setTimeout(() => {
      if (T.mesa.hidden) return;
      m.classList.add(ok ? 'sim' : 'nao'); if (ok) { certos++; som.pontos(4); vibra([40, 40, 80]); estouro(m, ['#ff7d9e', '#fff', '#ffc928']) } else { som.pontos(0); vibra(60) }
      T.placar([[`Pergunta ${n} de ${TOTAL}`], [`Combinaram: ${certos}`, 1]]); T.fala(ok ? 'Combinou!' : 'Não combinou. Expliquem-se!');
      T.botoes([n < TOTAL ? 'Próxima' : 'Ver resultado', () => {
        if (n < TOTAL) { primeiro = 1 - primeiro; return proxima() }
        certos >= 7 ? festa() : som.pontos(3);
        aviso(`${certos} de ${TOTAL}`, `<p>${certos >= 9 ? 'Um só cérebro para duas pessoas.' : certos >= 7 ? 'Sintonia de dar inveja.' : certos >= 4 ? 'Metade telepatia, metade surpresa.' : 'Ainda há muito para descobrir. Que bom!'}</p>`, [['Jogar de novo', () => $('k-ir').click()], ['Mudar o jogo', () => T.fecha()]]);
      }]);
    }, 850);
  }
}
// Quadradinho
{
  let tam = 4, L, C, linhas, donos, vez, pts, mira, fim, comecou = 1;
  const COR = ['#ff7d6e', '#2b7fd0'];
  const T = telaJogo({
    id: 'quadradinho', nome: 'Quadradinho', cor: '#9fd964',
    regras: ['Na sua vez, ligue dois pontos vizinhos com um traço. Encoste o dedo, ajuste e solte.', 'Fechou um quadrado? Ele é seu e você joga de novo.', 'Quando não houver mais traços, ganha quem tiver mais quadrados.', 'Dica: evite fazer o terceiro lado de um quadrado.'],
    prep: `<h2>Feche mais quadrados</h2><div class="quem-joga"></div><p>Tamanho</p><div id="d-tam" class="opcoes"><button data-v="3">Pequeno</button><button data-v="4">Médio</button><button data-v="5">Grande</button></div><button class="b" id="d-ir">Começar</button>`,
    mesa: `<div class="placar"></div><svg id="d-mesa" aria-label="Tabuleiro de pontos"></svg><p class="fala" aria-live="polite"></p><div class="bots"></div>`
  });
  opcoesSemSom('d-tam', tam, v => tam = +v);
  const s = $('d-mesa'), P = 100, M = 34;
  $('d-ir').onclick = comeca;
  function comeca() { C = tam; L = tam + 1; linhas = {}; donos = {}; pts = [0, 0]; vez = comecou = 1 - comecou; fim = false; mira = null; s.setAttribute('viewBox', `0 0 ${C * P + 2 * M} ${L * P + 2 * M}`); T.abre(); som.carta(); pinta(); T.fala(`${quem(vez)} começa. Ligue dois pontos.`) }
  const xy = k => { const [t, l, c] = k.split(','); return t === 'h' ? [+c * P + M, +l * P + M, (+c + 1) * P + M, +l * P + M] : [+c * P + M, +l * P + M, +c * P + M, (+l + 1) * P + M] };
  function pinta(ult, fechou = []) {
    let h = '';
    for (const k in donos) { const [l, c] = k.split(',').map(Number), x = c * P + M + P / 2, y = l * P + M + P / 2, d = donos[k]; h += `<g class="${fechou.includes(k) ? 'fechou' : ''}" style="transform-origin:${x}px ${y}px"><rect x="${x - 42}" y="${y - 42}" width="84" height="84" rx="16" fill="${COR[d]}"/><circle cx="${x - 13}" cy="${y - 8}" r="6"/><circle cx="${x + 13}" cy="${y - 8}" r="6"/><path d="M${x - 11} ${y + 10}q11 11 22 0" fill="none" stroke="#34111f" stroke-width="5" stroke-linecap="round"/></g>` }
    const traco = (k, cl, cor) => { const [a, b, c, d] = xy(k); return `<path class="${cl}" pathLength="1" d="M${a} ${b}L${c} ${d}" stroke="${cor}"/>` };
    for (const k in linhas) h += traco(k, k === ult ? 'risca' : '', COR[linhas[k]]);
    if (mira) h += traco(mira, 'mira', COR[vez]);
    for (let l = 0; l <= L; l++) for (let c = 0; c <= C; c++) h += `<circle cx="${c * P + M}" cy="${l * P + M}" r="11"/>`;
    s.innerHTML = h; T.placar([0, 1].map(i => [`${quem(i)}: ${pts[i]}`, i === vez && !fim])); T.mesa.style.setProperty('--vez', COR[vez]);
  }
  // traço livre mais perto do dedo
  function perto(e) {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()), x = (p.x - M) / P, y = (p.y - M) / P; let m = null, dm = .62;
    for (let l = 0; l <= L; l++) for (let c = 0; c <= C; c++) for (const t of 'hv') {
      if (t === 'h' ? c === C : l === L) continue; const k = `${t},${l},${c}`; if (k in linhas) continue;
      const d = Math.hypot(x - (c + (t === 'h' ? .5 : 0)), y - (l + (t === 'v' ? .5 : 0))); if (d < dm) { dm = d; m = k }
    }
    return m;
  }
  let dedo = null;
  s.onpointerdown = e => { if (fim || dedo !== null) return; dedo = e.pointerId; s.setPointerCapture(dedo); mira = perto(e); if (mira) som.estalo(); pinta() };
  s.onpointermove = e => { if (e.pointerId !== dedo) return; const m = perto(e); if (m !== mira) { mira = m; if (m) { som.estalo(); vibra(7) } pinta() } };
  s.onpointercancel = () => { dedo = null; mira = null; pinta() };
  s.onpointerup = e => { if (e.pointerId !== dedo) return; dedo = null; const k = mira; mira = null; k ? risca(k) : pinta() };
  function risca(k) {
    linhas[k] = vez; const [t, l, c] = k.split(',').map((v, i) => i ? +v : v), f = [];
    for (const [a, b] of [[l, c], t === 'h' ? [l - 1, c] : [l, c - 1]]) {
      if (a < 0 || b < 0 || a >= L || b >= C) continue;
      if ([`h,${a},${b}`, `h,${a + 1},${b}`, `v,${a},${b}`, `v,${a},${b + 1}`].every(x => x in linhas)) { donos[`${a},${b}`] = vez; f.push(`${a},${b}`) }
    }
    const dono = vez; som.tecla(); som.risco(); vibra(18);
    if (f.length) { pts[vez] += f.length; som.acerto(); vibra([30, 30, 50]) } else vez = 1 - vez;
    fim = pts[0] + pts[1] === L * C; pinta(k, f);
    T.fala(fim ? 'Acabou!' : f.length ? `${quem(dono)} fechou ${f.length === 2 ? 'dois' : 'um'}! Joga de novo.` : `Vez de ${quem(vez)}.`);
    if (fim) setTimeout(() => {
      if (T.mesa.hidden || !fim) return; const g = pts[0] === pts[1] ? -1 : +(pts[1] > pts[0]); festa();
      aviso(g < 0 ? 'Empate!' : `${quem(g)} venceu!`, `<p>${esc(quem(0))} ${pts[0]}, ${esc(quem(1))} ${pts[1]}.</p>`, [['Revanche', comeca], ['Mudar o jogo', () => T.fecha()]]);
    }, 900);
  }
}
