// Regras de uma sala, sem rede. Tudo o que o cliente vê passa por visao()
import { AREAS, CARGOS, CASOS } from './casos.js';
import { DOSSIES } from './dossies/index.js';
import * as D from './dossie.js';
const NIVEL = { 'Fácil': 1, 'Médio': 2, 'Difícil': 3 };
const acha = id => CASOS.find(c => c.id === id) || DOSSIES.find(c => c.id === id), TODOS = [...CASOS, ...DOSSIES];
const LETRAS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
export const novoCodigo = existe => { let c; do c = Array.from({ length: 4 }, () => LETRAS[Math.random() * LETRAS.length | 0]).join(''); while (existe(c)); return c };
const embaralha = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]] } return a };
export const limpaNome = n => String(n ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 14);

export class Sala {
  constructor(codigo) { Object.assign(this, { codigo, gente: [], mestre: null, fase: 'sala', caso: 'brinde', acesso: 'aberto', d: null, modo: 'juntos', ato: 1, mesa: [], notas: [], votos: {}, infiltrado: null, prox: 1, usada: Date.now(), inicio: 0 }) }
  get c() { return acha(this.caso) }
  // partida longa vira texto simples e volta
  tira() { const { codigo, gente, mestre, fase, caso, acesso, modo, d, prox, notas } = this; return { codigo, gente: gente.filter(g => !g.telao).map(({ uid, id, nome, feitos }) => ({ uid, id, nome, feitos })), mestre, fase, caso, acesso, modo, d: d && { ...d, pensando: undefined }, prox, notas } }
  static de(x) { const s = new Sala(x.codigo); Object.assign(s, x, { gente: x.gente.map(g => ({ ...g, areas: [], mostras: 0, on: false, telao: false })) }); return s }
  get jogam() { return this.gente.filter(g => !g.telao) }
  acha(uid) { return this.gente.find(g => g.uid === uid) }
  entra(uid, nome, telao) {
    let g = this.acha(uid); if (g) { g.on = true; if (nome) g.nome = nome; return g }
    if (!telao && this.jogam.length >= 8) throw new Error('A sala já tem 8 pessoas.');
    if (telao && this.gente.filter(x => x.telao).length >= 2) throw new Error('Esta sala já tem dois telões.');
    if (!telao && this.jogam.some(x => x.nome.toLowerCase() === nome.toLowerCase())) throw new Error('Já existe alguém com esse nome na sala.');
    g = { uid, id: this.prox++, nome, telao: !!telao, on: true, areas: [], mostras: 0, feitos: {} }; this.gente.push(g);
    if (!this.mestre && !telao) this.mestre = g.id; return g;
  }
  sai(g) {
    if (this.fase === 'sala') this.gente = this.gente.filter(x => x !== g); else g.on = false;
    if (this.mestre === g.id) this.passaMestre();
  }
  passaMestre() { const n = this.jogam.find(x => x.on) || this.jogam[0]; this.mestre = n ? n.id : null }
  doMestre(g) { if (g.id !== this.mestre) throw new Error('Só quem comanda a sala pode fazer isso.') }
  // quem já conhece o fim deste caso?
  // prévia: o que a turma pode ver antes de escolher. Nada além da abertura
  previa(id) {
    const c = acha(id); if (!c) return null;
    const longo = DOSSIES.includes(c);
    return { id: c.id, titulo: c.titulo, abertura: c.abertura, som: c.som, recado: longo ? c.recado : '',
      nivel: typeof c.nivel === 'number' ? ['', 'Leve', 'Média', 'Puxada', 'Difícil', 'Impiedosa'][c.nivel] : c.nivel,
      tempo: c.min ? `${c.min[0]} a ${c.min[1]} min` : '20 a 30 min', longo, atos: c.atos || 0, provas: longo ? (c.envelopes || []).reduce((n, e) => n + (e.itens?.length || 0), 0) + (c.aparelhos || []).reduce((n, x) => n + x.apps.reduce((k, p) => k + p.itens.length, 0), 0) : (c.provas || []).length, perguntas: longo ? c.pontos.length : 3 };
  }
  conhece(id) { return this.jogam.filter(g => g.on && ['resolvido', 'revelado'].includes(g.feitos?.[id])).map(g => g.nome) }
  config(g, { caso, modo, acesso }) {
    this.doMestre(g); if (this.fase !== 'sala') return;
    if (acha(caso)) { if (this.conhece(caso).length) throw new Error(`${this.conhece(caso).join(' e ')} já sabe como esse caso termina.`); this.caso = caso } if (['aberto', 'dividido'].includes(acesso)) this.acesso = acesso; if (['juntos', 'infiltrado'].includes(modo)) this.modo = modo;
  }
  comeca(g) {
    this.doMestre(g); if (this.fase !== 'sala') return; const j = this.jogam.filter(x => x.on);
    if (this.conhece(this.caso).length) throw new Error(`${this.conhece(this.caso).join(' e ')} já sabe como esse caso termina. Escolham outro.`);
    if (DOSSIES.includes(this.c)) { this.fase = 'dossie'; this.notas = []; this.d = D.novo(this.c, j.length > 1 ? this.acesso : 'aberto', j); return D.reparte(this.c, this.d, j.map(x => x.id)) }
    if (this.modo === 'infiltrado' && j.length < 4) throw new Error('O modo Infiltrado precisa de 4 pessoas ou mais.');
    Object.assign(this, { fase: 'jogo', ato: 1, mesa: [], notas: [], votos: {}, infiltrado: this.modo === 'infiltrado' ? embaralha(j)[0].id : null, inicio: Date.now() });
    this.gente.forEach(x => { x.areas = []; x.mostras = 2 }); const ordem = embaralha(j); embaralha(Object.keys(AREAS)).forEach((a, i) => ordem[i % ordem.length].areas.push(a));
  }
  // Provas de quem saiu vão para quem ficou
  reparte(g) {
    this.doMestre(g); if (this.fase === 'dossie') { const on = this.jogam.filter(x => x.on).map(x => x.id); return D.reparte(this.c, this.d, on) } if (this.fase !== 'jogo') return; const on = this.jogam.filter(x => x.on), off = this.jogam.filter(x => !x.on && x.areas.length); let i = 0;
    off.forEach(o => { o.areas.forEach(a => { on.sort((x, y) => x.areas.length - y.areas.length)[0].areas.push(a); i++ }); o.areas = []; delete this.votos[o.id] }); return i;
  }
  proximoAto(g) { this.doMestre(g); const c = this.c; if (this.fase !== 'jogo' || this.ato > c.atos) return; this.ato++; this.gente.forEach(x => { x.mostras = 2 }) }
  mostra(g, id) {
    const p = this.provasDe(g).find(p => p.id === id); if (this.fase !== 'jogo' || !p || this.mesa.some(m => m.id === id)) return;
    if (g.mostras < 1) throw new Error('Você já usou suas provas da mesa neste ato. Conte com suas palavras!');
    g.mostras--; this.mesa.push({ id, de: g.id });
  }
  provasDe(g) { return this.c.provas.filter(p => g.areas.includes(p.area) && p.ato <= this.ato) }
  nota(g, txt) { txt = String(txt ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 160); if (!['jogo', 'dossie'].includes(this.fase) || !txt || g.telao) return; this.notas.push({ de: g.id, txt }); if (this.notas.length > 60) this.notas.shift() }
  vota(g, v) {
    const c = this.c; if (this.fase !== 'jogo' || this.ato <= c.atos || g.telao) return;
    const ok = (n, l) => Number.isInteger(n) && n >= 0 && n < l; if (!ok(v.quem, c.suspeitos.length) || !ok(v.como, c.como.length) || !ok(v.porque, c.porque.length)) throw new Error('Complete a acusação.');
    this.votos[g.id] = { quem: v.quem, como: v.como, porque: v.porque };
  }
  encerra(g) {
    this.doMestre(g); const c = this.c; if (this.fase !== 'jogo' || this.ato <= c.atos) return; const vs = Object.values(this.votos); if (!vs.length) throw new Error('Ninguém acusou ainda.');
    const maior = k => { const n = {}; vs.forEach(v => n[v[k]] = (n[v[k]] || 0) + 1); const m = Math.max(...Object.values(n)), e = Object.keys(n).filter(x => n[x] === m).map(Number), doM = this.votos[this.mestre]?.[k]; return e.includes(doM) ? doM : e[0] };
    const r = { quem: maior('quem'), como: maior('como'), porque: maior('porque') }, s = c.solucao, certo = { quem: r.quem === s.quem, como: r.como === s.como, porque: r.porque === s.porque };
    this.resultado = { r, certo, pontos: certo.quem * 50 + certo.como * 25 + certo.porque * 25, minutos: Math.max(1, Math.round((Date.now() - this.inicio) / 60000)) }; this.fase = 'fim';
  }
  volta(g) { this.doMestre(g); if (this.fase === 'sala') return; this.fase = 'sala'; if (this.d?.fim || this.resultado) this.gente.forEach(x => { x.feitos = { ...x.feitos, [this.caso]: this.d ? this.d.fim.como : this.resultado.certo.quem ? 'resolvido' : 'revelado' } }); this.gente = this.gente.filter(x => x.on); this.gente.forEach(x => { x.areas = [] }); this.votos = {}; this.mesa = []; this.notas = []; this.infiltrado = null; this.resultado = null; this.d = null }
  // ---- casos longos
  abre(g, m) { if (this.fase !== 'dossie' || this.d.fim) return; const r = D.abre(this.c, this.d, m.id, m.resp); if (r?.ok) D.reparte(this.c, this.d, this.jogam.filter(x => x.on).map(x => x.id)); return r }
  mostraUnidade(g, id) { if (this.fase !== 'dossie' || this.d.donos[id] !== g.id || this.d.mostrados.includes(id)) return; this.d.mostrados.push(id); const x = D.le(this.c, this.d, g, id); return x && { nome: x.tit || x.nome, por: g.nome } }
  le(g, id) { return this.fase === 'dossie' ? D.le(this.c, this.d, g, id) : null }
  async teoria(g, txt, avisa) { if (this.fase !== 'dossie' || g.telao || this.d.fim || this.d.pensando) return; const d = this.d; d.pensando = true; const p = D.teoria(this.c, d, g, txt); avisa(); try { await Promise.all([p, new Promise(f => setTimeout(f, process.env.RAPIDO ? 30 : 1600))]) } finally { d.pensando = false } }
  ajuda(g) { if (this.fase !== 'dossie' || g.telao || this.d.fim || this.d.pensando) return; this.d.chat.push({ de: g.id, nome: g.nome, txt: 'Ajuda' }); D.pedeAjuda(this.c, this.d) }
  revela(g) { this.doMestre(g); if (this.fase === 'dossie' && !this.d.fim) D.termina(this.c, this.d, 'revelado') }
  visao(g) {
    const c = this.c, eu = { id: g.id, nome: g.nome, telao: g.telao, mestre: g.id === this.mestre, uso: g.mostras };
    const v = { t: 'estado', sala: this.codigo, fase: this.fase, modo: this.modo, eu, gente: this.gente.map(x => ({ id: x.id, nome: x.nome, on: x.on, telao: x.telao, mestre: x.id === this.mestre, areas: this.fase === 'sala' ? [] : x.areas, cargo: x.areas[0] ? CARGOS[x.areas[0]] : '', votou: !!this.votos[x.id] })) };
    if (this.fase === 'sala') { v.caso = this.caso; v.acesso = this.acesso; v.casos = TODOS.map(x => ({ id: x.id, titulo: x.titulo, resumo: x.resumo, estrelas: typeof x.nivel === 'number' ? x.nivel : NIVEL[x.nivel] || 1, nivel: typeof x.nivel === 'number' ? ['', 'Leve', 'Média', 'Puxada', 'Difícil', 'Impiedosa'][x.nivel] : x.nivel, tempo: x.min ? `${x.min[0]} a ${x.min[1]} min` : '20 a 30 min', longo: DOSSIES.includes(x) })); v.longo = DOSSIES.includes(this.c); v.trancados = Object.fromEntries(TODOS.map(x => [x.id, this.conhece(x.id)]).filter(x => x[1].length)); return v }
    if (this.fase === 'dossie') { v.d = D.visao(this.c, this.d, g); v.notas = this.notas; return v }
    const tira = p => ({ ...p, areaNome: AREAS[p.area] });
    Object.assign(v, { caso: { id: c.id, titulo: c.titulo, abertura: c.abertura, som: c.som, suspeitos: c.suspeitos, como: c.como, porque: c.porque, atos: c.atos }, ato: this.ato, areas: AREAS, provas: this.provasDe(g).map(tira), mesa: this.mesa.map(m => ({ ...tira(c.provas.find(p => p.id === m.id)), de: m.de })), notas: this.notas, voto: this.votos[g.id] || null });
    if (this.infiltrado === g.id) v.segredo = { quem: c.suspeitos[c.solucao.quem][0], txt: 'Você ajuda quem fez isso. Plante dúvidas sem ser descoberto. Você vence se a turma acusar a pessoa errada.' };
    if (this.fase === 'fim') Object.assign(v, { solucao: c.solucao, final: c.final, resultado: this.resultado, votos: this.votos, infiltrado: this.infiltrado });
    return v;
  }
}
