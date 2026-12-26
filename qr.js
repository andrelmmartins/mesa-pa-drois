// QR Code em JS puro: modo byte, correção M, versões 1 a 9. Devolve SVG.
// Sem biblioteca de fora, para funcionar offline e dentro do artefato.
const QR = (() => {
  'use strict';
  // dados por versão (nível M): [ecc por bloco, [qtd de blocos, dados por bloco], ...]
  const INFO = [
    [10, [1, 16]], [16, [1, 28]], [26, [1, 44]], [18, [2, 32]], [24, [2, 43]],
    [16, [4, 27]], [18, [4, 31]], [22, [2, 38], [2, 39]], [22, [3, 36], [2, 37]]
  ];
  const ALINHA = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46]];
  // tabelas de log do campo de Galois 256
  const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
  for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  const mul = (a, b) => a && b ? EXP[LOG[a] + LOG[b]] : 0;
  // polinômio gerador de n codewords de correção
  const gerador = n => { let g = [1]; for (let i = 0; i < n; i++) { const novo = new Array(g.length + 1).fill(0); for (let j = 0; j < g.length; j++) { novo[j] ^= g[j]; novo[j + 1] ^= mul(g[j], EXP[i]) } g = novo } return g };
  const correcao = (dados, n) => {
    const g = gerador(n), r = new Uint8Array(dados.length + n); r.set(dados);
    for (let i = 0; i < dados.length; i++) { const c = r[i]; if (!c) continue; for (let j = 0; j < g.length; j++) r[i + j] ^= mul(g[j], c) }
    return [...r.slice(dados.length)];
  };
  // BCH para o formato e para a versão
  const bch = (v, g, bits, dados) => { let x = v << bits; for (let i = bits + dados - 1; i >= bits; i--) if (x >> i & 1) x ^= g << (i - bits); return (v << bits) | x };

  function monta(txt) {
    const bytes = [...new TextEncoder().encode(txt)];
    const ver = INFO.findIndex(f => f.slice(1).reduce((s, [q, d]) => s + q * d, 0) >= bytes.length + 2);
    if (ver < 0) throw new Error('texto grande demais para este QR');
    const f = INFO[ver], blocos = f.slice(1), total = blocos.reduce((s, [q, d]) => s + q * d, 0);
    // fluxo de bits: modo 0100, tamanho em 8 bits, os bytes, terminador e enchimento
    const bits = []; const poe = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push(v >> i & 1) };
    poe(4, 4); poe(bytes.length, 8); bytes.forEach(b => poe(b, 8));
    for (let i = 0; i < 4 && bits.length < total * 8; i++) bits.push(0);
    while (bits.length % 8) bits.push(0);
    const dados = []; for (let i = 0; i < bits.length; i += 8) dados.push(parseInt(bits.slice(i, i + 8).join(''), 2));
    for (let i = 0; dados.length < total; i++) dados.push(i % 2 ? 0x11 : 0xec);
    // reparte em blocos, calcula a correção e intercala
    const dBl = [], eBl = []; let p = 0;
    for (const [q, d] of blocos) for (let i = 0; i < q; i++) { const b = dados.slice(p, p += d); dBl.push(b); eBl.push(correcao(b, f[0])) }
    const saida = [];
    for (let i = 0; i < Math.max(...dBl.map(b => b.length)); i++) for (const b of dBl) if (i < b.length) saida.push(b[i]);
    for (let i = 0; i < f[0]; i++) for (const b of eBl) saida.push(b[i]);
    return { saida, versao: ver + 1 };
  }

  function desenha(txt) {
    const { saida, versao } = monta(txt), n = versao * 4 + 17;
    const m = Array.from({ length: n }, () => new Array(n).fill(null)); // null = livre
    const quad = (x, y) => { for (let i = -1; i <= 7; i++) for (let j = -1; j <= 7; j++) { const a = y + i, b = x + j; if (a < 0 || b < 0 || a >= n || b >= n) continue; m[a][b] = i >= 0 && i <= 6 && j >= 0 && j <= 6 && (i === 0 || i === 6 || j === 0 || j === 6 || (i >= 2 && i <= 4 && j >= 2 && j <= 4)) ? 1 : 0 } };
    quad(0, 0); quad(n - 7, 0); quad(0, n - 7);
    for (const y of ALINHA[versao - 1]) for (const x of ALINHA[versao - 1]) {
      if (m[y][x] !== null) continue;
      for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) m[y + i][x + j] = Math.max(Math.abs(i), Math.abs(j)) !== 1 ? 1 : 0;
    }
    for (let i = 8; i < n - 8; i++) { if (m[6][i] === null) m[6][i] = i % 2 ? 0 : 1; if (m[i][6] === null) m[i][6] = i % 2 ? 0 : 1 }
    m[n - 8][8] = 1; // módulo sempre escuro
    const poeFormato = () => { for (let i = 0; i <= 5; i++) { m[8][i] ??= 0; m[i][8] ??= 0 } m[8][7] ??= 0; m[8][8] ??= 0; m[7][8] ??= 0; for (let i = 0; i < 8; i++) { m[n - 1 - i][8] ??= 0; m[8][n - 1 - i] ??= 0 } };
    poeFormato();
    if (versao >= 7) for (let i = 0; i < 18; i++) { const l = Math.floor(i / 3), c = i % 3; m[n - 11 + c][l] = 0; m[l][n - 11 + c] = 0 }
    const reservado = m.map(l => l.map(v => v !== null));
    // zigue-zague de baixo para cima, duas colunas por vez
    let bit = 0, cima = true;
    for (let col = n - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let k = 0; k < n; k++) { const lin = cima ? n - 1 - k : k;
        for (const c of [col, col - 1]) if (!reservado[lin][c]) { m[lin][c] = bit < saida.length * 8 ? saida[bit >> 3] >> (7 - (bit & 7)) & 1 : 0; bit++ } }
      cima = !cima;
    }
    const regra = [(l, c) => (l + c) % 2, (l) => l % 2, (l, c) => c % 3, (l, c) => (l + c) % 3,
      (l, c) => (Math.floor(l / 2) + Math.floor(c / 3)) % 2, (l, c) => l * c % 2 + l * c % 3,
      (l, c) => (l * c % 2 + l * c % 3) % 2, (l, c) => ((l + c) % 2 + l * c % 3) % 2];
    const copia = () => m.map(l => [...l]);
    const base = copia();
    let melhor = null, nota = Infinity, mascara = 0;
    for (let k = 0; k < 8; k++) {
      const g = base.map((l, i) => l.map((v, j) => reservado[i][j] ? v : v ^ (regra[k](i, j) === 0 ? 1 : 0)));
      // formato: 2 bits do nível M (00) e 3 da máscara
      const fb = bch((0 << 3) | k, 0x537, 10, 5) ^ 0x5412;
      const bitF = i => fb >> i & 1;
      for (let i = 0; i <= 5; i++) { g[8][i] = bitF(14 - i); g[i][8] = bitF(i) }
      g[8][7] = bitF(8); g[8][8] = bitF(7); g[7][8] = bitF(6);
      for (let i = 0; i < 7; i++) g[n - 1 - i][8] = bitF(14 - i);
      for (let j = 0; j < 8; j++) g[8][n - 8 + j] = bitF(7 - j);
      g[n - 8][8] = 1;
      if (versao >= 7) { const vb = bch(versao, 0x1f25, 12, 6); for (let i = 0; i < 18; i++) { const b = vb >> i & 1, l = Math.floor(i / 3), c = i % 3; g[n - 11 + c][l] = b; g[l][n - 11 + c] = b } }
      const p = penaliza(g, n); if (p < nota) { nota = p; melhor = g; mascara = k }
    }
    return { m: melhor, n, versao, mascara, reservado, base };
  }

  function penaliza(g, n) {
    let p = 0;
    const corre = (pega) => { for (let i = 0; i < n; i++) { let ant = -1, seq = 0; for (let j = 0; j < n; j++) { const v = pega(i, j); if (v === ant) { seq++; if (seq === 5) p += 3; else if (seq > 5) p++ } else { ant = v; seq = 1 } } } };
    corre((i, j) => g[i][j]); corre((i, j) => g[j][i]);
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < n - 1; j++) { const v = g[i][j]; if (v === g[i][j + 1] && v === g[i + 1][j] && v === g[i + 1][j + 1]) p += 3 }
    const alvo = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0], alvo2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
    const bate = (pega, i, j, a) => a.every((v, k) => pega(i, j + k) === v);
    for (let i = 0; i < n; i++) for (let j = 0; j + 10 < n; j++) {
      if (bate((a, b) => g[a][b], i, j, alvo) || bate((a, b) => g[a][b], i, j, alvo2)) p += 40;
      if (bate((a, b) => g[b][a], i, j, alvo) || bate((a, b) => g[b][a], i, j, alvo2)) p += 40;
    }
    let escuros = 0; for (const l of g) for (const v of l) escuros += v;
    p += Math.floor(Math.abs(escuros * 100 / (n * n) - 50) / 5) * 10;
    return p;
  }

  // SVG pronto para pôr na tela. borda em módulos, cores dos tokens do site
  function svg(txt, { borda = 3, fundo = '#fff', tinta = '#34111f', classe = '' } = {}) {
    const { m, n } = desenha(txt), t = n + borda * 2, d = [];
    for (let i = 0; i < n; i++) { let j = 0; while (j < n) { if (!m[i][j]) { j++; continue } let k = j; while (k < n && m[i][k]) k++; d.push(`M${j + borda} ${i + borda}h${k - j}v1h${-(k - j)}z`); j = k } }
    return `<svg class="${classe}" viewBox="0 0 ${t} ${t}" width="${t * 4}" height="${t * 4}" shape-rendering="crispEdges" role="img" aria-label="Código da sala em QR"><rect width="${t}" height="${t}" fill="${fundo}"/><path d="${d.join('')}" fill="${tinta}"/></svg>`;
  }
  return { svg, desenha, monta };
})();
if (typeof module !== 'undefined') module.exports = QR;
