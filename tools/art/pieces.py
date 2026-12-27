# Contrôle à l'œil des plans de pièces (dessins/pieces) : chaque dessin, puis le même avec ses pièces en couleurs vives (magenta, vert, bleu).
# Tout ce qui est vif sera teinté, tout le reste ne change jamais. Usage : python3 tools/art/pieces.py <dossier de sortie> [modèles…]
import os, sys
import numpy as np
from PIL import Image
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); P = os.path.join(R, 'dessins', 'pieces')
if len(sys.argv) < 2: sys.exit(__doc__ or 'Usage : python3 tools/art/pieces.py <dossier de sortie> [modèles…]')
sortie = sys.argv[1]; os.makedirs(sortie, exist_ok=True)
VIF = np.array([(1, .1, 1), (.1, 1, .35), (.1, .8, 1)])
def vues(n):
    a = np.array(Image.open(f'{R}/assets/hd/{n}.png').convert('RGBA')); p = np.array(Image.open(f'{P}/{n}.png').convert('RGB')); b = a.copy()
    lum = a[..., :3] @ [.3, .59, .11]; vif = np.clip(60 + lum * 1.1, 0, 255)
    for c in range(3): z = p[..., c] > 127; b[z, :3] = vif[z][:, None] * VIF[c]
    return Image.fromarray(a), Image.fromarray(b)
for n in sys.argv[2:] or sorted(f[:-4] for f in os.listdir(P) if f.endswith('.png') and not f.endswith('_p.png')):
    a, b = vues(n); w, h = a.width // 23, a.height // 5; cases = [(l, c) for l in range(5) for c in ([0, *range(4, 12), 22] if l % 2 == 0 else [0, 2, 22])]
    o = Image.new('RGB', (10 * w, 2 * 5 * h), (96, 130, 84))
    for k, im in enumerate((a, b)):
        x = y = 0; prec = 0
        for l, c in cases:
            if l != prec: x = 0; prec = l
            t = im.crop((c * w, l * h, c * w + w, l * h + h)); o.paste(t, (x * w, (l * 2 + k) * h), t); x += 1
    o.resize((o.width * 2, o.height * 2), 0).save(f'{sortie}/{n}.png')
    a, b = vues(n + '_p'); w = a.width // 12; o = Image.new('RGB', (6 * w, 4 * a.height), (40, 34, 70))
    for k, im in enumerate((a, b)):
        for i in range(12): t = im.crop((i * w, 0, i * w + w, a.height)); o.paste(t, (i % 6 * w, (i // 6 * 2 + k) * a.height), t)
    o.resize((o.width * 2, o.height * 2), 0).save(f'{sortie}/{n}_p.png'); print(n)
