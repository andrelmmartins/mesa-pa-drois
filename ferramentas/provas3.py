# Documentos dos casos médios (arraia, balsa, circo). Saem em ferramentas/papeis-orig/<nome>.webp,
# sobre fundo marrom, e o papeis.py fotografa cada um sobre a mesa.
# uso: python3 ferramentas/provas3.py pasta-das-texturas pasta-do-node_modules
import sys, os, numpy as np, cv2
from playwright.sync_api import sync_playwright
TX, NM = sys.argv[1:3]; W, H = 960, 720; OUT = 'ferramentas/papeis-orig'
fonte = lambda n, p, w=400: f"@font-face{{font-family:'{n}';font-weight:{w};src:url('file://{os.path.abspath(NM)}/@fontsource/{p}/files/{p}-latin-{w}-normal.woff2')}}"
CSS = ''.join([fonte('maq', 'special-elite'), fonte('mao', 'caveat'), fonte('mao', 'caveat', 700), fonte('jor', 'old-standard-tt'), fonte('jor', 'old-standard-tt', 700), fonte('rec', 'courier-prime'), fonte('rec', 'courier-prime', 700), fonte('fig', 'figtree', 600)]) + f'''
*{{box-sizing:border-box;margin:0}}body{{width:{W}px;height:{H}px;overflow:hidden;position:relative;font-family:maq;color:#2a2320;background:#3a2b20}}
.p{{position:absolute;background:#f4eedd;padding:34px 40px}}.p:after{{content:'';position:absolute;inset:0;pointer-events:none;mix-blend-mode:multiply;background:url(file://{TX}/papel.png) center/cover}}
.am:after{{background-image:url(file://{TX}/amassado1.png)}}
.l{{display:flex;justify-content:space-between;gap:16px}}.mao{{font-family:mao;font-weight:700;color:#23324f}}
hr{{border:0;border-top:2px dashed #6668;margin:12px 0}}table{{border-collapse:collapse;width:100%}}td{{padding:5px 8px;border-bottom:1px solid #8886}}
'''
P = {}
P['arraia-programa'] = f'''<div class="p" style="left:150px;top:20px;width:660px;height:680px;background:#fff5d8;padding:30px 40px">
<div style="height:34px;background:repeating-linear-gradient(90deg,#d6362e 0 40px,#f0b323 40px 80px,#2d7d3a 80px 120px,#2a5fa8 120px 160px);clip-path:polygon(0 0,100% 0,100% 40%,97% 100%,94% 40%,91% 100%,88% 40%,85% 100%,82% 40%,79% 100%,76% 40%,73% 100%,70% 40%,67% 100%,64% 40%,61% 100%,58% 40%,55% 100%,52% 40%,49% 100%,46% 40%,43% 100%,40% 40%,37% 100%,34% 40%,31% 100%,28% 40%,25% 100%,22% 40%,19% 100%,16% 40%,13% 100%,10% 40%,7% 100%,4% 40%,1% 100%,0 40%)"></div>
<h1 style="font:700 64px/1 jor;text-align:center;margin:18px 0 4px;color:#a3241d">Arraiá do São Bento</h1>
<p style="text-align:center;font:600 24px fig">Sábado, 20 de junho, a partir das 18h</p>
<table style="font:600 26px/1.3 fig;margin-top:24px">
<tr><td>18h00</td><td>Abertura das barracas</td></tr><tr><td>19h00</td><td>Rádio São Bento ao vivo com DJ Kauan</td></tr>
<tr style="background:#ffe36a"><td>19h30</td><td>Trio Fábio Leal, no palco, até 21h sem pausa</td></tr>
<tr><td>20h00</td><td>Bingo com Dona Celeste, até 20h30</td></tr><tr><td>20h30</td><td>Quadrilha e casamento matuto</td></tr><tr><td>21h30</td><td>Fogueira e quentão</td></tr></table>
<p style="font:600 22px fig;margin-top:26px;text-align:center">Fichas nas barracas da associação de pais</p></div>'''
P['arraia-fichas'] = f'''<div class="p" style="left:120px;top:24px;width:720px;height:670px;background:#f7f3e6;background-image:repeating-linear-gradient(transparent 0 46px,#9bb6d8 46px 48px);padding:40px 56px 30px 90px">
<div style="position:absolute;left:66px;top:0;bottom:0;border-left:2px solid #d77"></div>
<p class="mao" style="font-size:46px;line-height:48px">Fichas x caixa, arraiá 2025</p>
<div class="mao" style="font-size:36px;line-height:48px;margin-top:12px">
<div class="l"><span>Comida, 2.900 fichas</span><span>R$ 14.500</span></div><div class="l"><span>Bebida, 2.300 fichas</span><span>R$ 11.500</span></div>
<div class="l"><span>Pescaria, 1.000 fichas</span><span>R$ 5.000</span></div><div class="l" style="border-top:3px solid #23324f"><span>Vendido</span><span>R$ 31.000</span></div>
<div class="l"><span>Entrou no caixa</span><span>R$ 22.000</span></div>
<div class="l" style="color:#b0182c"><span>Faltando</span><span><u>R$ 9.000</u> !!</span></div>
<p style="color:#b0182c;transform:rotate(-3deg);margin-top:8px">contar de novo, mostrar a Celeste</p></div></div>'''
P['balsa-nota'] = f'''<div class="p am rec" style="left:250px;top:14px;width:460px;height:690px;background:#fbf8ee;padding:40px 36px;font:400 22px/1.45 rec">
<h1 style="font:700 30px rec;text-align:center">Casa do Pescador</h1><p style="text-align:center">Material de pesca e náutica</p><p style="text-align:center">CNPJ 12.884.309/0001-40</p><hr>
<p>Nota fiscal 004417</p><p>12/08 10:31</p><hr>
<div class="l"><span>40 manzuá lagosta</span><span>3.200,00</span></div><div class="l"><span>200 m corda azul 8mm</span><span>460,00</span></div><div class="l"><span>Bóia sinaliz. 10un</span><span>150,00</span></div><hr>
<div class="l" style="font-weight:700;font-size:28px"><span>Total</span><span>3.810,00</span></div><p>Pix</p><hr>
<p>Cliente: JUREMA DIAS</p><p>Peixaria Rocha</p><p style="text-align:center;margin-top:14px">Boa pescaria!</p></div>'''
P['circo-cartaz'] = f'''<div class="p" style="left:170px;top:10px;width:620px;height:700px;background:#f6e7c4;padding:0">
<div style="position:absolute;inset:18px;border:6px double #8e1c1c"></div>
<div style="background:#8e1c1c;color:#f9d65c;text-align:center;padding:40px 20px 24px;clip-path:polygon(0 0,100% 0,100% 85%,50% 100%,0 85%)"><p style="font:700 30px jor;letter-spacing:4px">CIRCO</p><h1 style="font:700 68px/1 jor">Estrela do Sertão</h1><p style="font:600 24px fig;margin-top:10px;color:#fff">Estreia na praça de Taperoá</p></div>
<div style="text-align:center;font:600 26px/1.55 fig;margin-top:26px;color:#3a1a12"><p>Sexta, 11 de setembro, 20h</p><p>20h00 · Tião Pipoca e seus bichos</p><p>20h50 · Intervalo, pipoca e foto</p>
<p style="font:700 40px/1.1 jor;color:#8e1c1c;margin:18px 30px">Falcão e Kátia<br>o salto triplo</p><p>Apresentação: Marlon Brito</p></div></div>'''
P['circo-testamento'] = f'''<div class="p" style="left:110px;top:16px;width:740px;height:690px;background:#efe7cf;padding:44px 56px">
<p style="text-align:center;font:700 30px jor">Cartório do 1º Ofício de Taperoá</p><p style="text-align:center;font:400 20px jor">Livro 88, folha 41</p>
<h2 style="text-align:center;font:700 38px jor;margin:22px 0">Testamento público</h2>
<p style="font:400 24px/1.6 jor;text-align:justify">Aos sete dias de setembro, compareceu Josefa "Zefinha" Brito, em pleno juízo, e declarou que deixa o Circo Estrela do Sertão, sua lona, seus seis trailers e o caminhão ao neto <b>Leandro Brito</b>. Ao neto <b>Marlon Brito</b> deixa, como lembrança, o primeiro microfone do avô.</p>
<div class="l" style="margin-top:46px;align-items:flex-end"><div style="text-align:center;width:300px"><p class="mao" style="font-size:44px;color:#1d2a52">Josefa Brito</p><p style="border-top:1px solid #333;font:400 18px jor">Testadora</p></div>
<div style="width:150px;height:150px;border-radius:50%;border:4px solid #8e1c1c88;color:#8e1c1c99;font:700 18px fig;display:grid;place-items:center;text-align:center;transform:rotate(-12deg)">CARTÓRIO<br>1º OFÍCIO<br>07/09</div></div></div>'''
r = np.random.default_rng(3)
with sync_playwright() as pw:
    b = pw.chromium.launch(); g = b.new_page(viewport={'width': W, 'height': H}); os.makedirs(OUT, exist_ok=True)
    for k, h in P.items():
        open('/tmp/_p3.html', 'w').write(f'<!doctype html><meta charset=utf8><style>{CSS}</style><body>{h}</body>')
        g.goto('file:///tmp/_p3.html'); g.evaluate('document.fonts.ready'); g.wait_for_timeout(80)
        im = cv2.imdecode(np.frombuffer(g.screenshot(), np.uint8), 1).astype(np.float32) + r.normal(size=(H, W, 1)) * 3
        cv2.imwrite(f'{OUT}/{k}.webp', np.clip(im, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 90])
    b.close()
