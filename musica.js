// Melodias tradicionais e clássicas em domínio público. Formato: nota+oitava/duração em tempos (R = pausa)
const MELODIAS = [
  ['Brilha, Brilha, Estrelinha', 120, 'C4 C4 G4 G4 A4 A4 G4/2 F4 F4 E4 E4 D4 D4 C4/2'],
  ['Hino à Alegria, de Beethoven', 130, 'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4/1.5 D4/.5 D4/2'],
  ['Jingle Bells', 180, 'E4 E4 E4/2 E4 E4 E4/2 E4 G4 C4/1.5 D4/.5 E4/4 F4 F4 F4/1.5 F4/.5 F4 E4 E4 E4/.5 E4/.5 E4 D4 D4 E4 D4/2 G4/2'],
  ['Parabéns a Você', 120, 'G4/.75 G4/.25 A4 G4 C5 B4/2 G4/.75 G4/.25 A4 G4 D5 C5/2'],
  ['Noite Feliz', 110, 'G4/1.5 A4/.5 G4 E4/3 G4/1.5 A4/.5 G4 E4/3 D5/2 D5 B4/3 C5/2 C5 G4/3'],
  ['Para Elisa, de Beethoven', 140, 'E5/.5 D#5/.5 E5/.5 D#5/.5 E5/.5 B4/.5 D5/.5 C5/.5 A4/1.5 C4/.5 E4/.5 A4/.5 B4/1.5 E4/.5 G#4/.5 B4/.5 C5/2'],
  ['Frei João', 130, 'C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4/2 E4 F4 G4/2'],
  ['Marcha Nupcial, de Wagner', 90, 'C4 F4/.75 F4/.25 F4/2 C4 G4/.75 E4/.25 F4/2'],
  ['Atirei o Pau no Gato', 130, 'G4/.5 F4/.5 E4/.5 D4/.5 E4/.5 F4/.5 G4 G4 G4 A4/.5 G4/.5 F4 F4 F4 G4/.5 F4/.5 E4 E4 E4'],
  ['Quinta Sinfonia, de Beethoven', 170, 'G4/.5 G4/.5 G4/.5 Eb4/3 F4/.5 F4/.5 F4/.5 D4/4'],
  ['Pequena Serenata Noturna, de Mozart', 140, 'G4/1.5 D4/.5 G4/1.5 D4/.5 G4/.5 D4/.5 G4/.5 B4/.5 D5/2 C5/1.5 A4/.5 C5/1.5 A4/.5 C5/.5 A4/.5 F#4/.5 A4/.5 D4/2'],
  ['La Cucaracha', 130, 'C4/.5 C4/.5 C4/.5 F4/1.5 A4 C4/.5 C4/.5 C4/.5 F4/1.5 A4/2 F4 F4/.5 E4/.5 E4/.5 D4/.5 D4/.5 C4/2'],
  ['Oh! Susana', 150, 'C4/.5 D4/.5 E4 G4 G4/1.5 A4/.5 G4 E4 C4/1.5 D4/.5 E4 E4 D4 C4 D4/3'],
  ['Dó, Ré, Mi, Fá', 120, 'C4/.5 D4/.5 E4/.5 F4 F4/.5 F4 C4/.5 D4/.5 C4/.5 D4 D4/.5 D4 C4/.5 G4/.5 F4/.5 E4 E4/.5 E4 C4/.5 D4/.5 E4/.5 F4 F4/.5 F4'],
  ['Danúbio Azul, de Strauss', 160, 'C4 C4 E4 G4 G4 G5 G5 R E5 E5 R C4 C4 E4 G4 G4 G5 G5 R F5 F5'],
  ['Primavera, de Vivaldi', 110, 'C4/.5 E4/.5 E4/.5 E4/.5 D4/.25 C4/.25 G4/1.5 G4/.25 F4/.25 E4/.5 E4/.5 E4/.5 D4/.25 C4/.25 G4/1.5'],
  ['Marcha do Toureador, de Bizet', 110, 'C5 D5/.75 C5/.25 A4 A4 A4/.75 G4/.25 A4/.75 Bb4/.25 A4/2'],
  ['Marcha Turca, de Mozart', 110, 'B4/.25 A4/.25 G#4/.25 A4/.25 C5/.5 R/.5 D5/.25 C5/.25 B4/.25 C5/.25 E5/.5 R/.5 F5/.25 E5/.25 D#5/.25 E5/.25 B5/.25 A5/.25 G#5/.25 A5/.25 B5/.25 A5/.25 G#5/.25 A5/.25 C6'],
  ['Lago dos Cisnes, de Tchaikovsky', 100, 'F#5/2 B4/.5 C#5/.5 D5/.5 E5/.5 F#5/1.5 D5/.5 F#5/1.5 D5/.5 F#5/1.5 B4/.5 D5/.5 B4/.5 G4/.5 D5/.5 B4/2'],
  ['Ó Pinheirinho', 110, 'C4/.5 F4/.75 F4/.25 F4 G4 A4/.75 A4/.25 A4/1.5 A4/.5 G4/.5 A4/.5 Bb4 E4 G4 F4'],
  ['Adeste Fideles', 120, 'G4 G4/2 D4 G4 A4/2 D4/2 B4 A4 B4 C5 B4/2 A4 G4 G4/2'],
  ['Amazing Grace', 100, 'C4 F4/2 A4/.5 F4/.5 A4/2 G4 F4/2 D4 C4/2'],
  ['When the Saints Go Marching In', 170, 'C4 E4 F4 G4/4 R C4 E4 F4 G4/4 R C4 E4 F4 G4/2 E4/2 C4/2 E4/2 D4/3'],
  ['Valsa da Despedida', 100, 'C4 F4/1.5 F4/.5 F4 A4 G4/1.5 F4/.5 G4 A4 F4/1.5 F4/.5 A4 C5 D5/3'],
  ['Minueto em Sol', 130, 'D5 G4/.5 A4/.5 B4/.5 C5/.5 D5 G4 G4 E5 C5/.5 D5/.5 E5/.5 F#5/.5 G5 G4 G4'],
  ['Greensleeves', 130, 'A4 C5/2 D5 E5/1.5 F5/.5 E5 D5/2 B4 G4/1.5 A4/.5 B4 C5/2 A4 A4/1.5 G#4/.5 A4 B4/2 G#4 E4/2'],
  ['Cânone, de Pachelbel', 110, 'F#5/2 E5/2 D5/2 C#5/2 B4/2 A4/2 B4/2 C#5/2']
].map(([nome, bpm, t]) => ({ nome, bpm, notas: t.split(' ').map(n => { const [a, d] = n.split('/'), m = a.match(/^([A-G])([#b]?)(\d)$/); return { f: m ? 440 * 2 ** (({ C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (+m[3] + 1) * 12 - 69) / 12) : 0, d: +(d || 1) } }) }));

// Solta o Som: reconhecer a melodia com poucas notas
{
  const TRECHO = [5, 9, 99], VALE = [3, 2, 1]; let TOTAL = 8, n, pts, m, nivel, ops, vezDe, errou, fase, relogio, tira, batida;
  const T = telaJogo({
    id: 'melodia', nome: 'Solta o Som', cor: '#9aa5ff', aoSair: () => para(),
    regras: ['Aumente o volume! O jogo toca o começo de uma melodia conhecida.', 'Descobriu? Bata no seu botão antes dos outros e escolha o nome da música.', 'Com 5 notas vale 3 pontos. Com 9 notas, 2. Com a melodia toda, 1.', 'Errou? Quem ainda não respondeu pode tentar.', 'São 8 músicas. Ganha quem fizer mais pontos.'],
    prep: `<h2>Que música é essa?</h2><div class="turma"></div><p class="dica">Cantigas, músicas de Natal e clássicos que todo mundo já ouviu. Deixe o volume alto.</p><button class="b" id="s-ir">Começar</button>`,
    mesa: `<div class="placar"></div><svg id="s-radio" viewBox="0 0 300 190" aria-hidden="true"><path d="M70 40L200 8" stroke="#34111f" stroke-width="6" stroke-linecap="round"/><circle cx="202" cy="8" r="8" fill="#ffc928"/><rect x="24" y="38" width="252" height="138" rx="30" fill="#ff7d6e"/><rect x="24" y="150" width="252" height="26" rx="13" fill="#e0594c"/><circle cx="88" cy="104" r="42" fill="#34111f"/><circle class="cone" cx="88" cy="104" r="28" fill="#ffc928"/><g class="rosto-r"><circle cx="78" cy="99" r="4.5" fill="#34111f"/><circle cx="98" cy="99" r="4.5" fill="#34111f"/><path d="M80 110q8 8 16 0" fill="none" stroke="#34111f" stroke-width="4" stroke-linecap="round"/></g><rect x="146" y="64" width="112" height="62" rx="12" fill="#fff3d6"/><g id="s-barras">${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${154 + i * 14.4}" y="74" width="10" height="44" rx="4" fill="#2b7fd0" style="--i:${i}"/>`).join('')}</g></svg><p class="fala" aria-live="polite"></p><div id="s-ops"></div><div class="bots"></div><div id="s-bate"></div>`
  });
  const G = turma(T.prep, 2, 8);
  function para() { clearTimeout(relogio); T.mesa.classList.remove('tocando') }
  function toca(qtd, fim) {
    para(); const l = m.notas; let i = 0, soou = 0; T.mesa.classList.add('tocando');
    (function passo() {
      if (i >= l.length || soou >= qtd) { T.mesa.classList.remove('tocando'); return fim?.() }
      const { f, d } = l[i++], s = d * 60 / m.bpm; if (f) { soou++; nota(f, 0, Math.max(.16, s * .95), 'triangle', .42); nota(f * 2, 0, Math.max(.1, s * .5), 'sine', .1); [...$('s-barras').children].forEach(b => b.style.transform = `scaleY(${.2 + Math.random() * .8})`); reinicia(T.q('.cone'), 'pulsou') } relogio = setTimeout(passo, s * 1000);
    })();
  }
  $('s-ir').onclick = () => { if (mudo) return aviso('Ligue o som', '<p>Este jogo precisa de som. Ligue e aumente o volume do celular.</p>', [['Ligar e começar', () => { mudo = false; gravar('mudo', mudo); pintaSom(); comeca() }]]); comeca() };
  function comeca() { n = 0; pts = Array(G.n).fill(0); tira = baralho(MELODIAS); audio(); T.abre(); $('s-bate').style.setProperty('--q', G.n > 4 ? 4 : G.n === 3 ? 3 : 2); $('s-bate').className = G.n > 2 ? 'muitos' : '';
    $('s-bate').replaceChildren(...pts.map((_, i) => { const b = document.createElement('button'); if (G.n > 2) b.style.background = CORES8[i]; toque(b, () => bate(i)); return b })); proxima() }
  const placar = () => T.placar([[`Música ${n} de ${TOTAL}`], ...pts.map((p, i) => [`${quem(i)}: ${p}`, i === vezDe])]);
  function proxima() { n++; m = tira(); nivel = 0; errou = []; vezDe = null; ops = embaralha([m, ...embaralha(MELODIAS.filter(x => x !== m)).slice(0, 3)]); ouvir() }
  function ouvir() { fase = 'ouve'; pinta(); T.fala(`Valendo ${pontosTxt(VALE[nivel])}. Bata quando souber!`); toca(TRECHO[nivel]) }
  function pinta(certa) {
    placar(); $('s-bate').hidden = fase !== 'ouve'; $('s-ops').hidden = fase === 'ouve';
    [...$('s-bate').children].forEach((b, i) => { b.textContent = quem(i); b.disabled = errou.includes(i) });
    $('s-ops').replaceChildren(...ops.map(o => { const b = document.createElement('button'); b.textContent = o.nome; b.disabled = fase !== 'escolhe' || !!errou.nome?.includes(o); b.className = fase === 'fim' && o === m ? 'boa' : errou[0] !== undefined && errou.nome?.includes(o) ? 'fora' : ''; b.onclick = () => escolhe(o); return b }));
    fase === 'ouve' ? T.botoes(['Ouvir de novo', () => toca(TRECHO[nivel]), 'claro'], ...(nivel < 2 ? [['Mais notas', () => { nivel++; ouvir() }, 'claro']] : [['Ninguém sabe', () => revela('Ninguém pontuou.'), 'claro']])) : T.botoes();
  }
  function bate(i) { if (fase !== 'ouve' || errou.includes(i)) return; para(); vezDe = i; fase = 'escolhe'; batida = performance.now(); nota(740 + i * 60, 0, .3, 'square', .22); vibra(50); pinta(); T.fala(`${quem(i)}, que música é?`) }
  function escolhe(o) {
    // o toque que bateu no botão não pode escolher a resposta que surge embaixo do dedo
    if (fase !== 'escolhe' || performance.now() - batida < 450) return;
    if (o === m) { pts[vezDe] += VALE[nivel]; som.pontos(4); estouro($('s-ops'), ['#ffc928', '#fff']); vibra([40, 40, 80]); return revela(`Isso! Mais ${pontosTxt(VALE[nivel])} para ${quem(vezDe)}.`) }
    som.erro(); vibra(120); errou.push(vezDe); (errou.nome ??= []).push(o);
    if (errou.length === G.n) return revela('Ninguém acertou.');
    if (G.n > 2) { const q = vezDe; vezDe = null; fase = 'ouve'; pinta(); return T.fala(`${quem(q)} errou. Quem mais sabe?`) }
    vezDe = 1 - vezDe; pinta(); [...$('s-ops').children].forEach((b, i) => b.disabled = ops[i] === o); T.fala(`Não é essa. ${quem(vezDe)}, sabe qual é?`);
  }
  function revela(t) {
    para(); fase = 'fim'; pinta(); T.fala(t); const esta = m; setTimeout(() => m === esta && fase === 'fim' && !T.mesa.hidden && toca(99), 900);
    T.botoes([n < TOTAL ? 'Próxima música' : 'Ver resultado', () => {
      para(); if (n < TOTAL) return proxima(); podio(T, pts, pontosTxt, comeca);
    }]);
  }
}
// Canta Aí: cantar um trecho de qualquer música que tenha a palavra
jogoDeTempo({
  id: 'canta', nome: 'Canta Aí', cor: '#ff9d80', seg: 60, turnos: 4,
  baralhoDe: lista(`amor, coração, saudade, lua, sol, mar, chuva, noite, beijo, estrela, céu, flor, vida, sonho, dança, festa, carnaval, menina, olhos, boca, mão, casa, janela, rua, cidade, sertão, praia, vento, fogo, água, rio, tempo, hoje, amanhã, domingo, segunda, verão, inverno, primavera, telefone, carta, dinheiro, trem, avião, carro, estrada, viagem, chão, cama, café, cerveja, cachaça, rosa, azul, verde, amarelo, vermelho, branco, menino, mãe, pai, amigo, solidão, paixão, ciúme, mentira, verdade, segredo, sorriso, lágrima, abraço, adeus, volta, espera, caminho, luz, sombra, anjo, Deus, rei, princesa, passarinho, cavalo, gato, sapato, vestido, batom, espelho, relógio, violão, sanfona, samba, forró, Brasil, Bahia, São João, fogueira, balão, Natal, madrugada`),
  titulo: 'Tem música com essa palavra?', texto: 'Uma pessoa lê a palavra. Quem lembrar canta um pedaço de uma música que tenha ela.',
  papel: (a, b) => `${a}, leia cada palavra em voz alta. ${b} canta um trecho de uma música com ela.`,
  regras: ['Quem segura o celular lê a palavra em voz alta.', 'Os outros cantam um trecho de qualquer música em que ela apareça. Vale desafinar.', 'Quem está com o celular é o juiz: toque em Acertou ou Pular.', 'Não vale inventar música nem repetir a mesma.', 'Em dupla, os pontos são dos dois. Em grupo, quem cantou certo ganha 1.']
});
