// Jogos com todo mundo em volta da tela: Ludo da Turma, Cuia Bode Rede, Corrida da Roça e Siga o Batuque
(() => {
  'use strict';
  const viva = (T, ms, fn) => setTimeout(() => { if (!T.mesa.hidden) fn() }, ms);
  // Um botão por pessoa, metade de cada lado da tela. Quem está em cima vê de cabeça para baixo
  function zonas(T, n, rot, fn) {
    const c = T.q('.z-cima'), b = T.q('.z-baixo'), cima = n >> 1; [c, b].forEach(x => x.replaceChildren());
    return Array.from({ length: n }, (_, i) => {
      const z = document.createElement('button'); z.className = 'zona'; z.style.setProperty('--c', CORES8[i]); z.innerHTML = `${avatar(i)}<b>${esc(quem(i))}</b><small></small>`; z.setAttribute('aria-label', `${rot} ${quem(i)}`);
      toque(z, () => fn(i, z)); (i < cima ? c : b).append(z); return z;
    });
  }

  // ---------- Cuia Bode Rede
  (() => {
    const PAL = [
      ['Cuia', '<path d="M8 44h84Q92 90 50 90T8 44z" fill="#9c6b3f"/><ellipse cx="50" cy="44" rx="42" ry="13" fill="#5e3c1f"/><path d="M22 66l10 8 10-8 10 8 10-8 10 8" fill="none" stroke="#ffc928" stroke-width="5"/>'],
      ['Bode', '<path d="M28 34Q12 24 14 6q12 6 20 22M72 34Q88 24 86 6 74 12 66 28" fill="#9c6b3f"/><path d="M26 32q24-14 48 0l-6 38q-18 16-36 0z" fill="#fff3d6" stroke="#34111f" stroke-width="4"/><path d="M40 78h20L50 98z" fill="#34111f"/><circle cx="40" cy="46" r="5" fill="#34111f"/><circle cx="60" cy="46" r="5" fill="#34111f"/><path d="M42 64h16" stroke="#34111f" stroke-width="5" stroke-linecap="round"/>'],
      ['Rede', '<path d="M8 10v84M92 10v84" stroke="#34111f" stroke-width="8" stroke-linecap="round"/><path d="M8 28Q50 104 92 28 50 70 8 28z" fill="#e5484d"/><path d="M26 54v18M38 64v16M50 67v18M62 64v16M74 54v18" stroke="#ffc928" stroke-width="5" stroke-linecap="round"/>'],
      ['Bolo', '<path d="M10 52h80v34q-40 14-80 0z" fill="#ffb27a"/><path d="M10 52q0-20 40-20t40 20q-6 14-14 2-7 16-15 1-8 16-17 0-8 14-16-1-10 14-18-2z" fill="#ff8fab"/><path d="M47 14h6v20h-6z" fill="#2b7fd0"/><path d="M50 2q7 8 0 13-7-5 0-13z" fill="#ff9310"/>'],
      ['Fogo', '<path d="M50 4q34 32 30 58-4 32-30 32T20 62q0-18 14-30 2 14 10 16-4-24 6-44z" fill="#ff6a1f"/><path d="M52 46q18 20 12 34-5 10-14 10T36 78q0-14 16-32z" fill="#ffc928"/>']
    ];
    let z, cartas, passo, tempo, rest, janela, bateu, laco; const TOTAL = 45;
    const T = telaJogo({
      id: 'cuia', nome: 'Cuia, Bode, Rede', cor: '#ff9f5c', aoSair: () => laco?.para(),
      regras: ['O aparelho fala as palavras sempre na mesma ordem: <b>cuia, bode, rede, bolo, fogo</b>. E vira uma carta a cada palavra.', 'Se o desenho for igual à palavra do momento, todo mundo bate no próprio botão.', 'Quem bater por último leva o monte inteiro. Quem não bater também.', 'Bateu na hora errada? Leva 2 cartas.', `São ${TOTAL} cartas, cada vez mais rápido. Vence quem terminar com menos.`],
      prep: '<h2>Ouça uma coisa, veja outra</h2><div class="turma"></div><p class="dica">Ponham o aparelho no meio da mesa, com a mão no próprio botão.</p><button class="b ir">Começar</button>',
      mesa: '<div class="z-linha z-cima"></div><div id="cu-meio"><p class="cu-pal vira180" aria-hidden="true"></p><div id="cu-carta"></div><p class="cu-pal" aria-live="off"></p><output id="cu-n"></output></div><div class="z-linha z-baixo"></div>'
    });
    const G = turma(T.prep, 2, 8), carta = $('cu-carta');
    const conta = () => z.forEach((b, i) => b.querySelector('small').textContent = plural(cartas[i], 'carta', 'cartas'));
    const diz = t => T.mesa.querySelectorAll('.cu-pal').forEach(e => { e.textContent = t; reinicia(e, 'nova') });
    T.prep.querySelector('.ir').onclick = () => { T.abre(); comeca() };
    function comeca() { cartas = Array(G.n).fill(0); passo = 0; tempo = 1.55; janela = null; z = zonas(T, G.n, 'Bater por', bate); conta(); diz(''); carta.innerHTML = ''; $('cu-n').textContent = ''; T.monte = 0; contagem(T, () => { rest = 0; laco = new Laco(anda) }) }
    function anda(d) {
      if (janela) { janela.t -= d; if (janela.t <= 0) fecha(); return }
      rest -= d; if (rest > 0) return; if (passo >= TOTAL) return fim();
      const k = passo % 5, igual = Math.random() < .24 && T.monte > 1, c = igual ? k : (k + 1 + (Math.random() * 4 | 0)) % 5; passo++; T.monte++; tempo = Math.max(.72, tempo * .982); rest = tempo;
      diz(PAL[k][0]); carta.innerHTML = `<svg viewBox="0 0 100 100" aria-label="${PAL[c][0]}">${PAL[c][1]}</svg>`; reinicia(carta, 'vira'); $('cu-n').textContent = plural(T.monte, 'carta no monte', 'cartas no monte'); nota([392, 440, 494, 523, 587][k], 0, .12, 'triangle', .3);
      if (c === k) { janela = { t: Math.max(1.1, tempo * 1.4) }; bateu = [] }
    }
    function bate(i, b) {
      if (!laco?.anda) return; vibra(20);
      if (!janela) { cartas[i] += 2; conta(); som.erro(); return reinicia(b, 'errou') }
      if (bateu.includes(i)) return; bateu.push(i); som.estalo(1); reinicia(b, 'bateu'); b.classList.add('ok'); if (bateu.length >= G.n - 1 && G.n > 1) { if (bateu.length === G.n) return fecha(); janela.t = Math.min(janela.t, .5) }
    }
    function fecha() {
      const perde = z.map((_, i) => i).filter(i => !bateu.includes(i)); if (!perde.length) perde.push(bateu.at(-1));
      perde.forEach(i => { cartas[i] += T.monte; reinicia(z[i], 'errou') }); janela = null; T.monte = 0; som.apaga(); vibra([60, 40, 60]); conta(); z.forEach(b => b.classList.remove('ok')); diz(perde.length === G.n ? 'Ninguém bateu!' : perde.length > 1 ? 'Dormiram!' : `${quem(perde[0])} levou!`); carta.innerHTML = ''; $('cu-n').textContent = ''; rest = 1.7;
    }
    function fim() { laco.para(); diz('Acabou!'); viva(T, 900, () => podio(T, cartas, p => plural(p, 'carta', 'cartas'), comeca, { menor: true })) }
  })();

  // ---------- Corrida da Roça
  (() => {
    let z, pos, pts, volta, vai, muda, laco, perdoa, chegou; const VOLTAS = 3, PASSO = 1 / 42;
    const T = telaJogo({
      id: 'corrida', nome: 'Corrida da Roça', cor: '#9fd06a', aoSair: () => laco?.para(),
      regras: ['Cada pessoa tem um botão. Toque sem parar para o seu bicho correr.', 'Quando o galo cantar e aparecer <b>PARE!</b>, tire o dedo.', 'Quem tocar no PARE! volta um pedaço do caminho.', `São ${VOLTAS} corridas. O primeiro ganha 3 pontos, o segundo 2 e o terceiro 1.`],
      prep: '<h2>Corre, mas para na hora</h2><div class="turma"></div><p class="dica">Aparelho no meio da mesa. Cada um com o dedo no próprio botão.</p><button class="b ir">Começar</button>',
      mesa: '<div class="z-linha z-cima"></div><div id="cr-pista"><div id="cr-sinal"><b class="vira180" aria-hidden="true"></b><b role="status"></b></div><div id="cr-raias"></div></div><div class="z-linha z-baixo"></div>'
    });
    const G = turma(T.prep, 2, 8), pista = $('cr-pista'), raias = $('cr-raias');
    T.prep.querySelector('.ir').onclick = () => { pts = Array(G.n).fill(0); volta = 0; T.abre(); larga() };
    const sinal = t => $('cr-sinal').querySelectorAll('b').forEach(b => b.textContent = t);
    function larga() {
      volta++; pos = Array(G.n).fill(0); chegou = []; vai = false; pista.className = ''; sinal(`Corrida ${volta} de ${VOLTAS}`); z = zonas(T, G.n, 'Correr com', corre); z.forEach((b, i) => b.querySelector('small').textContent = plural(pts[i], 'ponto', 'pontos'));
      raias.innerHTML = pos.map((_, i) => `<div style="--c:${CORES8[i]}"><i>${avatar(i)}</i></div>`).join(''); contagem(T, () => { troca(true); laco = new Laco(anda) });
    }
    function troca(v) { vai = v; muda = v ? 1.3 + Math.random() * 2.4 : .9 + Math.random() * 1.1; perdoa = v ? 0 : .28; pista.className = v ? 'vai' : 'pare'; sinal(v ? 'Corre!' : 'PARE!'); if (v) som.acende(); else { nota(620, 0, .1, 'sawtooth', .22, 900); nota(900, .1, .28, 'sawtooth', .22, 520); vibra(60) } }
    function anda(d) { muda -= d; perdoa -= d; if (muda <= 0) troca(!vai) }
    function corre(i, b) {
      if (!laco?.anda || chegou.includes(i)) return; const r = raias.children[i];
      if (vai) { pos[i] = Math.min(1, pos[i] + PASSO); reinicia(b, 'bateu'); if (Math.random() < .3) som.passo(pos[i] * 100) } else if (perdoa <= 0) { pos[i] = Math.max(0, pos[i] - .11); som.erro(); reinicia(b, 'errou') }
      r.style.setProperty('--p', pos[i]); r.classList.toggle('pulo'); if (pos[i] >= 1) { chegou.push(i); som.acerto(); b.querySelector('small').textContent = `${chegou.length}º lugar`; estouro(r, ['#fff', CORES8[i]]); if (chegou.length >= Math.min(3, G.n - 1)) fim() }
    }
    function fim() {
      laco.para(); pista.className = ''; sinal('Chegaram!'); chegou.forEach((i, k) => { pts[i] += 3 - k }); const acabou = volta >= VOLTAS;
      viva(T, 1200, () => acabou ? podio(T, pts, p => plural(p, 'ponto', 'pontos'), () => { pts.fill(0); volta = 0; larga() }) : aviso(`${quem(chegou[0])} chegou primeiro!`, `<ul class="podio">${chegou.map((i, k) => `<li class="${k ? '' : 'um'}">${avatar(i)}<span>${esc(quem(i))}</span><b>+${3 - k}</b></li>`).join('')}</ul>`, [['Próxima corrida', larga]]));
    }
  })();

  // ---------- Siga o Batuque
  (() => {
    const TAMBOR = [['#ff7d6e', 131], ['#ffc928', 196], ['#4a9be8', 262], ['#3dab6e', 330], ['#b99cff', 392], ['#ff9a3d', 523]];
    let seq, k, vezDe, vivos, ordem, trava, solo;
    const T = telaJogo({
      id: 'batuque', nome: 'Siga o Batuque', cor: '#e9a0c9', aoSair: () => { trava = true },
      regras: ['Em grupo: a primeira pessoa toca um tambor.', 'A próxima repete tudo o que veio antes e acrescenta mais um toque.', 'Errou a ordem? Sai da roda, e o batuque recomeça do zero.', 'Quem sobrar por último vence.', 'Sozinho: o aparelho toca, e você repete. Cada acerto deixa o batuque maior.'],
      prep: '<h2>Repita e acrescente um</h2><div class="turma"></div><p class="recorde"></p><button class="b ir">Começar</button>',
      mesa: `<div class="lista"></div><p class="fala" aria-live="polite"></p><div id="bq-mesa">${TAMBOR.map(([c], i) => `<button style="--c:${c}" data-t="${i}" aria-label="Tambor ${i + 1}"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M8 34v34q42 34 84 0V34z" fill="${c}"/><path d="M8 40l14 34M92 40L78 74M36 48l4 36M64 48l-4 36" stroke="#34111f" stroke-width="4"/><ellipse cx="50" cy="34" rx="42" ry="20" fill="#fff3d6" stroke="#34111f" stroke-width="5"/></svg></button>`).join('')}</div><div id="bq-pontos"></div>`
    });
    const G = turma(T.prep, 1, 8), mesa = $('bq-mesa'), rec = () => { const r = ler('rec-batuque', 0); T.prep.querySelector('.recorde').textContent = r ? `Recorde sozinho: ${plural(r, 'toque', 'toques')}` : '' }; document.addEventListener('tela', rec);
    const bate = i => { const b = mesa.children[i]; reinicia(b, 'soa'); nota(TAMBOR[i][1], 0, .22, 'triangle', .5, TAMBOR[i][1] * .72); sopro(0, .05, 900, 300, .25) };
    const pontos = () => { $('bq-pontos').innerHTML = `<b>${seq.length}</b> ${seq.length === 1 ? 'toque' : 'toques'}` };
    const pinta = () => solo ? T.q('.lista').replaceChildren() : rostos(T.q('.lista'), G.n, i => ({ vez: i === vezDe, fora: !vivos[i], humor: vivos[i] ? 'feliz' : 'triste' }));
    T.prep.querySelector('.ir').onclick = () => { T.abre(); comeca() };
    function comeca() { solo = G.n === 1; vivos = Array(G.n).fill(true); vezDe = 0; seq = []; solo ? toca() : vez() }
    function vez() { k = 0; trava = false; pinta(); pontos(); T.fala(seq.length ? `${quem(vezDe)}: repita tudo e acrescente um.` : `${quem(vezDe)}: comece com um toque.`) }
    function toca() { trava = true; seq.push(Math.random() * 6 | 0); k = 0; pinta(); pontos(); T.fala('Escute...'); const ms = Math.max(260, 560 - seq.length * 22); seq.forEach((t, i) => viva(T, 600 + i * ms, () => bate(t))); viva(T, 600 + seq.length * ms, () => { trava = false; T.fala('Sua vez!') }) }
    [...mesa.children].forEach((b, i) => toque(b, () => {
      if (trava) return; vibra(12); bate(i);
      if (k < seq.length) { if (seq[k] !== i) return errou(); k++; if (solo && k === seq.length) { trava = true; som.acerto(); viva(T, 500, toca) } else if (!solo && k === seq.length) T.fala('Isso! Agora acrescente um.'); return }
      seq.push(i); pontos(); trava = true; som.tique(9); viva(T, 420, () => { do vezDe = (vezDe + 1) % G.n; while (!vivos[vezDe]); vez() });
    }));
    function errou() {
      trava = true; som.erro(); vibra([90, 50, 90]); reinicia(mesa, 'nega'); mesa.children[seq[k]].classList.add('certo'); setTimeout(() => mesa.querySelector('.certo')?.classList.remove('certo'), 1300);
      if (solo) { const n = seq.length - 1, r = ler('rec-batuque', 0); if (n > r) gravar('rec-batuque', n); return viva(T, 1100, () => { n > r && festa(); aviso(plural(n, 'toque', 'toques'), `<p>${n > r ? 'Novo recorde!' : `Seu recorde é ${r}.`}</p>`, [['Jogar de novo', comeca], ['Mudar o jogo', () => T.fecha()]]) }) }
      vivos[vezDe] = false; pinta(); T.fala(`${quem(vezDe)} saiu da roda.`); const v = vivos.map((x, i) => x ? i : -1).filter(i => i >= 0);
      viva(T, 1400, () => { if (v.length === 1) { festa(); som.vitoria(); return aviso(`${quem(v[0])} venceu!`, `<div class="passe">${avatar(v[0])}<p>Memória de elefante.</p></div>`, [['Jogar de novo', comeca], ['Mudar o jogo', () => T.fecha()]]) } seq = []; do vezDe = (vezDe + 1) % G.n; while (!vivos[vezDe]); vez() });
    }
  })();

  // ---------- Ludo da Turma
  (() => {
    const CAM = []; const reta = (x, y, a, b, n) => { for (let i = 0; i < n; i++) CAM.push([x + a * i, y + b * i]) };
    reta(1, 6, 1, 0, 5); reta(6, 5, 0, -1, 6); reta(7, 0, 0, 0, 1); reta(8, 0, 0, 1, 6); reta(9, 6, 1, 0, 6); reta(14, 7, 0, 0, 1); reta(14, 8, -1, 0, 6); reta(8, 9, 0, 1, 6); reta(7, 14, 0, 0, 1); reta(6, 14, 0, -1, 6); reta(5, 8, -1, 0, 6); reta(0, 7, 0, 0, 1); reta(0, 6, 0, 0, 1);
    const SAI = [0, 13, 26, 39], CASA = [[0, 0], [9, 0], [9, 9], [0, 9]], FIMC = [[1, 7, 1, 0], [7, 1, 0, 1], [13, 7, -1, 0], [7, 13, 0, -1]], SEG = SAI.flatMap(s => [s, (s + 8) % 52]), COR = l => CORES8[jog[l]?.c ?? l];
    let jog, pecas, vezDe, dado, seis, robos = 1, qtd = 2, ocupado, rodada = 0;
    const cel = (l, p, i) => p < 0 ? [CASA[l][0] + 1.6 + (i % 2) * 1.8, CASA[l][1] + 1.9 + (i >> 1) * 1.8] : p < 51 ? CAM[(SAI[l] + p) % 52] : p < 56 ? [FIMC[l][0] + FIMC[l][2] * (p - 51), FIMC[l][1] + FIMC[l][3] * (p - 51)] : [7 + [-.85, 0, .85, 0][l], 7 + [0, -.85, 0, .85][l]];
    const T = telaJogo({
      id: 'ludo', nome: 'Ludo da Turma', cor: '#7fd3e8', aoSair: () => { rodada++ },
      regras: ['Tirou 6? Pode pôr uma peça na rua, e joga de novo.', 'As peças dão a volta no tabuleiro e entram na trilha da própria cor.', 'Caiu em cima de alguém? A peça da pessoa volta para casa, e você joga de novo.', 'Nas casas com estrela, ninguém é pego.', 'Para entrar no centro, o número precisa ser exato. Três 6 seguidos perdem a vez.', 'Vence quem levar todas as peças ao centro primeiro. Os robôs completam a mesa, se vocês quiserem.'],
      prep: '<h2>Quem chega em casa primeiro?</h2><div class="turma"></div><p>Peças de cada um</p><div id="lu-q" class="opcoes"><button data-v="2">2, rápido</button><button data-v="4">4, completo</button></div><p>Lugares vazios</p><div id="lu-r" class="opcoes"><button data-v="1">Robôs</button><button data-v="0">Ninguém</button></div><button class="b ir">Começar</button>',
      mesa: '<div id="lu-tab"></div><div class="lu-pe"><p class="fala" aria-live="polite"></p><button id="lu-dado" aria-label="Rolar o dado"></button></div>'
    });
    const G = turma(T.prep, 1, 4), tab = $('lu-tab'), bd = $('lu-dado'); opcoesSemSom('lu-q', 2, v => qtd = +v); opcoesSemSom('lu-r', 1, v => robos = +v);
    const FACE = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]], face = n => `<svg viewBox="0 0 60 60" aria-hidden="true">${FACE[n].map(p => `<circle cx="${14 + p % 3 * 16}" cy="${14 + (p / 3 | 0) * 16}" r="5.6"/>`).join('')}</svg>`;
    const nome = l => jog[l].robo ? 'Robô ' + ['Zinco', 'Faísca', 'Parafuso', 'Lata'][jog[l].c] : quem(jog[l].i);
    function monta() {
      const est = (x, y) => `<path d="M${x + .5} ${y + .14}l.11.25.27.03-.2.18.06.27-.24-.14-.24.14.06-.27-.2-.18.27-.03z" fill="#34111f" opacity=".45"/>`;
      tab.innerHTML = `<svg viewBox="-.2 -.2 15.4 15.4"><rect x="-.2" y="-.2" width="15.4" height="15.4" rx=".8" fill="#fff3d6"/>${[0, 1, 2, 3].map(l => { const [x, y] = CASA[l], j = jog[l]; return `<g opacity="${j ? 1 : .35}"><rect x="${x + .15}" y="${y + .15}" width="5.7" height="5.7" rx=".9" fill="${j ? COR(l) : '#d9c7a0'}"/><rect x="${x + 1}" y="${y + 1.25}" width="4" height="3.9" rx=".7" fill="#fff3d6"/>${j ? `<text x="${x + 3}" y="${y + .95}" text-anchor="middle" font-size=".72" font-weight="800">${esc(nome(l))}</text>` : ''}</g>` }).join('')}
      ${CAM.map(([x, y], i) => `<rect x="${x + .05}" y="${y + .05}" width=".9" height=".9" rx=".2" fill="${SAI.includes(i) ? COR(SAI.indexOf(i)) : '#f1d49b'}"/>${SEG.includes(i) ? est(x, y) : ''}`).join('')}${[0, 1, 2, 3].map(l => [0, 1, 2, 3, 4].map(k => { const [x, y] = cel(l, 51 + k); return `<rect x="${x + .05}" y="${y + .05}" width=".9" height=".9" rx=".2" fill="${COR(l)}"/>` }).join('')).join('')}
      <path d="M6 6L9 6 7.500 7.500z" fill="${COR(1)}"/><path d="M9 6L9 9 7.500 7.500z" fill="${COR(2)}"/><path d="M9 9L6 9 7.500 7.500z" fill="${COR(3)}"/><path d="M6 9L6 6 7.500 7.500z" fill="${COR(0)}"/><g id="lu-pecas">${pecas.map((p, k) => `<g class="lu-p" data-k="${k}" role="button" aria-label="Peça de ${esc(nome(p.l))}"><g><circle cx=".5" cy=".5" r=".95" fill="transparent"/><path d="M.12.86Q.1.16.5.1.9.16.88.86.5 1 .12.86z" fill="${COR(p.l)}" stroke="#34111f" stroke-width=".08"/><circle cx=".38" cy=".46" r=".07"/><circle cx=".62" cy=".46" r=".07"/><path d="M.38.64q.12.1.24 0" fill="none" stroke="#34111f" stroke-width=".06" stroke-linecap="round"/></g></g>`).join('')}</g></svg>`.replace(/7\.500/g, '7.5');
      poe();
    }
    function poe() {
      const chave = p => cel(p.l, p.p, p.i).map(v => v.toFixed(1)).join(), n = {}; pecas.forEach(p => { (n[chave(p)] ||= []).push(p) });
      pecas.forEach((p, k) => { const [x, y] = cel(p.l, p.p, p.i), g = n[chave(p)], q = g.indexOf(p), d = g.length > 1 ? (q - (g.length - 1) / 2) * .34 : 0; $('lu-pecas').children[k].style.transform = `translate(${x + d}px,${y - (g.length > 1 ? .08 * q : 0)}px)` });
    }
    const podem = () => pecas.map((p, k) => k).filter(k => { const p = pecas[k]; return p.l === vezDe && (p.p < 0 ? dado === 6 : p.p + dado <= 56) });
    T.prep.querySelector('.ir').onclick = () => { T.abre(); comeca() };
    function comeca() {
      rodada++; const lug = G.n === 2 && !robos ? [0, 2] : [0, 1, 2, 3].slice(0, robos || G.n === 1 ? 4 : G.n); jog = [null, null, null, null]; const ass = G.n === 2 ? [0, 2] : [0, 1, 2, 3].slice(0, G.n); lug.forEach(l => { const i = ass.indexOf(l); jog[l] = i >= 0 ? { i, c: i } : { robo: true } }); { let livre = G.n; [0, 1, 2, 3].forEach(l => { if (!jog[l]) return; if (jog[l].robo) jog[l].c = livre++ }) }
      pecas = lug.flatMap(l => Array.from({ length: qtd }, (_, i) => ({ l, i, p: qtd === 2 && !i ? 0 : -1 }))); vezDe = lug[Math.random() * lug.length | 0]; seis = 0; monta(); vez();
    }
    function vez() {
      dado = 0; ocupado = false; bd.style.setProperty('--c', COR(vezDe)); bd.className = 'espera'; bd.innerHTML = face(5); marca([]); const r = jog[vezDe].robo; T.fala(r ? `${nome(vezDe)} vai jogar...` : `${nome(vezDe)}, role o dado!`); bd.disabled = !!r; if (r) depois(620, rola);
    }
    const depois = (ms, fn) => { const r = rodada; viva(T, ms, () => { if (r === rodada) fn() }) };
    const marca = l => [...$('lu-pecas').children].forEach((g, k) => { g.classList.toggle('pode', l.includes(k)); if (l.includes(k)) g.setAttribute('tabindex', 0); else g.removeAttribute('tabindex') });
    bd.onclick = () => { if (!ocupado && !jog[vezDe]?.robo) rola() };
    function rola() {
      if (ocupado) return; ocupado = true; bd.className = 'gira'; bd.disabled = true; dado = 1 + (Math.random() * 6 | 0); let n = 0; const f = () => { bd.innerHTML = face(1 + (Math.random() * 6 | 0)); som.estalo(n % 2); if (++n < 7) depois(70, f); else { bd.innerHTML = face(dado); bd.className = 'parou'; vibra(20); lance() } }; f();
    }
    function lance() {
      seis = dado === 6 ? seis + 1 : 0; if (seis === 3) { T.fala('Três 6 seguidos! Perdeu a vez.'); som.erro(); return depois(1100, passa) }
      const l = podem(); if (!l.length) { T.fala(`${dado}. Sem jogada.`); return depois(800, passa) }
      const r = jog[vezDe].robo, unicas = new Set(l.map(k => pecas[k].p)); if (r) return depois(450, () => move(melhor(l))); if (unicas.size === 1) return depois(260, () => move(l[0]));
      T.fala(`${dado}! Escolha uma peça.`); marca(l);
    }
    // o robô prefere pegar alguém, chegar, sair de casa e fugir do perigo
    function melhor(l) {
      const nota1 = k => { const p = pecas[k], n = p.p < 0 ? 0 : p.p + dado; let v = n / 20 + Math.random(); if (n === 56) v += 9; if (n < 51) { const a = (SAI[p.l] + n) % 52, s = SEG.includes(a); if (!s && pecas.some(o => o.l !== p.l && o.p >= 0 && o.p < 51 && (SAI[o.l] + o.p) % 52 === a)) v += 12; if (s) v += 2 } else v += 3; if (p.p < 0) v += 6; return v }; return l.map(k => [nota1(k), k]).sort((a, b) => b[0] - a[0])[0][1];
    }
    tab.addEventListener('click', e => { const g = e.target.closest('.pode'); if (g) { marca([]); move(+g.dataset.k) } });
    tab.addEventListener('keydown', e => { const g = e.target.closest?.('.pode'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); marca([]); move(+g.dataset.k) } });
    function move(k) {
      const p = pecas[k], g = $('lu-pecas').children[k]; $('lu-pecas').dataset.ativa = k; let n = p.p < 0 ? 1 : dado; const passo = () => { p.p++; poe(); reinicia(g, 'pula'); som.passo(p.p); if (--n > 0) depois(130, passo); else depois(200, () => chega(p)) }; passo();
    }
    function chega(p) {
      let extra = dado === 6; if (p.p < 51) { const a = (SAI[p.l] + p.p) % 52; if (!SEG.includes(a)) { const v = pecas.filter(o => o.l !== p.l && o.p >= 0 && o.p < 51 && (SAI[o.l] + o.p) % 52 === a); if (v.length) { v.forEach(o => o.p = -1); poe(); extra = true; som.nuvem(); vibra([60, 30, 60]); T.fala(`${nome(p.l)} mandou ${nome(v[0].l)} para casa!`) } } }
      if (p.p === 56) { extra = true; som.acerto(); estouro(bd, ['#fff', COR(p.l)]); if (pecas.every(o => o.l !== p.l || o.p === 56)) return fim(p.l) }
      depois(extra && dado !== 6 ? 900 : 350, extra ? vez : passa);
    }
    function passa() { seis = 0; do vezDe = (vezDe + 1) % 4; while (!jog[vezDe]); vez() }
    function fim(l) {
      const soma = m => pecas.filter(p => p.l === m).reduce((s, p) => s + Math.max(0, p.p), 0), ord = [0, 1, 2, 3].filter(m => jog[m]).sort((a, b) => soma(b) - soma(a)); T.fala(''); festa(); som.vitoria();
      depois(900, () => aviso(`${nome(l)} venceu!`, `<ul class="podio">${ord.map(m => `<li class="${m === l ? 'um' : ''}">${avatar(jog[m].c, m === l ? 'feliz' : 'dorme')}<span>${esc(nome(m))}</span><b>${pecas.filter(p => p.l === m && p.p === 56).length} de ${qtd}</b></li>`).join('')}</ul>`, [['Jogar de novo', comeca], ['Mudar o jogo', () => T.fecha()]]));
    }
  })();
})();
