"""Planches d'un Nimbe : python3 tools/art/fin/nimbe.py louvio [abeillon ...]
Sources (tools/art/fin/creatures/<nom>/) : tour.png = 5 vues (3/4 face, 3/4 dos, profil, face, dos), <vue>_<geste>.webp, marche_<s|n|e>.webp, reglage.json.
Sorties : assets/acteur/[dos_]<Nom>.png + .json (combat), assets/marche/<Nom>.png (exploration), assets/ico/<Nom>.png (vignette),
assets/acteur/<Nom>.meta (durees et reperes, relu par tools/art/build.mjs). Le dessin livre regarde a droite : la vue de face est retournee, comme les autres Nimbes."""
import json,os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from natif import *
from monter import detourer,isoler,poussiere
ICI=os.path.dirname(os.path.abspath(__file__));RAC=os.path.join(ICI,'..','..','..');AW,AH,SOL,MW,MH=320,296,44,176,160
CLIPS=['idle','tic','tic2','atk','mag','hit','ko','win','faible'];VUES=['face','dos','e','s','n']
def images(f):
    g=Image.open(f);R=[]
    for i in range(g.n_frames):g.seek(i);R.append(detourer(g.convert('RGBA')))
    return R
def boite(a):r=np.flatnonzero((a>0).any(1));c=np.flatnonzero((a>0).any(0));return c[0],r[0],c[-1]+1,r[-1]+1
def aire(im):return (np.asarray(im)[...,3]>128).sum()
def rogner(o):x,y,X,Y=boite(o[...,3]);return o[y:Y,x:X]
def moyenne(o):return o[o[...,3]>0][:,:3].astype(float).mean(0)
def rapprocher(o,pal,k):
    v=o[...,3]>0;c=np.clip(o[v][:,:3]*k,0,255);o[v,:3]=pal[((c[:,None]-pal[None])**2).sum(2).argmin(1)];return o
def seul(o,garde):
    """une seule creature : les miettes detachees disparaissent"""
    return poussiere(o,garde)
def caler(a,b,r=14):
    """decalage qui superpose au mieux la silhouette a sur b (memes dimensions)"""
    A,B=a[...,3]>0,b[...,3]>0;m=(-1,0,0)
    for dy in range(-r,r+1):
        for dx in range(-r,r+1):
            s=(np.roll(A,(dy,dx),(0,1))&B).sum()-.01*(abs(dx)+abs(dy))
            if s>m[0]:m=(s,dx,dy)
    return m[1],m[2]
def poser(o,W,H,x,y):
    R=np.zeros((H,W,4),np.uint8);h,w=o.shape[:2];a,b=max(0,x),max(0,y);c,d=min(W,x+w),min(H,y+h)
    if (o[...,3]>0).sum()!=(o[b-y:d-y,a-x:c-x,3]>0).sum():raise SystemExit(f'image coupee : {o.shape} en {x},{y}')
    R[b:d,a:c]=o[b-y:d-y,a-x:c-x];return R
def rondes(v):
    """ne garde que les taches compactes, a peu pres aussi larges que hautes"""
    v=v.copy();vu=np.zeros(v.shape,bool);H,W=v.shape
    for y,x in zip(*np.nonzero(v)):
        if vu[y,x]:continue
        P=[(y,x)];vu[y,x]=True
        for a,b in P:
            for c,d in((a-1,b),(a+1,b),(a,b-1),(a,b+1)):
                if 0<=c<H and 0<=d<W and v[c,d] and not vu[c,d]:vu[c,d]=True;P.append((c,d))
        q=np.array(P);h,w=q.max(0)-q.min(0)+1
        if len(P)<3 or w>1.7*h or h>2.6*w or len(P)<.55*h*w:v[q[:,0],q[:,1]]=False
    return v
def posees(v,fond):
    """ne garde que les taches entourees surtout de la teinte voulue (une lune sur l'aile, pas un reflet sur le ventre)"""
    v=v.copy();vu=np.zeros(v.shape,bool);H,W=v.shape
    for y,x in zip(*np.nonzero(v)):
        if vu[y,x]:continue
        P=[(y,x)];vu[y,x]=True;B=set()
        for a,b in P:
            for c,d in((a-1,b),(a+1,b),(a,b-1),(a,b+1)):
                if not(0<=c<H and 0<=d<W):continue
                if not v[c,d]:B.add((c,d))
                elif not vu[c,d]:vu[c,d]=True;P.append((c,d))
        # le lisere adouci de la tache compte aussi : on regarde deux pixels plus loin
        E={(c+i,d+j) for c,d in B for i in(-1,0,1) for j in(-1,0,1) if 0<=c+i<H and 0<=d+j<W and not v[c+i,d+j]}
        if len(P)<2 or np.mean([fond[e] for e in E])<.5:
            for q in P:v[q]=False
    return v
def lueur(o,L,noyau=0,clair=1,rond=False,sur=None,coeur=4):
    """les zones de lumiere propre recoivent alpha 245 : le moteur les fait briller la nuit.
    L : plages [teinte min, max, saturation min, max, valeur min] ; noyau : seules les taches assez larges comptent (n voisins sur 9), pas les traits ni les reflets"""
    if not L:return o
    c=o[...,:3].astype(float)/255;M=c.max(2);m=c.min(2);d=np.where(M>m,M-m,1);r,g,b=c[...,0],c[...,1],c[...,2];h=np.where(M==r,(g-b)/d%6,np.where(M==g,(b-r)/d+2,(r-g)/d+4))*60;s=np.where(M>0,(M-m)/np.maximum(M,1e-6),0)
    v=np.zeros(M.shape,bool)
    for a,b,p,q,w in L:v|=(o[...,3]>0)&(h>=a)&(h<=b)&(s>=p)&(s<=q)&(M>=w)
    if noyau:
        n=lambda x:sum(np.roll(x,(i,j),(0,1)).astype(int) for i in(-1,0,1) for j in(-1,0,1));v&=n(v&(n(v)>=noyau))>0
    # le coeur blanc d'une lumiere brille avec elle, sur `coeur` pixels (0 : pelage ou armure claire a cote)
    B=(o[...,3]>0)&(s<.35)&(M>.93)
    for _ in range(coeur):v|=B&(v|np.roll(v,1,0)|np.roll(v,-1,0)|np.roll(v,1,1)|np.roll(v,-1,1))
    if rond:v=rondes(v)
    if sur:v=posees(v,(o[...,3]>0)&(h>=sur[0])&(h<=sur[1])&(s>=sur[2])&(M>=sur[3]))
    # clair : retenue des tons tres clairs, pour que le plein soleil ne les brule pas
    o=o.copy();o[v,3]=245;e=~v&(o[...,3]>0);o[e,:3]=np.round(o[e,:3]*(1-(1-clair)*M[e][:,None]**2));return o
def ranger(F):
    ims=[];r=[];vu={};P=[]
    for o in F:
        x,y,X,Y=boite(o[...,3]);q=o[y:Y,x:X];k=q.tobytes()+bytes(str(q.shape),'ascii')
        if k not in vu:vu[k]=len(ims);ims.append(q)
        P.append((vu[k],int(x),int(y)))
    pos={};x=y=hh=0
    for i in sorted(range(len(ims)),key=lambda i:-ims[i].shape[0]):
        h,w=ims[i].shape[:2]
        if x+w>2048:x=0;y+=hh+1;hh=0
        pos[i]=(x,y);x+=w+1;hh=max(hh,h)
    S=np.zeros((y+hh,2048,4),np.uint8)
    for i,(a,b) in pos.items():h,w=ims[i].shape[:2];S[b:b+h,a:a+w]=ims[i]
    return S,[[*pos[i],ims[i].shape[1],ims[i].shape[0],a,b] for i,a,b in P]
def nimbe(nom):
    D=os.path.join(ICI,'creatures',nom)+'/';C=json.load(open(D+'reglage.json'));N=C['nom'];n=C['couleurs']
    T=np.array(Image.open(D+'tour.png').convert('RGBA'));T[T[...,3]<128]=0;T=Image.fromarray(T);K=[T.crop((s,0,t,T.height)) for s,t in figures(T)]
    for q in(4,2,1): # figures qui se frolent : maille de plus en plus fine, jusqu'a cinq figures de hauteur comparable
        H=[b[3]-b[1] for b in(k.getbbox() for k in K)]
        if len(K)==5 and min(H)>.55*max(H):break
        K=isoler(T,q)
    assert len(K)==5,(nom,len(K));ref0=K[0].crop(K[0].getbbox())
    if ref0.height/C['taille']<2.4:K=[k.resize((k.width*2,k.height*2),0) for k in K];ref0=K[0].crop(K[0].getbbox()) # tres larges creatures, petites sur la planche
    pas=ref0.height/C['taille'];Z={};V={}
    for v,k in zip(VUES,K):k=k.crop(k.getbbox());V[v]=k;b=Image.new('RGBA',(k.width+6,k.height+6));b.paste(k,(3,3));Z[v]=(rogner(seul(reduire(b,pas),6)),aire(k)/pas**2)
    pal=palette([z[0] for z in Z.values()],n);P0=np.unique(np.concatenate([o[o[...,3]>0][:,:3] for o in pal]),axis=0).astype(float)
    ref={v:o for v,o in zip(Z,pal)}
    def clip(f,vue,taille,rep,W,H,X0,Y0,x=1):
        F=images(D+f);a0=Z[vue][1]*taille**2;p=(aire(F[rep])/a0)**.5/x;B=[i.getbbox() for i in F];c=(max(0,min(b[0] for b in B)-4),max(0,min(b[1] for b in B)-4),min(F[0].width,max(b[2] for b in B)+4),min(F[0].height,max(b[3] for b in B)+4))
        O=[seul(o,C.get('miettes',6)) for o in reduire_ensemble([i.crop(c) for i in F],p)];k=np.clip(moyenne(ref[vue])/moyenne(O[rep]),.85,1.18)
        O=[rapprocher(o,P0,k) for o in O];x,y,X,Y=boite(O[rep][...,3]);return [poser(o,W,H,X0-(x+X)//2,Y0-Y) for o in O],p
    A={};info=[]
    for v in('face','dos'):
        G={};base=None
        for g in('repos','attaque','magie','gestes','sommeil'):
            f=f'{v}_{g}.webp'
            if not os.path.exists(D+f):continue
            q=C.get('clips',{}).get(f,{});L,p=clip(f,v,1,q.get('rep',0),AW,AH,AW//2,AH-SOL,q.get('x',1));info.append((f,round(float(p),2)))
            if base is None:base=L[0]
            elif q.get('cale',1):
                dx,dy=caler(L[q.get('rep',0)],base);dy=dy if C.get('vole') else 0;L=[np.roll(o,(dy,dx),(0,1)) for o in L]
            G[g[0]]=[np.roll(o,(q.get('dy',0),q.get('dx',0)),(0,1)) for o in L]
        # r=repos a=attaque m=magie g=gestes s=sommeil ; "m3-6" = image 3 de la magie decalee de 6 px vers l'arriere
        F=[];B=[]
        for c in CLIPS:
            s=C[v][c]
            for q in s.split():
                import re;l,i,d=re.match(r'([ramgs])(\d+)([+-]\d+)?$',q).groups();o=G[l][int(i)];o=np.roll(o,int(d or 0),1);B.append(o[:,::-1] if v=='face' else o);F.append(lueur(o,C.get('lueur'),C.get('noyau',0),C.get('clair',1),C.get('lueur_ronde'),C.get('lueur_sur'),C.get('coeur',4)))
        if v=='face':F=[o[:,::-1] for o in F]
        for o in F:
            x,y,X,Y=boite(o[...,3])
            if x==0 or y==0 or X==AW or Y==AH:raise SystemExit(f'{nom} {v} : image au bord')
        S,R=ranger(F);d='dos_' if v=='dos' else '';Image.fromarray(S).save(f'{RAC}/assets/acteur/{d}{N}.png',optimize=True);json.dump(R,open(f'{RAC}/assets/acteur/{d}{N}.json','w'),separators=(',',':'));A[v]=B # les menus montrent les couleurs d'origine, sans la retenue du plein soleil
    M={'tf':[-C['tete']['face'][0],C['tete']['face'][1]],'td':C['tete']['dos']};s=0
    for c in CLIPS:
        d=C['durees'][c];k=len(C['face'][c].split());assert k==len(C['dos'][c].split()),(nom,c);d=d if isinstance(d,list) else [d]*k;assert len(d)==k,(nom,c,k,len(d));M[c]={'s':s,'d':d,**({'hit':C['coup'][c]} if c in C['coup'] else {})};s+=k
    json.dump(M,open(f'{RAC}/assets/acteur/{N}.meta','w'),separators=(',',':'))
    # exploration : 3 vues x (8 pas, 8 foulees, 8 respirations), 64 px par unite
    im=np.zeros((MH*3,MW*24,4),np.uint8);t=C['monde']
    for l,v in enumerate(('s','n','e')):
        q=C.get('clips',{}).get(f'marche_{v}.webp',{});L,p=clip(f'marche_{v}.webp',v,t,q.get('rep',0),MW,MH,MW//2,MH-20,q.get('x',1));info.append((f'marche_{v}',round(float(p),2)))
        bas=max(boite(o[...,3])[3] for o in L);L=[np.roll(o,MH-20-bas,0) for o in L]
        if v=='e':L=[o[:,::-1] for o in L]
        if 'pose' in C:pos=[L[i] for i in C['pose']]
        else:
            # au repos : la vue de reference, qui respire (le haut du corps descend d'un pixel, les pattes ne bougent pas)
            k=V[v];b=Image.new('RGBA',(k.width+6,k.height+6));b.paste(k,(3,3));o=rogner(rapprocher(seul(reduire(b,pas/t),4),P0,1));h=o.shape[0];q=int(h*(1-C.get('souffle',.42)))
            if v=='e':o=o[:,::-1]
            bb=np.concatenate([np.zeros_like(o[:1]),o[:q],o[q+1:]]);pos=[poser(z,MW,MH,MW//2-o.shape[1]//2,MH-20-h) for z in(o,o,o,o,bb,bb,bb,bb)]
        for i,o in enumerate(L+L+pos):im[l*MH:(l+1)*MH,i*MW:(i+1)*MW]=lueur(o,C.get('lueur'),C.get('noyau',0),C.get('clair_monde',1),C.get('lueur_ronde'),C.get('lueur_sur'),C.get('coeur',4))
    Image.fromarray(im).save(f'{RAC}/assets/marche/{N}.png',optimize=True)
    # planche commune 128x128 (Nimbarium, menus, metamorphose) : 0-5 souffle 6 clin 7-9 attaque 10 touche 11 fatigue 12-13 a terre 14-15 joie
    S=np.zeros((320,2048,4),np.uint8);T=C['commun'];deb={}
    for c in CLIPS:deb[c]=sum(len(C['face'][q].split()) for q in CLIPS[:CLIPS.index(c)])
    # les grandes creatures y sont reduites d'un meme facteur, pour garder leurs proportions d'une pose a l'autre
    g=1.
    for v in A:x,y,X,Y=boite(A[v][0][...,3]);g=max(g,(X-x)/124,(Y-y)/120)
    def petit(o,g):
        x,y,X,Y=boite(o[...,3]);q=o[y:Y,x:X].copy();q[q[...,3]>0,3]=255;q=np.array(Image.fromarray(q).convert('RGBa').resize((max(1,round((X-x)/g)),max(1,round((Y-y)/g))),Image.LANCZOS).convert('RGBA'));q[...,3]=np.where(q[...,3]>127,255,0);q[q[...,3]==0]=0;q=rapprocher(rogner(q),P0,1);h,w=q.shape[:2];cx=AW//2+round(((x+X)/2-AW//2)/g);b=AH-SOL-round((AH-SOL-Y)/g);return poser(q,AW,AH,cx-w//2,b-h)
    if g>1:A={v:[petit(o,g) for o in A[v]] for v in A}
    for l,v in enumerate(('face','dos')):
        x,y,X,Y=boite(A[v][0][...,3]);ax=(x+X)//2
        for i,q in enumerate(T):
            c,k=q.split(':');o=A[v][deb[c]+int(k)];x,y,X,Y=boite(o[...,3]);w,h=X-x,Y-y
            if w>126 or h>124:o=petit(o,max(w/125,h/123));x,y,X,Y=boite(o[...,3]);w,h=X-x,Y-y
            px=min(max(1,64+x-ax),127-w);py=min(max(1,122-(AH-SOL-y)),127-h);S[l*128+py:l*128+py+h,i*128+px:i*128+px+w]=o[y:Y,x:X]
    S[S[...,3]>0,3]=255
    for l in range(3):
        for i in range(4):
            o=im[l*MH:(l+1)*MH,i*2*MW:(i*2+1)*MW][::2,::2];o=rogner(o)[:62,:62];h,w=o.shape[:2];S[256+61-h if h<62 else 256:256+61 if h<62 else 318,(l*4+i)*64+32-w//2:(l*4+i)*64+32-w//2+w]=o
    Image.fromarray(S).save(f'{RAC}/assets/creature/{N}.png',optimize=True)
    # vignette 32x32 : la tete, tournee comme en combat
    x,y,c=C['vignette'];g=ref0.height/C['taille'];o=ref0.crop((int(x*g),int(y*g),int((x+c)*g),int((y+c)*g)));o=reduire(o,o.width/32)[:32,:32];v=Image.new('RGBA',(32,32));v.paste(Image.fromarray(rapprocher(o,P0,1)[:,::-1]),(0,0));v.save(f'{RAC}/assets/ico/{N}.png')
    print(nom,len(P0),'couleurs',info,[ref[v].shape[:2] for v in ref])
    return A
if __name__=='__main__':
    for a in sys.argv[1:]:nimbe(a)
