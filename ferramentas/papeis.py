# Fotografa os papéis das provas: tira o papel do desenho, põe numa mesa de verdade
# com perspectiva, luz, sombra e vinco. Os originais ficam em ferramentas/papeis-orig.
# uso: python3 ferramentas/papeis.py [só-este ...]   (rodar na raiz do repositório)
import sys, os, shutil, numpy as np, cv2
from playwright.sync_api import sync_playwright

ORIG, MESAS, OUT = 'ferramentas/papeis-orig', 'ferramentas/mesas', 'casos'
SO = sys.argv[1:]
FORMICA = {'brinde-laudo', 'brinde-ficha', 'sanfona-ficha', 'corrida-multa', 'corrida-chassi2', 'apagao-avisos'}
VINCO = {'brinde-nota', 'sanfona-bilhete', 'corrida-folha', 'botija-lista', 'botija-folheto', 'apagao-recorte',
         'corrida-multa', 'brinde-ficha', 'apagao-capa', 'arraia-programa', 'circo-testamento'}
DESENHOS = ['brinde-laudo', 'brinde-nota', 'brinde-ficha', 'sanfona-bilhete', 'sanfona-recibo', 'sanfona-ficha',
            'nina-bilhete', 'nina-cupom', 'corrida-multa', 'corrida-folha', 'corrida-chassi2', 'apagao-avisos',
            'apagao-recorte', 'apagao-capa', 'botija-caderneta', 'botija-lista', 'botija-folheto',
            'arraia-programa', 'arraia-fichas', 'balsa-nota', 'circo-cartaz', 'circo-testamento']
JORNAIS = ['brinde-jornal', 'sanfona-jornal1', 'sanfona-jornal2', 'nina-jornal', 'corrida-jornal',
           'apagao-jornal', 'maresia-jornal']


def guarda_original(nome, ext):
    os.makedirs(ORIG, exist_ok=True)
    o = f'{ORIG}/{nome}.{ext}'
    if not os.path.exists(o): shutil.copy(f'{OUT}/{nome}.{ext}', o)
    return o


def mascara(im, limiar):
    g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
    m = (g > limiar).astype(np.uint8) * 255
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    f = np.zeros_like(m)
    for c in cs:
        if cv2.contourArea(c) > im.shape[0] * im.shape[1] * .02:
            cv2.drawContours(f, [cv2.convexHull(c) if cv2.contourArea(cv2.convexHull(c)) < cv2.contourArea(c) * 1.08 else c], -1, 255, -1)
    return cv2.erode(f, np.ones((3, 3), np.uint8))


def retinado(im, m):
    # a foto impressa no jornal vira retícula em tons de cinza
    g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
    esc = (g < 120) & (m > 0)
    n, lab, st, _ = cv2.connectedComponentsWithStats(esc.astype(np.uint8))
    if n < 2: return im
    i = 1 + np.argmax(st[1:, cv2.CC_STAT_AREA]); x, y, w, h = st[i, :4]
    if w * h < im.shape[0] * im.shape[1] * .05: return im
    x0, y0, x1, y1 = x - 6, y - 6, x + w + 6, y + h + 6
    r = cv2.GaussianBlur(g[y0:y1, x0:x1], (0, 0), 1.4).astype(np.float32) / 255
    yy, xx = np.mgrid[0:r.shape[0], 0:r.shape[1]]
    p = 5.0; u = (xx + yy) / p; v = (xx - yy) / p
    d = np.hypot(u - np.round(u), v - np.round(v))
    tinta = (d < (1 - r) * .62).astype(np.float32)
    papel = np.array([200, 212, 220], np.float32); cor = np.array([45, 42, 40], np.float32)
    out = im.copy()
    out[y0:y1, x0:x1] = (papel * (1 - tinta[..., None] * .9) + cor * tinta[..., None] * .9).clip(0, 255).astype(np.uint8)
    return out


def mesa(nome, W, H):
    t = cv2.imread(f'{MESAS}/{"formica" if nome in FORMICA else "madeira"}-tampo.jpg')
    s = max(W / t.shape[1], H / t.shape[0]); t = cv2.resize(t, (int(t.shape[1] * s) + 1, int(t.shape[0] * s) + 1), interpolation=cv2.INTER_CUBIC)
    return t[:H, :W].astype(np.float32)


def foto(nome, im, m, W, H, rng):
    x, y, w, h = cv2.boundingRect(m)
    p = im[y:y + h, x:x + w].astype(np.float32); a = m[y:y + h, x:x + w].astype(np.float32) / 255
    a = cv2.GaussianBlur(a, (0, 0), .8)
    # luz que dobra no papel: ondulação suave e um vinco
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    luz = 1 + .035 * np.sin(xx / w * np.pi * rng.uniform(1.2, 2.2) + rng.uniform(0, 3)) + .025 * np.sin(yy / h * np.pi * 1.4)
    if nome in VINCO:
        horiz = h >= w * .9 or rng.random() < .5
        c = (h if horiz else w) * rng.uniform(.42, .58); q = yy if horiz else xx
        dd = q - c
        luz *= 1 - .09 * np.exp(-np.maximum(dd, 0) / 22) * (dd > 0) + .05 * np.exp(-np.maximum(-dd, 0) / 9) * (dd <= 0)
        luz -= .10 * np.exp(-(dd / 1.4) ** 2)
    p *= luz[..., None]
    # perspectiva de foto de celular: cabe na mesa com folga, topo um pouco mais estreito
    esc = min(W * .9 / w, H * .9 / h); pw, ph = w * esc, h * esc
    cx, cy = W / 2 + rng.uniform(-14, 14), H / 2 + rng.uniform(-8, 8)
    ang = np.radians(rng.uniform(-2.2, 2.2)); k = rng.uniform(.015, .035) * pw
    base = np.float32([[-pw / 2 + k, -ph / 2], [pw / 2 - k, -ph / 2], [pw / 2, ph / 2], [-pw / 2, ph / 2]])
    base += rng.uniform(-.008, .008, (4, 2)).astype(np.float32) * [pw, ph]
    R = np.float32([[np.cos(ang), -np.sin(ang)], [np.sin(ang), np.cos(ang)]])
    dst = (base @ R.T + [cx, cy]).astype(np.float32)
    M = cv2.getPerspectiveTransform(np.float32([[0, 0], [w, 0], [w, h], [0, h]]), dst)
    pp = cv2.warpPerspective(p, M, (W, H), flags=cv2.INTER_CUBIC)
    aa = cv2.warpPerspective(a, M, (W, H), flags=cv2.INTER_LINEAR)
    fundo = mesa(nome, W, H)
    madeira = nome not in FORMICA
    # sombra larga e sombra de contato
    s1 = cv2.GaussianBlur(np.roll(np.roll(aa, 16, 0), 11, 1), (0, 0), 16) * .55
    s2 = cv2.GaussianBlur(np.roll(np.roll(aa, 3, 0), 2, 1), (0, 0), 3) * .35
    fundo *= (1 - np.clip(s1 + s2, 0, .8))[..., None]
    out = fundo * (1 - aa[..., None]) + pp * aa[..., None]
    # luz da cena: quente do canto de cima à esquerda na madeira, fria e chapada no fórmica
    Y, X = np.mgrid[0:H, 0:W].astype(np.float32)
    d = np.hypot(X / W - (.15 if madeira else .45), Y / H - (.1 if madeira else .35))
    out *= (1.12 - (.55 if madeira else .28) * d)[..., None]
    out *= np.array([.93, 1.0, 1.06] if madeira else [1.03, 1.0, .97], np.float32)
    out = cv2.GaussianBlur(out, (0, 0), .55)
    out += rng.normal(0, 3.2, (H, W, 1)).astype(np.float32)
    return np.clip(out, 0, 255).astype(np.uint8)


def svg_png(pg, nome):
    pg.goto('file://' + os.path.abspath(guarda_original(nome, 'svg'))); pg.wait_for_timeout(300)
    return cv2.imdecode(np.frombuffer(pg.screenshot(), np.uint8), 1)


rng0 = np.random.default_rng(7)
for nome in DESENHOS:
    sem = int(rng0.integers(1e6))
    if SO and nome not in SO: continue
    im = cv2.imread(guarda_original(nome, 'webp'))
    if nome.split('-')[0] in ('arraia', 'balsa', 'circo'):
        # fundo liso #3a2b20: o papel é tudo o que foge dele
        d = np.abs(im.astype(np.int16) - [32, 43, 58]).sum(2)
        m = mascara(np.dstack([np.where(d > 40, 255, 0).astype(np.uint8)] * 3), 128)
    else:
        m = mascara(im, 105)
    if nome == 'apagao-capa': im = retinado(im, m)
    cv2.imwrite(f'{OUT}/{nome}.jpg', foto(nome, im, m, 960, 720, np.random.default_rng(sem)), [cv2.IMWRITE_JPEG_QUALITY, 84])
with sync_playwright() as pw:
    b = pw.chromium.launch(); pg = b.new_page(viewport={'width': 1200, 'height': 896})
    for nome in JORNAIS:
        sem = int(rng0.integers(1e6))
        if SO and nome not in SO: continue
        im = svg_png(pg, nome)
        m = mascara(im, 222)
        cv2.imwrite(f'{OUT}/{nome}.jpg', foto(nome, im, m, 1280, 960, np.random.default_rng(sem)), [cv2.IMWRITE_JPEG_QUALITY, 84])
    b.close()
