// Jogos de grupo, segunda leva: Causos do Além, Noite do Lobisomem, Apelido Trocado, Telefone Rabiscado e Adedonha
(() => {
  'use strict';
  const viva = (T, ms, fn) => setTimeout(() => { if (!T.mesa.hidden) fn() }, ms);

  // ---------- Causos do Além
  (() => {
    let pts, quemConta, causo, perg; const tira = baralho(CAUSOS);
    const FANT = '<svg id="u-fant" viewBox="0 0 120 130" aria-hidden="true"><g class="u-corpo"><path d="M14 126V58Q14 10 60 10T106 58V126L91 112 76 126 60 112 44 126 29 112z" fill="#fff3d6"/><g class="u-cara" fill="#34111f"><circle cx="44" cy="56" r="8"/><circle cx="76" cy="56" r="8"/><path d="M48 76q12 12 24 0" fill="none" stroke="#34111f" stroke-width="5" stroke-linecap="round"/></g><circle cx="32" cy="70" r="6" fill="#ff8fab"/><circle cx="88" cy="70" r="6" fill="#ff8fab"/></g></svg>';
    const T = telaJogo({
      id: 'causos', nome: 'Causos do Além', cor: '#8fa3e8',
      regras: ['Uma pessoa conta o causo em voz alta. Só ela lê o que aconteceu de verdade.', 'As outras fazem perguntas que se respondem com sim ou não.', 'Quem conta toca na resposta: sim, não ou tanto faz.', 'Quando alguém matar a charada, toquem em Descobriram.', 'Quem descobre ganha 2 pontos. Se foram mais de 15 perguntas, quem contou ganha 1.', 'Depois a vez de contar passa adiante. Todo causo tem explicação, sem fantasma de verdade.'],
      prep: '<h2>Parece coisa do outro mundo</h2><div class="turma"></div><p class="dica">Uma pessoa conta um caso esquisito. A turma pergunta até descobrir o que houve.</p><button class="b ir">Começar</button>',
      mesa: '<div class="lista"></div><p id="u-causo"></p><button class="segredo mini"></button><div class="u-palco">' + FANT + '<output id="u-n">0</output></div><div class="bots u-sn"></div><div class="bots"></div>'
    });
    const G = turma(T.prep, 2, 8), lista = T.q('.lista'), sn = T.q('.u-sn'); let ultimo;
    T.prep.querySelector('.ir').onclick = () => { pts = Array(G.n).fill(0); quemConta = 0; ultimo = G.n; T.abre(); vez() };
    const pinta = () => rostos(lista, G.n, i => ({ vez: i === quemConta, txt: pts[i] }));
    function vez() {
      perg = 0; causo = tira(); pinta(); $('u-causo').textContent = ''; $('u-n').textContent = ''; T.mesa.querySelectorAll('.bots').forEach(b => b.replaceChildren()); T.q('.segredo').hidden = true;
      passe(quemConta, 'Leia o causo em voz alta. Depois segure o cartão e veja a verdade, só você.', () => {
        $('u-causo').textContent = causo[0]; reinicia($('u-causo'), 'nova'); som.nuvem(); T.q('.segredo').hidden = false; segredo(T.q('.segredo'), 'O que aconteceu', causo[1]);
        const b = (x, c, s) => { const e = document.createElement('button'); e.className = 'b ' + c; e.textContent = x; e.onclick = () => { perg++; $('u-n').textContent = plural(perg, 'pergunta', 'perguntas'); reinicia($('u-fant'), s); s === 'sim' ? som.acerto() : s === 'nao' ? som.erro() : som.pula(); vibra(15) }; return e };
        sn.replaceChildren(b('Sim', 'u-s', 'sim'), b('Não', 'u-x', 'nao'), b('Tanto faz', 'claro', 'faz')); bots([['Contar a verdade', () => fim(-1), 'claro'], ['Descobriram!', quemFoi]]);
      });
    }
    const bots = l => { const d = T.mesa.querySelectorAll('.bots')[1]; d.replaceChildren(...l.map(([x, f, c]) => { const e = document.createElement('button'); e.className = 'b ' + (c || ''); e.textContent = x; e.onclick = f; return e })) };
    function quemFoi() { aviso('Quem descobriu?', '<div class="esq"></div>', [['Voltar']]); rostos($('av-x').firstChild, G.n, i => ({ some: i === quemConta }), i => { $('aviso').hidden = true; fim(i) }) }
    function fim(i) {
      if (i >= 0) { pts[i] += 2; som.pontos(4); if (perg > 15) pts[quemConta]++ } else som.nuvem(); pinta(); const acaba = quemConta + 1 >= ultimo;
      aviso(i >= 0 ? `${quem(i)} matou a charada!` : 'A verdade é esta', `<p>${esc(causo[1])}</p>`, [[acaba ? 'Ver o placar' : 'Próximo causo', () => { if (!acaba) { quemConta++; return vez() } podio(T, pts, p => plural(p, 'ponto', 'pontos'), () => { pts.fill(0); quemConta = 0; vez() }) }]]);
    }
  })();

  // ---------- Noite do Lobisomem
  (() => {
    const NOME = { lobo: 'Lobisomem', benze: 'Benzedeira', vidente: 'Vidente', gente: 'Morador' };
    const FAZ = { lobo: 'Escolha quem vai virar jantar.', benze: 'Escolha quem você protege esta noite.', vidente: 'Escolha alguém para descobrir se é lobisomem.', gente: 'Toque em quem você mais desconfia. Serve só para disfarçar.' };
    let papel, vivos, noite, alvo, salvo, antes, ult, dica;
    const T = telaJogo({
      id: 'lobisomem', nome: 'Noite do Lobisomem', cor: '#7f8fd6', aoSair: () => { Relogio.atual?.para(); T?.mesa.classList.remove('noite') },
      regras: ['Cada pessoa vê o próprio papel em segredo.', 'De noite, o aparelho passa por todo mundo, e cada um toca em alguém. Assim ninguém sabe quem fez o quê.', 'O lobisomem escolhe uma vítima. A benzedeira protege uma pessoa, sem repetir a mesma na noite seguinte. A vidente descobre se alguém é lobisomem.', 'De dia, a vila conversa e manda alguém embora. A pessoa mostra o papel.', 'A vila vence quando não sobrar lobisomem. Os lobisomens vencem quando forem metade da vila.', 'Com 7 ou 8 pessoas, são dois lobisomens. Quem saiu do jogo não dá palpite!'],
      prep: '<h2>Um de vocês uiva à noite</h2><div class="turma"></div><p class="dica" id="lb-txt"></p><button class="b ir">Começar</button>',
      mesa: '<div class="lista"></div><div class="palco"></div><div class="barra" hidden></div><p class="fala" aria-live="polite"></p><div class="bots"></div>'
    });
    const G = turma(T.prep, 5, 8, n => { $('lb-txt').textContent = `Nesta vila: ${n > 6 ? '2 lobisomens' : '1 lobisomem'}, 1 benzedeira, 1 vidente e ${n - (n > 6 ? 4 : 3)} moradores.` });
    const lista = T.q('.lista'), palco = T.q('.palco'), barra = T.q('.barra');
    const LUA = '<svg class="lb-lua" viewBox="0 0 200 150" aria-hidden="true"><circle cx="100" cy="70" r="58" fill="#ffc928"/><circle cx="80" cy="52" r="10" fill="#e8ae12"/><circle cx="124" cy="86" r="14" fill="#e8ae12"/><path d="M42 150q-6-34 22-46l-6-26 22 16q12-12 28-10l26-28 2 34q18 16 6 38l-10 22z" fill="#1a0f2e"/><path d="M116 92l12 4-12 6z" fill="#ffc928"/></svg>';
    const pinta = (vez, txt) => rostos(lista, G.n, i => ({ vez: i === vez, fora: !vivos[i], txt: vivos[i] ? txt?.(i) : NOME[papel[i]] }));
    const cena = (t, p, pic = '') => { palco.innerHTML = `<div class="destaque">${pic}<b>${t}</b><p>${p}</p></div>` };
    T.prep.querySelector('.ir').onclick = () => { T.abre(); comeca() };
    function comeca() {
      const p = ['benze', 'vidente', 'lobo']; if (G.n > 6) p.push('lobo'); while (p.length < G.n) p.push('gente'); papel = embaralha(p); vivos = Array(G.n).fill(true); noite = 0; antes = -1; ult = ''; entrega(0);
    }
    function entrega(i) {
      pinta(i, k => k < i ? 'viu' : ''); palco.innerHTML = ''; T.fala(''); T.botoes(); barra.hidden = true; if (i >= G.n) return anoitece();
      passe(i, 'Veja o seu papel sem ninguém olhar.', () => {
        palco.innerHTML = '<button class="segredo"></button>'; const c = palco.firstChild, par = papel[i] === 'lobo' ? papel.map((x, k) => x === 'lobo' && k !== i ? quem(k) : '').filter(Boolean) : []; let viu = false;
        segredo(c, quem(i), NOME[papel[i]] + (par.length ? ` com ${par[0]}` : '')); reinicia(c, 'vira'); som.carta(); c.addEventListener('pointerdown', () => { viu = true }); c.addEventListener('keydown', () => { viu = true });
        T.fala('Segure para ver e passe adiante.'); T.botoes(['Já vi', () => viu ? entrega(i + 1) : (som.erro(), reinicia(c, 'erro'))]);
      });
    }
    function anoitece() {
      noite++; alvo = []; salvo = -1; dica = null; T.mesa.classList.add('noite'); pinta(); uivo(); cena(`Noite ${noite}`, 'Fechem os olhos. O aparelho vai passar por todo mundo que ficou.', LUA); T.fala(''); T.botoes(['Começar a noite', () => acorda(0)]);
    }
    const uivo = () => { [[330, 0], [495, .25], [440, .9]].forEach(([f, t]) => nota(f, t, .9, 'sine', .22, f * 1.12)) };
    function acorda(i) {
      while (i < G.n && !vivos[i]) i++; if (i >= G.n) return amanhece(); palco.innerHTML = ''; T.botoes(); T.fala(''); pinta(i);
      passe(i, 'Só você abre os olhos agora.', () => {
        const p = papel[i], g = document.createElement('div'); palco.replaceChildren(g); g.className = 'lb-esc'; T.fala(FAZ[p]); let feito = false;
        rostos(g, G.n, k => ({ fora: !vivos[k], some: k === i && p !== 'benze' || p === 'lobo' && papel[k] === 'lobo' || p === 'benze' && k === antes }), (k, b) => {
          if (feito) return; feito = true; som.tecla(); vibra(15); b.classList.add('sel');
          if (p === 'lobo') alvo.push(k); if (p === 'benze') salvo = k; T.fala(p === 'vidente' ? `${quem(k)} ${papel[k] === 'lobo' ? 'é lobisomem!' : 'não é lobisomem.'}` : p === 'gente' ? 'Pronto. Volte a dormir.' : p === 'lobo' ? `${quem(k)} está na mira.` : `${quem(k)} está sob proteção.`);
          T.botoes(['Voltar a dormir', () => acorda(i + 1)]);
        });
      });
    }
    function amanhece() {
      antes = salvo; const a = alvo.length ? alvo[Math.random() * alvo.length | 0] : -1, morre = a >= 0 && a !== salvo; T.mesa.classList.remove('noite'); if (morre) vivos[a] = false; som.acende(); pinta();
      cena(morre ? `${esc(quem(a))} não acordou` : 'Todo mundo acordou', morre ? `Era ${NOME[papel[a]].toLowerCase()}.` : 'A reza foi forte, ou o bicho errou a porta.', morre ? avatar(a, 'dorme') : avatar(vivos.indexOf(true)));
      T.fala(''); if (!acabou()) T.botoes(['Conversar na praça', praca]);
    }
    function praca() {
      let sel = null; cena('Quem uiva?', 'Conversem. No fim, toquem em quem a maioria escolheu.'); barra.hidden = false; barra.style.setProperty('--t', 1);
      const p = () => { rostos(lista, G.n, k => ({ fora: !vivos[k], sel: k === sel, txt: vivos[k] ? undefined : NOME[papel[k]] }), k => { sel = k; som.tecla(); p() }); T.botoes(['Ninguém sai hoje', () => { limpa(); anoitece() }, 'claro'], ['Mandar embora', () => { limpa(); expulsa(sel) }]); T.q('.bots').lastChild.disabled = sel === null };
      const limpa = () => { Relogio.atual?.para(); barra.hidden = true }; T.fala('Dois minutos de conversa.'); p(); new Relogio(120, barra, () => T.fala('Acabou a conversa. Votem!'));
    }
    function expulsa(i) {
      vivos[i] = false; pinta(); T.botoes(); T.fala(''); palco.innerHTML = `<div class="destaque suspense">${avatar(i, 'susto')}<b>${esc(quem(i))} era...</b></div>`; som.nuvem();
      viva(T, 1500, () => { const l = papel[i] === 'lobo'; l ? (som.pontos(4), uivo()) : som.pontos(0); vibra(60); cena(`${NOME[papel[i]]}!`, l ? 'A vila acertou.' : 'A vila errou feio.', avatar(i, l ? 'susto' : 'triste')); estouro(palco, l ? ['#fff', '#3dab6e'] : ['#34111f']); if (!acabou()) T.botoes(['Anoitecer', anoitece]) });
    }
    function acabou() {
      const l = vivos.filter((v, i) => v && papel[i] === 'lobo').length, o = vivos.filter((v, i) => v && papel[i] !== 'lobo').length; if (l && l < o) return false;
      T.botoes(); viva(T, 1700, () => { l ? uivo() : festa(); som.vitoria(); aviso(l ? 'O lobisomem venceu!' : 'A vila venceu!', `<ul class="podio">${papel.map((p, i) => `<li class="${(p === 'lobo') === !!l ? 'um' : ''}">${avatar(i, vivos[i] ? 'feliz' : 'dorme')}<span>${esc(quem(i))}</span><b>${NOME[p]}</b></li>`).join('')}</ul>`, [['Jogar de novo', comeca], ['Mudar o jogo', () => T.fecha()]]) }); return true;
    }
  })();

  // ---------- Apelido Trocado
  (() => {
    const FIG = {
      cacto: '<path d="M42 92V20q8-14 16 0V92z" fill="#2f8f5b"/><path d="M42 62H26q-8 0-8-8V38M58 52h16q8 0 8-8V32" fill="none" stroke="#2f8f5b" stroke-width="12" stroke-linecap="round"/>',
      sol: '<g stroke="#ff9310" stroke-width="8" stroke-linecap="round"><path d="M50 6v10M50 84v10M6 50h10M84 50h10M19 19l7 7M74 74l7 7M81 19l-7 7M26 74l-7 7"/></g><circle cx="50" cy="50" r="24" fill="#ffc928"/>',
      peixe: '<path d="M8 50Q34 16 66 50l24-22v44L66 50Q34 84 8 50z" fill="#2b7fd0"/><circle cx="28" cy="46" r="5" fill="#fff"/>',
      melancia: '<path d="M8 34h84Q88 84 50 84T8 34z" fill="#2f8f5b"/><path d="M18 34h64Q78 72 50 72T18 34z" fill="#e5484d"/><path d="M36 46v8M50 50v8M64 46v8" stroke="#34111f" stroke-width="5" stroke-linecap="round"/>',
      chapeu: '<path d="M4 66q46 22 92 0-14-6-22-8Q70 24 50 32 30 24 26 58 14 60 4 66z" fill="#9c6b3f"/><path d="M27 52q23 10 46 0v10q-23 9-46 0z" fill="#34111f"/>',
      balao: '<path d="M50 6L90 50 50 80 10 50z" fill="#b99cff"/><path d="M50 6L66 50 50 80 34 50z" fill="#8a5be8"/><path d="M40 84h20v10H40z" fill="#ffc928"/>',
      cafe: '<path d="M16 36h54v30q0 22-27 22T16 66z" fill="#34111f"/><path d="M70 44h10q10 0 10 11T70 68" fill="none" stroke="#34111f" stroke-width="8"/><path d="M32 26q-6-8 0-16M50 26q-6-8 0-16" fill="none" stroke="#c48748" stroke-width="6" stroke-linecap="round"/>',
      estrela: '<path d="M50 6l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 38l31-4z" fill="#ff6b8b"/>'
    };
    let apel, topo, pilha, pts, vezDe, monte, duelo, trocas; const META = 5, tira = baralho(APELIDOS);
    const T = telaJogo({
      id: 'apelido', nome: 'Apelido Trocado', cor: '#ffb27a',
      regras: ['Cada pessoa ganha um apelido. Decorem o de todo mundo.', 'Toquem no monte para virar cartas, uma para cada pessoa, na ordem.', 'Quando duas pessoas estiverem com o mesmo desenho, começa o duelo: cada uma grita o <b>apelido da outra</b>.', 'A turma toca em quem falou certo primeiro. Vale 1 ponto.', 'Quando sair a carta Troca, os apelidos mudam de dono!', `Quem fizer ${META} pontos primeiro vence.`],
      prep: '<h2>Como é mesmo o seu nome?</h2><div class="turma"></div><p class="dica">Desenhos iguais viram duelo. Ganha quem gritar primeiro o apelido do outro.</p><button class="b ir">Começar</button>',
      mesa: '<div id="ap-mesa"></div><p class="fala" aria-live="polite"></p><div class="bots"></div>'
    });
    const G = turma(T.prep, 3, 8), mesa = $('ap-mesa');
    T.prep.querySelector('.ir').onclick = () => { T.abre(); comeca() };
    const cheio = () => embaralha([...Object.keys(FIG).flatMap(f => Array(5).fill(f)), 'troca', 'troca', 'troca']);
    function comeca() { apel = Array.from({ length: G.n }, tira); pts = Array(G.n).fill(0); topo = Array(G.n).fill(''); vezDe = 0; monte = cheio(); mostra('Decorem os apelidos', () => { pinta(); botao() }) }
    function mostra(t, fn) { aviso(t, `<ul class="podio">${apel.map((a, i) => `<li>${avatar(i)}<span>${esc(quem(i))}</span><b>${a}</b></li>`).join('')}</ul>`, [['Já decoramos', fn]]) }
    function pinta(novo = -1) {
      mesa.style.setProperty('--q', G.n > 4 ? 3 : 2); mesa.className = G.n > 6 ? 'cheia8' : '';
      mesa.innerHTML = topo.map((f, i) => `<div class="ap-lugar${duelo?.includes(i) ? ' duela' : ''}${i === vezDe && !duelo ? ' vez' : ''}" style="--c:${CORES8[i]}"><div class="ap-carta${i === novo ? ' vira' : ''}${f ? '' : ' vazia'}">${f ? `<svg viewBox="0 0 100 100" aria-label="${f}">${FIG[f]}</svg>` : ''}</div><span>${avatar(i)}<b>${esc(quem(i))}</b><i>${pts[i]}</i></span></div>`).join('');
    }
    function botao() { duelo = null; T.fala(''); T.botoes(['Ver apelidos', () => mostra('Os apelidos', () => {}), 'claro'], ['Virar carta', vira]) }
    function vira() {
      if (duelo) return; if (!monte.length) { monte = cheio(); topo.fill('') } const c = monte.pop();
      if (c === 'troca') { const v = apel; do apel = embaralha(v); while (apel.some((a, i) => a === v[i])); som.passa(); vibra([40, 40, 40]); return mostra('Troca! Apelidos novos', () => pinta()) }
      const i = vezDe; topo[i] = c; som.carta(); vibra(10); vezDe = (i + 1) % G.n; const j = topo.findIndex((f, k) => k !== i && f === c);
      if (j < 0) return pinta(i); duelo = [i, j]; pinta(i); som.acende(); vibra([80, 40, 80]); T.fala(`Duelo! ${quem(i)} contra ${quem(j)}`); T.botoes(...duelo.map(k => [`${quem(k)} foi primeiro`, () => ganha(k)]), ['Os dois erraram', () => { duelo.forEach(k => topo[k] = ''); duelo = null; pinta(); botao() }, 'claro']);
    }
    function ganha(k) {
      const o = duelo.find(x => x !== k); pts[k]++; som.acerto(); estouro(mesa.children[k], ['#fff', CORES8[k]]); duelo.forEach(x => topo[x] = ''); duelo = null; pinta(); T.fala(`O apelido de ${quem(o)} era ${apel[o]}.`);
      if (pts[k] >= META) { T.botoes(); return viva(T, 900, () => podio(T, pts, p => plural(p, 'ponto', 'pontos'), comeca)) } T.botoes(['Ver apelidos', () => mostra('Os apelidos', () => {}), 'claro'], ['Virar carta', vira]);
    }
  })();

  // ---------- Telefone Rabiscado
  (() => {
    let passo, ini, cadeia, tracos = [], atual = null, cor = '#34111f'; const tira = baralho(CADEIAS);
    const T = telaJogo({
      id: 'telefone', nome: 'Telefone Rabiscado', cor: '#86dcc0',
      regras: ['A primeira pessoa recebe uma cena e desenha com o dedo.', 'A próxima vê só o desenho e escreve o que entendeu.', 'A seguinte lê a frase e desenha de novo. E assim vai, até todo mundo jogar.', 'No fim, a turma assiste a tudo na ordem. Quase nunca termina como começou.', 'Não vale escrever letras no desenho nem mostrar a tela antes da hora.'],
      prep: '<h2>Desenhe, passe, adivinhe</h2><div class="turma"></div><p class="dica">Ninguém ganha nem perde. A graça é ver onde a história foi parar.</p><button class="b ir">Começar</button>',
      mesa: `<div class="lista"></div><p class="tf-txt" id="tf-t"></p><canvas id="tf-c" aria-label="Papel de desenho"></canvas><form id="tf-f" hidden><input maxlength="60" autocomplete="off" aria-label="O que você está vendo?" placeholder="O que é isso?"></form><div class="lapis" id="tf-l">${['#34111f', '#e5484d', '#ff9310', '#2f8f5b', '#2b7fd0'].map((c, i) => `<button data-c="${c}" style="--c:${c}" aria-label="Cor ${i + 1}"></button>`).join('')}<button data-a="desfaz" aria-label="Desfazer traço">↶</button><button data-a="limpa" aria-label="Limpar o papel">×</button></div><div class="bots"></div>`
    });
    const G = turma(T.prep, 3, 8), c = $('tf-c'), cx = c.getContext('2d'), lapis = $('tf-l'), campo = $('tf-f').firstChild; let pode = false;
    const linha = (t, ate = 1e9) => { const w = c.width, h = c.height; cx.strokeStyle = t.cor; cx.lineWidth = w / 62; cx.lineCap = cx.lineJoin = 'round'; cx.beginPath(); t.p.slice(0, ate).forEach(([x, y], i) => i ? cx.lineTo(x * w, y * h) : cx.moveTo(x * w, y * h)); if (t.p.length === 1) cx.lineTo(t.p[0][0] * w + .1, t.p[0][1] * h); cx.stroke() };
    const refaz = () => { cx.clearRect(0, 0, c.width, c.height); tracos.forEach(t => linha(t)) }, ajusta = () => { if (c.getBoundingClientRect().width) { medeCanvas(c); refaz() } };
    const pt = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.x) / r.width, (e.clientY - r.y) / r.height] };
    c.onpointerdown = e => { if (!pode || atual) return; c.setPointerCapture(e.pointerId); atual = { id: e.pointerId, cor, p: [pt(e)] }; tracos.push(atual); refaz(); som.risco() };
    c.onpointermove = e => { if (atual?.id !== e.pointerId) return; (e.getCoalescedEvents?.() || [e]).forEach(x => atual.p.push(pt(x))); if (atual.p.length % 9 === 0) som.risco(); refaz() };
    c.onpointerup = c.onpointercancel = e => { if (atual?.id === e.pointerId) atual = null };
    const paleta = () => lapis.querySelectorAll('[data-c]').forEach(b => b.classList.toggle('on', b.dataset.c === cor)); paleta();
    lapis.onclick = e => { const { c: k, a } = e.target.dataset; if (k) { cor = k; paleta(); som.tecla() } if (a) { a === 'limpa' ? tracos.length = 0 : tracos.pop(); atual = null; refaz(); som.solta() } };
    addEventListener('resize', () => T.mesa.hidden || ajusta()); $('tf-f').onsubmit = e => { e.preventDefault(); campo.blur(); T.q('.bots').lastChild?.click() };
    T.prep.querySelector('.ir').onclick = () => { ini = Math.random() * G.n | 0; T.abre(); comeca() };
    const de = p => (ini + p) % G.n, modo = (des, esc1) => { c.hidden = false; lapis.hidden = !des; pode = des; $('tf-f').hidden = !esc1; ajusta() };
    function comeca() { passo = 0; cadeia = [{ txt: tira() }]; vez() }
    function vez() {
      const j = de(passo); tracos = []; $('tf-t').textContent = ''; T.botoes(); modo(false, false); c.hidden = true; rostos(T.q('.lista'), G.n, i => ({ vez: i === j, txt: (i - ini + G.n) % G.n < passo ? 'fez' : '' })); if (passo >= G.n) return album();
      const desenha = passo % 2 === 0; passe(j, desenha ? 'Leia a frase e desenhe, sem mostrar.' : 'Veja o desenho e escreva o que entendeu.', () => {
        const ult = cadeia.at(-1); if (desenha) { $('tf-t').textContent = ult.txt; modo(true, false) } else { $('tf-t').textContent = 'O que está acontecendo aqui?'; tracos = ult.tr; modo(false, true); campo.value = '' }
        som.carta(); T.botoes([passo === G.n - 1 ? 'Terminar' : 'Pronto, passar', () => {
          if (desenha) { if (!tracos.length) { som.erro(); return reinicia(c, 'erro') } cadeia.push({ tr: tracos, j }) } else { const v = campo.value.trim(); if (!v) { som.erro(); reinicia(campo, 'erro'); return campo.focus() } cadeia.push({ txt: v, j }) }
          passo++; vez();
        }]);
      });
    }
    function album(k = 0) {
      const p = cadeia[k], fim = k === cadeia.length - 1; rostos(T.q('.lista'), G.n, i => ({ vez: i === p.j })); $('tf-t').textContent = p.txt ? (k ? `${quem(p.j)} leu assim: ${p.txt}` : `Começou assim: ${p.txt}`) : `${quem(p.j)} desenhou`; reinicia($('tf-t'), 'nova');
      modo(false, false); c.hidden = !p.tr; T.mesa.classList.toggle('tf-frase', !p.tr); tracos = []; if (p.tr) { ajusta(); anima(p.tr) } else if (k) som.acerto(); if (fim) { som.vitoria(); festa() }
      T.botoes(...(k ? [['Voltar', () => album(k - 1), 'claro']] : []), fim ? ['Outra rodada', () => { ini = (ini + 1) % G.n; T.mesa.classList.remove('tf-frase'); comeca() }] : ['E aí...', () => album(k + 1)]);
    }
    function anima(tr) { const tot = tr.reduce((s, t) => s + t.p.length, 0), por = Math.max(2, tot / 90); let n = 0; const f = () => { if (T.mesa.hidden || !T.mesa.isConnected || pode || !c.width) return; n += por; cx.clearRect(0, 0, c.width, c.height); let r = n; for (const t of tr) { if (r <= 0) break; linha(t, Math.ceil(r)); r -= t.p.length } if (Math.random() < .2) som.risco(); if (n < tot) requestAnimationFrame(f); else tracos = tr }; if (calmo) { tracos = tr; refaz() } else f() }
    document.addEventListener('tela', () => T.mesa.classList.remove('tf-frase'));
  })();

  // ---------- Adedonha
  (() => {
    let pts, rod, letra, temas, seg = 90; const LET = 'AAABBCCCDDEEFFGGIIJLLMMMNNOOPPPQRRSSTTUVXZ', RODADAS = 5; let saco = [];
    const T = telaJogo({
      id: 'adedonha', nome: 'Adedonha', cor: '#c5e86c', aoSair: () => Relogio.atual?.para(),
      regras: ['Peguem papel e caneta. A roleta sorteia uma letra e seis temas.', 'Cada pessoa escreve uma resposta com aquela letra para cada tema.', 'Quem terminar primeiro toca em PARE! e todo mundo larga a caneta.', 'Leiam em voz alta. Resposta única vale 10, repetida vale 5, em branco vale 0.', `São ${RODADAS} rodadas. A turma decide se a resposta vale.`],
      prep: '<h2>A de abacaxi, A de avó</h2><div class="turma"></div><p>Tempo por rodada</p><div id="ad-seg" class="opcoes"><button data-v="60">60 s</button><button data-v="90">90 s</button><button data-v="120">2 min</button></div><p class="dica">Papel e caneta para cada um. O aparelho sorteia, marca o tempo e soma.</p><button class="b ir">Começar</button>',
      mesa: '<div class="placar"></div><div class="barra"></div><div id="ad-letra"><b></b></div><ul id="ad-temas"></ul><div class="bots"></div>'
    });
    const G = turma(T.prep, 1, 8), L = $('ad-letra').firstChild, barra = T.q('.barra'); opcoesSemSom('ad-seg', 90, v => seg = +v);
    T.prep.querySelector('.ir').onclick = () => { pts = Array(G.n).fill(0); rod = 0; T.abre(); sorteia() };
    function sorteia() {
      rod++; T.placar([[`Rodada ${rod} de ${RODADAS}`]]); barra.style.setProperty('--t', 1); barra.dataset.s = seg; temas = embaralha(TEMAS).slice(0, 6); $('ad-temas').innerHTML = temas.map((t, i) => `<li style="--i:${i}">${t}</li>`).join(''); $('ad-temas').classList.remove('vale');
      if (!saco.length) saco = embaralha([...new Set(LET)]); letra = saco.pop(); T.botoes(); let n = 0; const gira = () => { if (T.mesa.hidden) return; if (n++ < 16 && !calmo) { L.textContent = LET[Math.random() * LET.length | 0]; som.tique(1); return setTimeout(gira, 45 + n * 11) } L.textContent = letra; reinicia($('ad-letra'), 'bate'); som.acende(); vibra(40); $('ad-temas').classList.add('vale'); T.botoes(['PARE!', para, 'ad-pare']); new Relogio(seg, barra, conta) }; gira();
    }
    function para() { Relogio.atual?.para(); som.estalo(); vibra([120, 50, 120]); conta() }
    function conta() {
      T.botoes(); const v = Array(G.n).fill(0); aviso(`Letra ${letra}: somem os pontos`, `<ul class="podio ad-conta">${v.map((_, i) => `<li>${avatar(i)}<span>${esc(quem(i))}</span><button data-i="${i}" data-d="-5" aria-label="Menos 5 para ${esc(quem(i))}">−</button><b>0</b><button data-i="${i}" data-d="5" aria-label="Mais 5 para ${esc(quem(i))}">+</button></li>`).join('')}</ul><p class="dica">Única vale 10, repetida vale 5. O máximo é 60.</p>`, [[rod >= RODADAS ? 'Ver o placar' : 'Próxima letra', () => {
        v.forEach((x, i) => pts[i] += x); rod >= RODADAS ? podio(T, pts, p => plural(p, 'ponto', 'pontos'), () => { pts.fill(0); rod = 0; sorteia() }) : sorteia();
      }]]);
      $('av-x').querySelector('ul').onclick = e => { const { i, d } = e.target.dataset; if (d === undefined) return; v[i] = Math.max(0, Math.min(60, v[i] + +d)); e.target.parentNode.querySelector('b').textContent = v[i]; +d > 0 ? som.tecla() : som.solta() };
    }
  })();
})();
