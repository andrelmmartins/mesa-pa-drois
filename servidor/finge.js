// Finge Costume: a turma se mistura aos visitantes do museu e o agente tenta achar quem é gente.
// O servidor move todo mundo e nunca conta para o celular quem é pessoa e quem é figurante.
const sorte = n => Math.random() * n | 0, entre = (a, b) => a + Math.random() * (b - a), um = a => a[sorte(a.length)];
const embaralha = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = sorte(i--); [a[i], a[j]] = [a[j], a[i]] } return a };
const MAX = 8, FIGURANTES = 26, PASSO = 100, VEL = 92, RAIO = 17, ALCANCE = 150, CEL = 25;

// Mapa: paredes e móveis que barram [x, y, largura, altura]; pontos onde dá para fazer algo
const W = 1100, H = 1500;
const PAREDES = [[0, 0, W, 110], [0, 0, 24, H], [W - 24, 0, 24, H], [0, H - 24, W, 24], [24, 500, 336, 90], [740, 500, 336, 90], [260, 980, 580, 90]];
const MOVEIS = [[455, 300, 190, 56], [505, 745, 90, 50], [58, 668, 74, 34], [890, 735, 160, 52], [84, 1176, 84, 44], [906, 1082, 116, 104]];
const PONTOS = [
  ...[[170, 'Cuscuz ao Luar'], [400, 'Retrato do Boleto'], [700, 'O Gato Sério'], [930, 'Domingo na Laje']].map(([x, nome]) => ({ k: 'olha', nome, x, y: 110, l: [[x, 152], [x - 34, 160], [x + 34, 160]] })),
  { k: 'olha', nome: 'Cabra nº 3', x: 192, y: 590, l: [[192, 632], [226, 640]] },
  { k: 'olha', nome: 'Moça do Ônibus', x: 908, y: 590, l: [[908, 632], [874, 640]] },
  { k: 'olha', nome: 'Três Mangas', x: 430, y: 1070, l: [[430, 1112], [396, 1120]] },
  { k: 'olha', nome: 'Mar de Garrafas', x: 670, y: 1070, l: [[670, 1112], [704, 1120]] },
  { k: 'olha', nome: 'Calango Gigante', x: 550, y: 356, l: [[500, 392], [550, 396], [600, 392]] },
  { k: 'olha', nome: 'Caju Infinito', x: 550, y: 795, l: [[525, 832], [575, 832]] },
  { k: 'chapeu', nome: 'Cabideiro', x: 95, y: 702, l: [[95, 738], [130, 742]] },
  { k: 'cafe', nome: 'Café', x: 970, y: 787, l: [[925, 824], [970, 826], [1015, 824]] },
  { k: 'balao', nome: 'Carrinho de balões', x: 126, y: 1220, l: [[126, 1256], [166, 1258]] },
  { k: 'foto', nome: 'Painel de fotos', x: 964, y: 1186, l: [[940, 1232], [988, 1232]] },
  { k: 'senta', nome: 'Banco', x: 280, y: 400, l: [[262, 402], [298, 402]] },
  { k: 'senta', nome: 'Banco', x: 820, y: 400, l: [[802, 402], [838, 402]] },
  { k: 'senta', nome: 'Banco', x: 330, y: 800, l: [[312, 802], [348, 802]] }
];
const PISTA = { x: 550, y: 1285, r: 128, nome: 'Chão que Canta' };
export const MAPA = { w: W, h: H, paredes: PAREDES, moveis: MOVEIS, pontos: PONTOS.map(({ k, nome, x, y }) => ({ k, nome, x, y })), pista: PISTA, raio: RAIO, vel: VEL, alcance: ALCANCE };

// Ações: código que vai para a tela e duração em segundos
const ACAO = { parado: [0, 0], anda: [1, 0], danca: [2, 3], pula: [3, .7], acena: [4, 1.4], olha: [5, 3.2], senta: [6, 4], foto: [7, 1.6], chapeu: [8, .9], cafe: [8, .9], balao: [8, .9], dorme: [9, 1e9], mira: [10, .5] };
const barra = [...PAREDES, ...MOVEIS], livre = (x, y, r = RAIO) => barra.every(([a, b, w, h]) => x < a - r || x > a + w + r || y < b - r || y > b + h + r);
const GX = Math.ceil(W / CEL), GY = Math.ceil(H / CEL), GRADE = Array.from({ length: GX * GY }, (_, i) => livre((i % GX + .5) * CEL, ((i / GX | 0) + .5) * CEL));
const visada = (ax, ay, bx, by) => { const d = Math.hypot(bx - ax, by - ay), n = Math.ceil(d / 9); for (let i = 1; i <= n; i++) if (!livre(ax + (bx - ax) * i / n, ay + (by - ay) * i / n)) return false; return true };
const celula = (x, y) => { // casa livre mais perto
  const cx = Math.max(0, Math.min(GX - 1, x / CEL | 0)), cy = Math.max(0, Math.min(GY - 1, y / CEL | 0)); let m = -1, md = 1e9;
  if (GRADE[cy * GX + cx]) return cy * GX + cx;
  for (let i = 0; i < GRADE.length; i++) if (GRADE[i]) { const d = Math.hypot(i % GX - cx, (i / GX | 0) - cy); if (d < md) { md = d; m = i } } return m };
export function caminho(ax, ay, bx, by) {
  if (visada(ax, ay, bx, by)) return [[bx, by]];
  const de = celula(ax, ay), ate = celula(bx, by), pai = new Int32Array(GRADE.length).fill(-1), fila = [ate]; pai[ate] = ate;
  for (let q = 0; q < fila.length && pai[de] < 0; q++) { const c = fila[q], x = c % GX;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const n = c + dx + dy * GX, nx = x + dx;
      if (nx < 0 || nx >= GX || n < 0 || n >= GRADE.length || !GRADE[n] || pai[n] >= 0 || dx && dy && !(GRADE[c + dx] && GRADE[c + dy * GX])) continue; pai[n] = c; fila.push(n) } }
  if (pai[de] < 0) return [];
  const p = []; for (let c = de; c !== ate;) { c = pai[c]; p.push([(c % GX + .5) * CEL, ((c / GX | 0) + .5) * CEL]) }
  if (livre(bx, by)) p.push([bx, by]);
  const r = []; let x = ax, y = ay; while (p.length) { let k = p.length - 1; while (k > 0 && !visada(x, y, ...p[k])) k--; [x, y] = p[k]; r.push(p[k]); p.splice(0, k + 1) }
  return r;
}
const pontoLivre = () => { for (;;) { const x = entre(50, W - 50), y = entre(140, H - 50); if (livre(x, y, RAIO + 6)) return [x, y] } };
const roupa = () => [sorte(6), sorte(7), sorte(6), sorte(10), sorte(5)]; // pele, corte, cor do cabelo, camisa, calça

const MISSOES = [
  ...PONTOS.flatMap((p, i) => p.k === 'olha' ? [{ k: 'olha', p: i, txt: `Admire a obra ${p.nome}` }] : []),
  { k: 'chapeu', p: 10, txt: 'Ponha um chapéu no cabideiro' }, { k: 'cafe', p: 11, txt: 'Pegue um café no balcão' }, { k: 'balao', p: 12, txt: 'Pegue um balão no carrinho' }, { k: 'foto', p: 13, txt: 'Tire uma foto no painel' },
  { k: 'senta', p: -1, txt: 'Descanse em um banco' }, { k: 'danca', p: -2, txt: 'Dance no Chão que Canta' }, { k: 'acena', p: -1, txt: 'Acene para alguém de perto' }, { k: 'pula', p: -2, txt: 'Pule no Chão que Canta' }
];
export const REGUA = { vivo: 1, missao: 25, imita: 5, fim: 50, voto: 40, erro: -30, todos: 60, oculto: 40 };

export class FingeSala {
  constructor(codigo, envia, mudou) {
    Object.assign(this, { codigo, envia, mudou, gente: [], mestre: null, fase: 'sala', seg: 90, prox: 1, usada: Date.now(), rodada: 0, rodadas: 0, resta: 0, figuras: [], fila: null });
  }
  acha(uid) { return this.gente.find(g => g.uid === uid) }
  entra(uid, nome) {
    let g = this.acha(uid); if (g) { g.on = true; return g }
    if (this.fase !== 'sala') throw new Error('A partida já começou. Espere a turma voltar para a sala.');
    if (this.gente.length >= MAX) throw new Error('A sala já tem 8 pessoas.');
    if (this.gente.some(x => x.nome.toLowerCase() === nome.toLowerCase())) throw new Error('Já existe alguém com esse nome na sala.');
    g = { uid, id: this.prox++, nome, on: true, total: 0, r: {}, papel: null, eu: -1 }; this.gente.push(g); this.mestre ??= g.id; return g;
  }
  cai(g) { g.on = false; g.saiu = Date.now(); const f = this.figuras[g.eu]; if (f) { f.dx = f.dy = 0 } }
  sai(g) {
    this.cai(g); this.gente = this.gente.filter(x => x !== g); if (g.eu >= 0 && this.figuras[g.eu]) this.figuras[g.eu].g = null;
    if (this.mestre === g.id) this.passaMestre(); if (!this.gente.length) this.para();
    else if (this.fase !== 'sala' && this.gente.length < 2) this.zera();
  }
  passaMestre() { const n = this.gente.find(x => x.on) || this.gente[0]; this.mestre = n ? n.id : null }
  doMestre(g) { if (g.id !== this.mestre) throw new Error('Só o mestre da sala pode fazer isso.') }
  para() { clearInterval(this.relogio); this.relogio = null }
  zera() { this.para(); this.fase = 'sala'; this.figuras = []; this.fila = null; this.gente = this.gente.filter(x => x.on); this.gente.forEach(x => Object.assign(x, { total: 0, r: {}, papel: null, eu: -1 })); if (!this.gente.some(x => x.id === this.mestre)) this.passaMestre(); this.mudou() }

  trata(g, m) {
    const f = this.figuras[g.eu], joga = this.fase === 'jogo' && f && !f.dorme;
    if (m.t === 'fc-dir') { if (!joga) return; const x = +m.x || 0, y = +m.y || 0, d = Math.hypot(x, y); f.rota = null; f.dx = d > .2 ? x / d : 0; f.dy = d > .2 ? y / d : 0; if (d > .2 && f.ate > 0) this.larga(f); return }
    if (m.t === 'fc-vai') { if (!joga || !Number.isFinite(m.x) || !Number.isFinite(m.y)) return; if (f.ate > 0) this.larga(f); f.dx = f.dy = 0; f.rota = caminho(f.x, f.y, Math.max(0, Math.min(W, m.x)), Math.max(0, Math.min(H, m.y))); return }
    if (m.t === 'fc-faz') { if (!joga || f.ate > 0 && f.a !== 'senta') return; f.rota = null; f.dx = f.dy = 0; if (['danca', 'pula', 'acena'].includes(m.a)) this.faz(f, m.a); else if (m.a === 'usa') { const p = this.perto(f); if (p) this.usa(f, p) } return }
    if (m.t === 'fc-dardo') { if (joga) this.dardo(g, f, m.i); return }
    if (m.t === 'fc-voto') { if (this.fase !== 'voto' || g.papel === 'agente' || !this.fila.includes(m.i)) return; g.votou = m.i; this.mudou(); if (this.gente.every(x => !x.on || x.papel === 'agente' || x.votou != null)) this.resta = Math.min(this.resta, .6); return }
    if (m.t === 'fc-config') { this.doMestre(g); if (this.fase === 'sala' && [60, 90, 120].includes(m.seg)) this.seg = m.seg; return this.mudou() }
    if (m.t === 'fc-comeca') { this.doMestre(g); if (this.fase !== 'sala') return; const on = this.gente.filter(x => x.on); if (on.length < 2) throw new Error('Precisa de pelo menos 2 pessoas, cada uma no seu celular.');
      this.gente = on; const n = on.length, k = n >= 6 ? 2 : 1, ordem = embaralha(on.map(x => x.id)); this.rodadas = Math.ceil(n / k); this.turnos = Array.from({ length: this.rodadas }, (_, r) => Array.from({ length: k }, (_, j) => ordem[(r * k + j) % n])); this.rodada = 0; on.forEach(x => x.total = 0); return this.nova() }
    if (m.t === 'fc-prox') { this.doMestre(g); if (this.fase !== 'placar') return; if (this.rodada >= this.rodadas) { this.fase = 'final'; return this.mudou() } return this.nova() }
    if (m.t === 'fc-volta') { this.doMestre(g); if (this.fase === 'final' || this.fase === 'placar') this.zera() }
  }

  nova() {
    // pula a vez de quem saiu de vez
    let ag = []; while (this.rodada < this.rodadas && !ag.length) ag = this.turnos[this.rodada++].filter(id => this.gente.some(x => x.id === id && x.on));
    if (!ag.length) { this.fase = 'final'; return this.mudou() }
    const total = FIGURANTES + this.gente.length;
    this.figuras = Array.from({ length: total }, () => { const [x, y] = pontoLivre(); return { x, y, v: sorte(2), a: 'parado', ate: 0, dx: 0, dy: 0, rota: null, traje: roupa(), chapeu: 0, cafe: 0, balao: 0, g: null, espera: entre(0, 3), quando: {}, corpo: entre(.92, 1.08) } });
    const lugares = embaralha([...Array(total).keys()]);
    this.gente.forEach((g, i) => { g.eu = lugares[i]; g.papel = ag.includes(g.id) ? 'agente' : 'visitante'; g.r = {}; g.votou = null; g.parado = 0; g.recarga = 0; g.imitou = 0; g.fora = false; g.feitas = 0; g.missao = null; const f = this.figuras[g.eu]; f.g = g; f.espera = 0; if (g.papel === 'visitante') this.missao(g) });
    this.visitantes = this.gente.filter(g => g.papel === 'visitante').length; this.vale = Math.max(80, Math.round((40 + 200 / Math.max(1, this.visitantes)) / 10) * 10);
    this.pistas = []; this.pistaT = 8; this.motivo = ''; this.fila = null; this.fase = 'papel'; this.resta = 6; this.tempo = 0; this.mudou(true);
    this.para(); let antes = Date.now(); this.relogio = setInterval(() => { const t = Date.now(), d = Math.min(.3, (t - antes) / 1000); antes = t; try { this.passo(d) } catch (e) { console.error('finge', e); this.para() } }, PASSO);
  }
  soma(g, k, v) { g.r[k] = (g.r[k] || 0) + v; g.total += v }
  missao(g) { let m; do m = um(MISSOES); while (g.missao && (m === g.missao || m.p >= 0 && m.p === g.missao.p)); g.missao = m }
  larga(f) { f.a = 'parado'; f.ate = 0; f.alvo = null }
  perto(f) { let m = null, md = 62; PONTOS.forEach(p => p.l.forEach(([x, y]) => { const d = Math.hypot(f.x - x, f.y - y); if (d < md) { md = d; m = p } })); return m }
  usa(f, p) { f.alvo = p; if (p.k === 'senta') { const l = [...p.l].sort((a, b) => Math.hypot(f.x - a[0], f.y - a[1]) - Math.hypot(f.x - b[0], f.y - b[1])); const v = l.find(([x, y]) => !this.figuras.some(o => o !== f && o.a === 'senta' && Math.hypot(o.x - x, o.y - y) < 12)); if (!v) return; [f.x, f.y] = v } this.faz(f, p.k) }
  faz(f, a) {
    f.a = a; f.ate = ACAO[a][1] * (f.g ? 1 : entre(.8, 1.7)); if (['olha', 'chapeu', 'cafe', 'balao'].includes(a)) f.v = 2; else if (f.v === 2) f.v = sorte(2);
    if (f.g) this.copiou(f, a); f.quando[a] = this.tempo;
    // dança e pulo pegam: quem está perto às vezes entra na onda
    if (a === 'danca' || a === 'pula' || a === 'acena') this.figuras.forEach(o => { if (!o.g && o !== f && !o.dorme && !o.onda && o.ate <= 0 && Math.hypot(o.x - f.x, o.y - f.y) < 170 && Math.random() < (f.onda ? .06 : .22)) { o.rota = null; o.espera = entre(.3, 1.4); o.onda = a } });
  }
  copiou(f, a) { const g = f.g; if (g.papel !== 'visitante' || g.imitou > this.tempo) return;
    if (this.figuras.some(o => !o.g && !o.dorme && Math.hypot(o.x - f.x, o.y - f.y) < 240 && (o.a === a || this.tempo - (o.quando[a] ?? -99) < 4))) { g.imitou = this.tempo + 5; this.soma(g, 'imita', REGUA.imita); this.envia(g, { t: 'fc-ev', e: 'imita', v: REGUA.imita }) } }
  acabou(f) {
    const a = f.a, p = f.alvo; if (a === 'chapeu') { let c; do c = 1 + sorte(3); while (c === f.chapeu); f.chapeu = c; f.chapeuT = 45 } else if (a === 'cafe') { f.cafe = 1; f.cafeT = 20 } else if (a === 'balao') { f.balao = 1; f.balaoT = 35 }
    this.larga(f); const g = f.g, m = g?.missao; if (!g || g.papel !== 'visitante' || !m || m.k !== a) return;
    if (m.p >= 0 && PONTOS[m.p] !== p || m.p === -2 && Math.hypot(f.x - PISTA.x, f.y - PISTA.y) > PISTA.r) return;
    if (a === 'acena' && !this.figuras.some(o => o !== f && Math.hypot(o.x - f.x, o.y - f.y) < 110)) return;
    g.feitas++; this.soma(g, 'missao', REGUA.missao); this.pistas.push([this.tempo, m.p >= 0 ? PONTOS[m.p].nome : m.p === -2 ? PISTA.nome : m.k === 'senta' ? p.y < 500 ? 'Bancos do salão de cima' : 'Banco do meio' : '']); this.missao(g);
    this.envia(g, { t: 'fc-ev', e: 'missao', v: REGUA.missao }); this.privado(g);
  }
  dardo(g, f, i) {
    if (g.papel !== 'agente' || g.recarga > this.tempo || !Number.isInteger(i)) return; const o = this.figuras[i]; if (!o || o === f || o.dorme || o.g?.papel === 'agente') return;
    if (Math.hypot(o.x - f.x, o.y - f.y) > ALCANCE + 25) throw new Error('Longe demais. Chegue mais perto.');
    g.recarga = this.tempo + 4; f.rota = null; f.dx = f.dy = 0; f.v = o.x < f.x ? 1 : 0; this.faz(f, 'mira'); o.dorme = true; o.rota = null; o.a = 'dorme'; o.ate = 1e9; o.dx = o.dy = 0;
    const v = o.g; if (v) { this.soma(g, 'acerto', this.vale); g.pegou = (g.pegou || 0) + 1; this.todos({ t: 'fc-ev', e: 'pego', nome: v.nome, id: v.id, i, v: this.vale }) }
    else { this.soma(g, 'erro', REGUA.erro); f.marca = 2.5; this.todos({ t: 'fc-ev', e: 'engano', i, v: REGUA.erro }) }
    this.figuras.forEach(q => { if (!q.g && !q.dorme && Math.hypot(q.x - o.x, q.y - o.y) < 150 && Math.random() < .5) { q.susto = 1.2; q.rota = null; q.ate = 0; q.a = 'parado'; q.espera = entre(.6, 1.6) } });
    this.gente.forEach(x => this.privado(x));
    if (!this.acordados().length) { this.gente.filter(x => x.papel === 'agente').forEach(x => this.soma(x, 'todos', REGUA.todos)); this.motivo = 'todos'; this.resta = Math.min(this.resta, 1.6) }
  }
  acordados() { return this.gente.filter(x => x.papel === 'visitante' && x.on && !this.figuras[x.eu].dorme) }
  todos(o) { this.gente.forEach(g => this.envia(g, o)) }

  // figurante: passeia, para, admira, copia os outros e às vezes muda de ideia
  pensa(f) {
    if (f.onda) { const a = f.onda; this.faz(f, a); f.onda = null; f.espera = entre(.3, 1.5); return }
    const s = Math.random();
    if (s < .5) { const p = um(PONTOS), l = um(p.l); f.vai = p; const [x, y] = p.k === 'senta' ? l : [l[0] + entre(-10, 10), l[1] + entre(-3, 12)]; f.rota = caminho(f.x, f.y, x, y) }
    else if (s < .62) { const a = entre(0, 6.28), r = entre(10, PISTA.r - 15); f.vai = 'pista'; f.rota = caminho(f.x, f.y, PISTA.x + Math.cos(a) * r, PISTA.y + Math.sin(a) * r) }
    else if (s < .84) { f.vai = null; const [x, y] = pontoLivre(); f.rota = caminho(f.x, f.y, x, y) }
    else if (s < .92) this.faz(f, um(['danca', 'pula', 'acena', 'pula']));
    f.espera = entre(.2, 2.2);
  }
  anda(f, d) {
    let resta = VEL * d, andou = false;
    while (f.rota?.length && resta > .01) { const [x, y] = f.rota[0], q = Math.hypot(x - f.x, y - f.y); if (q > .5) this.olha(f, x - f.x, y - f.y); if (q <= resta) { f.x = x; f.y = y; resta -= q; f.rota.shift() } else { f.x += (x - f.x) / q * resta; f.y += (y - f.y) / q * resta; resta = 0 } andou = true }
    if (f.rota && !f.rota.length) f.rota = null;
    if (f.dx || f.dy) { const x = f.x + f.dx * VEL * d, y = f.y + f.dy * VEL * d; if (livre(x, f.y)) f.x = x; if (livre(f.x, y)) f.y = y; this.olha(f, f.dx, f.dy); andou = true }
    f.a = andou ? 'anda' : 'parado'; return andou;
  }
  olha(f, dx, dy) { f.v = Math.abs(dx) > Math.abs(dy) * .45 ? dx < 0 ? 1 : 0 : dy < 0 ? 2 : f.v === 2 ? 0 : f.v }

  passo(d) {
    this.resta -= d; this.tempo += d; const jogo = this.fase === 'jogo';
    if (this.fase === 'papel' || jogo) this.figuras.forEach(f => {
      for (const k of ['chapeu', 'cafe', 'balao']) if (f[k] && (f[k + 'T'] -= d) <= 0) f[k] = 0;
      if (f.marca > 0) f.marca -= d; if (f.susto > 0) f.susto -= d; if (f.dorme) return;
      const ia = !f.g || !f.g.on; if (f.g && !ia && !jogo) return;
      if (f.ate > 0) { f.ate -= d; if (f.ate <= 0) this.acabou(f); return }
      if (!ia) { this.anda(f, d); return }
      if (f.rota) { this.anda(f, d); if (Math.random() < .004) { f.rota = null; f.vai = null; f.espera = entre(.1, .8) }
        else if (!f.rota && f.vai) { const p = f.vai; f.vai = null; if (p === 'pista') this.faz(f, um(['danca', 'danca', 'pula'])); else if (Math.random() < .85) this.usa(f, p); f.espera = entre(.3, 2.5) } return }
      f.a = 'parado'; if ((f.espera -= d) <= 0) this.pensa(f);
    });
    if (jogo) {
      this.gente.forEach(g => { if (g.papel !== 'visitante' || !g.on) return; const f = this.figuras[g.eu]; if (f.dorme) return; g.parado = f.a === 'parado' ? g.parado + d : 0; if (g.parado < 8) { g.acum = (g.acum || 0) + d; if (g.acum >= 1) { g.acum -= 1; this.soma(g, 'vivo', REGUA.vivo) } } });
      // rádio do agente: conta por onde passou alguém disfarçado
      if ((this.pistaT -= d) <= 0) { const p = this.pistas.filter(([t, n]) => n && this.tempo - t < 25).at(-1); this.pistas = []; if (p) { this.pistaT = 13; this.gente.filter(x => x.papel === 'agente').forEach(x => this.envia(x, { t: 'fc-ev', e: 'radio', onde: p[1] })) } else this.pistaT = 1.5 }
      const ag = this.gente.filter(x => x.papel === 'agente'); if (!ag.some(x => x.on || Date.now() - x.saiu < 12000)) { this.motivo = 'saiu'; return this.pontua() }
      if (!this.motivo && !this.acordados().length && !this.gente.some(x => x.papel === 'visitante' && !this.figuras[x.eu].dorme && !x.on && Date.now() - x.saiu < 12000)) { this.motivo = 'todos'; this.resta = Math.min(this.resta, 1) }
    }
    if (this.fase === 'papel' || jogo) this.quadro();
    if (this.resta > 0) return;
    if (this.fase === 'papel') { this.fase = 'jogo'; this.resta = this.seg; this.mudou() }
    else if (jogo) this.votacao(); else if (this.fase === 'voto') this.pontua();
  }
  votacao() {
    this.acordados().forEach(g => this.soma(g, 'fim', REGUA.fim)); this.motivo ||= 'tempo';
    const ag = this.gente.filter(g => g.papel === 'agente').map(g => g.eu), donos = new Set(this.gente.map(g => g.eu)), acord = this.figuras.map((f, i) => i).filter(i => !donos.has(i) && !this.figuras[i].dorme);
    this.fila = embaralha([...ag, ...embaralha(acord).slice(0, 6 - ag.length)]); this.fase = 'voto'; this.resta = 15; this.mudou();
  }
  pontua() {
    this.para(); if (this.motivo !== 'saiu') { const ag = this.gente.filter(g => g.papel === 'agente'), v = this.gente.filter(g => g.papel === 'visitante');
      v.forEach(g => { if (g.votou != null && ag.some(a => a.eu === g.votou)) this.soma(g, 'voto', REGUA.voto) });
      ag.forEach(a => { if (v.filter(g => g.votou === a.eu).length * 2 < v.length || !v.length) this.soma(a, 'oculto', REGUA.oculto) }) }
    this.fase = 'placar'; this.mudou();
  }
  // um quadro por passo: [x, y, lado, ação, coisas] de cada figura, sem dizer quem é quem
  quadro() {
    const c = []; for (const f of this.figuras) c.push(Math.round(f.x), Math.round(f.y), f.v, ACAO[f.a][0], f.chapeu + (f.cafe ? 4 : 0) + (f.balao ? 8 : 0) + (f.marca > 0 ? 16 : 0) + (f.susto > 0 ? 32 : 0));
    this.gente.forEach(g => g.on && this.envia(g, { t: 'fc-q', s: Math.max(0, Math.ceil(this.resta)), p: this.pontos(g), c }));
  }
  pontos(g) { return Object.values(g.r).reduce((a, b) => a + b, 0) }
  privado(g) { this.envia(g, { t: 'fc-eu', ...this.meu(g) }) }
  meu(g) { return { papel: g.papel, i: g.eu, missao: g.papel === 'visitante' ? { txt: g.missao?.txt, p: g.missao?.p, k: g.missao?.k } : null, feitas: g.feitas, pegou: this.gente.filter(x => x.papel === 'visitante' && this.figuras[x.eu]?.dorme).length, visitantes: this.visitantes, vale: this.vale, dorme: !!this.figuras[g.eu]?.dorme, recarga: Math.max(0, (g.recarga || 0) - this.tempo), par: g.papel === 'agente' ? this.gente.filter(x => x !== g && x.papel === 'agente').map(x => x.eu) : [] } }
  visao(g) {
    const v = { t: 'fc', sala: this.codigo, fase: this.fase, seg: this.seg, rodada: this.rodada, rodadas: this.rodadas, resta: Math.ceil(this.resta), eu: { id: g.id, nome: g.nome, mestre: g.id === this.mestre }, gente: this.gente.map(x => ({ id: x.id, nome: x.nome, on: x.on, mestre: x.id === this.mestre, total: x.total })) };
    if (this.fase === 'sala') return v; v.trajes = this.figuras.map(f => f.traje); v.mapa = MAPA; v.meu = this.meu(g);
    if (this.fase === 'voto') { v.fila = this.fila.map(i => ({ i, c: this.figuras[i].chapeu })); v.votou = g.votou; v.motivo = this.motivo }
    if (this.fase === 'placar' || this.fase === 'final') { v.motivo = this.motivo; v.gente.forEach((x, k) => { const o = this.gente[k]; Object.assign(x, { papel: o.papel, r: o.r, pontos: this.pontos(o), traje: this.figuras[o.eu]?.traje, dorme: !!this.figuras[o.eu]?.dorme, acertou: o.votou != null && this.gente.some(a => a.papel === 'agente' && a.eu === o.votou) }) }) }
    return v;
  }
}
