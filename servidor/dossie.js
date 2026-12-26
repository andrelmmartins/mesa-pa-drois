// Um caso longo em andamento. O estado é só dado simples, para poder ser guardado
import { paraCliente } from './dossies/forma.js';
import { limpa, julga, resposta, ajuda, comIA } from './juiz.js';
const embaralha = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]] } return a };
export const prepara = c => { c.envelopes.forEach(e => e.itens.forEach((x, i) => { x.id = `${c.id}.${e.id}.${i}`; x.de = e.id })); (c.aparelhos || []).forEach(a => a.apps.forEach(p => { p.id = `${c.id}.${a.id}.${p.nome}`; p.itens.forEach((x, i) => { x.id = `${p.id}.${i}` }) })); return c };
export const novo = (c, modo, gente) => ({ caso: c.id, modo, abertos: c.envelopes.filter(e => !e.trava).map(e => e.id), livres: (c.aparelhos || []).filter(a => !a.trava).map(a => a.id), donos: {}, mostrados: [], chat: [{ de: 0, txt: c.recado || `Detetives, o caso ${c.titulo} é de vocês. Vasculhem tudo e me escrevam aqui a teoria completa. Eu digo o que fica de pé.` }], firmes: [], dicas: {}, ajudas: 0, erros: 0, minutos: 0, tent: {}, fim: null });
const envelopeAberto = (d, id) => d.abertos.includes(id);
export const aparelhosVisiveis = (c, d) => (c.aparelhos || []).filter(a => envelopeAberto(d, a.envelope));
// unidades que alguém cuida: cada item de envelope e cada aplicativo
export function unidades(c, d) { const u = []; c.envelopes.forEach(e => { if (envelopeAberto(d, e.id)) e.itens.forEach(x => u.push(x.id)) }); aparelhosVisiveis(c, d).forEach(a => { if (d.livres.includes(a.id)) a.apps.forEach(p => u.push(p.id)) }); return u }
export function reparte(c, d, ids) {
  if (d.modo !== 'dividido' || !ids.length) return; const n = Object.fromEntries(ids.map(i => [i, 0])); unidades(c, d).forEach(u => { if (n[d.donos[u]] !== undefined) n[d.donos[u]]++ });
  embaralha(unidades(c, d)).forEach(u => { if (n[d.donos[u]] === undefined) { const q = ids.sort((a, b) => n[a] - n[b])[0]; d.donos[u] = q; n[q]++ } });
}
export const podeVer = (d, u, g) => d.modo !== 'dividido' || d.donos[u] === g.id || d.mostrados.includes(u);
export function abre(c, d, id, resp) {
  const alvo = c.envelopes.find(e => e.id === id && !envelopeAberto(d, id)) || aparelhosVisiveis(c, d).find(a => a.id === id && !d.livres.includes(id)); if (!alvo?.trava) return null;
  const r = limpa(resp).replace(/[^a-z0-9]/g, ''), ok = r && alvo.trava.resp.some(x => { const y = limpa(x).replace(/[^a-z0-9]/g, ''); return alvo.trava.num ? r === y : r === y || r.includes(y) && r.length < y.length + 14 });
  if (!ok) { d.tent[id] = (d.tent[id] || 0) + 1; return { ok: false } } (alvo.apps ? d.livres : d.abertos).push(id); return { ok: true, nome: alvo.nome || alvo.tit };
}
export function le(c, d, g, id) {
  const pack = (x, dono) => paraCliente({ ...x, aberto: d.mostrados.includes(dono || x.id) }, d.modo === 'dividido' ? d.donos[dono || x.id] : 0);
  for (const e of c.envelopes) if (envelopeAberto(d, e.id)) { const x = e.itens.find(x => x.id === id); if (x) return podeVer(d, id, g) ? pack(x) : null }
  for (const a of aparelhosVisiveis(c, d)) if (d.livres.includes(a.id)) {
    const p = a.apps.find(p => p.id === id); if (p) return podeVer(d, id, g) ? pack({ ...p, id, app: true }) : null;
    for (const p2 of a.apps) { const x = p2.itens.find(x => x.id === id); if (x) return podeVer(d, p2.id, g) ? pack(x, p2.id) : null }
  } return null;
}
const lacunas = (c, firmes) => { const a = c.pontos.map((p, i) => i).filter(i => !firmes.includes(i)); return `(${firmes.length} de ${c.pontos.length} perguntas respondidas.)` + (a.length ? ` Falta: ${a.slice(0, 3).map(i => c.pontos[i].perg).join(' ')}` : '') };
export async function teoria(c, d, g, txt) {
  txt = String(txt ?? '').replace(/[\u0000-\u0009\u000b-\u001f]/g, ' ').trim().slice(0, 3000); if (!txt || d.fim) return; d.chat.push({ de: g.id, nome: g.nome, txt });
  if (/^\s*(me )?(ajud\w*|dica|socorro)\s*[!.?]*$/i.test(limpa(txt))) return pedeAjuda(c, d);
  const j = julga(c, txt, d.firmes), ia = await comIA(c, txt, d.firmes); if (ia) ia.certos.forEach(i => { if (!j.novos.includes(i) && !(c.pontos[i].quem && (j.outra || j.dividida))) j.novos.push(i) });
  d.firmes.push(...j.novos); if (!j.novos.length && txt.length >= 25) d.erros++; const fecha = d.firmes.length === c.pontos.length;
  d.chat.push({ de: 0, txt: ia?.fala && !fecha && !j.dividida ? `${ia.fala} ${lacunas(c, d.firmes)}` : resposta(c, j, d.firmes, txt), novos: j.novos.length }); if (fecha) termina(c, d, 'resolvido');
}
export function pedeAjuda(c, d) { const t = ajuda(c, d.firmes, d.dicas); if (t) d.ajudas++; d.chat.push({ de: 0, txt: t || 'Já contei tudo o que eu podia, detetive. Se quiserem, dá para revelar a verdade.', ajuda: true }) }
export const estrelas = d => Math.max(1, 5 - Math.floor(d.ajudas / 2) - Math.floor(Math.max(0, d.erros - 3) / 3));
export function termina(c, d, como) { d.fim = { como, estrelas: como === 'resolvido' ? estrelas(d) : 0, minutos: Math.max(1, d.minutos) } }
const capa = x => ({ id: x.id, t: x.t, tit: x.tit, img: x.img, papel: x.papel, ini: (x.corpo || '').replace(/^[#|^~>*-]+ ?/gm, '').slice(0, 130) });
export function visao(c, d, g) {
  const div = d.modo === 'dividido', u = id => div ? { dono: d.donos[id], posso: podeVer(d, id, g), aberto: d.mostrados.includes(id) } : { posso: true };
  return {
    titulo: c.titulo, id: c.id, caso: c.id, recado: c.recado, abertura: c.abertura, som: c.som, pessoas: c.pessoas, modo: d.modo, minutos: d.minutos,
    envelopes: c.envelopes.map(e => envelopeAberto(d, e.id) ? { id: e.id, tit: e.tit, sub: e.sub, itens: e.itens.map(x => ({ ...(podeVer(d, x.id, g) ? capa(x) : { id: x.id, tit: x.tit, t: 'fechado' }), ...u(x.id) })) } : { id: e.id, tit: e.tit, sub: e.sub, trava: trava(e, d) }),
    aparelhos: aparelhosVisiveis(c, d).map(a => ({ id: a.id, nome: a.nome, tipo: a.tipo || 'celular', fundo: a.fundo, hora: a.hora, data: a.data, ...(d.livres.includes(a.id) ? { apps: a.apps.map(p => ({ id: p.id, nome: p.nome, tipo: p.tipo, n: p.itens.length, ...u(p.id) })) } : { trava: trava(a, d) }) })),
    perguntas: c.pontos.map((p, i) => ({ txt: p.perg, ok: d.firmes.includes(i) })), chat: d.chat, ajudas: d.ajudas, pensando: d.pensando,
    ...(d.fim && { fim: { ...d.fim, txt: c.final.txt, img: c.final.img, som: c.final.som, certos: c.pontos.map(p => p.certo), culpa: Math.max(0, c.pessoas.findIndex(x => new RegExp(c.pontos[0].quem).test(limpa(x[0])))) } })
  };
}
const trava = (x, d) => ({ perg: x.trava.perg, num: x.trava.num, erros: d.tent[x.id] || 0, dica: (d.tent[x.id] || 0) >= 3 ? x.trava.dica : undefined });
