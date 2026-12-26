// Regras de uma sala, sem rede. Tudo o que o cliente vê passa por visao()
import { AREAS, CARGOS, CASOS } from './casos.js';
const LETRAS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
export const novoCodigo = existe => { let c; do c = Array.from({ length: 4 }, () => LETRAS[Math.random() * LETRAS.length | 0]).join(''); while (existe(c)); return c };
const embaralha = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]] } return a };
export const limpaNome = n => String(n ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 14);

export class Sala {
  constructor(codigo) { Object.assign(this, { codigo, gente: [], mestre: null, fase: 'sala', caso: 0, modo: 'juntos', ato: 1, mesa: [], notas: [], votos: {}, infiltrado: null, prox: 1, usada: Date.now(), inicio: 0 }) }
  get jogam() { return this.gente.filter(g => !g.telao) }
  acha(uid) { return this.gente.find(g => g.uid === uid) }
  entra(uid, nome, telao) {
    let g = this.acha(uid); if (g) { g.on = true; if (nome) g.nome = nome; return g }
    if (!telao && this.jogam.length >= 8) throw new Error('A sala já tem 8 pessoas.');
    if (telao && this.gente.filter(x => x.telao).length >= 2) throw new Error('Esta sala já tem dois telões.');
    if (!telao && this.jogam.some(x => x.nome.toLowerCase() === nome.toLowerCase())) throw new Error('Já existe alguém com esse nome na sala.');
    g = { uid, id: this.prox++, nome, telao: !!telao, on: true, areas: [], mostras: 0 }; this.gente.push(g);
    if (!this.mestre && !telao) this.mestre = g.id; return g;
  }
  sai(g) {
    if (this.fase === 'sala') this.gente = this.gente.filter(x => x !== g); else g.on = false;
    if (this.mestre === g.id) this.passaMestre();
  }
  passaMestre() { const n = this.jogam.find(x => x.on) || this.jogam[0]; this.mestre = n ? n.id : null }
  doMestre(g) { if (g.id !== this.mestre) throw new Error('Só quem comanda a sala pode fazer isso.') }
  config(g, { caso, modo }) {
    this.doMestre(g); if (this.fase !== 'sala') return;
    if (Number.isInteger(caso) && CASOS[caso]) this.caso = caso; if (['juntos', 'infiltrado'].includes(modo)) this.modo = modo;
  }
  comeca(g) {
    this.doMestre(g); if (this.fase !== 'sala') return; const j = this.jogam.filter(x => x.on);
    if (this.modo === 'infiltrado' && j.length < 4) throw new Error('O modo Infiltrado precisa de 4 pessoas ou mais.');
    Object.assign(this, { fase: 'jogo', ato: 1, mesa: [], notas: [], votos: {}, infiltrado: this.modo === 'infiltrado' ? embaralha(j)[0].id : null, inicio: Date.now() });
    this.gente.forEach(x => { x.areas = []; x.mostras = 2 }); const ordem = embaralha(j); embaralha(Object.keys(AREAS)).forEach((a, i) => ordem[i % ordem.length].areas.push(a));
  }
  // Provas de quem saiu vão para quem ficou
  reparte(g) {
    this.doMestre(g); if (this.fase !== 'jogo') return; const on = this.jogam.filter(x => x.on), off = this.jogam.filter(x => !x.on && x.areas.length); let i = 0;
    off.forEach(o => { o.areas.forEach(a => { on.sort((x, y) => x.areas.length - y.areas.length)[0].areas.push(a); i++ }); o.areas = []; delete this.votos[o.id] }); return i;
  }
  proximoAto(g) { this.doMestre(g); const c = CASOS[this.caso]; if (this.fase !== 'jogo' || this.ato > c.atos) return; this.ato++; this.gente.forEach(x => { x.mostras = 2 }) }
  mostra(g, id) {
    const p = this.provasDe(g).find(p => p.id === id); if (this.fase !== 'jogo' || !p || this.mesa.some(m => m.id === id)) return;
    if (g.mostras < 1) throw new Error('Você já usou suas provas da mesa neste ato. Conte com suas palavras!');
    g.mostras--; this.mesa.push({ id, de: g.id });
  }
  provasDe(g) { return CASOS[this.caso].provas.filter(p => g.areas.includes(p.area) && p.ato <= this.ato) }
  nota(g, txt) { txt = String(txt ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 160); if (this.fase !== 'jogo' || !txt || g.telao) return; this.notas.push({ de: g.id, txt }); if (this.notas.length > 60) this.notas.shift() }
  vota(g, v) {
    const c = CASOS[this.caso]; if (this.fase !== 'jogo' || this.ato <= c.atos || g.telao) return;
    const ok = (n, l) => Number.isInteger(n) && n >= 0 && n < l; if (!ok(v.quem, c.suspeitos.length) || !ok(v.como, c.como.length) || !ok(v.porque, c.porque.length)) throw new Error('Complete a acusação.');
    this.votos[g.id] = { quem: v.quem, como: v.como, porque: v.porque };
  }
  encerra(g) {
    this.doMestre(g); const c = CASOS[this.caso]; if (this.fase !== 'jogo' || this.ato <= c.atos) return; const vs = Object.values(this.votos); if (!vs.length) throw new Error('Ninguém acusou ainda.');
    const maior = k => { const n = {}; vs.forEach(v => n[v[k]] = (n[v[k]] || 0) + 1); const m = Math.max(...Object.values(n)), e = Object.keys(n).filter(x => n[x] === m).map(Number), doM = this.votos[this.mestre]?.[k]; return e.includes(doM) ? doM : e[0] };
    const r = { quem: maior('quem'), como: maior('como'), porque: maior('porque') }, s = c.solucao, certo = { quem: r.quem === s.quem, como: r.como === s.como, porque: r.porque === s.porque };
    this.resultado = { r, certo, pontos: certo.quem * 50 + certo.como * 25 + certo.porque * 25, minutos: Math.max(1, Math.round((Date.now() - this.inicio) / 60000)) }; this.fase = 'fim';
  }
  volta(g) { this.doMestre(g); if (this.fase === 'sala') return; this.fase = 'sala'; this.gente = this.gente.filter(x => x.on); this.gente.forEach(x => { x.areas = [] }); this.votos = {}; this.mesa = []; this.notas = []; this.infiltrado = null; this.resultado = null }
  visao(g) {
    const c = CASOS[this.caso], eu = { id: g.id, nome: g.nome, telao: g.telao, mestre: g.id === this.mestre, uso: g.mostras };
    const v = { t: 'estado', sala: this.codigo, fase: this.fase, modo: this.modo, eu, gente: this.gente.map(x => ({ id: x.id, nome: x.nome, on: x.on, telao: x.telao, mestre: x.id === this.mestre, areas: this.fase === 'sala' ? [] : x.areas, cargo: x.areas[0] ? CARGOS[x.areas[0]] : '', votou: !!this.votos[x.id] })) };
    if (this.fase === 'sala') { v.caso = this.caso; v.casos = CASOS.map(({ id, titulo, nivel, resumo }) => ({ id, titulo, nivel, resumo })); return v }
    const tira = p => ({ ...p, areaNome: AREAS[p.area] });
    Object.assign(v, { caso: { id: c.id, titulo: c.titulo, abertura: c.abertura, som: c.som, suspeitos: c.suspeitos, como: c.como, porque: c.porque, atos: c.atos }, ato: this.ato, areas: AREAS, provas: this.provasDe(g).map(tira), mesa: this.mesa.map(m => ({ ...tira(c.provas.find(p => p.id === m.id)), de: m.de })), notas: this.notas, voto: this.votos[g.id] || null });
    if (this.infiltrado === g.id) v.segredo = { quem: c.suspeitos[c.solucao.quem][0], txt: 'Você ajuda quem fez isso. Plante dúvidas sem ser descoberto. Você vence se a turma acusar a pessoa errada.' };
    if (this.fase === 'fim') Object.assign(v, { solucao: c.solucao, final: c.final, resultado: this.resultado, votos: this.votos, infiltrado: this.infiltrado });
    return v;
  }
}
