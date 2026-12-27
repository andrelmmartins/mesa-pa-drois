// Penetra na Festa: quem não tem a mesma palavra?
{
  let papel, palavra, vivos, ordem, passoN, pts, par, sel;
  const tira = baralho(PARES), NOMEP = { convidado: 'Convidado', confuso: 'Confuso', penetra: 'Penetra' };
  const T = telaJogo({
    id: 'penetra', nome: 'Penetra na Festa', cor: '#ffcf5c',
    regras: ['Passem o aparelho. Cada um segura o cartão para ver sua palavra em segredo.', 'Os convidados têm a mesma palavra. O confuso tem uma parecida e não sabe disso. O penetra não tem palavra nenhuma e precisa fingir.', 'Cada um dá uma pista curta sobre a própria palavra, na ordem da tela.', 'Conversem e votem em quem parece estranho. Quem sair mostra o papel.', 'O penetra, ao ser pego, pode tentar adivinhar a palavra dos convidados. Se acertar, ele ganha.', 'Os convidados ganham se tirarem todos os estranhos. Os estranhos ganham se sobrarem em número igual ao dos convidados.', 'Vitória dos convidados vale 1 ponto para cada. Vitória dos estranhos vale 3.'],
    prep: `<h2>Tem gente estranha na festa</h2><div class="turma"></div><h3 class="pf-h">Quem se mistura na festa?</h3><div id="pf-quem" class="opcoes"><button data-v="sorte">Surpresa</button><button data-v="penetra">Com penetra</button><button data-v="confuso">Só confuso</button></div><p class="dica" id="pf-txt"></p><button class="b ir">Começar</button>`,
    mesa: `<div class="lista"></div><div class="palco"></div><p class="fala" aria-live="polite"></p><div class="bots"></div>`
  });
  let quemTem = ler('pf-quem', 'sorte');
  const elenco = n => quemTem === 'penetra' ? (n < 5 ? ['penetra'] : n < 7 ? ['confuso', 'penetra'] : ['confuso', 'confuso', 'penetra'])
    : quemTem === 'confuso' ? (n < 5 ? ['confuso'] : n < 7 ? ['confuso', 'confuso'] : ['confuso', 'confuso', 'confuso'])
    : (n < 5 ? [Math.random() < .5 ? 'confuso' : 'penetra'] : n < 7 ? ['confuso', 'penetra'] : ['confuso', 'confuso', 'penetra']);
  const conta = l => { const c = l.filter(x => x === 'confuso').length, p = l.filter(x => x === 'penetra').length;
    return [c ? plural(c, 'confuso', 'confusos') : '', p ? plural(p, 'penetra', 'penetras') : ''].filter(Boolean).join(' e ') };
  const diz = n => { $('pf-txt').textContent = quemTem === 'sorte' && n < 5 ? 'Nesta festa há 1 estranho, e só ele sabe se é um confuso ou o penetra.'
    : `Nesta festa há ${conta(elenco(n))}.${quemTem === 'confuso' ? ' Ninguém fica sem palavra.' : quemTem === 'penetra' ? ' O penetra não recebe palavra nenhuma.' : ''}` };
  const G = turma(T.prep, 3, 8, diz);
  opcoesSemSom('pf-quem', quemTem, v => { quemTem = v; gravar('pf-quem', v); diz(G.n) });
  const lista = T.q('.lista'), palco = T.q('.palco');
  T.prep.querySelector('.ir').onclick = () => { pts = Array(G.n).fill(0); T.abre(); rodada() };
  function rodada() {
    const n = G.n, p = elenco(n);
    while (p.length < n) p.push('convidado'); papel = embaralha(p); par = embaralha(tira()); palavra = papel.map(x => x === 'convidado' ? par[0] : x === 'confuso' ? par[1] : ''); vivos = Array(n).fill(true); sel = null; entrega(0);
  }
  function entrega(i) {
    rostos(lista, G.n, k => ({ vez: k === i, txt: k < i ? 'viu' : '' })); palco.innerHTML = ''; T.botoes(); T.fala('');
    if (i >= G.n) return pistas();
    passe(i, 'Não deixe ninguém ver a sua palavra.', () => {
      palco.innerHTML = '<button class="segredo"></button>'; const c = palco.firstChild;
      segredo(c, quem(i), palavra[i] || 'Você é o penetra! Finja que sabe.'); reinicia(c, 'vira'); som.carta(); let viu = false;
      c.addEventListener('pointerdown', () => { viu = true }); c.addEventListener('keydown', () => { viu = true });
      T.fala('Segure, decore e passe adiante.'); T.botoes(['Já decorei', () => viu ? entrega(i + 1) : (som.erro(), reinicia(c, 'erro'), T.fala('Segure o cartão para ver primeiro.'))]);
    });
  }
  function pistas() {
    ordem = embaralha(vivos.map((v, i) => i).filter(i => vivos[i])); if (papel[ordem[0]] === 'penetra') ordem.push(ordem.shift()); passoN = 0; pista();
  }
  function pista() {
    if (passoN >= ordem.length) return vota();
    const i = ordem[passoN]; rostos(lista, G.n, k => ({ vez: k === i, fora: !vivos[k], txt: ordem.indexOf(k) >= 0 ? ordem.indexOf(k) + 1 + 'º' : 'saiu' }));
    palco.innerHTML = `<div class="destaque">${avatar(i)}<b>${esc(quem(i))}</b><p>dê uma pista curta</p></div>`; som.passa();
    T.fala('Nem tão clara que entregue, nem tão vaga que levante suspeita.'); T.botoes(['Esqueci a minha', esqueci, 'claro'], [passoN === ordem.length - 1 ? 'Ir para a votação' : 'Próxima pista', () => { passoN++; pista() }]);
  }
  function esqueci() {
    aviso('Quem esqueceu?', '<div class="esq"></div>', [['Voltar']]);
    rostos($('av-x').firstChild, G.n, k => ({ fora: !vivos[k] }), k => { $('av-x').innerHTML = '<button class="segredo mini"></button>'; segredo($('av-x').firstChild, quem(k), palavra[k] || 'Você é o penetra!') });
  }
  function vota() {
    sel = null; T.fala('Conversem. Depois toquem em quem a maioria escolheu.'); const p = () => { rostos(lista, G.n, k => ({ fora: !vivos[k], sel: k === sel }), k => { sel = k; som.tecla(); vibra(12); p() }); T.botoes(['Outra rodada de pistas', pistas, 'claro'], ['Tirar da festa', tira1]); T.q('.bots').lastChild.disabled = sel === null };
    palco.innerHTML = '<div class="destaque"><b>Quem é o estranho?</b><p>Apontem todos juntos no três</p></div>'; p();
  }
  function tira1() {
    const i = sel; vivos[i] = false; som.nuvem(); T.botoes(); T.fala('');
    palco.innerHTML = `<div class="destaque suspense">${avatar(i, 'susto')}<b>${esc(quem(i))} era...</b></div>`;
    setTimeout(() => {
      if (T.mesa.hidden) return; const ruim = papel[i] !== 'convidado'; ruim ? som.pontos(4) : som.pontos(0); vibra(60);
      palco.innerHTML = `<div class="destaque">${avatar(i, ruim ? 'susto' : 'triste')}<b>${NOMEP[papel[i]]}!</b><p>${ruim ? 'A turma acertou.' : 'Era gente boa.'}</p></div>`; estouro(palco, ruim ? ['#fff', '#3dab6e'] : ['#34111f']); rostos(lista, G.n, k => ({ fora: !vivos[k] }));
      if (papel[i] === 'penetra') return T.botoes(['Penetra, qual era a palavra?', () => aviso('Diga em voz alta', '<p>Depois da resposta, vejam a palavra dos convidados.</p>', [['Ver a palavra', () => aviso(par[0], '<p>O penetra acertou?</p>', [['Acertou', () => fim('estranhos', `${quem(i)} adivinhou a palavra.`)], ['Errou', confere]])]])]);
      T.botoes(['Continuar', confere]);
    }, 1500);
  }
  function confere() {
    const e = vivos.filter((v, i) => v && papel[i] !== 'convidado').length, c = vivos.filter((v, i) => v && papel[i] === 'convidado').length;
    if (!e) return fim('convidados', 'Todos os estranhos saíram.'); if (e >= c) return fim('estranhos', 'Eles tomaram conta da festa.'); pistas();
  }
  function fim(g, porque) {
    papel.forEach((p, i) => { if ((p === 'convidado') === (g === 'convidados')) pts[i] += g === 'convidados' ? 1 : 3 }); festa();
    aviso(g === 'convidados' ? 'Festa salva!' : 'Os estranhos venceram!', `<p>${esc(porque)}</p><p>Convidados: <b>${esc(par[0])}</b>${papel.includes('confuso') ? `. Confuso: <b>${esc(par[1])}</b>` : ''}.</p><ul class="podio">${papel.map((p, i) => `<li>${avatar(i)}<span>${esc(quem(i))}<small>${NOMEP[p]}</small></span><b>${pontosTxt(pts[i])}</b></li>`).join('')}</ul>`, [['Outra rodada', rodada], ['Mudar o jogo', () => T.fecha()]]);
  }
}
// Exagerado: suba o palpite até alguém duvidar
{
  const TOTAL = 8; let n, q, vez, ult, dono, val, jacas; const tira = baralho(NUMEROS), num = v => v.toLocaleString('pt-BR');
  const T = telaJogo({
    id: 'exagerado', nome: 'Exagerado', cor: '#a8e06c',
    regras: ['A resposta de toda pergunta é um número.', 'Na sua vez, dê um palpite maior que o anterior. Tente não passar da resposta certa.', 'Acha que o último palpite passou do ponto? Em vez de subir, toque em Exagerou!', 'Se o palpite passou da resposta, quem palpitou leva uma jaca. Se não passou, quem duvidou leva.', 'Depois de 8 perguntas, ganha quem tiver menos jacas.'],
    prep: `<h2>Até onde você sobe?</h2><div class="turma"></div><button class="b ir">Começar</button>`,
    mesa: `<div class="lista"></div><div class="palavrao pergunta"><b></b></div><div id="ex-num"><small></small><output></output></div><div id="ex-tec"></div><p class="fala" aria-live="polite"></p><div class="bots"></div>`
  });
  const G = turma(T.prep, 2, 8), out = $('ex-num').querySelector('output'), leg = $('ex-num').querySelector('small');
  $('ex-tec').innerHTML = [1, 10, 100, 1000, 10000].map(v => `<button data-v="${v}">+${num(v)}</button>`).join('') + '<button data-v="0">Zerar</button>';
  T.prep.querySelector('.ir').onclick = comeca;
  function comeca() { jacas = Array(G.n).fill(0); n = 0; vez = Math.random() * G.n | 0; T.abre(); nova() }
  function nova() { n++; q = tira(); ult = 0; dono = null; val = 0; T.q('.pergunta b').textContent = q.t; reinicia(T.q('.pergunta'), 'vira'); som.carta(); pinta(); T.fala(`Pergunta ${n} de ${TOTAL}. ${quem(vez)} abre os palpites.`) }
  const lista = () => rostos(T.q('.lista'), G.n, i => ({ vez: i === vez, txt: plural(jacas[i], 'jaca', 'jacas') }));
  function pinta() {
    lista(); $('ex-tec').hidden = false; $('ex-num').className = ''; leg.textContent = dono === null ? 'Primeiro palpite' : `${quem(dono)} disse ${num(ult)}`; out.textContent = num(val);
    T.botoes(...(dono === null ? [] : [['Exagerou!', duvida, 'claro']]), ['Meu palpite', sobe]); T.q('.bots').lastChild.disabled = val <= ult;
  }
  $('ex-tec').onclick = e => { const v = e.target.dataset.v; if (v === undefined) return; val = +v ? Math.min(999999, val + +v) : ult; som.estalo(v > 99); vibra(8); pinta(); reinicia(out, 'toca-num') };
  function sobe() { ult = val; dono = vez; vez = (vez + 1) % G.n; som.degrau(Math.min(14, String(ult).length * 2)); pinta(); T.fala(`${quem(vez)}: suba ou duvide.`) }
  function duvida() {
    const quemD = vez, passou = ult > q.r; $('ex-tec').hidden = true; T.botoes(); som.acende(); leg.textContent = `${quem(dono)} disse ${num(ult)}. A resposta é...`; $('ex-num').className = 'conta-sobe'; T.fala(`${quem(quemD)} duvidou!`);
    let t = 0; const alvo = q.r; new Laco(function (d) {
      t = Math.min(1, t + d / 1.8); out.textContent = num(Math.round(alvo * (1 - (1 - t) ** 3))); if (Math.random() < .3) som.estalo();
      if (t < 1) return; this.para(); const perde = passou ? dono : quemD; jacas[perde]++; out.textContent = `${num(alvo)} ${q.u}`; $('ex-num').className = passou ? 'passou' : 'cabia'; som.pontos(passou ? 4 : 0); vibra(80); vez = perde; lista();
      T.fala(`${passou ? 'Exagerou mesmo!' : 'Ainda cabia!'} A jaca vai para ${quem(perde)}.`);
      T.botoes([n < TOTAL ? 'Próxima pergunta' : 'Ver resultado', () => n < TOTAL ? nova() : podio(T, jacas, v => plural(v, 'jaca', 'jacas'), comeca, { menor: true })]);
    });
  }
}
// Batata Quente: fale e passe antes de queimar
{
  const TOTAL = 6; let modo = 'cat', n, vez, q, laco; const tc = baralho(CATEGORIAS), ts = baralho(SILABAS);
  const T = telaJogo({
    id: 'batata', nome: 'Batata Quente', cor: '#ff8a4c', aoSair: () => laco?.para(),
    regras: ['Fiquem em roda e passem o aparelho de mão em mão.', 'Diga uma palavra que sirva, toque na batata e passe para o próximo. Não vale repetir.', 'Ninguém sabe quando ela vai estourar, mas ela treme cada vez mais.', 'Quem estiver com a batata na hora do estouro se queima.', 'Depois de 6 rodadas, ganha quem se queimou menos.'],
    prep: `<h2>Fale logo e passe adiante</h2><div class="turma"></div><p>A palavra precisa</p><div id="bq-modo" class="opcoes"><button data-v="cat">Ser do tema</button><button data-v="sil">Ter a sílaba</button></div><button class="b ir">Começar</button>`,
    mesa: `<div class="lista"></div><div class="palavrao pergunta"><b></b></div><button id="bq" aria-label="Passar a batata"><svg viewBox="0 0 200 180" aria-hidden="true"><g class="vapor" fill="none" stroke="#fff3d6" stroke-width="7" stroke-linecap="round"><path d="M66 40q-10-14 0-26"/><path d="M100 32q-10-14 0-26"/><path d="M134 40q-10-14 0-26"/></g><path d="M36 104C30 62 70 46 104 50s70 20 66 62-42 58-76 56-54-30-58-64z" fill="#c98a4b"/><path d="M46 120c4 26 28 44 56 44 34 0 62-20 66-54-10 30-40 40-68 36-26-4-44-12-54-26z" fill="#a86c34"/><g fill="#34111f"><circle cx="82" cy="98" r="8"/><circle cx="124" cy="98" r="8"/><path class="bq-ok" d="M90 116q13 13 26 0" fill="none" stroke="#34111f" stroke-width="6" stroke-linecap="round"/><ellipse class="bq-medo" cx="103" cy="124" rx="10" ry="12"/></g></svg><span></span></button><p class="fala" aria-live="polite"></p>`
  });
  const G = turma(T.prep, 2, 8); let pts; opcoesSemSom('bq-modo', modo, v => modo = v);
  T.prep.querySelector('.ir').onclick = comeca; const bq = $('bq'), nome = bq.querySelector('span');
  function comeca() { pts = Array(G.n).fill(0); n = 0; vez = Math.random() * G.n | 0; T.abre(); prepara() }
  const lista = () => rostos(T.q('.lista'), G.n, i => ({ vez: i === vez, txt: plural(pts[i], 'queimada', 'queimadas') }));
  function prepara() { n++; lista(); nome.textContent = ''; bq.className = 'parada'; T.q('.pergunta b').textContent = `Rodada ${n} de ${TOTAL}`; T.fala(''); passe(vez, modo === 'cat' ? 'Quando começar, diga uma palavra do tema e toque na batata.' : 'Quando começar, diga uma palavra que tenha a sílaba e toque na batata.', acende, 'Pegar a batata') }
  function acende() {
    q = modo === 'cat' ? tc() : ts(); T.q('.pergunta b').textContent = q; reinicia(T.q('.pergunta'), 'vira'); som.acende(); const total = 14 + Math.random() * 26; let t = 0, bip = 0; bq.className = 'viva'; pinta();
    laco = new Laco(d => {
      t += d; bip -= d; const f = t / total; bq.style.setProperty('--v', (.5 - f * .36).toFixed(2) + 's'); bq.classList.toggle('medo', f > .7);
      if (bip <= 0) { som.tique(f > .7 ? 2 : 6); bip = 1 - f * .78 } if (t >= total) { laco.para(); queima() }
    });
  }
  function pinta() { lista(); nome.textContent = quem(vez); T.fala('Fale e toque na batata!') }
  toque(bq, e => { if (!laco?.anda) return; if (e.cancelable) e.preventDefault(); vez = (vez + 1) % G.n; som.passa(); vibra(20); pinta(); reinicia(nome, 'toca-num') });
  function queima() {
    pts[vez]++; bq.className = 'queimou'; som.apaga(); vibra([250, 60, 300]); estouro(bq, ['#ffc928', '#e5484d', '#34111f']); lista(); T.fala(`${quem(vez)} se queimou!`);
    setTimeout(() => { if (T.mesa.hidden) return; n < TOTAL ? prepara() : podio(T, pts, v => plural(v, 'queimada', 'queimadas'), comeca, { menor: true }) }, 1900);
  }
}
// Aponta!
{
  const TOTAL = 10; let n, pts, sel; const tira = baralho(APONTA);
  const T = telaJogo({
    id: 'aponta', nome: 'Aponta!', cor: '#8fd3ff', aoSair: () => Relogio.atual?.para(),
    regras: ['Leiam a frase em voz alta.', 'No fim da contagem, todos apontam ao mesmo tempo para quem combina mais com ela. Vale apontar para si.', 'Toquem em quem recebeu mais dedos. Se empatar, marquem todos os empatados.', 'São 10 frases. Quem juntar mais coroas é a estrela da festa.'],
    prep: `<h2>Quem é a cara disso?</h2><div class="turma"></div><button class="b ir">Começar</button>`,
    mesa: `<div class="palavrao pergunta"><b></b></div><div class="lista grande"></div><p class="fala" aria-live="polite"></p><div class="bots"></div>`
  });
  const G = turma(T.prep, 3, 8); T.prep.querySelector('.ir').onclick = comeca;
  function comeca() { pts = Array(G.n).fill(0); n = 0; T.abre(); nova() }
  const lista = f => rostos(T.q('.lista'), G.n, i => ({ sel: sel.has(i), txt: plural(pts[i], 'coroa', 'coroas') }), f);
  function nova() { n++; sel = new Set; T.q('.pergunta b').textContent = `Quem ${tira()}?`; reinicia(T.q('.pergunta'), 'vira'); som.carta(); lista(); T.fala(`Frase ${n} de ${TOTAL}. Todos prontos?`); T.botoes(['Contar até três', conta]) }
  function conta() {
    T.botoes(); T.fala(''); contagem(T, () => {
      const c = document.createElement('div'); c.className = 'conta bate gol'; c.innerHTML = '<span>Aponta!</span>'; T.mesa.append(c); setTimeout(() => c.remove(), 900); vibra(80);
      const p = () => { lista(i => { sel.has(i) ? sel.delete(i) : sel.add(i); som.tecla(); p() }); T.q('.bots').lastChild.disabled = !sel.size }; T.botoes(['Dar a coroa', coroa]); p(); T.fala('Quem recebeu mais dedos?');
    });
  }
  function coroa() {
    sel.forEach(i => pts[i]++); som.pontos(4); vibra([40, 40, 80]); const q = [...sel].map(quem).join(' e '); estouro(T.q('.lista'), ['#ffc928', '#fff']); lista(); T.fala(`Coroa para ${q}!`);
    T.botoes([n < TOTAL ? 'Próxima frase' : 'Ver a estrela', () => n < TOTAL ? nova() : podio(T, pts, v => plural(v, 'coroa', 'coroas'), comeca)]);
  }
}
// Verdade ou Mico, com a seta que gira
{
  let ang = 0, pts, vez, n, anda; const tv = baralho(VERDADES), tm = baralho(MICOS);
  const T = telaJogo({
    id: 'verdade', nome: 'Verdade ou Mico', cor: '#ff8fab', aoSair: () => { anda = null },
    regras: ['Gire a seta. Ela escolhe a pessoa da vez.', 'Essa pessoa escolhe: responder uma verdade ou pagar um mico.', 'Cumpriu? Ganha 1 ponto na verdade e 2 no mico.', 'Não quer? Pode trocar a carta uma vez ou passar sem pontos. Ninguém é obrigado a nada.', 'Joguem até cansar e toquem em Encerrar para ver o placar.'],
    prep: `<h2>A seta escolhe a vítima</h2><div class="turma"></div><button class="b ir">Começar</button>`,
    mesa: `<div id="vm-roda"><button id="vm-seta" aria-label="Girar a seta"><svg viewBox="-60 -60 120 120" aria-hidden="true"><path d="M0-56L22-14H9V38Q0 48-9 38V-14H-22z" fill="#34111f"/><circle r="17" fill="#ffc928"/><g fill="#34111f"><circle cx="-6" cy="-2" r="2.8"/><circle cx="6" cy="-2" r="2.8"/><path d="M-5 5q5 5 10 0" fill="none" stroke="#34111f" stroke-width="2.6" stroke-linecap="round"/></g></svg></button></div><p class="fala" aria-live="polite"></p><div class="bots"></div>`
  });
  const G = turma(T.prep, 2, 8), roda = $('vm-roda'), seta = $('vm-seta'); T.prep.querySelector('.ir').onclick = comeca;
  function comeca() { pts = Array(G.n).fill(0); vez = null; n = 0; T.abre(); pinta(); espera() }
  function pinta() {
    roda.querySelectorAll('.rosto-p').forEach(x => x.remove());
    for (let i = 0; i < G.n; i++) { const a = i / G.n * 6.283 - 1.571, d = document.createElement('div'); d.className = 'rosto-p' + (i === vez ? ' vez' : ''); d.style.cssText = `--c:${CORES8[i]};left:${50 + Math.cos(a) * 39}%;top:${50 + Math.sin(a) * 39}%`; d.innerHTML = `${avatar(i, i === vez ? 'susto' : 'feliz')}<span>${esc(quem(i))}</span><small>${pontosTxt(pts[i])}</small>`; roda.append(d) }
  }
  function espera() { T.fala('Toque na seta para girar.'); T.botoes(...(n ? [['Encerrar', () => podio(T, pts, pontosTxt, comeca), 'claro']] : []), ['Girar a seta', gira]) }
  function gira() {
    if (anda) return; vez = null; pinta(); T.botoes(); T.fala('Quem será?'); const alvo = Math.random() * G.n | 0, de = ang % 360, ate = 360 * (4 + (Math.random() * 3 | 0)) + alvo / G.n * 360 + (Math.random() - .5) * 200 / G.n, dur = 3; let t = 0, ult = 0; const eu = anda = {};
    new Laco(function (d) {
      if (anda !== eu) return this.para(); t = Math.min(1, t + d / dur); ang = de + (ate - de) * (1 - (1 - t) ** 3); seta.style.transform = `translate(-50%,-50%) rotate(${ang}deg)`;
      const k = Math.floor(ang / (360 / G.n / 2)); if (k !== ult) { ult = k; som.estalo(); vibra(6) } if (t < 1) return; this.para(); anda = null; vez = alvo; n++; pinta(); som.acerto(); vibra(60); T.fala(`${quem(vez)}, o que vai ser?`); T.botoes(['Verdade', () => carta('v', true), 'claro'], ['Mico', () => carta('m', true)]);
    });
  }
  seta.onclick = () => { if (!anda && $('aviso').hidden && T.q('.bots').textContent.includes('Girar')) gira() };
  function carta(tipo, troca) {
    som.carta(); const v = tipo === 'v' ? 1 : 2;
    aviso(tipo === 'v' ? 'Verdade' : 'Mico', `<p class="cartao-g">${esc((tipo === 'v' ? tv : tm)())}</p>`, [[`Cumpriu, mais ${pontosTxt(v)}`, () => { pts[vez] += v; som.pontos(4); pinta(); estouro(seta, ['#ffc928', '#fff']); espera() }], ...(troca ? [['Trocar a carta', () => carta(tipo, false)]] : []), ['Passar', () => { som.pula(); espera() }]]);
  }
}
// Eu Nunca, com corações
{
  let vidas, sel, n; const tira = baralho(NUNCA);
  const T = telaJogo({
    id: 'nunca', nome: 'Eu Nunca', cor: '#b7a6ff',
    regras: ['Leiam a frase em voz alta.', 'Quem JÁ FEZ aquilo toca no seu bicho e perde um coração.', 'Histórias por trás da resposta são muito bem-vindas.', 'Ganha quem for o último com corações. Se todos zerarem juntos, a turma inteira tem muita história para contar.'],
    prep: `<h2>Nunca mesmo?</h2><div class="turma"></div><p>Corações para cada um</p><div id="nu-v" class="opcoes"><button data-v="3">3</button><button data-v="5">5</button><button data-v="7">7</button></div><button class="b ir">Começar</button>`,
    mesa: `<div class="palavrao pergunta"><b></b></div><div class="lista grande"></div><p class="fala" aria-live="polite"></p><div class="bots"></div>`
  });
  let ini = 5; const G = turma(T.prep, 2, 8); opcoesSemSom('nu-v', ini, v => ini = +v); T.prep.querySelector('.ir').onclick = comeca;
  const cor = v => `<i class="vidas" aria-label="${plural(v, 'coração', 'corações')}">${'<i></i>'.repeat(v)}</i>`;
  function comeca() { vidas = Array(G.n).fill(ini); n = 0; T.abre(); nova() }
  const lista = f => rostos(T.q('.lista'), G.n, i => ({ fora: !vidas[i], sel: sel.has(i), humor: sel.has(i) ? 'susto' : undefined, txt: cor(vidas[i]) }), f);
  function nova() {
    n++; sel = new Set; T.q('.pergunta b').textContent = `Eu nunca ${tira()}.`; reinicia(T.q('.pergunta'), 'vira'); som.carta(); T.fala('Já fez? Toque no seu bicho.');
    const p = () => lista(i => { sel.has(i) ? sel.delete(i) : sel.add(i); som.tecla(); vibra(12); p() }); p(); T.botoes(['Próxima', segue]);
  }
  function segue() {
    if (sel.size) { sel.forEach(i => vidas[i]--); som.pontos(0); vibra(50) } else som.pula(); const v = vidas.map((x, i) => i).filter(i => vidas[i]);
    if (v.length > 1) return nova(); sel = new Set; lista(); festa();
    aviso(v.length ? `${quem(v[0])} é o mais comportado!` : 'Ninguém escapou!', `<p>${v.length ? `Sobraram ${plural(vidas[v[0]], 'coração', 'corações')} depois de ${plural(n, 'frase', 'frases')}.` : 'A turma toda ficou sem corações ao mesmo tempo.'}</p>`, [['Jogar de novo', comeca], ['Mudar o jogo', () => T.fecha()]]);
  }
}
