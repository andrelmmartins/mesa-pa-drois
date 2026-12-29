// Sala de bingo: o mestre sorteia, cada um marca a própria cartela
import { novoCodigo, limpaNome } from './sala.js';
export { novoCodigo, limpaNome };

const LETRA = n => 'BINGO'[n <= 15 ? 0 : n <= 30 ? 1 : n <= 45 ? 2 : n <= 60 ? 3 : 4];
const FAIXA = [[1, 15], [16, 30], [31, 45], [46, 60], [61, 75]];
const embaralha = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]] } return a };
const faixa = ([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const MAX = 16, CARTELAS = 3;

function cartela24() {
  const cols = FAIXA.map((f, i) => embaralha(faixa(f)).slice(0, i === 2 ? 4 : 5));
  const casas = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) casas.push(c === 2 && r === 2 ? 0 : cols[c][c === 2 && r > 2 ? r - 1 : r]);
  return { casas, marcas: [0] };
}
function cartela15() {
  const cols = FAIXA.map(f => embaralha(faixa(f)).slice(0, 3).sort((a, b) => a - b));
  const casas = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) casas.push(cols[c][r]);
  return { casas, marcas: [] };
}
const novaCartela = n => n === 15 ? cartela15() : cartela24();
const numeros = c => c.casas.filter(n => n);
const cheia = c => numeros(c).every(n => c.marcas.includes(n));
function linhasDe(c, nums) {
  const ok = n => !n || n === 0 || c.marcas.includes(n), feitas = [], lado = 5, alto = nums === 15 ? 3 : 5;
  for (let r = 0; r < alto; r++) {
    const row = Array.from({ length: lado }, (_, k) => r * lado + k);
    if (row.every(k => ok(c.casas[k]))) feitas.push(row);
  }
  for (let col = 0; col < lado; col++) {
    const ks = Array.from({ length: alto }, (_, r) => r * lado + col);
    if (ks.every(k => ok(c.casas[k]))) feitas.push(ks);
  }
  return feitas;
}

export class BingoSala {
  constructor(codigo) {
    Object.assign(this, { codigo, gente: [], mestre: null, fase: 'sala', nums: 24, varias: false, mestreJoga: true, premioLinha: false, saco: [], cantadas: [], linha: null, bingo: null, prox: 1, usada: Date.now() });
  }
  get jogam() { return this.gente.filter(g => g.joga) }
  acha(uid) { return this.gente.find(g => g.uid === uid) }
  entra(uid, nome) {
    let g = this.acha(uid); if (g) { g.on = true; if (nome) g.nome = nome; return g }
    if (this.fase !== 'sala') throw new Error('O bingo já começou. Peça para o mestre voltar à sala.');
    if (this.gente.length >= MAX) throw new Error('A sala já tem 16 pessoas.');
    if (this.gente.some(x => x.nome.toLowerCase() === nome.toLowerCase())) throw new Error('Já existe alguém com esse nome na sala.');
    g = { uid, id: this.prox++, nome, on: true, joga: true, cartelas: [] }; this.gente.push(g);
    if (!this.mestre) this.mestre = g.id; return g;
  }
  sai(g) {
    if (this.fase === 'sala') this.gente = this.gente.filter(x => x !== g); else g.on = false;
    if (this.mestre === g.id) this.passaMestre();
  }
  passaMestre() { const n = this.gente.find(x => x.on) || this.gente[0]; this.mestre = n ? n.id : null }
  doMestre(g) { if (g.id !== this.mestre) throw new Error('Só o mestre da sala pode fazer isso.') }
  jogaDe(g) { return g.id !== this.mestre || this.mestreJoga }
  config(g, m) {
    this.doMestre(g); if (this.fase !== 'sala') return;
    if (m.nums === 15 || m.nums === 24) this.nums = m.nums;
    if (typeof m.varias === 'boolean') this.varias = m.varias;
    if (typeof m.mestreJoga === 'boolean') this.mestreJoga = m.mestreJoga;
    if (typeof m.premioLinha === 'boolean') this.premioLinha = m.premioLinha;
  }
  prepara(g) {
    this.doMestre(g); if (this.fase !== 'sala') return;
    const j = this.gente.filter(x => x.on && this.jogaDe(x));
    if (!j.length) throw new Error('Precisa de pelo menos uma pessoa jogando.');
    this.fase = 'cartelas'; this.cantadas = []; this.saco = []; this.linha = this.bingo = null;
    this.gente.forEach(x => { x.joga = this.jogaDe(x); x.cartelas = x.joga ? [novaCartela(this.nums)] : [] });
  }
  troca(g, i) {
    if (this.fase !== 'cartelas' || !g.joga) return;
    if (!Number.isInteger(i) || i < 0 || i >= g.cartelas.length) throw new Error('Essa cartela não existe.');
    g.cartelas[i] = novaCartela(this.nums);
  }
  mais(g) {
    if (this.fase !== 'cartelas' || !g.joga) return;
    if (!this.varias) throw new Error('O mestre não liberou mais de uma cartela.');
    if (g.cartelas.length >= CARTELAS) throw new Error('O máximo é 3 cartelas.');
    g.cartelas.push(novaCartela(this.nums));
  }
  tira(g, i) {
    if (this.fase !== 'cartelas' || !g.joga || g.cartelas.length < 2) return;
    if (!Number.isInteger(i) || i < 0 || i >= g.cartelas.length) return;
    g.cartelas.splice(i, 1);
  }
  comeca(g) {
    this.doMestre(g); if (this.fase !== 'cartelas') return;
    if (this.jogam.some(x => x.on && !x.cartelas.length)) throw new Error('Alguém ainda está sem cartela.');
    this.saco = embaralha(faixa([1, 75])); this.cantadas = []; this.fase = 'jogo';
  }
  sorteia(g) {
    this.doMestre(g); if (this.fase !== 'jogo') return;
    if (!this.saco.length) throw new Error('Não há mais pedras no saco.');
    const n = this.saco.pop(); this.cantadas.push(n);
    const m = this.gente.find(x => x.id === this.mestre);
    if (m?.joga) m.cartelas.forEach(c => { if (numeros(c).includes(n) && !c.marcas.includes(n)) c.marcas.push(n) });
    this.confere();
    return n;
  }
  confere() {
    if (this.premioLinha && !this.linha) {
      procura: for (const g of this.jogam) for (let i = 0; i < g.cartelas.length; i++) {
        const casas = linhasDe(g.cartelas[i], this.nums)[0];
        if (casas) { this.linha = { de: g.id, nome: g.nome, i, casas }; break procura }
      }
    }
  }
  // o jogador grita BINGO: o servidor confere a cartela antes de encerrar
  grita(g, i) {
    if (this.fase !== 'jogo' || !g.joga) return false;
    const c = g.cartelas[i]; if (!c) throw new Error('Essa cartela não existe.');
    const falta = numeros(c).filter(n => !c.marcas.includes(n) || !this.cantadas.includes(n));
    if (falta.length) { g.falsos = (g.falsos || 0) + 1; throw new Error(falta.length === 1 ? 'Calma! Ainda falta um número.' : `Calma! Ainda faltam ${falta.length} números.`) }
    this.bingo = { de: g.id, nome: g.nome, i, casas: c.casas, marcas: c.marcas, pedras: this.cantadas.length }; this.fase = 'fim'; return true;
  }
  marca(g, i, n) {
    if (this.fase !== 'jogo' || !g.joga) return;
    const c = g.cartelas[i]; if (!c || !Number.isInteger(n) || n < 1) return;
    if (!c.casas.includes(n)) throw new Error('Esse número não está na cartela.');
    if (!this.cantadas.includes(n)) throw new Error('Essa pedra ainda não foi cantada.');
    const k = c.marcas.indexOf(n); if (k < 0) c.marcas.push(n); else if (g.id !== this.mestre) c.marcas.splice(k, 1);
    this.confere();
  }
  volta(g) {
    this.doMestre(g); if (this.fase === 'sala') return;
    this.fase = 'sala'; this.saco = []; this.cantadas = []; this.linha = this.bingo = null;
    this.gente = this.gente.filter(x => x.on); this.gente.forEach(x => { x.cartelas = []; x.joga = true });
  }
  faltas(g) { return g.cartelas.map(c => numeros(c).filter(n => this.cantadas.includes(n) && !c.marcas.includes(n))) }
  visao(g) {
    const eu = { id: g.id, nome: g.nome, mestre: g.id === this.mestre, joga: this.fase === 'sala' ? this.jogaDe(g) : g.joga };
    const v = { t: 'bingo', sala: this.codigo, fase: this.fase, nums: this.nums, varias: this.varias, mestreJoga: this.mestreJoga, premioLinha: this.premioLinha, eu,
      gente: this.gente.map(x => ({ id: x.id, nome: x.nome, on: x.on, mestre: x.id === this.mestre, joga: this.fase === 'sala' ? this.jogaDe(x) : x.joga, cartelas: x.cartelas.length })),
      cantadas: this.cantadas, atual: this.cantadas.at(-1) || 0, restam: this.fase === 'jogo' ? this.saco.length : 75,
      cartelas: g.cartelas, linha: this.linha, bingo: this.bingo,
      prontas: g.cartelas.map((c, i) => cheia(c) ? i : -1).filter(i => i >= 0),
      faltam: g.cartelas.map(c => numeros(c).filter(n => !c.marcas.includes(n)).length) };
    if (g.id === this.mestre && this.fase !== 'sala') v.mesa = this.jogam.map(x => ({ id: x.id, nome: x.nome, on: x.on, cartelas: x.cartelas, faltas: this.faltas(x) }));
    return v;
  }
}
export const canto = n => n ? `${LETRA(n)} ${n}` : '';
