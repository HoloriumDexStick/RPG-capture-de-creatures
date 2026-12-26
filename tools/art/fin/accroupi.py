"""Pose accroupie des deux heros sur leur monture : python3 tools/art/fin/accroupi.py
Source accroupi.png (5 vues : face, 3/4 face, profil, 3/4 dos, dos) -> assets/hd/<heros>_v.png, une colonne de cinq cellules 96x120, sol a y=112.
La tete garde exactement la largeur de la planche validee, et les couleurs sont celles de cette planche, qui n'est jamais modifiee."""
import json
from monter import *
RACINE=os.path.join(ICI,'..','..','..')
def largeur(o):
    v=o[...,3]>128;r=np.flatnonzero(v.any(1))[0];h=v.shape[0];return max(int(k[-1]-k[0]) for y in range(r+int(h*.12),r+int(h*.3)) if len(k:=np.flatnonzero(v[y])))
for n in ('heros_a','heros_b'):
    im=Image.open(os.path.join(ICI,n,'accroupi.png')).convert('RGBA');ref=np.asarray(Image.open(os.path.join(RACINE,'assets','hd',n+'.png')).convert('RGBA'));C=json.load(open(os.path.join(ICI,n,'reglage.json')))
    F=isoler(im);assert len(F)==5,(n,len(F));B=[]
    for f in F:a=np.asarray(f);v=a[...,3]>128;r=np.flatnonzero(v.any(1));k=np.flatnonzero(v.any(0));B.append(f.crop((k[0],r[0],k[-1]+1,r[-1]+1)))
    lr=[]
    for i in range(5):
        c=ref[i*H:(i+1)*H,:W];r=np.flatnonzero((c[...,3]>128).any(1));t=c[r[0]:r[0]+64];lr.append(max(int(k[-1]-k[0]) for y in range(12,28) if len(k:=np.flatnonzero(t[y,:,3]>128))))
    la=[largeur(np.asarray(b)) for b in B];pas=float(np.median([a/b for a,b in zip(la,lr)]));P=np.unique(ref[ref[...,3]>0][:,:3],axis=0).astype(float);S=Image.new('RGBA',(W,H*5))
    print(n,'pas',round(pas,2),'tetes',la,lr,'couleurs',len(P))
    for i,b in enumerate(B):
        o=poussiere(reduire(b,pas),3);v=o[...,3]>0;o[v,:3]=P[((o[v][:,None,:3].astype(float)-P[None])**2).sum(2).argmin(1)];o[v,3]=255;y,x=np.nonzero(v);h=y.max()+1
        tete=np.flatnonzero(v[10:26].any(0));dx=round(W/2-(tete[0]+tete[-1])/2);S.paste(Image.fromarray(o),(max(0,min(W-o.shape[1],dx)),i*H+G-h))
        print('  vue',i,o.shape,dx)
    S.save(os.path.join(RACINE,'assets','hd',n+'_v.png'))
