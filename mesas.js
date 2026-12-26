// Velha sem Fim
{
  const LINHAS = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  let modo = 'semfim', casas, ordem, vez, pts = [0, 0], fim, comecou = 1;
  const T = telaJogo({
    id: 'velha', nome: 'Velha sem Fim', cor: '#ffa94d', aoSair: () => { fim = true },
    regras: ['Na sua vez, toque numa casa vazia para pôr sua peça.', 'Ganha a rodada quem fizer três em linha: deitada, em pé ou na diagonal.', 'No modo Sem fim, cada um só tem três peças. Ao pôr a quarta, a mais antiga some. Ela fica clarinha para avisar.', 'No modo Clássico, as peças ficam e pode dar velha.', 'Ganha a partida quem fizer 3 rodadas primeiro.'],
    prep: `<h2>Três em linha</h2><div class="quem-joga"></div><p>Modo</p><div id="v-modo" class="opcoes"><button data-v="semfim">Sem fim</button><button data-v="classico">Clássico</button></div><p id="v-txt" class="dica"></p><button class="b" id="v-ir">Começar</button>`,
    mesa: `<div class="placar"></div><svg id="v-mesa" viewBox="0 0 330 330" aria-label="Tabuleiro da velha"></svg><p class="fala" aria-live="polite"></p><div class="bots"></div>`
  });
  opcoesSemSom('v-modo', modo, v => { modo = v; $('v-txt').textContent = v === 'semfim' ? 'Só três peças para cada um: a mais antiga some e nunca dá velha.' : 'As peças ficam na mesa até o fim.' });
  $('v-ir').onclick = () => { pts = [0, 0]; T.abre(); rodada() };
  function rodada() { casas = Array(9).fill(null); ordem = [[], []]; vez = comecou = 1 - comecou; fim = false; som.carta(); pinta(); T.fala(`${quem(vez)} começa.`) }
  const rosto = `<circle cx="-9" cy="-6" r="4.5"/><circle cx="9" cy="-6" r="4.5"/><path d="M-7 5q7 7 14 0" fill="none" stroke="#34111f" stroke-width="4" stroke-linecap="round"/>`;
  const peca = q => q ? `<circle r="31" fill="none" stroke="#ff5f6d" stroke-width="17"/>${rosto}` : `<path d="M-27 -27L27 27M27 -27L-27 27" stroke="#2b7fd0" stroke-width="23" stroke-linecap="round"/>${rosto}`;
  function pinta(nova, linha = []) {
    const velha = modo === 'semfim' && !fim && ordem[vez].length === 3 ? ordem[vez][0] : -1;
    $('v-mesa').innerHTML = casas.map((q, i) => {
      const x = i % 3 * 108 + 7, y = (i / 3 | 0) * 108 + 7;
      return `<rect class="casa-v" data-i="${i}" x="${x}" y="${y}" width="100" height="100" rx="22" tabindex="${q === null ? 0 : -1}" role="button" aria-label="Casa ${i + 1}${q === null ? '' : ', ' + esc(quem(q))}"/>` + (q === null ? '' : `<g transform="translate(${x + 50} ${y + 50})"><g class="peca ${i === nova ? 'nova' : ''} ${i === velha ? 'velha' : ''} ${linha.includes(i) ? 'ganha' : ''}">${peca(q)}</g></g>`);
    }).join('');
    T.placar([0, 1].map(i => [`${i ? 'O' : 'X'} ${quem(i)}: ${pts[i]}`, i === vez && !fim]));
  }
  function joga(i) {
    if (fim || casas[i] !== null) return;
    if (modo === 'semfim' && ordem[vez].length === 3) casas[ordem[vez].shift()] = null;
    casas[i] = vez; ordem[vez].push(i); vez ? som.solta() : som.tecla(); vibra(18);
    const l = LINHAS.find(l => l.every(k => casas[k] === vez));
    if (l) {
      fim = true; const g = vez; pts[g]++; pinta(i, l); som.pontos(4); vibra([40, 40, 80]); T.fala(`${quem(g)} fechou a linha!`);
      return setTimeout(() => {
        if (T.mesa.hidden) return;
        if (pts[g] < 3) return T.botoes(['Próxima rodada', () => { T.botoes(); rodada() }]);
        festa(); aviso(`${quem(g)} venceu!`, `<p>${pts[g]} a ${pts[1 - g]}.</p>`, [['Revanche', () => { pts = [0, 0]; rodada() }], ['Mudar o jogo', () => T.fecha()]]);
      }, 700);
    }
    if (casas.every(c => c !== null)) { fim = true; pinta(i); som.pontos(0); T.fala('Deu velha!'); return T.botoes(['Próxima rodada', () => { T.botoes(); rodada() }]) }
    vez = 1 - vez; pinta(i); T.fala(`Vez de ${quem(vez)}.`);
  }
  $('v-mesa').onclick = e => { const i = e.target.dataset.i; if (i) joga(+i) };
  $('v-mesa').onkeydown = e => { const i = e.target.dataset?.i; if (i && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); joga(+i) } };
}
// Salve a Galinha: adivinhar a palavra letra por letra
{
  const ABC = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'], VIDAS = 6, TINTAS = ['#ff7d6e', '#ffc928', '#2b7fd0', '#2f9e6b', '#c3adff', '#ff9310'];
  const limpa = c => c.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase(), cats = Object.keys(QUEM);
  const tiras = Object.fromEntries(cats.map(c => [c, baralho(QUEM[c].filter(p => p.length <= 20))]));
  let fonte = 'sorteio', cat = 'Surpresa', palavra, dica, ditas, vidas, vez, pts, vivo;
  const T = telaJogo({
    id: 'forca', nome: 'Salve a Galinha', cor: '#bfe6ff', aoSair: () => { vivo = false },
    regras: ['A galinha voa presa em 6 balões. Cada letra errada estoura um.', 'Toque nas letras que você acha que a palavra tem. Acento e cedilha não contam.', 'Descobriu a palavra inteira? Um ponto para você.', 'Se todos os balões estourarem, a galinha cai no palheiro. Ela fica bem, mas o ponto vai para o outro.', 'Vocês se revezam. Ganha quem fizer 5 pontos.', 'No modo Digitar, um escreve a palavra e o outro adivinha.'],
    prep: `<h2>Não deixe os balões estourarem</h2><div class="quem-joga"></div><p>Palavras</p><div id="f-fonte" class="opcoes"><button data-v="sorteio">Sortear</button><button data-v="digitar">Digitar</button></div><div id="f-cats" class="cats"></div><button class="b" id="f-ir">Começar</button>`,
    mesa: `<div class="placar"></div><svg id="f-cena" viewBox="0 0 400 230" aria-hidden="true"></svg><p id="f-dica"></p><div id="f-pal" aria-live="polite"></div><p class="fala" aria-live="polite" hidden></p><div class="teclado"></div>`
  });
  $('f-cats').innerHTML = [...cats, 'Surpresa'].map((c, i) => `<button style="--i:${i}" data-c="${c}">${c}</button>`).join('');
  opcoesSemSom('f-fonte', fonte, v => { fonte = v; $('f-cats').hidden = v !== 'sorteio'; $('f-ir').hidden = v === 'sorteio' });
  $('f-cats').onclick = e => { const c = e.target.dataset.c; if (c) { cat = c; som.tecla(); partida() } };
  $('f-ir').onclick = partida;
  const teclas = T.q('.teclado');
  teclas.innerHTML = ABC.map(l => `<button data-l="${l}">${l}</button>`).join('');
  teclas.onclick = e => e.target.dataset.l && chuta(e.target.dataset.l);
  document.addEventListener('keydown', e => { if (vivo && $('aviso').hidden && !T.mesa.hidden && /^[a-zA-Z]$/.test(e.key) && !e.ctrlKey && !e.metaKey) chuta(e.key.toUpperCase()) });
  function partida() { pts = [0, 0]; vez = 0; T.abre(); proxima() }
  function proxima() {
    if (fonte === 'sorteio') { dica = cat === 'Surpresa' ? embaralha(cats)[0] : cat; palavra = tiras[dica](); return comeca() }
    vivo = false; ditas = new Set; vidas = VIDAS; palavra = ''; dica = ''; pinta(); cena();
    aviso(`${quem(1 - vez)} escolhe`, `<p>${esc(quem(vez))}, não olhe!</p><label for="f-in">Palavra secreta</label><input id="f-in" maxlength="20" autocomplete="off"><label for="f-di">Dica</label><input id="f-di" maxlength="40" autocomplete="off"><p id="f-erro" class="dica"></p>`, [['Pronto', () => {
      palavra = $('f-in').value.trim().replace(/\s+/g, ' '); dica = $('f-di').value.trim() || 'Sem dica';
      if ((limpa(palavra).match(/[A-Z]/g) || []).length < 3) { $('aviso').hidden = false; $('f-erro').textContent = 'Use pelo menos 3 letras.'; return som.erro() }
      comeca();
    }]]);
    setTimeout(() => $('f-in')?.focus(), 50);
  }
  function comeca() { ditas = new Set; vidas = VIDAS; vivo = true; som.carta(); pinta(); cena() }
  function pinta(nova) {
    T.placar([0, 1].map(i => [`${quem(i)}: ${pts[i]}`, i === vez])); $('f-dica').textContent = dica;
    $('f-pal').innerHTML = palavra.split(' ').map(p => `<span>${[...p].map(c => { const l = limpa(c); return !/[A-Z]/.test(l) ? `<i class="fixo">${esc(c)}</i>` : ditas.has(l) ? `<i class="${l === nova ? 'sim' : ''}">${esc(c.toUpperCase())}</i>` : vivo === false && palavra && vidas === 0 ? `<i class="falta">${esc(c.toUpperCase())}</i>` : '<i></i>' }).join('')}</span>`).join('');
    const tem = new Set(limpa(palavra)); [...teclas.children].forEach(b => { const l = b.dataset.l; b.className = !ditas.has(l) ? '' : tem.has(l) ? 'boa' : 'foi' });
  }
  function cena() {
    const s = $('f-cena'), y = (VIDAS - vidas) * 9, medo = vidas <= 2, caiu = vidas === 0;
    if (!s.firstChild) s.innerHTML = `<g fill="#fff" class="boia"><circle cx="60" cy="60" r="20"/><circle cx="86" cy="54" r="26"/><circle cx="112" cy="64" r="18"/><circle cx="320" cy="96" r="16"/><circle cx="342" cy="90" r="20"/></g><path d="M-900 214Q100 190 200 206T1300 200V900H-900z" fill="#9fd964"/><g><path d="M140 216q8-34 60-34t60 34z" fill="#ffc928"/><path d="M160 206l10-14M186 208l4-20M216 208l-2-18M240 206l-10-14" stroke="#c98a1a" stroke-width="4" stroke-linecap="round"/></g><g class="voa"></g>`;
    const g = s.querySelector('.voa'), B = [[-52, 0], [52, 0], [-20, -16], [20, -16], [-36, -34], [36, -34]].slice(0, vidas);
    g.innerHTML = B.map(([x, dy]) => `<path d="M${200 + x} ${62 + dy}L200 118" stroke="#34111f" stroke-width="2.5"/>`).join('') + B.map(([x, dy], i) => `<ellipse class="balao" style="--i:${i}" cx="${200 + x}" cy="${40 + dy}" rx="18" ry="22" fill="${TINTAS[i]}"/>`).join('') +
      `<path d="M190 122q0-14 9-10 6-9 11 2 9 0 4 10z" fill="#e5484d"/><path class="asa" d="${medo && !caiu ? 'M176 138q-22-14-24-2 4 14 26 14M224 138q22-14 24-2-4 14-26 14' : 'M176 142q-12 14 0 18M224 142q12 14 0 18'}" fill="#fff3d6"/><ellipse cx="200" cy="146" rx="29" ry="25" fill="#fff"/><g fill="#34111f">${caiu ? '<path d="M185 137h9M206 137h9" stroke="#34111f" stroke-width="4" stroke-linecap="round"/>' : '<circle cx="190" cy="138" r="4.5"/><circle cx="210" cy="138" r="4.5"/>'}</g><path d="${medo ? 'M193 145h14l-7 5zM193 153h14l-7 5z' : 'M193 146h14l-7 9z'}" fill="#ff9310"/>`;
    g.style.transform = `translateY(${caiu ? 44 : y - 6}px)`;
  }
  function chuta(l) {
    if (!vivo || ditas.has(l)) return; ditas.add(l);
    if (limpa(palavra).includes(l)) {
      som.acerto(); vibra(20);
      if ([...limpa(palavra)].every(c => !/[A-Z]/.test(c) || ditas.has(c))) { vivo = false; pinta(l); return fim(true) }
    } else {
      vidas--; nota(900, 0, .05, 'square', .3, 120); sopro(0, .14, 3500, 700, .5); vibra(70); reinicia($('f-cena'), 'erro');
      if (!vidas) { vivo = false; pinta(); cena(); nota(700, .1, .6, 'triangle', .3, 140); return fim(false) }
      cena();
    }
    pinta(l);
  }
  function fim(ok) {
    const g = ok ? vez : 1 - vez; pts[g]++; ok && som.pontos(4);
    setTimeout(() => {
      if (T.mesa.hidden) return; vez = 1 - vez; const f = `<p>Era <b>${esc(palavra)}</b>. Placar: ${pts[0]} a ${pts[1]}.</p>`;
      if (pts[g] >= 5) { festa(); return aviso(`${quem(g)} venceu!`, f, [['Jogar de novo', partida], ['Mudar o jogo', () => T.fecha()]]) }
      aviso(ok ? 'Galinha salva!' : 'Caiu no palheiro!', f, [[`Vez de ${quem(vez)}`, proxima]]);
    }, 1100);
  }
}
// Memória: os pares são os personagens da capa
{
  let tam = 16, vez, pts, abertas, trava, falta, lances;
  const T = telaJogo({
    id: 'memoria', nome: 'Memória', cor: '#f0a6e6', aoSair: () => { trava = true },
    regras: ['Na sua vez, vire duas cartas.', 'Formou par? As cartas são suas e você joga de novo.', 'Não formou? Decore e passe a vez.', 'Ganha quem juntar mais pares.'],
    prep: `<h2>Onde estava mesmo?</h2><div class="turma"></div><p>Cartas</p><div id="m-tam" class="opcoes"><button data-v="12">12</button><button data-v="16">16</button><button data-v="24">24</button></div><button class="b" id="m-ir">Começar</button>`,
    mesa: `<div class="placar"></div><div id="m-mesa"></div><p class="fala" aria-live="polite"></p>`
  });
  const G = turma(T.prep, 1, 8);
  opcoesSemSom('m-tam', tam, v => tam = +v);
  $('m-ir').onclick = comeca;
  const placar = () => T.placar(G.n === 1 ? [[plural(lances, 'tentativa', 'tentativas')], [plural(pts[0], 'par', 'pares'), 1]] : pts.map((p, i) => [`${quem(i)}: ${p}`, i === vez]));
  function comeca() {
    const f = embaralha([...document.querySelectorAll('.faixa')]).slice(0, tam / 2);
    $('m-mesa').innerHTML = embaralha([...f, ...f]).map((a, i) => { const id = a.hash.slice(1); return `<button class="cm" data-p="${id}" aria-label="Carta ${i + 1}"><span><i></i><i style="--f:var(--j-${id})"><svg viewBox="-14 -6 148 130">${a.querySelector('svg').innerHTML}</svg></i></span></button>` }).join('');
    vez = Math.random() * G.n | 0; pts = Array(G.n).fill(0); lances = 0; abertas = []; trava = false; falta = tam / 2; T.abre(); som.carta(); placar(); T.fala(G.n === 1 ? 'Vire duas cartas.' : `${quem(vez)} começa. Vire duas cartas.`);
  }
  $('m-mesa').onclick = e => {
    const c = e.target.closest('.cm'); if (!c || trava || c.classList.contains('vira-se')) return;
    c.classList.add('vira-se'); som.carta(); vibra(15); abertas.push(c); if (abertas.length < 2) return;
    const [a, b] = abertas; abertas = []; trava = true; lances++;
    if (a.dataset.p === b.dataset.p) return setTimeout(() => {
      if (T.mesa.hidden) return; [a, b].forEach(x => { x.style.setProperty('--dono', CORES8[vez]); x.classList.add('par'); estouro(x, ['#fff', '#34111f']) });
      pts[vez]++; falta--; som.acerto(); vibra([30, 30, 50]); placar(); trava = false;
      if (falta) return T.fala(G.n === 1 ? 'Par!' : `Par! ${quem(vez)} joga de novo.`);
      trava = true; T.fala('Acabou!'); setTimeout(() => { if (T.mesa.hidden) return; if (G.n > 1) return podio(T, pts, p => plural(p, 'par', 'pares'), comeca); const r = ler('rec-mem' + tam, 0), novo = !r || lances < r; if (novo) gravar('rec-mem' + tam, lances); festa(); aviso(plural(lances, 'tentativa', 'tentativas'), `<p>${novo ? 'Novo recorde com estas cartas!' : `Seu recorde é ${r}.`}</p>`, [['Jogar de novo', comeca], ['Mudar o jogo', () => T.fecha()]]) }, 800);
    }, 420);
    setTimeout(() => { if (T.mesa.hidden || !a.isConnected) return; a.classList.remove('vira-se'); b.classList.remove('vira-se'); som.pula(); vez = (vez + 1) % G.n; trava = false; placar(); T.fala(G.n === 1 ? 'Tente outro par.' : `Vez de ${quem(vez)}.`) }, 1150);
  };
}
// Conta Rápida: tela dividida, os dois ao mesmo tempo
{
  let nivel = 'facil', pts, certas, contas, presa, seg = 45;
  const T = telaJogo({
    id: 'contas', nome: 'Conta Rápida', cor: '#ffe14d', aoSair: () => Relogio.atual?.para(),
    regras: ['Deixem o celular deitado na mesa, um de cada lado. A metade de cima fica virada para quem está na frente.', 'Cada um tem as próprias contas. Toque na resposta certa o mais rápido que puder.', 'Acerto vale 1 ponto. Erro tira 1 ponto e trava a sua tela por 1 segundo.', 'Ganha quem tiver mais pontos quando o tempo acabar.'],
    prep: `<h2>Quem calcula mais rápido?</h2><div class="quem-joga"></div><p>Dificuldade</p><div id="x-nivel" class="opcoes"><button data-v="facil">Fácil</button><button data-v="medio">Médio</button><button data-v="dificil">Difícil</button></div><p id="x-txt" class="dica"></p><p>Tempo</p><div id="x-seg" class="opcoes"><button data-v="30">30 s</button><button data-v="45">45 s</button><button data-v="60">60 s</button></div><button class="b" id="x-ir">Começar</button>`,
    mesa: `<div class="lado cima" data-j="1"></div><div class="barra"></div><div class="lado" data-j="0"></div>`
  });
  opcoesSemSom('x-nivel', nivel, v => { nivel = v; $('x-txt').textContent = { facil: 'Somar e subtrair até 20.', medio: 'Tabuada e contas até 100.', dificil: 'As quatro operações, com números maiores.' }[v] });
  opcoesSemSom('x-seg', seg, v => seg = +v);
  const lados = [...T.mesa.querySelectorAll('.lado')].sort((a, b) => a.dataset.j - b.dataset.j), al = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  function conta() {
    let op = nivel === 'facil' ? '+-' : nivel === 'medio' ? '+-××' : '+-××÷÷'; op = op[al(0, op.length - 1)]; let a, b, r;
    const m = { facil: 10, medio: 50, dificil: 99 }[nivel];
    if (op === '+') { a = al(2, m); b = al(2, m); r = a + b } else if (op === '-') { a = al(5, nivel === 'facil' ? 20 : m); b = al(1, a); r = a - b }
    else { const k = nivel === 'medio' ? 10 : 15; a = al(3, k); b = al(2, nivel === 'medio' ? 9 : 12); r = a * b; if (op === '÷') [a, r] = [r, a] }
    const o = new Set([r]); while (o.size < 4) { const e = r + (op === '×' && Math.random() < .5 ? [-1, 1][al(0, 1)] * a : al(-10, 10)); if (e >= 0) o.add(e) }
    return { t: `${a} ${op.replace('-', '−')} ${b}`, r, o: embaralha(o) };
  }
  function pinta(j) { const c = contas[j]; lados[j].innerHTML = `<small>${esc(quem(j))}: ${pontosTxt(pts[j])}</small><b>${c.t}</b><div class="ops">${c.o.map(v => `<button data-v="${v}">${v}</button>`).join('')}</div>` }
  function comeca() {
    pts = [0, 0]; certas = [0, 0]; contas = [conta(), conta()]; presa = [0, 0]; T.abre(); const b = T.q('.barra'); b.dataset.s = seg; b.style.setProperty('--t', 1);
    lados.forEach((l, j) => { l.className = 'lado' + (j ? ' cima' : ''); l.innerHTML = `<b>${esc(quem(j))}</b><small>Prepare os dedos</small>` });
    contagem(T, () => { pinta(0); pinta(1); new Relogio(seg, b, acaba) });
  }
  $('x-ir').onclick = comeca;
  lados.forEach((l, j) => {
    const responde = e => {
      const v = e.target.dataset.v; if (v === undefined || !(Relogio.atual instanceof Relogio) || !Relogio.atual.anda || performance.now() < presa[j]) return;
      if (+v === contas[j].r) { pts[j]++; certas[j]++; contas[j] = conta(); pinta(j); l.classList.remove('trava'); reinicia(l, 'certo'); j ? nota(988, 0, .12, 'triangle', .3) : nota(740, 0, .12, 'triangle', .3); vibra(15) }
      else { pts[j] = Math.max(0, pts[j] - 1); presa[j] = performance.now() + 1000; pinta(j); l.classList.remove('certo'); reinicia(l, 'trava'); som.erro(); vibra(60); setTimeout(() => performance.now() >= presa[j] - 5 && l.classList.remove('trava'), 1005) }
    };
    toque(l, responde);
  });
  function acaba() {
    setTimeout(() => { if (T.mesa.hidden) return; const g = pts[0] === pts[1] ? -1 : +(pts[1] > pts[0]); festa(); aviso(g < 0 ? 'Empate!' : `${quem(g)} venceu!`, `<p>${[0, 1].map(i => `${esc(quem(i))}: ${pontosTxt(pts[i])}, ${certas[i]} contas certas`).join('<br>')}.</p>`, [['Revanche', comeca], ['Mudar o jogo', () => T.fecha()]]) }, 700);
  }
}
