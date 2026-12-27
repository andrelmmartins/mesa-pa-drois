// Céu Aberto
{
  const CX = 200, CY = 312, R = 144, FAIXA = 8, tira = baralho(EXTREMOS), jogo = $('c-jogo');
  const pt = (g, r) => { const a = g * Math.PI / 180; return [CX - Math.cos(a) * r, CY - Math.sin(a) * r] }; // 0° à esquerda, 180° à direita
  let modo, fase, ang = 90, alvo, times, vez, guia, rodada, total, pontos, morte, espera, pts;
  let G; // turma.js carrega depois deste arquivo, então o componente nasce na primeira abertura

  $('trilho').setAttribute('d', `M${pt(0, R)}A${R} ${R} 0 0 1 ${pt(180, R)}`);
  $('raios').innerHTML = [...Array(8)].map((_, i) => `<path d="M0 -29V-35" transform="rotate(${i * 45})"/>`).join('');
  const bolas = (de, ate, dy, cor, r) => { let s = ''; for (let g = de; g <= ate; g += 12) { const [x, y] = pt(g, R); s += `<circle cx="${x}" cy="${y + dy}" r="${r + (g / 12 % 2) * 4}" fill="${cor}"/>` } return s };
  $('nuvE').innerHTML = bolas(0, 84, 7, '#cfe6f3', 56) + bolas(0, 84, 0, '#fff', 54);
  $('nuvD').innerHTML = bolas(84, 180, 7, '#cfe6f3', 56) + bolas(84, 180, 0, '#fff', 54);

  function moveSol(g, somar) {
    g = Math.max(0, Math.min(180, g));
    if (somar && Math.floor(g / 4) !== Math.floor(ang / 4)) { som.passo(g); vibra(6) }
    ang = g; const r = fase === 'fim' ? 74 : R, [x, y] = pt(g, r); $('sol').setAttribute('transform', `translate(${x} ${y})`);
    $('linha').setAttribute('d', `M${pt(g, r)}L${pt(g, 200)}`);
    $('cena').setAttribute('aria-valuenow', Math.round(g));
  }
  function desenhaAlvo() {
    const cores = { 2: '#ffe27a', 3: '#ff9d3c', 4: '#f0568a' };
    // varal de bandeirinhas: cada uma ocupa uma faixa do céu
    const f = 5 * FAIXA / 2 + 5, fio = `<path class="fio" d="M${pt(alvo - f, 176)}A176 176 0 0 1 ${pt(alvo + f, 176)}"/>`;
    $('alvo').innerHTML = fio + [2, 3, 4, 3, 2].map((p, i) => {
      const m = alvo + (i - 2) * FAIXA, a = m - FAIXA / 2 + .3, b = m + FAIXA / 2 - .3, [x, y] = pt(m, 160);
      return `<path style="--i:${i}" d="M${pt(a, 176)}L${pt(b, 176)}L${pt(b, 116)}L${pt(m, 131)}L${pt(a, 116)}Z" fill="${cores[p]}"/><text style="--i:${i}" x="${x}" y="${y}">${p}</text>`;
    }).join('');
  }
  const abre = espia => { clearTimeout(espera); desenhaAlvo(); jogo.classList.toggle('espia', espia); jogo.classList.add('aberto'); som.nuvem() };
  function fecha() { jogo.classList.remove('aberto', 'espia', 'fim', 'radiante', 'tonto'); clearTimeout(espera); espera = setTimeout(() => $('alvo').innerHTML = '', 850) }

  const cena = $('cena');
  let dedo = null;
  function pega(e) {
    if (fase !== 'palpite') return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(cena.getScreenCTM().inverse());
    const dy = CY - p.y;
    moveSol(dy <= 0 ? (p.x < CX ? 0 : 180) : 180 - Math.atan2(dy, p.x - CX) * 180 / Math.PI, true);
  }
  cena.addEventListener('pointerdown', e => { if (dedo !== null) return; dedo = e.pointerId; if (fase === 'palpite') jogo.classList.add('puxa'); cena.setPointerCapture(dedo); pega(e) });
  cena.addEventListener('pointermove', e => e.pointerId === dedo && pega(e));
  for (const t of ['pointerup', 'pointercancel']) cena.addEventListener(t, e => { if (e.pointerId === dedo) { dedo = null; jogo.classList.remove('puxa') } });
  cena.addEventListener('keydown', e => { const d = { ArrowLeft: -2, ArrowRight: 2 }[e.key]; if (d && fase === 'palpite') { e.preventDefault(); moveSol(ang + d, true) } });

  const msg = t => fala('c-msg', t);
  function bots(...l) {
    $('c-bots').replaceChildren(...l.map(([t, f, c]) => { const b = document.createElement('button'); b.className = 'b' + (c ? ' claro' : ''); b.textContent = t; b.onclick = f; return b }));
  }
  function placar() {
    const itens = modo === 'turma' ? [[`Carta ${rodada} de ${total}`, 0], [`${quem(guia)} dá a pista`, 1]]
      : modo === 'dupla' ? [[`Carta ${rodada} de ${total}`, 0], [`${pontos} pontos`, 1]] : times.map((t, i) => [`${t.nome} ${t.pontos}`, i === vez]);
    $('c-placar').replaceChildren(...itens.map(([t, v]) => { const s = document.createElement('span'); s.textContent = t; if (v) s.className = 'vez'; return s }));
  }
  function carta() { const [a, b] = tira(); $('ex0').textContent = a; $('ex1').textContent = b; reinicia($('extremos'), 'vira'); som.carta() }

  function turno() {
    fase = 'passar'; fecha(); alvo = 20 + Math.random() * 140; moveSol(90); carta(); placar();
    const g = modo === 'turma' ? quem(guia) : modo === 'dupla' ? times[guia].nome : `alguém do time ${times[vez].nome}`;
    msg(modo === 'turma' ? `${g} dá a pista desta carta. Os outros não olham a tela.`
      : modo === 'dupla' ? `${g} dá a pista. ${times[1 - guia].nome}, não olhe a tela.` : `Agora ${g} dá a pista. Os outros não olham.`);
    const olhar = () => {
      fase = 'olhar'; abre(true); telaAcesa();
      msg('Pense em algo que fique no 4, entre os dois lados da carta. Feche o céu e diga a pista.');
      bots(['Fechar o céu', () => {
        som.nuvem(); fecha(); fase = 'palpite';
        msg(`${modo === 'turma' ? 'Turma' : modo === 'dupla' ? times[1 - guia].nome : 'Time ' + times[vez].nome}: arraste o sol até onde a pista combina.`);
        bots(['Confirmar', modo === 'times' ? lado : () => revela()]);
      }]);
    };
    bots(['Trocar carta', carta, 1], ['Abrir o céu', modo === 'turma' ? () => passe(guia, 'Só você vê onde o alvo está.', olhar, 'Sou eu, pode abrir') : olhar]);
  }
  function lado() {
    fase = 'lado'; som.tecla();
    msg(`Time ${times[1 - vez].nome}: o centro do alvo está para que lado do sol?`);
    bots(['← Esquerda', () => revela(-1)], ['Direita →', () => revela(1)]);
  }
  function revela(palpite) {
    fase = 'fim'; jogo.classList.remove('puxa'); jogo.classList.add('fim'); moveSol(ang); bots(); msg('Abrindo o céu…'); abre(false);
    const d = Math.abs(ang - alvo), p = d <= FAIXA * .5 ? 4 : d <= FAIXA * 1.5 ? 3 : d <= FAIXA * 2.5 ? 2 : 0;
    setTimeout(() => {
      if (fase !== 'fim') return;
      som.pontos(p); jogo.classList.add(p > 2 ? 'radiante' : p ? 'x' : 'tonto'); if (p) estouro($('sol'), ['#f0568a', '#ff9d3c', '#fff']); vibra(p === 4 ? [60, 40, 60, 40, 120] : 40);
      modo === 'turma' ? fimTurma(p) : modo === 'dupla' ? fimDupla(p) : fimTimes(p, palpite);
    }, 950);
  }
  // na turma, quem dá a pista leva os pontos: boa pista rende
  function fimTurma(p) {
    pts[guia] += p;
    msg(p === 4 ? `Na mosca! ${quem(guia)} leva 4 pontos.` : p ? `Perto! ${quem(guia)} leva ${p} pontos.` : `Longe. ${quem(guia)} não pontua desta vez.`);
    bots([rodada >= total ? 'Ver o pódio' : 'Próxima carta', () => {
      if (rodada < total) { rodada++; guia = (guia + 1) % G.n; return turno() }
      podio({ fecha: prepara }, pts, n => plural(n, 'ponto', 'pontos'), partida);
    }]);
  }
  function fimDupla(p) {
    const ganho = Math.min(p, 3); pontos += ganho; if (p === 4) total++; placar();
    msg(p === 4 ? 'Na mosca! 3 pontos e uma carta extra.' : p ? `Perto! ${ganho} pontos.` : 'Longe desta vez. Nenhum ponto.');
    bots([rodada >= total ? 'Ver resultado' : 'Próxima carta', () => {
      if (rodada < total) { rodada++; guia = 1 - guia; return turno() }
      const m = pontos / total, f = m >= 2.5 ? 'Vocês leem pensamento.' : m >= 1.7 ? 'Céu limpo: que dupla afinada!' : m >= 1 ? 'Algumas nuvens, mas dá para se entender.' : 'Tempo fechado. Peçam revanche!';
      m >= 1.7 ? festa() : som.pontos(2); aviso(`${pontos} pontos`, `<p>${f}</p>`, [['Jogar de novo', partida], ['Mudar modo', prepara]]);
    }]);
  }
  function fimTimes(p, palpite) {
    const eu = times[vez], ou = times[1 - vez], acertou = p < 4 && Math.sign(alvo - ang) === palpite;
    eu.pontos += p; if (acertou) ou.pontos++; placar();
    // na morte súbita cada time joga uma vez
    let acabou = false, extra = false;
    if (morte) { if (--morte === 0) { if (eu.pontos === ou.pontos) morte = 2; else acabou = true } }
    else if (Math.max(eu.pontos, ou.pontos) >= 10) { if (eu.pontos === ou.pontos) morte = 2; else acabou = true }
    else extra = p === 4 && eu.pontos < ou.pontos;
    msg(`${eu.nome}: ${p} pontos. ${ou.nome}: ${acertou ? '1 ponto pelo lado' : 'nenhum ponto'}.` + (extra ? ` ${eu.nome} joga de novo por estar atrás.` : morte === 2 ? ' Empate! Uma rodada final para cada time.' : ''));
    bots([acabou ? 'Ver resultado' : 'Próxima rodada', () => {
      if (!acabou) { if (!extra) vez = 1 - vez; return turno() }
      const [g, q] = eu.pontos > ou.pontos ? [eu, ou] : [ou, eu];
      festa(); aviso(`${g.nome} venceu!`, `<p>Placar final: ${g.pontos} a ${q.pontos}.</p>`, [['Jogar de novo', partida], ['Mudar modo', prepara]]);
    }]);
  }
  function partida() {
    times = [0, 1].map(i => ({ nome: $('p' + i).value.trim() || $('lb' + i).textContent, pontos: modo === 'times' ? i : 0 }));
    vez = guia = 0; rodada = 1; total = 7; pontos = 0; morte = 0;
    if (modo === 'turma') { pts = Array(G.n).fill(0); total = G.n <= 4 ? G.n * 2 : G.n; guia = Math.random() * G.n | 0 }
    $('c-prep').hidden = true; jogo.hidden = false; turno();
  }
  function prepara() { fase = 'fora'; clearTimeout(espera); jogo.classList.remove('aberto', 'espia', 'fim', 'radiante', 'tonto'); $('alvo').innerHTML = ''; $('c-prep').hidden = false; jogo.hidden = true; G ??= turma($('c-turma'), 3, 8); opcoesSemSom('modo', modo || 'dupla', trocaModo) }
  function trocaModo(v) {
    modo = v; const d = v === 'dupla', t = v === 'turma', eq = ler('times', ['Sol', 'Lua']);
    $('modo-txt').textContent = t ? 'Cada um dá a pista na sua vez e a turma arrasta o sol junto. Quem guia leva os pontos.'
      : d ? 'Os dois jogam juntos: 7 cartas para somar o máximo de pontos.' : 'Um time contra o outro. Ganha quem chegar a 10 pontos.';
    $('c-dois').hidden = t; $('c-turma').hidden = !t; if (t) G.refaz();
    [0, 1].forEach(i => { $('lb' + i).textContent = d ? `Jogador ${i + 1}` : `Time ${i + 1}`; $('p' + i).value = d ? nomes[i] : eq[i] });
  }
  [0, 1].forEach(i => { $('p' + i).onfocus = e => e.target.select(); $('p' + i).oninput = e => {
    if (modo === 'dupla') { nomes[i] = e.target.value; gravar('nomes', nomes) } else { const t = ler('times', ['Sol', 'Lua']); t[i] = e.target.value; gravar('times', t) }
  } });
  $('c-ir').onclick = partida;
  document.querySelector('#ceu .regras').onclick = () => aviso('Como jogar', `<ol><li>Quem dá a pista abre o céu sozinho e vê onde está o alvo.</li><li>Depois fecha as nuvens e diz uma pista que fique naquele ponto entre os dois lados da carta. Não vale usar números nem as palavras da carta.</li><li>Os outros arrastam o sol até onde acham que a pista combina e confirmam.</li><li>O alvo vale 4 no centro, depois 3 e 2.</li>${modo === 'turma' ? '<li>Na turma, cada um dá a pista na sua vez e leva os pontos do acerto: 4 no centro, depois 3 e 2. No fim sai o pódio.</li>' : modo === 'dupla' ? '<li>Em dupla, o centro vale 3 pontos e dá uma carta extra. São 7 cartas, trocando quem dá a pista.</li>' : '<li>O outro time diz se o alvo está à esquerda ou à direita do sol. Acertar vale 1 ponto, menos quando o centro foi atingido.</li><li>Quem joga primeiro começa com 0 e o outro time com 1. Fez 4 e ainda está atrás? Joga de novo. Ganha quem chegar a 10.</li>'}</ol>`, [['Entendi']]);
  document.addEventListener('tela', prepara);
}
