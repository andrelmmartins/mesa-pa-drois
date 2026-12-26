// Cofre do Milhão: escada de prêmios de mentirinha
{
  const DEGRAUS = [1e3, 5e3, 1e4, 25e3, 5e4, 1e5, 2e5, 35e4, 5e5, 1e6], rs = v => 'R$ ' + v.toLocaleString('pt-BR'), curto = v => v >= 1e6 ? '1 mi' : v >= 1e3 ? `${(v / 1e3).toLocaleString('pt-BR')} mil` : `${v}`;
  const tiras = Object.fromEntries(Object.entries(PERGUNTAS).map(([n, t]) => [n, baralho(t.split('\n').map(l => l.split('|')))]));
  let js, vez, perg, ops, sel, fora, preso;
  const T = telaJogo({
    id: 'cofre', nome: 'Cofre do Milhão', cor: '#5fcf92', aoSair: () => { preso = true },
    regras: ['Cada um sobe a própria escada de 10 perguntas, até o milhão de mentirinha. Vocês se revezam.', 'Toque numa resposta e depois em Confirmar.', 'Acertou, o prêmio sobe. Errou, você sai com metade do que tinha.', 'Pode parar quando quiser e guardar tudo no cofre.', 'Cada um tem três ajudas, uma vez cada: Tirar duas elimina respostas erradas, Trocar sorteia outra pergunta e Segunda chance perdoa um erro.', 'Ganha quem terminar com mais dinheiro.'],
    prep: `<h2>Até onde você arrisca?</h2><div class="turma"></div><p class="dica">Dez perguntas cada vez mais difíceis. O prêmio é de mentirinha, o orgulho é de verdade.</p><button class="b" id="r-ir">Começar</button>`,
    mesa: `<div class="placar"></div><div id="r-escada"></div><div class="palavrao pergunta"><b></b></div><div id="r-ops"></div><div id="r-ajuda"></div><p class="fala" aria-live="polite"></p><div class="bots"></div>`
  });
  const G = turma(T.prep, 1, 8);
  $('r-ir').onclick = comeca;
  function comeca() { js = Array.from({ length: G.n }, () => ({ n: 0, valor: 0, fim: false, aj: { duas: 1, troca: 1, chance: 1 } })); vez = 0; T.abre(); aviso(`Vez de ${quem(0)}`, `<p>A primeira pergunta vale ${rs(DEGRAUS[0])}.</p>`, [['Abrir o cofre', turno]]) }
  function turno() { nova(); T.fala(`Valendo ${rs(DEGRAUS[js[vez].n])}.`) }
  function nova() { const n = js[vez].n; perg = tiras[n < 4 ? 'facil' : n < 7 ? 'medio' : 'dificil'](); ops = embaralha(perg.slice(1)); sel = null; fora = []; preso = false; js[vez].segunda = false; $('r-escada').dataset.n = n; T.q('.pergunta b').textContent = perg[0]; reinicia(T.q('.pergunta'), 'vira'); som.carta(); pinta() }
  function pinta(certa, errada) {
    const j = js[vez];
    T.placar(js.map((j, i) => [`${quem(i)}: ${G.n > 3 ? curto(j.valor) : rs(j.valor)}`, i === vez]));
    $('r-escada').innerHTML = DEGRAUS.map((d, i) => `<i class="${i < j.n ? 'tem' : i === j.n ? 'agora' : ''}"></i>`).join('');
    $('r-ops').replaceChildren(...ops.map(o => { const b = document.createElement('button'); b.textContent = o; b.className = o === certa ? 'boa' : o === errada ? 'ruim' : fora.includes(o) ? 'fora' : o === sel ? 'sel' : ''; b.disabled = preso || fora.includes(o); b.setAttribute('aria-pressed', o === sel); b.onclick = () => { sel = o; som.tecla(); vibra(12); pinta() }; return b }));
    const A = { duas: 'Tirar duas', troca: 'Trocar', chance: 'Segunda chance' };
    $('r-ajuda').replaceChildren(...Object.keys(A).map(k => { const b = document.createElement('button'); b.textContent = A[k]; b.disabled = preso || !j.aj[k]; b.className = k === 'chance' && j.segunda ? 'ligada' : ''; b.onclick = () => ajuda(k); return b }));
    if (preso) return T.botoes();
    T.botoes([j.valor ? `Parar com ${rs(j.valor)}` : 'Desistir', para, 'claro'], ['Confirmar', confirma]);
    T.q('.bots').lastChild.disabled = sel === null;
  }
  function ajuda(k) {
    const j = js[vez]; j.aj[k] = 0; som.acende();
    if (k === 'duas') { fora = embaralha(ops.filter(o => o !== perg[1] && !fora.includes(o))).slice(0, 2); if (fora.includes(sel)) sel = null; T.fala('Sobraram duas.') }
    if (k === 'troca') { const s = j.segunda; nova(); j.segunda = s; T.fala('Pergunta nova!') }
    if (k === 'chance') { j.segunda = true; T.fala('Se errar, você tenta de novo.') }
    pinta();
  }
  function confirma() {
    const j = js[vez], o = sel; preso = true; pinta(); T.fala('Será que abre?'); reinicia($('r-ops'), 'treme');
    [0, .28, .56, .84].forEach((t, i) => nota(140 + i * 22, t, .16, 'triangle', .4, 90));
    setTimeout(() => {
      if (T.mesa.hidden) return;
      if (o === perg[1]) {
        j.valor = DEGRAUS[j.n++]; pinta(o); estouro($('r-ops'), ['#ffc928', '#fff']); vibra([40, 40, 80]); som.pontos(4); [0, .07, .14, .21].forEach(t => nota(1900 + t * 2000, .5 + t, .12, 'triangle', .16));
        T.fala(`Certo! ${rs(j.valor)} no cofre.`); if (j.n === DEGRAUS.length) { j.fim = true; festa() }
      } else if (j.segunda) { j.segunda = false; fora.push(o); sel = null; preso = false; som.erro(); pinta(); return T.fala('Não era essa. Use a segunda chance.') }
      else { j.valor = Math.floor(j.valor / 2); j.fim = true; pinta(perg[1], o); som.pontos(0); vibra(200); T.fala(`Era ${perg[1]}. Você sai com ${rs(j.valor)}.`) }
      segue();
    }, 1250);
  }
  function para() {
    const j = js[vez]; if (j.valor) som.pontos(3); else som.pula(); j.fim = true; preso = true; pinta(perg[1]); T.fala(`A resposta era ${perg[1]}. ${quem(vez)} fica com ${rs(j.valor)}.`); segue();
  }
  function segue() {
    if (js.every(j => j.fim)) return T.botoes(['Ver resultado', () => {
      if (G.n > 1) return podio(T, js.map(j => j.valor), rs, comeca); festa();
      aviso(`Você levou ${rs(js[0].valor)}`, `<p>${js[0].n === DEGRAUS.length ? 'O milhão inteiro! Agora falta o de verdade.' : `Acertou ${js[0].n} de 10.`}</p>`, [['Jogar de novo', comeca], ['Mudar o jogo', () => T.fecha()]]);
    }]);
    do vez = (vez + 1) % G.n; while (js[vez].fim);
    T.botoes([G.n > 1 ? `Vez de ${quem(vez)}` : 'Próxima pergunta', turno]);
  }
}
// Disco Doido: hóquei de mesa com dois rebatedores
{
  const R = 5, M = 9, GOL = 38, VMAX = 175; let meta = 5, W = 100, H, k, pts, d, bat, dedos, laco, rastro, tremor, flash, saque, preso, livre, mudoAte = 0;
  const T = telaJogo({
    id: 'hoquei', nome: 'Disco Doido', cor: '#7fe0ea', aoSair: () => laco?.para(),
    regras: ['Deitem o celular na mesa, um de cada lado.', 'Arraste o seu rebatedor com o dedo. Ele não passa do meio.', 'Mande o disco para dentro do gol do outro lado.', 'Quem leva o gol recebe o disco. Ganha quem chegar primeiro à meta.'],
    prep: `<h2>Hóquei de mesa</h2><div class="quem-joga"></div><p>Vai até</p><div id="h-meta" class="opcoes"><button data-v="3">3 gols</button><button data-v="5">5 gols</button><button data-v="7">7 gols</button></div><button class="b" id="h-ir">Começar</button>`,
    mesa: `<canvas id="h-tela" aria-label="Mesa de hóquei"></canvas>`
  });
  opcoesSemSom('h-meta', meta, v => meta = +v);
  const c = $('h-tela'), x = c.getContext('2d');
  const mede = () => { medeCanvas(c); k = c.width / W; H = c.height / k };
  $('h-ir').onclick = comeca;
  function comeca() { pts = [0, 0]; dedos = {}; T.abre(); mede(); centro(-1); desenha(); contagem(T, joga) }
  function centro(q) { d = { x: 50, y: q < 0 ? H / 2 : q ? H * .36 : H * .64, vx: 0, vy: 0, g: 0 }; bat = [0, 1].map(i => ({ x: 50, y: i ? H * .14 : H * .86, vx: 0, vy: 0, tx: 50, ty: i ? H * .14 : H * .86 })); rastro = []; tremor = 0; flash = 0; preso = 0; livre = 0 }
  function joga() { laco = new Laco(dt => { for (let i = 0; i < 4; i++) if (passo(dt / 4)) return; tremor *= .86; desenha() }) }
  const boca = GOL / 2 - R * .4;
  const bate = f => { const t = performance.now(); if (f > 12 && t > mudoAte) { mudoAte = t + 70; nota(210, 0, .045, 'square', Math.min(.2, f / 600), 120) } };
  // Mantém o disco dentro da mesa. Devolve em que paredes ele encostou
  function paredes(quica) {
    let px = 0, py = 0; const q = quica ? .92 : 0, fora = d.y < R ? R - d.y : d.y > H - R ? d.y - H + R : 0;
    if (d.x < R) { d.x = R; px = 1 } else if (d.x > W - R) { d.x = W - R; px = -1 }
    if (fora) {
      const c = d.x - 50;
      if (Math.abs(c) >= boca) {
        if (fora > 2) { d.x = 50 + Math.sign(c) * (boca - .01); px = -Math.sign(c) } // já entrou no gol: bate na trave por dentro
        else { py = d.y < R ? 1 : -1; d.y = py > 0 ? R : H - R }
      }
    }
    if (px && d.vx * px < 0) { if (quica) bate(Math.abs(d.vx)); d.vx = px * Math.abs(d.vx) * (Math.abs(d.vx) < 42 ? q * .35 : q) }
    if (py && d.vy * py < 0) { if (quica) bate(Math.abs(d.vy)); d.vy = py * Math.abs(d.vy) * (Math.abs(d.vy) < 42 ? q * .35 : q) }
    return [px, py];
  }
  function passo(dt) {
    if (!dt) return;
    livre = Math.max(0, livre - dt); let espremido = false;
    bat.forEach((b, i) => {
      const l = i ? [M, H / 2 - M] : [H / 2 + M, H - M], tx = Math.max(M, Math.min(W - M, b.tx)), ty = Math.max(l[0], Math.min(l[1], b.ty)), ax = b.x, ay = b.y;
      let dx = (tx - b.x) * .45, dy = (ty - b.y) * .45; const v = Math.hypot(dx, dy), m = 320 * dt; if (v > m) { dx *= m / v; dy *= m / v }
      b.x += dx; b.y += dy; b.vx = dx / dt; b.vy = dy / dt;
      let nx = d.x - b.x, ny = d.y - b.y, q = Math.hypot(nx, ny);
      if (livre || q >= R + M) return b.trava = false;
      if (q < .01) { nx = 0; ny = i ? 1 : -1; q = 1 }
      const ux = nx / q, uy = ny / q; d.x = b.x + ux * (R + M); d.y = b.y + uy * (R + M);
      const x0 = d.x, y0 = d.y, [px, py] = paredes(false), aperta = Math.hypot(d.x - x0, d.y - y0) > .01;
      if (aperta) {
        // sem espaço para o disco: quem recua é o rebatedor, e o disco escorrega pela parede
        const mx = b.x - d.x, my = b.y - d.y, k = Math.hypot(mx, my) || 1; b.x = d.x + mx / k * (R + M); b.y = d.y + my / k * (R + M);
        espremido = true; b.trava = true; b.vx = b.vy = 0;
        if (px && !py) d.vy = (Math.abs(d.y - b.y) > .6 ? Math.sign(d.y - b.y) : d.y < H / 2 ? 1 : -1) * Math.max(38, Math.abs(d.vy));
        else if (py && !px) d.vx = (Math.abs(d.x - b.x) > .6 ? Math.sign(d.x - b.x) : d.x < 50 ? 1 : -1) * Math.max(38, Math.abs(d.vx));
        else d.vx = d.vy = 0;
        return;
      }
      if (b.trava) { b.vx = (b.x - ax) / dt * .3; b.vy = (b.y - ay) / dt * .3 }
      const rel = (d.vx - b.vx) * ux + (d.vy - b.vy) * uy;
      if (rel < 0) {
        const e = rel > -42 ? 1.15 : 1.85; d.vx -= e * rel * ux; d.vy -= e * rel * uy; const f = Math.min(1, -rel / 150), t = performance.now();
        if (f > .06 && t > mudoAte) { mudoAte = t + 60; nota(300 + f * 500, 0, .06, 'triangle', .15 + f * .35, 160); vibra(8 + f * 20); tremor = f * 1.6 }
      }
    });
    // disco entre os dois rebatedores, no meio da mesa
    if (!livre && bat.every(b => Math.hypot(d.x - b.x, d.y - b.y) < R + M + .3)) { espremido = true; bat.forEach(b => { const mx = b.x - d.x, my = b.y - d.y, k = Math.hypot(mx, my) || 1; b.x = d.x + mx / k * (R + M); b.y = d.y + my / k * (R + M) }); d.vx = (d.x < 50 ? 1 : -1) * 45; d.vy = 0 }
    // preso por muito tempo: o disco escapa para o meio
    preso = espremido ? preso + dt : Math.max(0, preso - dt * 2);
    if (preso > .55) { preso = 0; livre = .38; const a = Math.atan2(H / 2 - d.y, 50 - d.x); d.vx = Math.cos(a) * 95; d.vy = Math.sin(a) * 95; som.solta() }
    const v = Math.hypot(d.vx, d.vy); if (v > VMAX) { d.vx *= VMAX / v; d.vy *= VMAX / v }
    const at = Math.exp(-.32 * dt); d.vx *= at; d.vy *= at; d.x += d.vx * dt; d.y += d.vy * dt; d.g += d.vx * dt * .05;
    paredes(true);
    if (d.y < -R || d.y > H + R) { gol(d.y < 0 ? 0 : 1); return true }
  }
  function gol(g) {
    laco.para(); pts[g]++; som.pontos(4); sopro(0, .5, 900, 3000, .3); vibra([80, 40, 160]); flash = g + 1; desenha();
    const e = document.createElement('div'); e.className = 'conta bate gol'; e.innerHTML = `<span>${esc(quem(g))}<br>${pts[g]}</span>`; T.mesa.querySelector('.conta')?.remove(); T.mesa.append(e);
    clearTimeout(saque); const eu = laco;
    saque = setTimeout(() => {
      e.remove(); if (T.mesa.hidden || laco !== eu) return;
      if (pts[g] >= meta) { festa(); return aviso(`${quem(g)} venceu!`, `<p>${esc(quem(0))} ${pts[0]}, ${esc(quem(1))} ${pts[1]}.</p>`, [['Revanche', comeca], ['Mudar o jogo', () => T.fecha()]]) }
      centro(1 - g); desenha(); joga();
    }, 1200);
  }
  function desenha() {
    x.setTransform(k, 0, 0, k, 0, 0); x.fillStyle = '#7fe0ea'; x.fillRect(0, 0, W, H);
    if (tremor > .05) x.translate((Math.random() - .5) * tremor, (Math.random() - .5) * tremor);
    x.fillStyle = '#e6fbfd'; x.beginPath(); x.roundRect(1.6, 1.6, W - 3.2, H - 3.2, 9); x.fill();
    if (flash) { x.save(); x.clip(); x.globalAlpha = .55; x.fillStyle = CORES2[flash - 1]; x.fillRect(0, flash === 1 ? 0 : H / 2, W, H / 2); x.restore() }
    x.strokeStyle = '#ffc928'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(1.6, H / 2); x.lineTo(W - 1.6, H / 2); x.stroke(); x.beginPath(); x.arc(50, H / 2, 15, 0, 7); x.stroke();
    [0, 1].forEach(i => {
      const y = i ? 0 : H; x.strokeStyle = CORES2[i]; x.lineWidth = 1.6; x.beginPath(); x.arc(50, y, GOL / 2 + 5, i ? 0 : Math.PI, i ? Math.PI : 7 - .717); x.stroke(); x.fillStyle = '#34111f'; x.beginPath(); x.roundRect(50 - GOL / 2, y - 2.6, GOL, 5.2, 2.6); x.fill();
      x.save(); x.translate(i ? 88 : 12, H / 2 + (i ? -13 : 13)); if (i) x.rotate(Math.PI); x.fillStyle = CORES2[i]; x.font = '800 15px Grandstander,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(pts[i], 0, 1); x.restore();
    });
    if (Math.hypot(d.vx, d.vy) > 50) rastro.push([d.x, d.y]); else rastro.shift(); if (rastro.length > 9) rastro.shift();
    rastro.forEach(([a, b], i) => { x.globalAlpha = i / 22; x.fillStyle = '#34111f'; x.beginPath(); x.arc(a, b, R * (.4 + i / 16), 0, 7); x.fill() }); x.globalAlpha = 1;
    bat.forEach((b, i) => {
      x.fillStyle = '#34111f33'; x.beginPath(); x.arc(b.x, b.y + 1.6, M, 0, 7); x.fill(); x.fillStyle = CORES2[i]; x.beginPath(); x.arc(b.x, b.y, M, 0, 7); x.fill(); x.fillStyle = '#fff3d6'; x.beginPath(); x.arc(b.x, b.y, M * .68, 0, 7); x.fill();
      carinha(x, b.x, b.y, M * .7, Math.hypot(d.x - b.x, d.y - b.y) < 24 ? 'susto' : 'feliz', i ? Math.PI : 0);
    });
    x.fillStyle = '#34111f'; x.beginPath(); x.arc(d.x, d.y, R, 0, 7); x.fill(); x.fillStyle = '#ffc928'; x.beginPath(); x.arc(d.x, d.y, R * .72, 0, 7); x.fill(); carinha(x, d.x, d.y, R * .72, 'susto', d.g);
  }
  const poe = e => { const i = dedos[e.pointerId]; if (i === undefined) return; const r = c.getBoundingClientRect(); bat[i].tx = (e.clientX - r.x) / r.width * W; bat[i].ty = (e.clientY - r.y) / r.height * H + (i ? 5 : -5) };
  c.onpointerdown = e => { const r = c.getBoundingClientRect(), i = e.clientY - r.y < r.height / 2 ? 1 : 0; if (Object.values(dedos).includes(i)) return; dedos[e.pointerId] = i; c.setPointerCapture(e.pointerId); poe(e) };
  c.onpointermove = poe; c.onpointerup = c.onpointercancel = e => delete dedos[e.pointerId];
  addEventListener('resize', () => { if (T.mesa.hidden) return; const a = H; mede(); const f = H / a; d.y *= f; bat.forEach(b => { b.y *= f; b.ty *= f }); desenha() });
}
// Minhocão: a minhoca que cresce comendo folhas
{
  const DIR = { u: [0, -1], d: [0, 1], l: [-1, 0], r: [1, 0] }, PELE = [['#ff8fa0', '#ffb8c2'], ['#4f9be0', '#93c6f5']]; let modo = 'duelo', C = 13, L, lado, ox, oy, ms, comida, passo, t, laco, vit = [0, 0], dedos, fimJ, depois, corte;
  const T = telaJogo({
    id: 'minhoca', nome: 'Minhocão', cor: '#cf9b6c', aoSair: () => { laco?.para(); clearTimeout(depois) },
    regras: ['Deslize o dedo na direção em que a minhoca deve virar. Não precisa tirar o dedo da tela.', 'Cada folha faz a minhoca crescer. A flor dourada aparece de vez em quando e vale 3.', 'Bateu na borda ou num corpo, acabou. A velocidade vai aumentando.', 'No duelo, a minhoca azul usa a metade de cima da tela e a rosa usa a de baixo. Quem bater perde a rodada, e ganha quem fizer 3.', 'Sozinho, tente bater o recorde da casa.'],
    prep: `<h2>Coma, cresça e não bata</h2><div id="w-modo" class="opcoes"><button data-v="duelo">Duelo</button><button data-v="so">Sozinho</button></div><div class="quem-joga" id="w-nomes"></div><p id="w-rec" class="dica"></p><button class="b" id="w-ir">Começar</button>`,
    mesa: `<div class="placar"></div><canvas id="w-tela" aria-label="Horta da minhoca"></canvas><p class="fala" aria-live="polite"></p>`
  });
  opcoesSemSom('w-modo', modo, v => { modo = v; $('w-nomes').hidden = v === 'so'; $('w-rec').textContent = v === 'so' ? `Recorde da casa: ${pontosTxt(ler('rec-minhoca', 0))}.` : 'Um dedo de cada em sua metade da tela.' });
  const c = $('w-tela'), x = c.getContext('2d'), solo = document.createElement('canvas');
  $('w-ir').onclick = () => { vit = [0, 0]; T.abre(); rodada() };
  function mede() { medeCanvas(c); L = Math.max(12, Math.floor(c.height / (c.width / C))); lado = Math.min(c.width / C, c.height / L); ox = (c.width - lado * C) / 2; oy = (c.height - lado * L) / 2;
    // a terra não muda: é desenhada uma vez só e copiada a cada quadro
    solo.width = c.width; solo.height = c.height; const z = solo.getContext('2d'), s = lado; z.fillStyle = '#cf9b6c'; z.fillRect(0, 0, c.width, c.height); z.translate(ox, oy);
    z.fillStyle = '#8a5a36'; z.beginPath(); z.roundRect(0, 0, C * s, L * s, s * .6); z.fill(); z.clip(); z.fillStyle = '#96653f'; for (let b = 0; b < L; b += 2) z.fillRect(0, b * s, C * s, s);
    if (modo === 'duelo') { z.fillStyle = '#ffffff30'; z.fillRect(0, L * s / 2 - s * .04, C * s, s * .08) }
  }
  function rodada() {
    mede(); dedos = {}; fimJ = false; t = 0; passo = .17; comida = []; const m = C >> 1;
    const cria = (cx, cy, dir) => ({ corpo: [0, 1, 2].map(i => [cx, cy - DIR[dir][1] * i]), rabo: [cx, cy - DIR[dir][1] * 3], dir, fila: [], cresce: 0, pts: 0, viva: true });
    ms = modo === 'duelo' ? [cria(m - 3, L - 5, 'u'), cria(m + 3, 4, 'd')] : [cria(m, L - 5, 'u')];
    planta(); planta(); placar(); T.fala(modo === 'duelo' ? `${quem(1)} em cima, ${quem(0)} embaixo.` : 'Deslize para virar.'); desenha(); contagem(T, () => laco = new Laco(quadro));
  }
  const placar = () => T.placar(modo === 'duelo' ? [0, 1].map(i => [`${quem(i)}: ${vit[i]}`, 1]) : [[pontosTxt(ms[0].pts), 1], [`Recorde: ${ler('rec-minhoca', 0)}`]]);
  const ocupa = (a, b) => ms.some(m => m.corpo.some(p => p[0] === a && p[1] === b));
  function planta() { let a, b, n = 0; do { a = Math.random() * C | 0; b = Math.random() * L | 0 } while (++n < 500 && (ocupa(a, b) || comida.some(f => f.a === a && f.b === b))); comida.push({ a, b, ouro: Math.random() < .14, t: 0 }) }
  function quadro(dt) {
    t += dt; comida.forEach(f => f.t += dt); if (t >= passo) { t -= passo; if (anda()) return } desenha();
  }
  function anda() {
    const nov = ms.map(m => { while (m.fila.length) { const d = m.fila.shift(); if (DIR[d][0] !== -DIR[m.dir][0] || DIR[d][1] !== -DIR[m.dir][1]) { m.dir = d; break } } const [a, b] = m.corpo[0], [p, q] = DIR[m.dir]; return [a + p, b + q] });
    ms.forEach((m, i) => { const f = comida.find(f => f.a === nov[i][0] && f.b === nov[i][1]); if (!f) return; comida.splice(comida.indexOf(f), 1); const v = f.ouro ? 3 : 1; m.cresce += v; m.pts += v; f.ouro ? som.pontos(3) : (nota(520 + m.pts * 12, 0, .07, 'triangle', .35, 820), sopro(0, .05, 2500, 1500, .15)); vibra(20); planta(); passo = Math.max(.09, passo * .98); if (modo === 'so') placar() });
    ms.forEach(m => { if (m.cresce) { m.cresce--; m.rabo = m.corpo.at(-1); m.parou = true } else { m.rabo = m.corpo.pop(); m.parou = false } });
    const bate = ms.map((m, i) => { const [a, b] = nov[i]; return a < 0 || b < 0 || a >= C || b >= L || ocupa(a, b) || ms.length > 1 && nov[1 - i][0] === a && nov[1 - i][1] === b });
    if (bate.includes(true)) { ms.forEach((m, i) => { if (m.parou) m.corpo.pop(); m.corpo.push(m.rabo); m.viva = !bate[i] }); t = passo; return fim(bate) }
    ms.forEach((m, i) => m.corpo.unshift(nov[i]));
  }
  function fim(bate) {
    laco.para(); fimJ = true; desenha(); som.apaga(); vibra([150, 50, 200]); reinicia(c, 'erro');
    if (modo === 'so') {
      const p = ms[0].pts, r = ler('rec-minhoca', 0); if (p > r) gravar('rec-minhoca', p);
      return depois = setTimeout(() => { if (T.mesa.hidden) return; if (p > r) festa(); aviso(pontosTxt(p), `<p>${p > r ? 'Novo recorde da casa!' : `O recorde é ${r}. Passe o celular e veja se o outro consegue.`}</p>`, [['Jogar de novo', rodada], ['Mudar o jogo', () => T.fecha()]]) }, 800);
    }
    const g = bate[0] && bate[1] ? -1 : bate[0] ? 1 : 0; if (g >= 0) vit[g]++; placar(); T.fala(g < 0 ? 'As duas bateram!' : `Ponto de ${quem(g)}!`);
    depois = setTimeout(() => { if (T.mesa.hidden) return; if (g >= 0 && vit[g] >= 3) { festa(); return aviso(`${quem(g)} venceu!`, `<p>${vit[g]} a ${vit[1 - g]}.</p>`, [['Revanche', () => { vit = [0, 0]; rodada() }], ['Mudar o jogo', () => T.fecha()]]) } rodada() }, 1500);
  }
  function desenha() {
    const s = lado, P = (a, b) => [(a + .5) * s, (b + .5) * s], f = Math.min(1, t / passo), mix = (p, q, f) => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f];
    x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(solo, 0, 0); x.translate(ox, oy);
    comida.forEach(q => {
      const [a, b] = P(q.a, q.b), z = Math.min(1, q.t * 5) * (1 + Math.sin(q.t * 5) * .07); x.save(); x.translate(a, b); x.scale(z, z);
      if (q.ouro) { x.fillStyle = '#ffc928'; for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(Math.cos(i * 1.257) * s * .24, Math.sin(i * 1.257) * s * .24, s * .19, 0, 7); x.fill() } x.fillStyle = '#fff3d6'; x.beginPath(); x.arc(0, 0, s * .16, 0, 7); x.fill() }
      else { x.rotate(-.6); x.fillStyle = '#9fd964'; x.beginPath(); x.ellipse(0, 0, s * .4, s * .23, 0, 0, 7); x.fill(); x.strokeStyle = '#3f7d2c'; x.lineWidth = s * .07; x.beginPath(); x.moveTo(-s * .46, 0); x.lineTo(s * .22, 0); x.stroke() } x.restore();
    });
    ms.forEach((m, i) => {
      const [cor, luz] = PELE[i], b = m.corpo, h = fimJ ? b[0] : mix(b[1], b[0], f), pts = [h, ...b.slice(1), ...(fimJ || m.parou ? [] : [mix(m.rabo, b.at(-1), f)])];
      const via = () => { x.beginPath(); pts.forEach((p, j) => x[j ? 'lineTo' : 'moveTo'](...P(...p))) }; x.lineCap = x.lineJoin = 'round';
      x.lineWidth = s * .78; x.strokeStyle = '#34111f40'; x.save(); x.translate(0, s * .1); via(); x.stroke(); x.restore(); x.strokeStyle = cor; via(); x.stroke();
      x.fillStyle = luz; x.beginPath(); b.slice(1).forEach(p => { const [u, v] = P(...p); x.moveTo(u + s * .13, v); x.arc(u, v, s * .13, 0, 7) }); x.fill();
      const [a, e] = P(...h); x.fillStyle = cor; x.beginPath(); x.arc(a, e, s * .52, 0, 7); x.fill(); const alvo = { u: 0, d: Math.PI, l: -Math.PI / 2, r: Math.PI / 2 }[m.dir]; m.giro ??= alvo;
      m.giro += Math.atan2(Math.sin(alvo - m.giro), Math.cos(alvo - m.giro)) * .3; carinha(x, a, e, s * .54, m.viva ? 'feliz' : 'susto', m.giro);
    });
  }
  // só entra na fila o que muda a direção: repetir o deslize não atrasa a próxima curva
  const vira = (i, d) => { const m = ms?.[i]; if (!m || fimJ) return; const u = m.fila.at(-1) || m.dir; if (DIR[d][0] === 0 === (DIR[u][0] === 0)) return; if (m.fila.length < 2) m.fila.push(d); else m.fila[1] = d };
  c.onpointerdown = e => { const r = c.getBoundingClientRect(); dedos[e.pointerId] = { i: modo === 'duelo' && e.clientY - r.y < r.height / 2 ? 1 : 0, x: e.clientX, y: e.clientY }; c.setPointerCapture(e.pointerId) };
  c.onpointermove = e => { const p = dedos?.[e.pointerId]; if (!p) return; const a = e.clientX - p.x, b = e.clientY - p.y; if (Math.max(Math.abs(a), Math.abs(b)) < 10) return; const d = Math.abs(a) > Math.abs(b) ? a > 0 ? 'r' : 'l' : b > 0 ? 'd' : 'u'; p.x = e.clientX; p.y = e.clientY; vira(p.i, d) };
  c.onpointerup = c.onpointercancel = e => { if (dedos) delete dedos[e.pointerId] };
  addEventListener('keydown', e => { if (T.mesa.hidden || !$('aviso').hidden) return; const a = { ArrowUp: 'u', ArrowDown: 'd', ArrowLeft: 'l', ArrowRight: 'r' }[e.key], w = { w: 'u', s: 'd', a: 'l', d: 'r' }[e.key]; if (a) { e.preventDefault(); vira(0, a) } if (w) vira(modo === 'duelo' ? 1 : 0, w) });
}
// Dedo Ligeiro: corrida de toques e teste de reflexo
{
  let modo = 'corrida', n, pts, fase, laco, sinal, depois;
  const T = telaJogo({
    id: 'dedo', nome: 'Dedo Ligeiro', cor: '#ff6b8b', aoSair: () => { laco?.para(); clearTimeout(depois); fase = 'fora' },
    regras: ['Deitem o celular na mesa. Cada um usa a sua metade da tela, com um dedo só.', 'Na Corrida, toque o máximo que puder em 10 segundos. O marcador do meio mostra quem está ganhando.', 'No Reflexo, espere a tela ficar amarela e toque primeiro. Tocar antes da hora dá o ponto ao outro.', 'A Corrida tem 3 rodadas. No Reflexo, ganha quem fizer 5 pontos.'],
    prep: `<h2>Quem tem o dedo mais rápido?</h2><div class="quem-joga"></div><div id="z-modo" class="opcoes"><button data-v="corrida">Corrida</button><button data-v="reflexo">Reflexo</button></div><p id="z-txt" class="dica"></p><button class="b" id="z-ir">Começar</button>`,
    mesa: `<div class="lado cima" data-j="1"></div><div id="z-corda"><i></i></div><div class="lado" data-j="0"></div>`
  });
  opcoesSemSom('z-modo', modo, v => { modo = v; $('z-txt').textContent = v === 'corrida' ? 'Dez segundos de toques sem parar.' : 'Espere o amarelo. Queimou, perdeu o ponto.' });
  const lados = [...T.mesa.querySelectorAll('.lado')].sort((a, b) => a.dataset.j - b.dataset.j), corda = $('z-corda').firstChild;
  const texto = (i, a, b = '') => lados[i].innerHTML = `<b>${esc(a)}</b><small>${esc(b)}</small>`, meta = () => modo === 'corrida' ? 2 : 5;
  $('z-ir').onclick = comeca;
  function comeca() { pts = [0, 0]; T.abre(); rodada() }
  function rodada() {
    n = [0, 0]; fase = 'conta'; corda.style.transform = ''; lados.forEach((l, i) => { l.className = 'lado j' + i + (i ? ' cima' : ''); texto(i, quem(i), `${pontosTxt(pts[i])}`) });
    contagem(T, modo === 'corrida' ? corrida : reflexo);
  }
  function corrida() {
    let t = 10, v = 11; fase = 'corre'; [0, 1].forEach(i => texto(i, 'TOQUE!'));
    laco = new Laco(dt => { t -= dt; const s = Math.ceil(t); if (s < v) { v = s; $('z-corda').dataset.s = Math.max(0, s); if (s <= 5 && s) som.tique(s <= 3 ? 1 : 5) } if (t <= 0) { laco.para(); som.apaga(); vibra([200, 60, 200]); ponto(n[0] === n[1] ? -1 : +(n[1] > n[0]), i => `${n[i]} toques`) } });
  }
  function reflexo() {
    let t = 1.4 + Math.random() * 3.6; fase = 'espera'; [0, 1].forEach(i => texto(i, 'Espere...', 'Ainda não'));
    laco = new Laco(dt => { t -= dt; if (t <= 0) { laco.para(); fase = 'ja'; sinal = performance.now(); lados.forEach((l, i) => { l.classList.add('ja'); texto(i, 'JÁ!') }); nota(1300, 0, .18, 'square', .3); vibra(40) } });
  }
  function ponto(g, txt) {
    fase = 'fim'; if (g >= 0) { pts[g]++; lados[g].classList.add('ganhou') } lados.forEach((l, i) => { l.classList.remove('ja'); texto(i, g < 0 ? 'Empate' : i === g ? 'Ponto seu!' : 'Quase!', `${txt(i)}, ${pontosTxt(pts[i])}`) }); som.pontos(g < 0 ? 0 : 4);
    clearTimeout(depois); depois = setTimeout(() => { if (T.mesa.hidden) return; if (g >= 0 && pts[g] >= meta()) { festa(); return aviso(`${quem(g)} venceu!`, `<p>${pts[g]} a ${pts[1 - g]}.</p>`, [['Revanche', comeca], ['Mudar o jogo', () => T.fecha()]]) } rodada() }, 2300);
  }
  lados.forEach((l, i) => toque(l, e => {
    if (e.cancelable) e.preventDefault();
    if (fase === 'corre' && laco.anda) {
      n[i]++; l.firstChild.textContent = n[i]; reinicia(l, 'toca'); nota((i ? 420 : 330) + (n[i] % 8) * 22, 0, .035, 'triangle', .28);
      corda.style.transform = `translateX(${Math.max(-44, Math.min(44, (n[0] - n[1]) * 3))}%)`;
    } else if (fase === 'espera' && laco.anda) { laco.para(); som.erro(); vibra(150); reinicia(l, 'trava'); ponto(1 - i, k => k === i ? 'Queimou a largada' : 'O outro queimou') }
    else if (fase === 'ja') { const ms = Math.round(performance.now() - sinal); estouro(l, ['#fff', '#34111f']); ponto(i, k => k === i ? `${ms} milésimos` : 'Chegou depois') }
  }));
}
