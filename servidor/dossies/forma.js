// Jeito curto de escrever provas. Em doc, cada linha pode começar com: # título, | tabela |, - item, ~ letra à mão, ^ carimbo, > assinatura, ---
const arruma = s => s.replace(/^\n/, '').split('\n').map(l => l.trim()).join('\n').trim();
export const doc = (tit, papel, corpo) => ({ t: 'doc', tit, papel, corpo: arruma(corpo) });
export const foto = (tit, img, txt, quando) => ({ t: 'foto', tit, img, txt, quando });
export const audio = (tit, som, quem, fala, txt) => ({ t: 'audio', tit, som, quem, fala, txt });
// Conversa: "* data", "E 21:03 texto" (dono do aparelho), "Nome 21:04 texto". Texto com @arquivo|transcrição é áudio; #arquivo|legenda é foto
export const chat = (com, linhas, extra = {}) => ({ t: 'chat', tit: com, ...extra, msgs: arruma(linhas).split('\n').filter(Boolean).map(l => {
  if (l[0] === '*') return { s: l.slice(1).trim() }; const m = l.match(/^(\S+) (\d\d:\d\d) (.*)$/); if (!m) throw new Error('linha de conversa: ' + l);
  const x = { de: m[1].replace(/_/g, ' '), h: m[2] }; if (m[3][0] === '@') [x.som, x.txt] = m[3].slice(1).split('|'); else if (m[3][0] === '#') [x.img, x.txt] = m[3].slice(1).split('|'); else x.txt = m[3]; return x }) });
export const app = (nome, tipo, ...itens) => ({ nome, tipo, itens });

// ---- o que vai para a tela
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export function docHtml(corpo) {
  const linhas = String(corpo).split('\n'), fora = [];
  let i = 0;
  const junta = (teste, faz) => { const b = []; while (i < linhas.length && teste(linhas[i])) b.push(linhas[i++]); fora.push(faz(b)) };
  while (i < linhas.length) {
    const l = linhas[i];
    if (!l.trim()) { i++; continue }
    if (l.startsWith('---')) { fora.push('<hr>'); i++ }
    else if (l[0] === '#') { const n = l.match(/^#+/)[0].length; fora.push(`<h${n + 2}>${esc(l.replace(/^#+ ?/, ''))}</h${n + 2}>`); i++ }
    else if (l[0] === '|') junta(x => x[0] === '|', b => `<table>${b.map((r, k) => { const c = r.split('|').slice(1, -1).map(x => x.trim()); return `<tr>${c.map(x => `<t${k ? 'd' : 'h'}>${esc(x)}</t${k ? 'd' : 'h'}>`).join('')}</tr>` }).join('')}</table>`);
    else if (l[0] === '-') junta(x => x[0] === '-', b => `<ul>${b.map(x => `<li>${esc(x.replace(/^- ?/, ''))}</li>`).join('')}</ul>`);
    else if (l[0] === '~') junta(x => x[0] === '~', b => `<p class="mao">${b.map(x => esc(x.replace(/^~ ?/, ''))).join('<br>')}</p>`);
    else if (l[0] === '^') { fora.push(`<p class="carimbo"><span>${esc(l.replace(/^\^ ?/, ''))}</span></p>`); i++ }
    else if (l[0] === '>') { fora.push(`<p class="assina">${esc(l.replace(/^> ?/, ''))}</p>`); i++ }
    else junta(x => !'#|-~^>'.includes(x[0]) && !x.startsWith('---') && x.trim(), b => `<p>${b.map(esc).join(' ')}</p>`);
  }
  return fora.join('');
}
// normaliza uma prova para o formato que a tela espera
export const paraCliente = (x, dono) => x.app ? { id: x.id, t: 'app', nome: x.nome, tit: x.nome, tipo: x.tipo, dono, posso: true, aberto: x.aberto, itens: x.itens.map(i => ({ id: i.id, t: i.t, tit: i.tit, quando: i.quando || i.quem || '', ini: i.t === 'chat' ? (i.msgs.find(m => m.txt)?.txt || '') : (i.txt || (i.corpo || '').replace(/^[#|^~>*-]+ ?/gm, '')).slice(0, 90) })) }
  : { id: x.id, t: x.t, tit: x.tit, papel: x.papel, dono, posso: true, aberto: x.aberto,
    ...(x.t === 'doc' ? { html: docHtml(x.corpo), papelCls: x.papel }
      : x.t === 'foto' ? { img: x.img, txt: [x.quando, x.txt].filter(Boolean).join(' — ') }
      : x.t === 'audio' ? { audio: x.som, quem: x.quem, fala: x.fala, txt: x.txt }
      : { com: x.tit, linhas: x.msgs.map(m => m.s ? { dia: m.s } : { quem: m.de === 'E' ? '' : m.de, eu: m.de === 'E', hora: m.h, txt: m.txt, audio: m.som, img: m.img }) }) };
