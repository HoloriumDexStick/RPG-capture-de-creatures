"""lanternes du sac : une seule lanterne sobre, déclinée par son métal, son verre, sa flamme et un petit signe.
dessins/objets/lanterne.png -> dessins/objets/lanternes.png (3 x 3), que tools/art/objets.py range ensuite dans les icônes. Usage : python3 tools/art/lanternes.py"""
from PIL import Image, ImageDraw
import numpy as np, os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../dessins/objets')
B=Image.open(D+'/lanterne.png').convert('RGBA');A=np.asarray(B).astype(float);H,W=A.shape[:2];y,x=np.mgrid[:H,:W]
hx=lambda c:np.array([int(c[i:i+2],16) for i in(1,3,5)],float)
r,g,b=A[...,0],A[...,1],A[...,2];lum=(r*.35+g*.5+b*.15)/255;chaud=r-b
vitre=(y>138)&(y<254)&(x>22)&(x<148)&(chaud<26)
dist=np.hypot((x-86)/19,(y-206)/38);flamme=vitre&(dist<1.12)&(lum>.62)&(b>r+4)|vitre&(dist<.62)&(lum>.8)
halo=np.clip(1.9-dist,0,1)*vitre*.55
metal=~vitre&(A[...,3]>40)
def rampe(l,cs):
    k=np.array([hx(c) for c in cs]);p=np.linspace(0,1,len(cs));return np.stack([np.interp(l,p,k[:,i]) for i in range(3)],-1)
# métal (sombre -> éclat), verre, flamme (bord -> cœur)
L=[('verre',None,None,None),
 ('argent',['#1c1a30','#4c5470','#8f9bb4','#cfd8e6','#ffffff'],'#a8bcd8',['#8fb4e8','#d8ecff','#ffffff']),
 ('or',['#2c1420','#8a4a14','#dc9a24','#ffd95c','#fffbe0'],'#e8c890',['#f08a28','#ffd04c','#fffbd8']),
 ('heures',['#24141c','#5c3428','#a4603c','#dc9a68','#ffe8cc'],'#e0b48c',['#e87038','#ffb060','#fff0d0']),
 ('eveil',['#14241c','#2c5c40','#549458','#9ccc78','#f0ffd8'],'#f0b4cc',['#ec6ca0','#ffb0cc','#fff0f6']),
 ('echo',['#1c1430','#443468','#7458a8','#b094e0','#f4e8ff'],'#a890dc',['#8850e0','#c89cff','#f8ecff']),
 ('abysse',['#0c1c2c','#1c4c5c','#348488','#7cc8b8','#ecfff4'],'#58a8c0',['#1c9cc4','#64e4e0','#ecfffc']),
 ('felure',['#18141c','#38343c','#645c64','#a0949c','#f0e8ec'],'#b06468',['#d83038','#ff7c4c','#ffe4b0']),
 ('astrale',['#101030','#28306c','#4860a8','#90b0e4','#f4f8ff'],'#5c5ca4',['#8c9cf8','#d0d8ff','#ffffff'])]
P=4  # épaisseur d'un point dessiné : le signe reste lisible à la taille d'une case du sac
def points(im,motif,x0,y0,cols,p=P):
    d=ImageDraw.Draw(im)
    for j,l in enumerate(motif):
        for i,c in enumerate(l):
            if c in cols:d.rectangle((x0+i*p,y0+j*p,x0+i*p+p-1,y0+j*p+p-1),fill=cols[c])
# un signe par lanterne, posé au même endroit : le milieu du toit
S={'argent':(['..##.','.##..','##...','##...','.##..','..##.'],'#ffffff'),
 'or':(['..#..','#.#.#','.###.','#####','.###.','#.#.#','..#..'],'#fff6c0'),
 'heures':(['.###.','#.#.#','#.#.#','#.###','#...#','.###.'],'#ffe8cc'),
 'eveil':(['.#.#.','##.##','..#..','##.##','.#.#.'],'#ffc8dc'),
 'echo':(['.....#.','...#..#','#..#..#','...#..#','.....#.'],'#f0e0ff'),
 'abysse':(['.##...#','#..#.#.','....#..','.##...#','#..#.#.','....#..'],'#dcfff4'),
 'astrale':(['...#...','...#...','..###..','#######','..###..','...#...','...#...'],'#ffffff')}
o=Image.new('RGBA',(W*3+80,H*3+80))
for n,(nom,m,v,f) in enumerate(L):
    a=A.copy()
    if m:
        l=np.clip((lum-.05)/.88,0,1)
        a[...,:3]=np.where(metal[...,None],rampe(l,m),a[...,:3])
        t=hx(v)/hx('#a4a4c0')*A[...,:3];h=hx(f[1]);t=t*(1-halo[...,None])+h*halo[...,None]*(.45+.75*lum[...,None]);a[...,:3]=np.where(vitre[...,None],np.clip(t,0,255),a[...,:3])
        lf=np.clip((lum-.6)/.38,0,1);a[...,:3]=np.where(flamme[...,None],rampe(lf,f),a[...,:3])
    im=Image.fromarray(a.clip(0,255).astype('uint8'))
    if nom in S:
        q,c=S[nom];w=max(map(len,q))*P;px=round(90-w/2);py=round(110-len(q)*P/2)
        points(im,q,px+1,py+2,{'#':m[0]});points(im,q,px,py,{'#':c})
    if nom=='felure':  # le verre est fendu du haut jusqu'au socle
        pts=[(96,140),(87,158),(99,172),(90,190),(104,206),(97,226)];d=ImageDraw.Draw(im)
        for dx,c,e in((2,'#5c1420',5),(0,'#fff0d8',3)):
            d.line([(u+dx,w) for u,w in pts],fill=c,width=e);d.line([(99+dx,172),(114+dx,182)],fill=c,width=e);d.line([(87+dx,158),(70+dx,166)],fill=c,width=e)
    o.alpha_composite(im,(n%3*(W+40),n//3*(H+40)))
o.save(D+'/lanternes.png',optimize=True)
