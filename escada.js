// Escadinha: de uma palavra a outra, uma letra por vez
{
  const ABC = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'], VOLTAS = 7, ALT = 64;
  const limpa = w => w.normalize('NFD').replace(/[^a-zA-Z]/g, '').toUpperCase();
  const grupos = {}, corta = (t, n) => t.match(new RegExp(`.{${n}}`, 'g')) || [];
  const dic = n => grupos[n] ??= DICIONARIO[n] ? { comuns: new Set(corta(DICIONARIO[n][0], n)), todas: new Set(DICIONARIO[n].flatMap(t => corta(t, n))) } : { comuns: new Set, todas: new Set };
  const dif = (a, b) => [...a].findIndex((c, i) => c !== b[i]);

  // Busca em largura: devolve o mapa de onde veio cada palavra
  function busca(de, ate, set) {
    const veio = new Map([[de, null]]); let fila = [de];
    while (fila.length && !veio.has(ate)) {
      const prox = [];
      for (const w of fila) for (let i = 0; i < w.length; i++) for (const l of ABC) {
        const v = w.slice(0, i) + l + w.slice(i + 1);
        if (!veio.has(v) && (set.has(v) || v === ate)) { veio.set(v, w); prox.push(v) }
      }
      fila = prox;
    }
    return veio;
  }
  function caminho(de, ate) {
    for (const set of [dic(de.length).comuns, dic(de.length).todas]) {
      const v = busca(de, ate, set); if (!v.has(ate)) continue;
      const c = []; for (let w = ate; w; w = v.get(w)) c.unshift(w); return c;
    }
    return null;
  }

  let modo = 'juntos', fonte = 'sorteio', tam = 4, de, ate, melhor, trilha, sel, letra, tambor, extra, vez, placar, inicio;
  const T = telaJogo({
    id: 'escadinha', nome: 'Escadinha', cor: '#ff9ec0', aoSair: () => { sel = null },
    regras: ['O objetivo é ir da palavra de cima até a de baixo trocando uma única letra por vez.', 'Toque na letra que quer mudar. Ela vira uma roleta: gire com o dedo.', 'Confirme. Cada degrau precisa ser uma palavra de verdade, e não pode repetir.', 'Acentos e cedilha não contam: MAÇÃ é o mesmo que MACA.', 'Travou? Use a dica ou desfaça um degrau.', 'No duelo, os dois sobem a mesma escada, um de cada vez. Ganha quem usar menos trocas, e o tempo desempata. Dica vale 2 trocas.'],
    prep: `<h2>De uma palavra a outra</h2>
      <div id="e-modo" class="opcoes"><button data-v="juntos">Juntos</button><button data-v="duelo">Duelo</button></div>
      <div class="quem-joga" id="e-nomes"></div>
      <p>Palavras</p>
      <div id="e-fonte" class="opcoes"><button data-v="sorteio">Sortear</button><button data-v="digitar">Digitar</button></div>
      <div id="e-tam" class="opcoes"><button data-v="3">3 letras</button><button data-v="4">4 letras</button><button data-v="5">5 letras</button></div>
      <div id="e-dig"><label for="e-de">Começa em</label><input id="e-de" maxlength="6" autocomplete="off" autocapitalize="characters" value="FACA"><label for="e-ate">Termina em</label><input id="e-ate" maxlength="6" autocomplete="off" autocapitalize="characters" value="MESA"></div>
      <p id="e-erro" class="dica" aria-live="polite"></p>
      <button id="e-ir" class="b">Começar</button>`,
    mesa: `<div class="placar"></div><div id="e-trilha"></div><div id="e-atual"></div>
      <div id="e-alvo"></div><p class="fala" aria-live="polite"></p><div class="bots"></div>`
  });
  opcoesSemSom('e-modo', modo, v => { modo = v; $('e-nomes').hidden = v !== 'duelo' });
  opcoesSemSom('e-tam', tam, v => tam = +v);
  opcoesSemSom('e-fonte', fonte, v => { fonte = v; $('e-tam').hidden = v !== 'sorteio'; $('e-dig').hidden = v !== 'digitar'; $('e-erro').textContent = '' });

  function sorteia() {
    const d = dic(tam), p = PONTAS[tam].map(limpa).filter(w => w.length === tam && d.todas.has(w));
    for (const a of embaralha(p)) {
      const v = busca(a, '', d.comuns), dist = w => { let n = 0; while ((w = v.get(w))) n++; return n };
      const bons = p.filter(w => w !== a && v.has(w) && dist(w) >= 3 && dist(w) <= 6);
      if (bons.length > 2) { de = a; ate = embaralha(bons)[0]; return }
    }
  }
  $('e-ir').onclick = () => {
    const erro = t => { $('e-erro').textContent = t; som.erro() };
    if (fonte === 'digitar') {
      de = limpa($('e-de').value); ate = limpa($('e-ate').value);
      if (de.length < 3 || de.length > 6) return erro('Use palavras de 3 a 6 letras.');
      if (de.length !== ate.length) return erro(`As duas precisam do mesmo tamanho: ${de} tem ${de.length} letras e ${ate || 'a outra'} tem ${ate.length}.`);
      if (de === ate) return erro('Escolha duas palavras diferentes.');
      melhor = caminho(de, ate);
      if (!melhor) return aviso('Caminho difícil', `<p>Não encontrei como ligar <b>${esc(de)}</b> a <b>${esc(ate)}</b> com as palavras que conheço. Você pode tentar mesmo assim e aceitar palavras fora do dicionário.</p>`, [['Tentar assim mesmo', comeca], ['Trocar palavras']]);
    } else { sorteia(); melhor = caminho(de, ate) }
    comeca();
  };
  function comeca() { vez = 0; placar = []; T.abre(); sobe() }
  function sobe() { trilha = [de]; extra = 0; inicio = performance.now(); som.carta(); pinta(true); T.fala(melhor ? `Dá para chegar em ${melhor.length - 1} trocas. Toque em uma letra.` : 'Toque em uma letra para trocar.') }

  const trocas = () => trilha.length - 1 + extra;
  function pecas(w, marca) { return [...w].map((c, i) => `<i class="${i === marca ? 'nova' : ''}">${c}</i>`).join('') }
  function pinta(novo) {
    sel = null; letra = null; tambor = null;
    const w = trilha.at(-1);
    T.placar([...(modo === 'duelo' ? [[quem(vez), 1]] : []), [`${trocas()} troca${trocas() === 1 ? '' : 's'}`, modo !== 'duelo']]);
    $('e-trilha').innerHTML = trilha.slice(0, -1).map((x, i) => `<div class="degrau">${pecas(x, i ? dif(trilha[i - 1], x) : -1)}</div>`).join('');
    $('e-trilha').scrollTop = 1e6;
    $('e-atual').style.setProperty('--n', w.length);
    $('e-atual').replaceChildren(...[...w].map((c, i) => {
      const b = document.createElement('button'); b.className = 'casa'; b.textContent = c; b.style.setProperty('--i', i);
      b.setAttribute('aria-label', `Trocar a letra ${c}, posição ${i + 1}`); b.onclick = () => gira(i); return b;
    }));
    if (novo) reinicia($('e-atual'), 'chega');
    $('e-alvo').innerHTML = `<div class="degrau alvo" aria-label="Chegar em ${ate}">${[...ate].map((c, i) => `<i class="${w[i] === c ? 'certa' : ''}">${c}</i>`).join('')}</div>`;
    acoes();
  }
  function acoes() {
    if (sel === null) T.botoes(['Desfazer', desfaz, 'claro' + (trilha.length < 2 ? ' some' : '')], ['Dica', dica, 'claro']);
    else T.botoes(['Cancelar', () => { som.solta(); pinta() }, 'claro'], ['Confirmar', confirma]);
  }
  // Abre a roleta na letra tocada. Só uma letra fica solta por vez
  function gira(i, para) {
    const w = trilha.at(-1);
    [...$('e-atual').children].forEach((b, k) => { if (k !== i && b.classList.contains('solta')) { b.className = 'casa'; b.textContent = w[k] } });
    sel = i; letra = w[i]; som.tecla(); vibra(18);
    const b = $('e-atual').children[i], d = document.createElement('div'); let ult = VOLTAS * 13 + ABC.indexOf(w[i]);
    d.className = 'tambor'; d.tabIndex = 0; d.setAttribute('role', 'spinbutton'); d.setAttribute('aria-label', 'Roleta de letras'); d.setAttribute('aria-valuetext', w[i]);
    d.innerHTML = '<i></i>' + (ABC.map(l => `<i>${l}</i>`).join('')).repeat(VOLTAS) + '<i></i>';
    const casa = document.createElement('div'); casa.className = 'casa solta'; casa.append(d); b.replaceWith(casa);
    ult -= ult % 26 - ABC.indexOf(w[i]); d.scrollTop = ult * ALT; tambor = d; marca(ult);
    function marca(n) { d.querySelector('.foco')?.classList.remove('foco'); d.children[n + 1]?.classList.add('foco') }
    d.onscroll = () => {
      const n = Math.max(0, Math.min(26 * VOLTAS - 1, Math.round(d.scrollTop / ALT)));
      if (n === ult) return; ult = n; letra = ABC[n % 26]; marca(n); som.estalo(letra === 'A'); vibra(7); d.setAttribute('aria-valuetext', letra);
    };
    d.addEventListener('scrollend', () => { if (ult < 26 || ult > 26 * (VOLTAS - 1)) { ult = 26 * (VOLTAS >> 1) + ult % 26; d.scrollTop = ult * ALT; marca(ult) } });
    d.onkeydown = e => { const k = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (k) { e.preventDefault(); d.scrollTo({ top: (ult + k) * ALT }) } else if (e.key === 'Enter') confirma() };
    d.onclick = e => { const k = [...d.children].indexOf(e.target) - 1; if (k >= 0 && k !== ult) d.scrollTo({ top: k * ALT, behavior: 'smooth' }) };
    d.focus({ preventScroll: true }); acoes(); T.fala('Gire a letra e confirme.');
    if (para) { let k = ABC.indexOf(para) - ABC.indexOf(w[i]); if (Math.abs(k) > 13) k -= Math.sign(k) * 26; setTimeout(() => tambor === d && d.scrollTo({ top: (ult + k) * ALT, behavior: calmo ? 'auto' : 'smooth' }), 250) }
  }
  function confirma() {
    const w = trilha.at(-1), v = w.slice(0, sel) + letra + w.slice(sel + 1);
    const nega = t => { som.erro(); vibra(60); reinicia($('e-atual'), 'erro'); T.fala(t) };
    if (v === w) return nega('A letra ainda é a mesma. Gire a roleta.');
    if (trilha.includes(v)) return nega(`${v} já está na escada.`);
    if (v !== ate && !dic(v.length).todas.has(v)) {
      som.erro(); return aviso(`${v}?`, '<p>Não achei essa palavra no dicionário. Se vocês dois concordam que ela existe, pode valer.</p>', [['Escolher outra letra'], ['Vale, aceitar', () => poe(v)]]);
    }
    poe(v);
  }
  function poe(v) {
    trilha.push(v); som.degrau(trilha.length); vibra(35); pinta(true); estouro($('e-atual'), ['#fff', '#34111f', '#ffc928']);
    if (v === ate) return setTimeout(chegou, 700);
    const f = [...v].filter((c, i) => c !== ate[i]).length;
    T.fala(f === 1 ? 'Falta uma letra!' : `${v}! Ainda ${f} letras diferentes.`);
  }
  function desfaz() { if (trilha.length < 2) return; trilha.pop(); som.solta(); pinta(true); T.fala('Um degrau para trás.') }
  function dica() {
    const w = trilha.at(-1), c = caminho(w, ate);
    if (!c) { som.erro(); return T.fala('Daqui não vejo caminho. Desfaça um degrau.') }
    extra += modo === 'duelo' ? 1 : 0; const i = dif(w, c[1]); gira(i, c[1][i]); T.fala(modo === 'duelo' ? `Que tal ${c[1]}? Essa dica conta uma troca a mais.` : `Que tal ${c[1]}?`);
  }
  const escada = l => `<div class="resumo">${l.map((x, i) => `<div class="degrau">${pecas(x, i ? dif(l[i - 1], x) : -1)}</div>`).join('')}</div>`;
  function chegou() {
    if (T.mesa.hidden || trilha.at(-1) !== ate) return;
    const n = trocas(), seg = Math.round((performance.now() - inicio) / 1000), min = melhor ? melhor.length - 1 : n;
    if (modo === 'duelo') {
      placar.push({ n, seg });
      if (!vez) { som.pontos(3); return aviso(`${quem(0)}: ${n} trocas`, `<p>Em ${seg} segundos. Passe o celular para ${esc(quem(1))} subir a mesma escada, sem contar o caminho.</p>`, [[`Vez de ${quem(1)}`, () => { vez = 1; sobe() }]]) }
      const [a, b] = placar, g = a.n !== b.n ? +(b.n < a.n) : a.seg !== b.seg ? +(b.seg < a.seg) : -1;
      festa(); return aviso(g < 0 ? 'Empate!' : `${quem(g)} venceu!`, `<p>${esc(quem(0))}: ${a.n} trocas em ${a.seg} s.<br>${esc(quem(1))}: ${b.n} trocas em ${b.seg} s.</p>`, [['Outra escada', outra], ['Mudar o jogo', () => T.fecha()]]);
    }
    n <= min ? festa() : som.vitoria();
    aviso(n <= min ? 'Caminho perfeito!' : 'Chegaram!', escada(trilha) + `<p>${n} trocas.${n > min ? ` Dava para fazer em ${min}: ${melhor.join(', ')}.` : ''}</p>`, [['Outra escada', outra], ['Mudar o jogo', () => T.fecha()]]);
  }
  function outra() { if (fonte === 'digitar') return T.fecha(); sorteia(); melhor = caminho(de, ate); vez = 0; placar = []; sobe() }
}
