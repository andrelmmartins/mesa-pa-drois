# Desenha a marca da Mesa da Turma: ícone do app, favicon e a imagem de preview (OG)
import pathlib, subprocess, json
AQUI = pathlib.Path(__file__).resolve().parent.parent
LARANJA, INK, CREME, SOL, BRANCO, AREIA = '#f0651f', '#34111f', '#fff3d6', '#ffc928', '#fff', '#d9a06a'

MESA = f'''<g fill="{INK}"><circle cx="256" cy="86" r="62"/><circle cx="256" cy="426" r="62"/><circle cx="86" cy="256" r="62"/><circle cx="426" cy="256" r="62"/></g>
<circle cx="256" cy="256" r="156" fill="{INK}"/><circle cx="256" cy="256" r="138" fill="{CREME}"/>'''
CARTAS = f'''<g transform="translate(256 256)"><g transform="rotate(-16)"><rect x="-80" y="-58" width="94" height="124" rx="13" fill="{BRANCO}" stroke="{INK}" stroke-width="11"/></g>
<g transform="rotate(14)"><rect x="-14" y="-62" width="94" height="124" rx="13" fill="{SOL}" stroke="{INK}" stroke-width="11"/>
<circle cx="33" cy="-10" r="24" fill="none" stroke="{INK}" stroke-width="11"/><path d="M50 7l20 20" stroke="{INK}" stroke-width="13" stroke-linecap="round"/></g></g>'''
CARTA1 = f'''<g transform="translate(256 256) rotate(-8)"><rect x="-54" y="-74" width="108" height="148" rx="16" fill="{SOL}" stroke="{INK}" stroke-width="14"/>
<circle cx="4" cy="-14" r="30" fill="none" stroke="{INK}" stroke-width="14"/><path d="M26 8l26 26" stroke="{INK}" stroke-width="16" stroke-linecap="round"/></g>'''
svg = lambda corpo: f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">{corpo}</svg>'
fundo = f'<rect width="512" height="512" fill="{LARANJA}"/>'
(AQUI/'icon.svg').write_text(svg(fundo + MESA + CARTAS))
(AQUI/'favicon.svg').write_text(svg(fundo + MESA + CARTA1))

def png(src, dest, lado):
    html = f'<body style="margin:0;width:{lado}px;height:{lado}px">{pathlib.Path(src).read_text().replace("<svg ", f"<svg width={lado} height={lado} ")}</body>'
    p = pathlib.Path('/tmp/_m.html'); p.write_text(html)
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        b = pw.chromium.launch(); g = b.new_page(viewport={'width': lado, 'height': lado}, device_scale_factor=1)
        g.goto('file://' + str(p)); g.wait_for_timeout(200); g.screenshot(path=dest); b.close()
png(AQUI/'icon.svg', AQUI/'icon-192.png', 192)
png(AQUI/'icon.svg', AQUI/'icon-512.png', 512)
print('ícones prontos')

# ---- imagem de preview (a que aparece quando mandam o link)
def og():
    F = AQUI/'node_modules/@fontsource'
    import base64
    b64 = lambda p: base64.b64encode(pathlib.Path(p).read_bytes()).decode()
    fontes = f'''@font-face{{font-family:G;font-weight:800;src:url(data:font/woff2;base64,{b64(F/'grandstander/files/grandstander-latin-800-normal.woff2')}) format('woff2')}}
    @font-face{{font-family:F;font-weight:700;src:url(data:font/woff2;base64,{b64(F/'figtree/files/figtree-latin-700-normal.woff2')}) format('woff2')}}
    @font-face{{font-family:F;font-weight:500;src:url(data:font/woff2;base64,{b64(F/'figtree/files/figtree-latin-500-normal.woff2')}) format('woff2')}}'''
    icone = pathlib.Path(AQUI/'icon.svg').read_text().replace('<svg ', '<svg class="ico" ')
    carta = lambda g, t, c, x, y: f'''<div class="carta" style="--g:{g}deg;--c:{c};--x:{x}px;--y:{y}px"><span>{t}</span></div>'''
    html = f'''<!DOCTYPE html><meta charset=utf-8><style>{fontes}
    *{{margin:0;box-sizing:border-box}}
    body{{width:1200px;height:630px;background:{AREIA};font-family:F;color:{INK};overflow:hidden;position:relative}}
    body::before{{content:"";position:absolute;inset:0;background:radial-gradient(circle at 18% 22%,rgba(255,255,255,.22),transparent 55%)}}
    .tudo{{position:relative;height:100%;display:grid;grid-template-columns:1fr 430px;align-items:center;gap:30px;padding:62px 64px}}
    .ico{{width:126px;height:126px;border-radius:26px;box-shadow:0 6px 0 {INK}}}
    h1{{font-family:G;font-weight:800;font-size:92px;line-height:.95;margin:22px 0 18px;letter-spacing:-.01em}}
    p{{font-size:30px;line-height:1.3;font-weight:700;max-width:19ch}}
    .pe{{position:absolute;left:64px;bottom:46px;font-size:26px;font-weight:700;opacity:.85}}
    .pilha{{position:relative;height:460px}}
    .carta{{position:absolute;inset:0;margin:auto;width:248px;height:336px;border-radius:26px;background:var(--c);border:7px solid {INK};
      box-shadow:0 10px 0 rgba(52,17,31,.22);transform:translate(var(--x),var(--y)) rotate(var(--g));display:grid;place-items:center;padding:20px 16px;text-align:center}}
    .carta span{{font-family:G;font-size:38px;line-height:1.08}}
    .carta:first-child span{{margin-right:46px}}
    </style><div class="tudo"><div>{icone}<h1>Mesa da Turma</h1>
      <p>36 jogos de festa e 10 casos de investigação. Cada um no seu celular.</p></div>
      <div class="pilha">{carta(-12,'Caso da Vez','#fffaf0',-104,-30)}{carta(7,'Letra Quente','#ffc928',70,34)}</div></div>
    <div class="pe">mesadaturma.vercel.app</div>'''
    p = pathlib.Path('/tmp/_og.html'); p.write_text(html)
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        b = pw.chromium.launch(); g = b.new_page(viewport={'width':1200,'height':630}, device_scale_factor=1)
        g.goto('file://'+str(p)); g.wait_for_timeout(400); g.screenshot(path=AQUI/'og.png'); b.close()
    print('preview pronto')
og()
