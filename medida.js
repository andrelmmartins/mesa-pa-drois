// Na Medida: cada um tem um número secreto de 1 a 100, dá uma pista no tema e a turma põe tudo em ordem
{
  // [tema, o que vale 1, o que vale 100]
  const TEMAS = [
    ['Uma viagem', 'a pior do mundo', 'a viagem dos sonhos'], ['Um date', 'quero ir embora', 'já quero casar'], ['Um presente', 'que decepção', 'chorei de alegria'], ['Uma comida', 'não como nem pago', 'comeria todo dia'],
    ['Um lanche da madrugada', 'melhor dormir com fome', 'vale levantar da cama'], ['Um bicho para ter em casa', 'nem pensar', 'quero agora'], ['Uma profissão', 'nem por um milhão', 'faria até de graça'], ['Um superpoder', 'não serve para nada', 'domina o mundo'],
    ['Uma desculpa para faltar', 'ninguém acredita', 'convence qualquer um'], ['Uma cantada', 'vergonha alheia', 'funciona na hora'], ['Um filme ou série', 'dormi no começo', 'vi mais de uma vez'], ['Uma música de festa', 'esvazia a pista', 'todo mundo dança'],
    ['Uma coisa para levar à praia', 'não faz sentido', 'não vou sem'], ['Um barulho', 'nem percebo', 'me tira do sério'], ['Uma mentirinha', 'inocente', 'acaba com a amizade'], ['Um lugar para dormir', 'acordo todo torto', 'nunca mais levanto'],
    ['Um mico', 'ninguém viu', 'mudaria de cidade'], ['Uma compra', 'puro desperdício', 'melhor dinheiro que já gastei'], ['Um cheiro', 'socorro', 'que delícia'], ['Uma tarefa de casa', 'faço cantando', 'pago para não fazer'],
    ['Um medo', 'só um arrepio', 'saio correndo'], ['Um apelido', 'que carinho', 'corto relações'], ['Uma sobremesa', 'dispenso', 'peço para repetir'], ['Uma fofoca', 'sem graça', 'parem tudo'],
    ['Uma roupa para casamento', 'barrado na porta', 'mais chique que os noivos'], ['Uma parte do dia', 'a pior', 'a melhor'], ['Um esporte', 'moleza', 'preciso de ambulância'], ['Uma coisa para fazer no domingo', 'que tristeza', 'domingo perfeito'],
    ['Um sabor de pizza', 'isso é crime', 'pizza perfeita'], ['Um vizinho', 'chamo a polícia', 'virou família'], ['Um companheiro de ilha deserta', 'prefiro ficar só', 'estamos salvos'], ['Uma mensagem para receber', 'apago sem ler', 'grito de alegria'],
    ['Uma surpresa de aniversário', 'finjo que gostei', 'nunca vou esquecer'], ['Uma brincadeira de criança', 'que chatice', 'brincaria hoje'], ['Uma mania', 'fofa', 'insuportável'], ['Um motivo para brigar', 'bobagem', 'com toda razão'],
    ['Um gasto com o primeiro salário', 'que juízo', 'que loucura'], ['Uma coisa para achar no bolso', 'eca', 'ganhei o dia'], ['Um programa de casal', 'cada um na sua casa', 'romance total'], ['Uma coisa que dá sono', 'nem um bocejo', 'apago em segundos'],
    ['Um jeito de ficar rico', 'vai dar errado', 'agora vai'], ['Uma bebida', 'jogo na pia', 'mais uma, por favor'], ['Um conselho de mãe', 'ignoro sempre', 'ela estava certa'], ['Uma coisa para dizer ao chefe', 'pode falar', 'rua na hora'],
    ['Uma dor', 'nem ligo', 'chamem alguém'], ['Uma comida de festa junina', 'passo longe', 'vou por causa dela'], ['Um personagem para jantar comigo', 'cancelo', 'noite inesquecível'], ['Uma ideia para sexta à noite', 'fico em casa', 'melhor noite do ano'],
    ['Uma coisa que cabe na mão', 'minúscula', 'quase não cabe'], ['Um animal numa briga', 'perde para um pombo', 'ninguém encara'], ['Uma invenção', 'ninguém precisava', 'não vivo sem'], ['Uma coisa para perder', 'nem faz falta', 'desespero total']
  ];
  const tira = baralho(TEMAS), VIDAS = 3, RODADAS = 3;
  const T = telaJogo({
    id: 'medida', nome: 'Na Medida', cor: '#a9b8ff',
    regras: ['Cada um vê em segredo um número de <b>1 a 100</b>.', 'O tema tem dois lados. Em "Uma viagem", 1 é a pior do mundo e 100 é a dos sonhos.', 'Diga uma viagem que combine com o seu número, <b>sem falar o número</b>.', 'Conversem e arrastem os nomes, do menor para o maior. Depois revelem.', 'Quem ficar fora do lugar custa um coração. Terminem as três rodadas e a turma vence.'],
    prep: '<h2>Que nota é essa?</h2><p>Dê uma pista à altura do seu número. A turma joga junta e põe todo mundo em ordem.</p><div class="turma"></div><button class="b ir">Começar</button>',
    mesa: '<div class="md-topo"><span class="md-rod"></span><span class="md-vida"></span></div><div class="md-tema"></div><div class="palco"></div><p class="fala" aria-live="polite"></p><div class="bots"></div>'
  });
  const G = turma(T.prep, 2, 8), palco = T.q('.palco');
  let tema, vidas, rod, cartas, ordem, vez = 0, certas; // carta: { q: pessoa, n: número }
  // menos gente, mais números para cada um
  const quantas = () => (G.n === 2 ? [2, 3, 4] : G.n === 3 ? [1, 2, 2] : G.n === 4 ? [1, 1, 2] : [1, 1, 1])[rod - 1];
  const topo = () => { T.q('.md-rod').textContent = `Rodada ${rod} de ${RODADAS}`; const v = T.q('.md-vida'); v.setAttribute('aria-label', plural(vidas, 'coração', 'corações')); v.setAttribute('role', 'img'); v.innerHTML = Array.from({ length: VIDAS }, (_, i) => `<svg viewBox="0 0 24 22" aria-hidden="true" class="${i < vidas ? '' : 'foi'}"><path d="M12 20C-4 9 4 0 12 6c8-6 16 3 0 14z"/></svg>`).join('') };
  const mostraTema = () => { T.q('.md-tema').innerHTML = tema ? `<h2>${esc(tema[0])}</h2><p><span><b>1</b> ${esc(tema[1])}</span><span><b>100</b> ${esc(tema[2])}</span></p>` : '' };
  T.prep.querySelector('.ir').onclick = () => { vidas = VIDAS; rod = 0; certas = 0; T.abre(); nova() };

  function nova() { rod++; vez++; tema = tira(); topo(); escolhe() }
  function escolhe() {
    mostraTema(); palco.innerHTML = '<div></div>'; rostos(palco.firstChild, G.n); reinicia(T.q('.md-tema'), 'nova'); som.passa(); const k = quantas();
    T.fala(k > 1 ? `Nesta rodada, cada um recebe ${k} números e dá ${k} pistas.` : 'Cada um recebe um número e dá uma pista deste tema.');
    T.botoes(['Dar os números', () => { const n = embaralha(Array.from({ length: 100 }, (_, i) => i + 1)); cartas = Array.from({ length: G.n * k }, (_, i) => ({ q: i % G.n, n: n[i], c: i })); entrega(0) }], ['Outro tema', () => { tema = tira(); escolhe() }, 'claro'], ['Inventar um tema', inventa, 'claro']);
  }
  function inventa() {
    aviso('O tema de vocês', `<div class="md-inv"><label>Tema<input id="md-a" maxlength="40" autocomplete="off" placeholder="Um professor da escola"></label><label>O que vale 1<input id="md-b" maxlength="34" autocomplete="off" placeholder="o pior"></label><label>O que vale 100<input id="md-c" maxlength="34" autocomplete="off" placeholder="o melhor"></label></div>`,
      [['Usar este tema', () => { const v = ['md-a', 'md-b', 'md-c'].map(i => $(i).value.trim()); if (!v[0]) return som.erro(); tema = [v[0], v[1] || 'o pior', v[2] || 'o melhor']; escolhe() }], ['Voltar']]);
    $('md-a').focus();
  }
  // com mais de um número, cada ficha leva uma letra para ninguém trocar as pistas
  const letra = c => cartas.length > G.n ? 'ABCD'[c.c / G.n | 0] : '';
  const meus = i => cartas.filter(c => c.q === i).map(c => `${letra(c) && letra(c) + ': '}${c.n}`).join('\n');
  function entrega(i) {
    palco.innerHTML = ''; T.botoes(); T.fala(''); if (i >= G.n) return arruma();
    const v = vez; passe(i, 'Não deixe ninguém ver o seu número.', () => {
      if (v !== vez) return; palco.innerHTML = '<button class="segredo md-num"></button>'; const c = palco.firstChild; segredo(c, quem(i), meus(i)); reinicia(c, 'vira'); som.carta(); let viu = false;
      c.addEventListener('pointerdown', () => { viu = true }); c.addEventListener('keydown', () => { viu = true });
      T.fala('Pense numa pista à altura do número.'); T.botoes(['Já decorei', () => viu ? entrega(i + 1) : (som.erro(), reinicia(c, 'erro'), T.fala('Segure o cartão para ver primeiro.'))]);
    });
  }
  function esqueci() {
    aviso('Quem esqueceu?', '<div class="esq"></div>', [['Voltar']]);
    rostos($('av-x').firstChild, G.n, () => ({}), k => { $('av-x').innerHTML = '<button class="segredo mini"></button>'; segredo($('av-x').firstChild, quem(k), meus(k)) });
  }

  /* a fila: arrastar com o dedo ou usar as setas do teclado */
  function arruma() {
    ordem = embaralha(cartas); 
    palco.innerHTML = `<div class="md-fila"><p class="md-ponta">Menor</p><ol>${ordem.map(c => { return `<li tabindex="0" data-c="${c.c}" style="--c:${CORES8[c.q]}" aria-label="${esc(quem(c.q))} ${letra(c)}. Use as setas para mover">${avatar(c.q)}<b>${esc(quem(c.q))}</b>${letra(c) ? `<em>${letra(c)}</em>` : ''}<i class="md-pega" aria-hidden="true"></i><strong></strong></li>` }).join('')}</ol><p class="md-ponta">Maior</p></div>`;
    const k = cartas.length / G.n; T.fala(k > 1 ? 'Diga a letra antes de cada pista. Depois arrastem.' : 'Deem as pistas, conversem e arrastem.');
    T.botoes(['Revelar', () => aviso('Todos de acordo?', '<p>Depois de revelar, não dá mais para trocar.</p>', [['Revelar', revela], ['Ainda não']])], ['Esqueci o meu', esqueci, 'claro']);
    palco.querySelectorAll('li').forEach(li => { li.onpointerdown = pega; li.onkeydown = tecla });
  }
  const troca2 = (li, para) => { // desliza os vizinhos até o novo lugar
    const ol = li.parentNode, antes = new Map([...ol.children].map(x => [x, x.getBoundingClientRect().top])); ol.insertBefore(li, para);
    [...ol.children].forEach(x => { if (x === li) return; const d = antes.get(x) - x.getBoundingClientRect().top; if (d && !calmo) x.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 160, easing: 'ease-out' }) }); som.estalo(1); vibra(8);
  };
  function tecla(e) { const li = e.currentTarget; if (e.key === 'ArrowUp' && li.previousElementSibling) troca2(li, li.previousElementSibling); else if (e.key === 'ArrowDown' && li.nextElementSibling) troca2(li, li.nextElementSibling.nextElementSibling); else return; e.preventDefault(); li.focus() }
  function pega(e) {
    const li = e.currentTarget; if (e.button || li.parentNode.dataset.fim || li.parentNode.querySelector('.leva')) return; e.preventDefault(); li.focus({ preventScroll: true }); let y0 = e.clientY; li.classList.add('leva'); som.tecla(); vibra(12);
    const mexe = ev => { if (ev.pointerId !== e.pointerId) return; let d = ev.clientY - y0; const a = li.previousElementSibling, b = li.nextElementSibling;
      if (a && d < -(a.offsetHeight * .6)) { const t = li.offsetTop; troca2(li, a); y0 += li.offsetTop - t } else if (b && d > b.offsetHeight * .6) { const t = li.offsetTop; troca2(li, b.nextElementSibling); y0 += li.offsetTop - t }
      li.style.transform = `translateY(${ev.clientY - y0}px) scale(1.03)` };
    const larga = ev => { if (ev.pointerId !== e.pointerId) return; removeEventListener('pointermove', mexe); removeEventListener('pointerup', larga); removeEventListener('pointercancel', larga); li.classList.remove('leva'); li.style.transform = ''; som.solta() };
    addEventListener('pointermove', mexe); addEventListener('pointerup', larga); addEventListener('pointercancel', larga);
  }

  // fica no lugar a maior sequência que já está em ordem; o resto conta como erro
  function noLugar(v) { const t = v.map(() => 1), de = v.map(() => -1); v.forEach((x, i) => { for (let j = 0; j < i; j++) if (v[j] < x && t[j] + 1 > t[i]) { t[i] = t[j] + 1; de[i] = j } }); const s = new Set(); for (let i = t.indexOf(Math.max(...t)); i >= 0; i = de[i]) s.add(i); return s }
  function revela() {
    const ol = palco.querySelector('ol'), li = [...ol.children], v = li.map(x => cartas[x.dataset.c].n), bom = noLugar(v), minha = vez; ol.dataset.fim = 1; T.botoes(); T.fala('');
    li.forEach((x, i) => { x.removeAttribute('tabindex'); x.onpointerdown = x.onkeydown = null; setTimeout(() => {
      if (T.mesa.hidden || minha !== vez) return; const ok = bom.has(i); x.classList.add('abre', ok ? 'ok' : 'nao'); x.setAttribute('aria-label', `${quem(cartas[x.dataset.c].q)}, ${v[i]}${ok ? '' : ', fora do lugar'}`); x.querySelector('strong').textContent = v[i]; ok ? som.degrau(i) : som.erro(); vibra(ok ? 12 : [40, 40, 40]);
      if (i === li.length - 1) setTimeout(() => { if (!T.mesa.hidden && minha === vez) fecha(li.length - bom.size) }, 700);
    }, 500 + i * 650) });
  }
  function fecha(erros) {
    vidas = Math.max(0, vidas - erros); if (!erros) { certas++; som.pontos(4); estouro(palco, ['#fff', '#ffc928', '#a9b8ff']) } topo(); if (erros) reinicia(T.q('.md-vida'), 'erro');
    T.fala(!erros ? 'Na medida! Tudo em ordem.' : `${erros === 1 ? 'Uma ficha' : `${erros} fichas`} fora do lugar.`);
    if (!vidas) return T.botoes(['Ver o resultado', () => fim(false)]);
    T.botoes(rod >= RODADAS ? ['Ver o resultado', () => fim(true)] : ['Próxima rodada', nova]);
  }
  function fim(venceu) {
    const de = () => { vidas = VIDAS; rod = 0; certas = 0; nova() };
    venceu ? festa() : som.pontos(0);
    aviso(venceu ? certas === RODADAS ? 'Turma perfeita!' : 'A turma venceu!' : 'Acabaram os corações', `<p>${venceu ? certas === RODADAS ? 'Três rodadas sem errar nenhum lugar. Vocês leem pensamento.' : `Sobraram ${plural(vidas, 'coração', 'corações')} depois de três rodadas.`.replace('Sobraram 1', 'Sobrou 1') : `Vocês chegaram à rodada ${rod} de ${RODADAS}. Na próxima vai.`}</p>`, [['Jogar de novo', de], ['Mudar o jogo', () => T.fecha()]]);
  }
}
