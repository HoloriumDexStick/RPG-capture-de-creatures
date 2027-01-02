"""mer de nuages en vraie vapeur -> assets/vapeur.png. Usage : python3 tools/art/vapeur.py (environ une minute)
Rien n'est peint : un volume de vapeur est calculé tranche par tranche, la lumière le traverse de haut en bas, puis le regard de la caméra (39°).
Rouge : lumière du soleil ou de la lune ; vert : lueur du ciel ; bleu : épaisseur (0 = trouée). En haut le tapis, qui se répète tous les 40 pas ; dessous, six nuages seuls."""
import numpy as np, os, sys
from multiprocessing import Pool
from scipy.spatial import cKDTree
from scipy.ndimage import map_coordinates, gaussian_filter
from PIL import Image
T, R = 40, int(sys.argv[1]) if len(sys.argv) > 1 else 32
P = 1 / np.tan(np.radians(39)); HM = 4.8; LUM = (1.25, .75)  # la lune est basse, à gauche et au fond
def worley(n, c, g):
    rng = np.random.default_rng(g); k = np.stack(np.meshgrid(*[np.arange(c)] * 3, indexing='ij'), -1).reshape(-1, 3); p = (k + rng.random(k.shape)) / c; q = (np.arange(n) + .5) / n
    d, _ = cKDTree(p % 1, boxsize=1).query(np.stack(np.meshgrid(q, q, q, indexing='ij'), -1).reshape(-1, 3)); return (1 - np.clip(d * c / 1.05, 0, 1)).reshape(n, n, n).astype('f4')
W = [worley(96, c, c) for c in (4, 9, 18)]; GROS = W[0] * .62 + W[1] * .28 + W[2] * .10; FIN = W[1] * .6 + W[2] * .4
def glisse(a, sx, sz):
    ix, iz = int(np.floor(sx)), int(np.floor(sz)); fx, fz = sx - ix, sz - iz; b = np.roll(a, (iz, ix), (0, 1)); c = np.roll(b, 1, 1) * fx + b * (1 - fx); return np.roll(c, 1, 0) * fz + c * (1 - fz)
def rendu(H, dx, dz, fond):
    """H : hauteur de la vapeur ; fond : 1 pour le tapis, 0 pour un nuage seul, dont le pied se dissout"""
    h, l = H.shape; X, Z = np.meshgrid((np.arange(l) + .5) / R + dx, (np.arange(h) + .5) / R + dz); L = int(HM * R * .75); dy = HM / L
    s = lambda V, y, per, o=0.: map_coordinates(V, [np.full(X.shape, y * 96 / per + o * 96), Z * 96 / per, X * 96 / per], order=1, mode='grid-wrap').astype('f4')
    Ts = np.ones((h, l), 'f4'); Tu = Ts.copy(); Tv = Ts.copy(); cs = np.zeros((h, l), 'f4'); ca = cs.copy()
    for j in range(L):
        y = HM - (j + .5) * dy; f = (H - y) * .7 + (s(GROS, y, 10.) - .52) * 2.5 + (s(FIN, y, 4., .3) - .45) * .8 + (s(W[2], y, 2.5, .6) - .4) * .22
        if not fond: f = f - np.clip(.7 - y, 0, 1) * 1.6
        d = np.clip(f * 1.3, 0, 1) * dy * 7; Ts = glisse(Ts, LUM[0] * dy * R, LUM[1] * dy * R) * np.exp(-d * .9); Tu = gaussian_filter(Tu, .03 * R, mode='wrap') * np.exp(-d * .42)
        o = -int(round(y * P * R)); d, t, u = (np.roll(a, o, 0) for a in (d, Ts, Tu)); a = 1 - np.exp(-d * 1.15); cs += Tv * a * t; ca += Tv * a * u; Tv *= 1 - a
    return np.stack([cs, ca, 1 - Tv], -1)
def dome(H, X, Z, cx, cz, r, e, haut, per=None):
    dx, dz = X - cx, Z - cz
    if per: dx, dz = (dx + per / 2) % per - per / 2, (dz + per / 2) % per - per / 2
    d = np.sqrt((dx * e) ** 2 + (dz / e) ** 2) / r; return np.maximum(H, haut * np.sqrt(np.clip(1 - d * d, 0, 1)))
def tapis():
    g = np.random.default_rng(12); X, Z = np.meshgrid(*[(np.arange(T * R) + .5) / R] * 2); H = np.full(X.shape, .25, 'f4'); C = np.zeros_like(H)
    for _ in range(80): r = g.choice([1.6, 2.6, 4., 6.], p=[.35, .3, .22, .13]) * g.uniform(.8, 1.2); H = dome(H, X, Z, *g.random(2) * T, r, g.uniform(.75, 1.3), .5 + r * .52, T)
    for _ in range(9): C = np.maximum(C, dome(np.zeros_like(H), X, Z, *g.random(2) * T, g.uniform(2.6, 5.2), g.uniform(.8, 1.2), 1, T) ** 2)
    return rendu(H - C * 2.7, 0, 0, 1)
SEULS = [(3, 2.4), (3, 2.2), (5, 3), (5, 3), (7, 3.4), (8, 3.6)]  # largeur et hauteur à l'écran, en pas
def seul(i):
    l, h = SEULS[i]; g = np.random.default_rng(70 + i); hz = int(round(h / np.sin(np.radians(39)) * R)); X, Z = np.meshgrid((np.arange(l * R) + .5) / R, (np.arange(hz + 2 * R) + .5) / R); H = np.full(X.shape, -2.5, 'f4'); z0 = hz / R - .75
    for k in range(3 + l): a = (k + .5) / (3 + l); r = l * g.uniform(.13, .2) * (1.25 - 1.3 * abs(a - .5)); H = dome(H, X, Z, l * (.2 + .6 * a), z0 + g.uniform(-.35, .2), r, .8, .8 + r * g.uniform(1., 1.5))
    c = rendu(H, i * 7.3, i * 3.1, 0)[:hz]; x, y = X[:hz] / l, np.linspace(0, 1, hz)[:, None]; b = np.clip(np.minimum(np.minimum(x, 1 - x) * 9, np.minimum(y, 1 - y) * 9), 0, 1); c *= (b * b * (3 - 2 * b))[..., None]
    return np.asarray(Image.fromarray((np.clip(c, 0, 1) * 255).astype('u1')).resize((l * R, int(h * R)), Image.LANCZOS))
def faire(i): return tapis() if i < 0 else seul(i)
if __name__ == '__main__':
    with Pool(3) as p: a, *b = p.map(faire, range(-1, 6), 1)
    hb = max(x.shape[0] for x in b); M = np.zeros((T * R + hb, T * R, 3), 'u1'); M[:T * R] = np.clip(a, 0, 1) * 255; x = 0
    for c in b: M[T * R:T * R + c.shape[0], x:x + c.shape[1]] = c; print([x, T * R, c.shape[1], c.shape[0]]); x += c.shape[1]
    Image.fromarray(M).save(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/vapeur.png'), optimize=True)
