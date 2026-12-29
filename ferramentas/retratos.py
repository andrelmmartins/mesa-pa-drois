# Recorta as folhas 3x2 de retratos em 6 fotos quadradas por caso. uso: python3 retratos.py pasta-das-folhas casos/
import sys, cv2, numpy as np, pathlib
E, S = map(pathlib.Path, sys.argv[1:3])
def faixas(perfil, n, minimo):
    # trechos onde o perfil está abaixo do limiar (área de foto), os n maiores, em ordem
    f = perfil < .5; seg = []; i = 0
    while i < len(f):
        if f[i]:
            j = i
            while j < len(f) and f[j]: j += 1
            if j - i >= minimo: seg.append((i, j))
            i = j
        else: i += 1
    seg = sorted(sorted(seg, key=lambda s: s[1] - s[0], reverse=True)[:n])
    assert len(seg) == n, (n, seg); return seg
for folha in sorted(E.glob('*.png')):
    im = cv2.imread(str(folha)); g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY); H, W = g.shape
    claro = (g > 215).astype(float)
    cols = faixas(claro.mean(0), 3, W // 8)
    for c, (x0, x1) in enumerate(cols):
        rows = faixas(claro[:, x0:x1].mean(1), 2, H // 6)
        for r, (y0, y1) in enumerate(rows):
            cel = im[y0:y1, x0:x1]; h, w = cel.shape[:2]
            m = 4; cel = cel[m:h - m, m:w - m]; h, w = cel.shape[:2]
            lado = min(w, h); x = (w - lado) // 2; y = 0 if h > w else (h - lado) // 2
            q = cv2.resize(cel[y:y + lado, x:x + lado], (360, 360), interpolation=cv2.INTER_AREA)
            cv2.imwrite(str(S / f'ret-{folha.stem}-{r * 3 + c}.jpg'), q, [cv2.IMWRITE_JPEG_QUALITY, 82])
    print(folha.stem, 'ok')
