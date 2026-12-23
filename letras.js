// Letra Quente
{
  const MODOS = { normal: [...'ABCDEFGHIJLMNOPRSTUV'], dificil: [...'ABCDEFGHIJLMNOPQRSTUVXZ'] }, TEMPO = 10;
  const tira = baralho(CATEGORIAS);
  let modo, LETRAS, teclas;
  let meta = 3, js, vez, inicio, usadas, sel, exige, aposta, fase = 'fora', resta, fim, ultimo;

  // Letras em volta da mesa, em sentido horário: 5 em cima, os lados, e o resto embaixo
  function montaTeclas() {
    LETRAS = MODOS[modo]; teclas = {};
    document.querySelectorAll('#mesa>button').forEach(b => b.remove());
    const lado = LETRAS.length > 20 ? 6 : 5, base = LETRAS.length - 5 - 2 * lado, larg = 30 / base;
    $('mesa').style.setProperty('--linhas', lado + 2);
    LETRAS.forEach((l, i) => {
      const b = document.createElement('button'); b.textContent = l; teclas[l] = b;
      const k = i - 5 - lado, [r, c, w] = i < 5 ? [1, i * 6 + 1, 6] : k < 0 ? [i - 3, 25, 6] : k < base ? [lado + 2, (base - 1 - k) * larg + 1, larg] : [lado + 1 - (k - base), 1, 6];
      b.style.gridArea = `${r}/${c}/auto/span ${w}`; b.style.setProperty('--i', i); $('mesa').append(b);
      toque(b, () => aperta(l));
    });
  }

  const livres = () => LETRAS.length - usadas.size;
  const vivos = () => js.filter(j => j.vivo);
  const msg = t => fala('l-msg', t);
  const mexe = c => { $('mesa').classList.remove('chega', 'onda', 'fimtempo', 'erro'); reinicia($('mesa'), c) };

  function pinta() {
    $('placar').replaceChildren(...js.map((j, i) => {
      const s = document.createElement('span'); s.textContent = j.nome; s.setAttribute('aria-label', `${j.nome}: ${j.cartas} de ${meta} cartas`);
      for (let k = 0; k < Math.max(meta, j.cartas); k++) { const c = document.createElement('i'); if (k < j.cartas) c.className = 'tem'; s.append(c) }
      s.className = !j.vivo ? 'fora' : i === vez ? 'vez' : ''; return s;
    }));
    for (const l of LETRAS) {
      teclas[l].className = usadas.has(l) ? 'usada' : sel.includes(l) ? 'sel' : '';
      teclas[l].setAttribute('aria-pressed', usadas.has(l) || sel.includes(l));
    }
    const corre = fase === 'corre';
    $('mesa').classList.toggle('parada', !corre);
    $('vela').classList.toggle('acesa', corre || fase === 'pausa');
    $('passa').textContent = corre ? 'Passar' : 'Acender';
    $('l-aux').textContent = corre ? 'Contestar' : 'Trocar carta';
    $('l-aux').hidden = !corre && usadas.size > 0;
    $('aposta').textContent = exige > 1 ? `Duas palavras por vez, vale ${aposta} cartas` : '';
  }
  function mostraTempo() {
    $('cera').style.setProperty('--t', resta / TEMPO);
    $('seg').textContent = Math.ceil(resta);
    $('vela').classList.toggle('perigo', resta <= 3);
  }
  function novaCarta() { $('cat').textContent = tira(); reinicia($('carta'), 'vira'); som.carta() }
  function espera(texto) { fase = 'espera'; sel = []; resta = TEMPO; mostraTempo(); pinta(); msg(texto) }

  function rodada() {
    usadas = new Set; exige = 1; aposta = 1; js.forEach(j => j.vivo = true); vez = inicio;
    $('vela').classList.remove('apagou'); mexe('chega');
    novaCarta(); espera(`${js[vez].nome} começa. Toque na vela para acender.`);
  }
  function aperta(l) {
    if (fase !== 'corre' || usadas.has(l)) return;
    if (sel.includes(l)) { sel = sel.filter(x => x !== l); som.solta() }
    else { if (sel.length >= exige) sel.shift(); sel.push(l); som.tecla(); vibra(18); estouro(teclas[l]) }
    pinta();
  }
  function liga() {
    fase = 'corre'; sel = []; resta = TEMPO; fim = performance.now() + TEMPO * 1000; ultimo = TEMPO * 2;
    $('vela').classList.remove('apagou'); pinta(); mostraTempo();
    msg(`Vez de ${js[vez].nome}.`); requestAnimationFrame(quadro);
  }
  function proximo() { do vez = (vez + 1) % js.length; while (!js[vez].vivo) }
  function centro() {
    if (fase === 'espera') { som.acende(); telaAcesa(); return liga() }
    if (fase !== 'corre') return;
    if (performance.now() >= fim) return;
    if (sel.length < exige) { som.erro(); vibra(60); mexe('erro'); return msg(exige > 1 ? 'Trave duas letras antes de passar.' : 'Trave uma letra antes de passar.') }
    sel.forEach(l => usadas.add(l)); som.passa(); vibra(30); proximo(); mexe('onda');
    if (livres() < exige) {
      usadas.clear(); exige = 2; aposta++; novaCarta();
      return espera(`Letras de volta! ${js[vez].nome} acende.`);
    }
    liga();
  }
  function quadro() {
    if (fase !== 'corre') return;
    resta = Math.max(0, (fim - performance.now()) / 1000); mostraTempo();
    // um tique por segundo e dois por segundo nos 3 finais
    const meio = Math.ceil(resta * 2);
    if (meio < ultimo) { ultimo = meio; if (meio && (meio % 2 === 0 || meio < 6)) som.tique(resta) }
    if (!resta) { som.apaga(); vibra([200, 60, 300]); reinicia($('vela'), 'apagou'); mexe('fimtempo'); return sai() }
    requestAnimationFrame(quadro);
  }
  function sai() {
    const q = js[vez]; q.vivo = false;
    if (vivos().length > 1) { proximo(); return espera(`${q.nome} saiu da rodada. ${js[vez].nome} acende a vela.`) }
    const g = vivos()[0]; g.cartas += aposta; inicio = (inicio + 1) % js.length; fase = 'fim'; pinta(); msg('');
    const txt = document.createElement('p');
    setTimeout(() => {
      if (fase !== 'fim') return;
      if (g.cartas >= meta) { festa(); txt.textContent = `Juntou ${g.cartas} cartas e ganhou a partida.`; aviso(`${g.nome} venceu!`, txt.outerHTML, [['Jogar de novo', partida], ['Mudar jogadores', prepara]]) }
      else { som.pontos(3); txt.textContent = `O tempo de ${q.nome} acabou. ${g.nome} tem ${g.cartas} de ${meta} cartas.`; aviso(`Ponto de ${g.nome}`, txt.outerHTML, [['Próxima rodada', rodada]]) }
    }, 1000);
  }
  function pausa(titulo, botoes) { fase = 'pausa'; resta = Math.max(0, (fim - performance.now()) / 1000); aviso(titulo, '<p>O tempo está parado.</p>', botoes) }
  function volta() { fase = 'corre'; fim = performance.now() + resta * 1000; requestAnimationFrame(quadro) }
  function contesta() {
    // a vela já pode estar com a próxima pessoa: a contestação vale para quem respondeu por último
    const ant = (() => { let i = vez; do i = (i - 1 + js.length) % js.length; while (!js[i].vivo); return i })();
    const quem = i => [`Não valeu: ${js[i].nome} sai`, () => { vez = i; som.erro(); sai() }];
    pausa('A palavra valeu?', [['Valeu, continuar', volta], ...(usadas.size ? [quem(ant)] : []), quem(vez)]);
  }
  toque($('vela'), centro);
  $('l-aux').onclick = () => fase === 'corre' ? contesta() : fase === 'espera' && novaCarta();
  document.addEventListener('visibilitychange', () => document.hidden && fase === 'corre' && pausa('Jogo pausado', [['Continuar', volta]]));

  function partida() {
    js = nomes.map((n, i) => ({ nome: n.trim() || `Jogador ${i + 1}`, cartas: 0, vivo: true }));
    montaTeclas(); inicio = 0; $('l-prep').hidden = true; $('l-jogo').hidden = false; rodada();
  }
  function prepara() { fase = 'fora'; $('l-prep').hidden = false; $('l-jogo').hidden = true; listaNomes() }
  function listaNomes() {
    $('nomes').replaceChildren(...nomes.map((n, i) => {
      const d = document.createElement('div'), c = document.createElement('input');
      c.id = 'nome' + i; c.value = n; c.maxLength = 14; c.autocomplete = 'off'; c.setAttribute('aria-label', `Nome do jogador ${i + 1}`);
      c.onfocus = () => c.select(); c.oninput = () => { nomes[i] = c.value; gravar('nomes', nomes) }; d.append(c);
      if (nomes.length > 2) { const x = document.createElement('button'); x.textContent = '×'; x.setAttribute('aria-label', `Remover jogador ${i + 1}`); x.onclick = () => { nomes.splice(i, 1); gravar('nomes', nomes); listaNomes() }; d.append(x) }
      return d;
    }));
    $('mais').hidden = nomes.length >= 8;
  }
  $('mais').onclick = () => { nomes.push(`Jogador ${nomes.length + 1}`); gravar('nomes', nomes); listaNomes(); som.tecla() };
  opcoesSemSom('meta', 3, v => meta = +v);
  opcoesSemSom('nivel', ler('nivel', 'normal'), v => {
    modo = v; gravar('nivel', v);
    $('nivel-txt').textContent = v === 'dificil' ? '23 letras: entram Q, X e Z.' : '20 letras, sem as mais raras.';
  });
  $('l-ir').onclick = partida;
  document.querySelector('#letras .regras').onclick = () => {
    const texto = `<ol><li>Leia a categoria e acenda a vela. Cada vez dura 10 segundos.</li><li>Diga uma palavra da categoria, toque na primeira letra dela e depois na vela para passar a vez.</li><li>Letra travada não volta na rodada. Tocou errado? Toque de novo antes de passar.</li><li>Se a vela apagar, a pessoa sai da rodada. Quem sobra leva a carta.</li><li>Se as letras acabarem, elas voltam com outra carta e cada pessoa diz duas palavras por vez, valendo todas as cartas.</li><li>Palavra duvidosa? Toque em Contestar para parar o tempo.</li></ol>`;
    if (fase === 'corre') { pausa('Como jogar', [['Continuar', volta]]); $('av-x').innerHTML = texto } else aviso('Como jogar', texto, [['Entendi']]);
  };
  document.addEventListener('tela', prepara);
}
function opcoesSemSom(id, v, f) { const m = mudo; mudo = true; opcoes(id, v, f); mudo = m }
