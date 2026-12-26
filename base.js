// Utilidades, sons sintetizados (Web Audio) e navegação
const $ = id => document.getElementById(id);
const ler = (k, d) => { try { return JSON.parse(localStorage['mpd-' + k]) ?? d } catch { return d } };
const gravar = (k, v) => { try { localStorage['mpd-' + k] = JSON.stringify(v) } catch {} };
const embaralha = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]] } return a };
// Baralho que só repete depois de usar todas as cartas
const baralho = cartas => { let m = []; return () => (m.length || (m = embaralha(cartas)), m.pop()) };
const vibra = p => { try { mudo || navigator.vibrate?.(p) } catch {} };
const reinicia = (el, c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c) };
const nomes = ler('nomes', ['Jogador 1', 'Jogador 2']);

let mudo = ler('mudo', false), ac, saida;
function audio() {
  if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    saida = ac.createDynamicsCompressor(); saida.connect(ac.destination);
  }
  if (ac.state === 'suspended') ac.resume();
  return ac;
}
function nota(f, quando = 0, dur = .12, tipo = 'sine', vol = .3, ate) {
  if (mudo) return;
  const c = audio(), t = c.currentTime + quando, o = c.createOscillator(), g = c.createGain();
  o.type = tipo; o.frequency.setValueAtTime(f, t);
  if (ate) o.frequency.exponentialRampToValueAtTime(ate, t + dur);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g).connect(saida); o.start(t); o.stop(t + dur + .02);
}
function sopro(quando = 0, dur = .2, de = 2000, ate = 600, vol = .25, tipo = 'bandpass') {
  if (mudo) return;
  const c = audio(), t = c.currentTime + quando, b = c.createBuffer(1, c.sampleRate * dur, c.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = b; f.type = tipo; f.frequency.setValueAtTime(de, t); f.frequency.exponentialRampToValueAtTime(ate, t + dur);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * .25); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  s.connect(f).connect(g).connect(saida); s.start(t);
}
const som = {
  tecla() { nota(230, 0, .07, 'triangle', .5, 90); sopro(0, .035, 3200, 1500, .3) },
  solta() { nota(130, 0, .06, 'triangle', .35, 260) },
  passa() { nota(1180, 0, .35, 'sine', .3); nota(1770, .05, .3, 'sine', .14) },
  acende() { sopro(0, .35, 700, 4200, .35); nota(420, .18, .2, 'triangle', .2, 840) },
  tique(n) { const u = n <= 3; nota(u ? 1050 : 720, 0, .045, 'square', u ? .16 : .08, u ? 800 : 500) },
  apaga() { nota(175, 0, .75, 'sawtooth', .35, 70); nota(185, 0, .75, 'square', .16, 74); sopro(.1, .9, 1800, 240, .4) },
  erro() { nota(170, 0, .1, 'square', .14); nota(140, .11, .14, 'square', .14) },
  carta() { sopro(0, .22, 900, 3600, .3); nota(300, .3, .05, 'triangle', .35, 160) },
  nuvem() { sopro(0, .85, 280, 1300, .4, 'lowpass'); sopro(.1, .7, 700, 380, .15) },
  estalo(alto) { nota(alto ? 1500 : 1150, 0, .022, 'square', .13, 600); sopro(0, .018, 4200, 2200, .22) },
  degrau(n) { nota(330 * 2 ** (Math.min(n, 14) / 12 * 2), 0, .18, 'triangle', .35); nota(660 * 2 ** (Math.min(n, 14) / 12 * 2), .06, .16, 'sine', .15) },
  acerto() { nota(784, 0, .12, 'triangle', .35); nota(1175, .09, .28, 'triangle', .32) },
  pula() { nota(500, 0, .16, 'triangle', .28, 250) },
  risco() { sopro(0, .06, 2600, 1800, .12) },
  passo(a) { nota(260 + a * 3.2, 0, .03, 'triangle', .22) },
  pontos(p) { p ? [523, 659, 784, 1047].slice(0, p).forEach((f, i) => nota(f, i * .13, .4, 'triangle', .3)) : (nota(300, 0, .25, 'triangle', .3, 230), nota(220, .24, .45, 'triangle', .3, 150)) },
  vitoria() { [392, 523, 659, 784, 659, 784, 1047].forEach((f, i) => { nota(f, i * .12, .32, 'triangle', .32); nota(f / 2, i * .12, .3, 'sine', .2) }); sopro(.72, .7, 5000, 2500, .12, 'highpass') }
};
function pintaSom() {
  document.querySelectorAll('.som').forEach(b => {
    b.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="${mudo ? 'M16 9l6 6M22 9l-6 6' : 'M16 8.5q3 3.5 0 7M18.5 6q5.5 6 0 12'}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
    b.setAttribute('aria-label', mudo ? 'Ligar o som' : 'Desligar o som');
  });
}
document.addEventListener('click', e => { if (e.target.closest('.som')) { mudo = !mudo; gravar('mudo', mudo); pintaSom(); som.passa() } });

function aviso(titulo, html, botoes) {
  $('av-t').textContent = titulo; $('av-x').innerHTML = html; $('av-b').replaceChildren();
  botoes.forEach(([txt, fn], i) => {
    const b = document.createElement('button'); b.className = i ? 'b claro' : 'b'; b.textContent = txt;
    b.onclick = () => { $('aviso').hidden = true; fn?.() }; $('av-b').append(b);
  });
  $('aviso').hidden = false; $('av-b').firstChild.focus({ preventScroll: true });
}
function festa() {
  som.vitoria(); vibra([80, 60, 80, 60, 200]);
  for (let i = 0; i < 60; i++) {
    const c = document.createElement('i'); c.className = 'conf';
    c.style.cssText = `left:${Math.random() * 100}%;background:${['#ffc928', '#e8467c', '#3aa5ec', '#fff3d6'][i % 4]};animation-delay:${Math.random() * .9}s`;
    document.body.append(c); setTimeout(() => c.remove(), 3700);
  }
}
function opcoes(id, valor, muda) {
  const pinta = v => [...$(id).children].forEach(b => { b.classList.toggle('on', b.dataset.v === String(v)); b.setAttribute('aria-pressed', b.dataset.v === String(v)) });
  $(id).onclick = e => { const v = e.target.dataset.v; if (v) { pinta(v); som.tecla(); muda(v) } };
  pinta(valor); muda(valor);
}
// Toque imediato no dedo, mantendo o teclado
function toque(el, fn) {
  el.addEventListener('pointerdown', e => { if (e.button) return; fn(e) });
  el.addEventListener('click', e => { if (!e.detail) fn(e) });
}
let trava;
async function telaAcesa() { try { trava = await navigator.wakeLock.request('screen') } catch {} }
document.addEventListener('visibilitychange', () => { if (!document.hidden && trava) telaAcesa() });

function rota() {
  const h = location.hash.slice(1), t = [...document.querySelectorAll('.tela')].some(x => x.id === h) ? h : 'inicio';
  document.querySelectorAll('.tela').forEach(s => s.hidden = s.id !== t);
  $('aviso').hidden = true;
  document.dispatchEvent(new CustomEvent('tela', { detail: t }));
}
// Cortina colorida entre as telas
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const CORES = { ceu: '#ffc928', letras: '#34111f' };
let trocando;
function troca() {
  if (calmo) return rota();
  trocando?.cancel(); const c = $('cortina'), e = 'cubic-bezier(.7,0,.25,1)';
  c.style.setProperty('--cor', CORES[location.hash.slice(1)] || '#fff3d6');
  sopro(0, .45, 500, 2600, .14);
  trocando = c.animate([{ transform: 'translateY(115%)' }, { transform: 'none' }], { duration: 340, easing: e, fill: 'forwards' });
  const sobe = trocando;
  sobe.onfinish = () => { rota(); sobe.cancel(); trocando = c.animate([{ transform: 'none' }, { transform: 'translateY(-115%)' }], { duration: 420, easing: e }) };
}
// Estouro de confetes curtos a partir de um elemento
function estouro(el, cores = ['#ffc928', '#fff3d6']) {
  if (calmo) return;
  const r = el.getBoundingClientRect();
  for (let i = 0; i < 9; i++) {
    const p = document.createElement('i'), a = i / 9 * 6.28, d = 34 + Math.random() * 30;
    p.style.cssText = `position:fixed;z-index:7;pointer-events:none;left:${r.x + r.width / 2 - 5}px;top:${r.y + r.height / 2 - 5}px;width:10px;height:10px;border-radius:${i % 2 ? 50 : 20}%;background:${cores[i % cores.length]}`;
    document.body.append(p);
    p.animate([{ transform: 'none' }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) rotate(200deg) scale(0)` }], { duration: 480, easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => p.remove();
  }
}
const fala = (id, t) => { $(id).textContent = t; reinicia($(id), 'nova') };
addEventListener('hashchange', troca);
addEventListener('DOMContentLoaded', () => { pintaSom(); rota() });

// Sorteio: a luz corre pelas faixas e escolhe um jogo
$('sorteia').onclick = () => {
  const f = [...document.querySelectorAll('.faixa')].filter(x => !x.hidden), alvo = f.length + (Math.random() * f.length | 0); let i = 0;
  $('sorteia').disabled = true;
  (function passo() {
    f.forEach((x, k) => x.classList.toggle('sorte', k === i % f.length)); som.estalo(i === alvo); vibra(8);
    f[i % f.length].scrollIntoView({ block: 'center' });
    if (i === alvo) { som.acerto(); return setTimeout(() => { f[i % f.length].classList.remove('sorte'); $('sorteia').disabled = false; if (!$('inicio').hidden) location.hash = f[i % f.length].getAttribute('href') }, 800) }
    i++; setTimeout(passo, 55 + (i / alvo) ** 3 * 260);
  })();
};

// Tela cheia: liga e desliga no botão, e continua ao trocar de jogo
{
  const d = document, r = d.documentElement, botoes = () => d.querySelectorAll('.cheia');
  const pode = !!(d.fullscreenEnabled || d.webkitFullscreenEnabled) && !!(r.requestFullscreen || r.webkitRequestFullscreen);
  const ligada = () => !!(d.fullscreenElement || d.webkitFullscreenElement);
  const app = () => matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches && !ligada() || navigator.standalone;
  const pinta = () => botoes().forEach(b => {
    // sem suporte (iPhone), o botão fica só na capa e explica como instalar
    b.hidden = app() && !pode || !pode && !b.closest('.capa');
    b.setAttribute('aria-label', ligada() ? 'Sair da tela cheia' : 'Tela cheia');
    b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ligada() ? 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5' : 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'}"/></svg>`;
  });
  const ajuda = () => aviso('Tela cheia', '<p>Este navegador não abre sites em tela cheia. No menu dele, escolha <b>Adicionar à Tela de Início</b> e abra o jogo pelo ícone.</p>', [['Entendi']]);
  d.addEventListener('click', async e => {
    if (!e.target.closest('.cheia')) return;
    som.tecla(); if (!pode) return ajuda();
    try {
      if (ligada()) await (d.exitFullscreen || d.webkitExitFullscreen).call(d);
      else await (r.requestFullscreen || r.webkitRequestFullscreen).call(r, { navigationUI: 'hide' });
    } catch { ajuda() }
  });
  for (const t of ['fullscreenchange', 'webkitfullscreenchange']) d.addEventListener(t, pinta);
  d.addEventListener('DOMContentLoaded', pinta);
}

// Filtros da capa: tipo de jogo e número de pessoas
let tipo = '', somos = 0;
function filtra() {
  let n = 0;
  document.querySelectorAll('.faixa').forEach(f => { f.hidden = !!tipo && f.dataset.g !== tipo || !!somos && (somos < +f.dataset.min || somos > +f.dataset.max); if (!f.hidden) n++ });
  document.querySelectorAll('#filtros button').forEach(b => { const v = b.dataset.g === tipo; b.classList.toggle('on', v); b.setAttribute('aria-pressed', v) });
  document.querySelectorAll('#gente button').forEach(b => { const v = +b.dataset.n === somos; b.classList.toggle('on', v); b.setAttribute('aria-pressed', v) });
  $('vazio').hidden = n > 0; $('sorteia').disabled = !n;
}
$('filtros').onclick = e => { const g = e.target.dataset.g; if (g === undefined) return; som.tecla(); tipo = g; filtra() };
$('gente').onclick = e => { const n = +e.target.dataset.n; if (!n) return; som.tecla(); somos = somos === n ? 0 : n; if (somos) { gente = somos; gravar('qtd', somos) } filtra() };
addEventListener('DOMContentLoaded', filtra);
