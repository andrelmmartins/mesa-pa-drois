// Cochicho, Rabisco e Só no Gesto: um sabe a palavra, o outro adivinha antes do tempo
function jogoDeTempo({ id, nome, cor, baralhoDe, regras, titulo, texto, papel, turnos, seg, palco = '', extra }) {
  const tira = baralho(baralhoDe); let turno, pontos, lances, palavra;
  const T = telaJogo({
    id, nome, cor, regras, aoSair: () => { Relogio.atual?.para(); extra?.sai?.() },
    prep: `<h2>${titulo}</h2><p class="dica">${texto}</p><div class="turma"></div>
      <p>Tempo por vez</p><div id="${id}-seg" class="opcoes"><button data-v="45">45 s</button><button data-v="60">60 s</button><button data-v="90">90 s</button></div><p class="recorde"></p><button class="b ir">Começar</button>`,
    mesa: `<div class="placar"></div><div class="barra"></div>${palco || '<div class="palavrao"><b></b></div>'}<p class="fala" aria-live="polite"></p><div class="lista" hidden></div><div class="bots"></div>`
  });
  const G = turma(T.prep, 2, 8), lista = T.q('.lista'), grupo = () => G.n > 2, total = () => grupo() ? (G.n < 5 ? G.n * 2 : G.n) : turnos; let pts;
  opcoesSemSom(id + '-seg', seg, v => seg = +v);
  const rec = () => { const r = ler('rec-' + id, 0); T.prep.querySelector('.recorde').textContent = r ? `Recorde em dupla: ${pontosTxt(r)}` : '' };
  document.addEventListener('tela', rec);
  T.prep.querySelector('.ir').onclick = () => { turno = 0; pontos = 0; pts = Array(G.n).fill(0); T.abre(); chama() };
  const barra = T.q('.barra');
  function placar() { T.placar([[`Vez ${turno + 1} de ${total()}`], [grupo() ? `${quem(turno % G.n)} no comando` : pontosTxt(pontos), 1]]) }
  const rosto = () => { lista.hidden = !grupo(); if (grupo()) rostos(lista, G.n, i => ({ txt: pts[i], vez: i === turno % G.n }), Relogio.atual ? i => i !== turno % G.n && passa(true, i) : null) };
  function chama() {
    placar(); barra.style.setProperty('--t', 1); barra.dataset.s = seg; T.botoes(); T.fala(''); rosto(); extra?.limpa?.(T);
    if (!palco) T.q('.palavrao b').textContent = '';
    const q = turno % G.n; aviso(`Aparelho com ${quem(q)}`, `<p>${papel(esc(quem(q)), grupo() ? 'a turma' : esc(quem(1 - q)))}${grupo() ? ' Quando alguém acertar, toque no rosto da pessoa.' : ''}</p>`, [['Estou pronto', vai]]);
  }
  function vai() {
    lances = []; som.acende(); nova();
    T.fala(grupo() ? 'Acertaram? Toque em quem foi.' : extra?.dica || `${quem(1 - turno % 2)} ${id === 'canta' ? 'canta' : 'adivinha'}.`);
    grupo() ? T.botoes(['Pular', () => passa(false), 'claro']) : T.botoes(['Pular', () => passa(false), 'claro'], ['Acertou!', () => passa(true)]);
    new Relogio(seg, barra, acaba); rosto();
  }
  function nova() {
    palavra = tira(); som.carta();
    if (extra?.mostra) extra.mostra(T, palavra); else { const c = T.q('.palavrao'); c.firstChild.textContent = palavra; reinicia(c, 'vira') }
  }
  function passa(ok, i) {
    if (!Relogio.atual) return; lances.push([palavra, ok]);
    if (ok) { pontos++; if (grupo()) { pts[i]++; pts[turno % G.n]++ } som.acerto(); vibra([30, 40, 60]); estouro(grupo() ? lista.children[i] : T.q('.bots').lastChild, ['#fff', '#34111f', '#ffc928']) } else som.pula();
    placar(); rosto(); nova();
  }
  function acaba() {
    extra?.sai?.(); T.botoes(); rosto();
    const ok = lances.filter(l => l[1]).length, fim = turno + 1 >= total();
    const lista = lances.map(([p, k]) => `<li class="${k ? 'ok' : ''}">${esc(p)}</li>`).join('') + `<li>${esc(palavra)}</li>`;
    setTimeout(() => {
      if (T.mesa.hidden) return;
      aviso(ok ? grupo() ? plural(ok, 'acerto', 'acertos') : `Mais ${pontosTxt(ok)}!` : 'Tempo!', `<ul class="lances">${lista}</ul>`, [[fim ? 'Ver resultado' : `Vez de ${quem((turno + 1) % G.n)}`, () => {
        if (!fim) { turno++; return chama() }
        if (grupo()) return podio(T, pts, pontosTxt, () => { turno = 0; pontos = 0; pts.fill(0); chama() });
        const r = ler('rec-' + id, 0); if (pontos > r) gravar('rec-' + id, pontos);
        pontos > r ? festa() : som.pontos(3);
        aviso(pontosTxt(pontos), `<p>${pontos > r ? 'Novo recorde da dupla!' : `O recorde de vocês é ${r}.`}</p>`, [['Jogar de novo', () => { turno = 0; pontos = 0; chama() }], ['Mudar o jogo', () => { T.fecha(); rec() }]]);
      }]]);
    }, 700);
  }
  return T;
}
{
  jogoDeTempo({
    id: 'cochicho', nome: 'Cochicho', cor: '#ffc928', baralhoDe: COCHICHO, seg: 60, turnos: 4,
    titulo: 'Uma palavra por pista', texto: 'Quem segura o celular dá pistas de uma palavra só. A turma tenta adivinhar o máximo que puder.',
    papel: (a, b) => `${a}, só você olha a tela. Dê pistas de uma palavra só até ${b} acertar.`,
    regras: ['Quem está com o celular vê a palavra secreta e não mostra.', 'Dê uma pista de uma única palavra. Os outros respondem com uma única palavra.', 'Errou? Dê outra pista, também de uma palavra.', 'Não vale dizer a palavra, parte dela, traduzir nem fazer gesto.', 'Acertou vale 1 ponto. Pular não tira ponto.', 'Em dupla, os pontos são dos dois. Em grupo, quem acertou e quem deu a pista ganham 1 cada.']
  });
  jogoDeTempo({
    id: 'gesto', nome: 'Só no Gesto', cor: '#ff7d6e', baralhoDe: GESTOS, seg: 60, turnos: 4,
    titulo: 'Mímica contra o tempo', texto: 'Quem segura o celular faz a cena sem falar. A turma adivinha.',
    papel: (a, b) => `${a}, leia a cena, apoie o celular e faça a mímica para ${b}. Sem falar nem fazer som.`,
    regras: ['Leia a cena em segredo e faça a mímica.', 'Não vale falar, fazer som nem apontar para objetos da sala.', 'Os outros falam à vontade até acertar.', 'Toque em Acertou ou Pular para receber a próxima.', 'Em grupo, quem acertou e quem fez a mímica ganham 1 ponto cada.']
  });

  // Rabisco: desenho com o dedo
  const tracos = []; let cor = '#34111f', grosso = 6, tela, cx, atual, ligado = false;
  const refaz = () => { cx.clearRect(0, 0, tela.width, tela.height); tracos.forEach(linha) };
  function linha(t) {
    const w = tela.width, h = tela.height; cx.strokeStyle = t.cor; cx.lineWidth = t.g * w / 360; cx.lineCap = cx.lineJoin = 'round'; cx.beginPath();
    t.p.forEach(([x, y], i) => { const [a, b] = t.p[i - 1] || [x, y]; i ? cx.quadraticCurveTo(a * w, b * h, (a + x) / 2 * w, (b + y) / 2 * h) : cx.moveTo(x * w, y * h) });
    const [x, y] = t.p.at(-1); cx.lineTo(x * w + .1, y * h); cx.stroke();
  }
  const ajusta = () => { const r = tela.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1); if (r.width) { tela.width = r.width * k; tela.height = r.height * k; refaz() } };
  const R = jogoDeTempo({
    id: 'rabisco', nome: 'Rabisco', cor: '#fff3d6', baralhoDe: DESENHOS, seg: 60, turnos: 6,
    titulo: 'Desenhe com o dedo', texto: 'Uma pessoa vê a palavra em segredo e desenha. A turma olha a tela e tenta adivinhar.',
    papel: (a, b) => `${a}, veja a palavra escondida de ${b}. Depois desenhe onde todos possam olhar.`,
    regras: ['Segure o cartão para ver a palavra sem ninguém olhar. Solte e ela some.', 'Desenhe com o dedo. Não vale letra, número nem falar.', 'Os outros vão chutando até acertar.', 'Acertou vale 1 ponto e vem outra palavra no mesmo tempo.', 'Em grupo, quem acertou e quem desenhou ganham 1 ponto cada.'],
    palco: `<button class="segredo mini"></button><canvas id="papel" aria-label="Papel de desenho"></canvas>
      <div class="lapis">${['#34111f', '#e5484d', '#ff9310', '#2f8f5b', '#2b7fd0'].map((c, i) => `<button data-c="${c}" style="--c:${c}" aria-label="Cor ${i + 1}"></button>`).join('')}<button data-a="desfaz" aria-label="Desfazer traço">↶</button><button data-a="limpa" aria-label="Limpar o papel">×</button></div>`,
    extra: {
      dica: 'Segure o cartão para ver a palavra.',
      limpa(T) { tracos.length = 0; ajusta(); segredo(T.q('.segredo'), 'Palavra secreta', '') },
      mostra(T, p) { ligado = true; tracos.length = 0; atual = null; ajusta(); segredo(T.q('.segredo'), 'Palavra secreta', p) },
      sai() { ligado = false; atual = null }
    }
  });
  tela = $('papel'); cx = tela.getContext('2d');
  const ponto = e => { const r = tela.getBoundingClientRect(); return [(e.clientX - r.x) / r.width, (e.clientY - r.y) / r.height] };
  tela.onpointerdown = e => { if (!ligado || atual) return; tela.setPointerCapture(e.pointerId); atual = { id: e.pointerId, cor, g: grosso, p: [ponto(e)] }; tracos.push(atual); linha(atual); som.risco() };
  tela.onpointermove = e => { if (atual?.id !== e.pointerId) return; (e.getCoalescedEvents?.() || [e]).forEach(x => atual.p.push(ponto(x))); if (atual.p.length % 9 === 0) som.risco(); refaz() };
  tela.onpointerup = tela.onpointercancel = e => { if (atual?.id === e.pointerId) atual = null };
  const paleta = R.q('.lapis'), pinta = () => paleta.querySelectorAll('[data-c]').forEach(b => b.classList.toggle('on', b.dataset.c === cor));
  paleta.onclick = e => { const { c, a } = e.target.dataset; if (c) { cor = c; pinta(); som.tecla() } if (a) { a === 'limpa' ? tracos.length = 0 : tracos.pop(); atual = null; refaz(); som.solta() } };
  pinta(); addEventListener('resize', () => R.mesa.hidden || ajusta());
}
