// Peças comuns aos jogos novos: tela, cronômetro, segredo e placar
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const quem = i => nomes[i]?.trim() || `Jogador ${i + 1}`;
const pontosTxt = n => `${n} ponto${n === 1 ? '' : 's'}`;

// Cria a tela de um jogo com cabeçalho, preparo e mesa. Volta { prep, mesa, abre, fecha }
function telaJogo({ id, nome, cor, regras, prep, mesa, aoSair }) {
  CORES[id] = cor;
  document.querySelector('#cortina').insertAdjacentHTML('beforebegin', `<main id="${id}" class="tela novo" style="background:${cor}" hidden>
    <header><a href="#inicio" class="ico" aria-label="Voltar ao início">‹</a><strong>${nome}</strong><button class="ico regras" aria-label="Como jogar">?</button><button class="ico som"></button><button class="ico cheia" aria-label="Tela cheia" hidden></button></header>
    <section class="prep">${prep}</section><section class="jogo" hidden>${mesa}</section></main>`);
  const m = $(id), p = m.querySelector('.prep'), j = m.querySelector('.jogo');
  p.querySelectorAll('.quem-joga').forEach(d => {
    d.innerHTML = [0, 1].map(i => `<input data-i="${i}" id="${id}-n${i}" maxlength="14" autocomplete="off" aria-label="Nome do jogador ${i + 1}">`).join('');
    d.oninput = e => { nomes[+e.target.dataset.i] = e.target.value; gravar('nomes', nomes) };
    d.addEventListener('focusin', e => e.target.select());
  });
  const t = {
    prep: p, mesa: j, q: s => j.querySelector(s),
    abre() { p.hidden = true; j.hidden = false; reinicia(j, 'entra'); telaAcesa() },
    fecha() { aoSair?.(); p.hidden = false; j.hidden = true; p.querySelectorAll('.quem-joga input').forEach((c, i) => c.value = quem(i)) },
    fala(x) { const e = j.querySelector('.fala'); e.textContent = x; reinicia(e, 'nova') },
    placar(itens) { j.querySelector('.placar').replaceChildren(...itens.map(([x, v]) => { const s = document.createElement('span'); s.textContent = x; if (v) s.className = 'vez'; return s })) },
    botoes(...l) {
      j.querySelector('.bots').replaceChildren(...l.map(([x, f, c]) => { const b = document.createElement('button'); b.className = 'b ' + (c || ''); b.textContent = x; b.onclick = f; return b }));
    }
  };
  const pausavel = f => { const r = Relogio.atual; r?.pausa(); aviso('Como jogar', `<ol>${regras.map(x => `<li>${x}</li>`).join('')}</ol>`, [[r ? 'Continuar' : 'Entendi', () => r?.segue()]]) };
  m.querySelector('.regras').onclick = pausavel;
  document.addEventListener('tela', () => t.fecha());
  return t;
}

// Cronômetro com barra: tique nos 5 finais, pausa ao sair da aba
class Relogio {
  static atual = null;
  constructor(seg, barra, fim) {
    Relogio.atual?.para(); Relogio.atual = this;
    Object.assign(this, { seg, barra, fim, resta: seg }); this.segue();
  }
  segue() { if (this.morto || this.anda) return; this.anda = true; this.ate = performance.now() + this.resta * 1000; requestAnimationFrame(() => this.quadro()) }
  pausa() { if (!this.anda) return; this.resta = Math.max(0, (this.ate - performance.now()) / 1000); this.anda = false }
  para() { this.anda = false; this.morto = true; this.barra.classList.remove('corre', 'fim'); if (Relogio.atual === this) Relogio.atual = null }
  quadro() {
    if (!this.anda) return;
    this.resta = Math.max(0, (this.ate - performance.now()) / 1000);
    const s = Math.ceil(this.resta); this.barra.style.setProperty('--t', this.resta / this.seg);
    if (s !== this.visto) { this.barra.dataset.s = s; this.barra.classList.add('corre'); this.barra.classList.toggle('fim', s <= 5); if (s <= 5 && s && this.visto) som.tique(s <= 3 ? 1 : 5); this.visto = s }
    if (!this.resta) { this.para(); som.apaga(); vibra([200, 60, 300]); return this.fim() }
    requestAnimationFrame(() => this.quadro());
  }
}
document.addEventListener('visibilitychange', () => { const r = Relogio.atual; if (document.hidden && r?.anda) { r.pausa(); aviso('Jogo pausado', '<p>O tempo está parado.</p>', [['Continuar', () => r.segue()]]) } });

// Cartão que só mostra o texto enquanto o dedo segura
function segredo(el, capa, texto) {
  const mostra = v => { el.classList.toggle('aberta', v); el.innerHTML = v ? `<b>${esc(texto)}</b>` : `<span>${esc(capa)}</span><small>Segure para ver</small>` };
  mostra(false);
  el.onpointerdown = e => { el.setPointerCapture(e.pointerId); mostra(true); som.carta(); vibra(15) };
  el.onpointerup = el.onpointercancel = () => mostra(false);
  el.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) mostra(true) } };
  el.onkeyup = el.onblur = () => mostra(false);
  el.oncontextmenu = e => e.preventDefault();
}
