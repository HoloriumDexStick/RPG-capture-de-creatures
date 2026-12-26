"""Planche et film de comparaison : sprites de combat actuels contre essais (tools/art/fin/creatures)."""
from PIL import Image,ImageDraw,ImageFont
import os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../..')
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',26)
FOND=(106,142,90,255)
def coupe(im):return im.crop(im.getbbox())
def poses(n):
    """decoupe la planche par figures : chaque morceau isole (halo, etincelle) rejoint le corps le plus proche"""
    import numpy as np
    from collections import deque
    im=Image.open(f'{R}/tools/art/fin/creatures/{n.lower()}.png').convert('RGBA');A=np.array(im);m=A[...,3]>24;H,W=m.shape;lab=np.zeros((H,W),int);C=[]
    for y,x in zip(*np.nonzero(m)):
        if lab[y,x]:continue
        k=len(C)+1;lab[y,x]=k;q=deque([(y,x)]);t=0;x0=x1=x
        while q:
            v,u=q.popleft();t+=1;x0=min(x0,u);x1=max(x1,u)
            for dv in(-1,0,1):
                for du in(-1,0,1):
                    c,e=v+dv,u+du
                    if 0<=c<H and 0<=e<W and m[c,e] and not lab[c,e]:lab[c,e]=k;q.append((c,e))
        C.append((t,k,(x0+x1)/2,x0,x1))
    G=sorted(sorted(C,reverse=True)[:4],key=lambda c:c[2]);L=[]
    for g in G:
        B=A.copy();ks=[c[1] for c in C if ([h for h in G if h[3]<=c[2]] or G[:1])[-1][1]==g[1]];B[~np.isin(lab,ks)]=0;L.append(coupe(Image.fromarray(B)))
    return L
def actuel(n,l=0):
    P=Image.open(f'{R}/assets/creature/{n}.png').convert('RGBA');return [P.crop((i*128,l*128,i*128+128,l*128+128)) for i in range(16)]
L=['Louvio','Abeillon','Chenillume']
im=Image.new('RGBA',(1900,3*400+60),FOND);d=ImageDraw.Draw(im)
d.text((40,16),'Actuel dans le jeu',font=F,fill='white');d.text((560,16),'Essai',font=F,fill='white')
for j,n in enumerate(L):
    y=60+j*400;a=coupe(actuel(n)[0]);b=coupe(actuel(n,1)[0])
    for k,s in enumerate((a,b)):s=s.resize((s.width*3,s.height*3),0);im.alpha_composite(s,(20+k*250,y+370-s.height))
    for k,p in enumerate(poses(n)):p.thumbnail((310,360));im.alpha_composite(p,(550+k*330,y+370-p.height))
    d.text((40,y+6),n,font=F,fill=(255,235,170))
im.convert('RGB').save(f'{R}/docs/essais/creatures_comparaison.png')
T=[]
for i in range(12):
    f=Image.new('RGBA',(3*400,760),FOND);d=ImageDraw.Draw(f)
    for j,n in enumerate(L):
        A=actuel(n)[i if i<16 else 0];A=A.resize((384,384),0);f.alpha_composite(A,(j*400,0))
        g=Image.open(f'{R}/tools/art/fin/creatures/{n.lower()}_attaque.gif');g.seek(i);f.alpha_composite(g.convert('RGBA').resize((384,384),0),(j*400,376))
    d.text((12,8),'actuel',font=F,fill='white');d.text((12,384),'essai',font=F,fill='white')
    T.append(f.convert('RGB').quantize(128))
T[0].save(f'{R}/docs/essais/creatures_attaque.gif',save_all=True,append_images=T[1:],duration=[260,100,100,240,80,80,140,110,100,100,110,400],loop=0)
