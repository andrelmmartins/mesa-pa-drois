// A turma: de 1 a 8 pessoas, cada uma com um bicho e uma cor
const CORES8 = ['#ff7d6e', '#4a9be8', '#ffc928', '#3dab6e', '#b99cff', '#ff9a3d', '#f28fd6', '#3fc4b4'];
let gente = ler('qtd', 2);

// Bicho de cada pessoa. humor: feliz, susto, triste, dorme
function avatar(i, humor = 'feliz') {
  const c = CORES8[i % 8], I = '#34111f', topo = [
    `<path d="M20 18Q16 6 8 6M40 18Q44 6 52 6" fill="none" stroke="${I}" stroke-width="3.5"/><circle cx="8" cy="6" r="4" fill="${c}"/><circle cx="52" cy="6" r="4" fill="${c}"/>`,
    `<circle cx="13" cy="15" r="10" fill="${c}"/><circle cx="47" cy="15" r="10" fill="${c}"/>`,
    `<path d="M16 20L18 4 27 13 32 1 37 13 45 5 45 20z" fill="${I}"/>`,
    `<path d="M30 16Q28 4 40 0 46 12 30 16z" fill="#1f7a49"/>`,
    `<path d="M14 22Q4 16 8 4 20 8 22 17zM46 22Q56 16 52 4 40 8 38 17z" fill="#fff3d6"/>`,
    `<path d="M30 12L16 3v18zM30 12L44 3v18z" fill="#c2282e"/><circle cx="30" cy="12" r="4" fill="${I}"/>`,
    `<path d="M10 26L10 4 26 14zM50 26L50 4 34 14z" fill="${c}"/>`,
    `<path d="M8 17h44v5H8zM17 4h26v14H17z" fill="${I}"/><path d="M17 12h26v4H17z" fill="#ffc928"/>`][i % 8];
  const olho = humor === 'dorme' ? `<path d="M17 34q4 4 8 0M35 34q4 4 8 0" fill="none" stroke="${I}" stroke-width="3" stroke-linecap="round"/>` : `<circle cx="21" cy="33" r="${humor === 'susto' ? 4.6 : 3.6}"/><circle cx="39" cy="33" r="${humor === 'susto' ? 4.6 : 3.6}"/>`;
  const boca = { feliz: 'M23 41q7 7 14 0', susto: 'M27 44a3 3.500 0 1 0 6 0a3 3.500 0 1 0-6 0', triste: 'M23 46q7-7 14 0', dorme: 'M27 43h6' }[humor].replace(/3\.500/g, '3.5');
  return `<svg class="bicho" viewBox="0 -4 60 66" aria-hidden="true" fill="${I}">${i % 8 === 7 || i % 8 === 2 ? '' : topo}<rect x="6" y="14" width="48" height="46" rx="22" fill="${c}"/>${i % 8 === 7 || i % 8 === 2 ? topo : ''}${olho}<path d="${boca}" fill="${humor === 'susto' ? I : 'none'}" stroke="${I}" stroke-width="3" stroke-linecap="round"/></svg>`;
}

// Escolha de quantos jogam e seus nomes. Devolve um objeto com n
function turma(raiz, min, max, aoMudar) {
  const el = raiz.querySelector('.turma'), t = { n: min };
  function pinta(foco) {
    while (nomes.length < t.n) nomes.push('');
    el.innerHTML = `<div class="quantos"><b>${min === max ? '' : 'Quantos vão jogar?'}</b><button data-d="-1" aria-label="Menos uma pessoa" ${t.n <= min ? 'disabled' : ''}>−</button><output>${t.n}</output><button data-d="1" aria-label="Mais uma pessoa" ${t.n >= max ? 'disabled' : ''}>+</button></div><div class="nomes8">${Array.from({ length: t.n }, (_, i) => `<label>${avatar(i)}<input data-i="${i}" maxlength="12" autocomplete="off" value="${esc(quem(i))}" aria-label="Nome da pessoa ${i + 1}"></label>`).join('')}</div>`;
    if (foco) reinicia(el.querySelector('label:last-child'), 'brota'); aoMudar?.(t.n);
  }
  el.onclick = e => { const d = +e.target.dataset.d; if (!d) return; const v = Math.max(min, Math.min(max, t.n + d)); if (v === t.n) return; t.n = v; gente = v; gravar('qtd', v); d > 0 ? som.tecla() : som.solta(); vibra(12); pinta(d > 0) };
  el.oninput = e => { nomes[+e.target.dataset.i] = e.target.value; gravar('nomes', nomes) };
  el.addEventListener('focusin', e => e.target.select?.());
  t.refaz = () => { t.n = Math.max(min, Math.min(max, gente)); pinta() };
  document.addEventListener('tela', t.refaz);
  return t;
}

// Fileira de bichos. info(i) => { txt, vez, fora, humor, some }. Com aoTocar, vira botão
function rostos(el, n, info = () => ({}), aoTocar) {
  el.classList.add('rostos'); el.style.setProperty('--q', n);
  el.replaceChildren(...Array.from({ length: n }, (_, i) => {
    const o = info(i) || {}, b = document.createElement(aoTocar && !o.fora ? 'button' : 'div');
    b.className = 'rosto-p' + (o.vez ? ' vez' : '') + (o.fora ? ' fora' : '') + (o.sel ? ' sel' : ''); b.style.setProperty('--c', CORES8[i % 8]); b.style.setProperty('--i', i); b.dataset.j = i;
    b.innerHTML = `${avatar(i, o.humor || (o.fora ? 'dorme' : 'feliz'))}<span>${esc(quem(i))}</span>${o.txt === undefined ? '' : `<small>${o.txt}</small>`}`;
    if (o.some) b.style.visibility = 'hidden';
    if (aoTocar && !o.fora) { b.onclick = () => aoTocar(i, b); if ('sel' in o) b.setAttribute('aria-pressed', !!o.sel) }
    return b;
  }));
}
const passe = (i, txt, fn, rotulo) => aviso(`Passe para ${quem(i)}`, `<div class="passe">${avatar(i)}<p>${txt}</p></div>`, [[rotulo || `Sou ${quem(i)}`, fn]]);
// Classificação final. menor: vence quem tem menos
function podio(T, pts, unidade, deNovo, { menor, extra = '' } = {}) {
  const ord = pts.map((p, i) => [p, i]).sort((a, b) => menor ? a[0] - b[0] : b[0] - a[0]), melhor = ord[0][0], g = ord.filter(o => o[0] === melhor);
  festa();
  aviso(g.length === pts.length && g.length > 1 ? 'Todo mundo empatou!' : g.length > 1 ? 'Empate na ponta!' : `${quem(g[0][1])} venceu!`, `<ul class="podio">${ord.map(([p, i]) => `<li class="${p === melhor ? 'um' : ''}">${avatar(i, p === melhor ? 'feliz' : 'dorme')}<span>${esc(quem(i))}</span><b>${unidade(p)}</b></li>`).join('')}</ul>${extra}`, [['Jogar de novo', deNovo], ['Mudar o jogo', () => T.fecha()]]);
}
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
