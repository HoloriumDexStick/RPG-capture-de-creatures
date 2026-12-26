"""Planche fine d'un personnage : python3 tools/art/personnage.py heros_a
Sources (dossier du personnage) : tour.png = 5 vues, marche_<vue>.gif et course_<vue>.gif = 8 images, expressions.gif = 12 expressions du meme buste, reglage.json.
Sortie assets/hd/<nom>.png : lignes face, 3/4 face, profil, 3/4 dos, dos ; colonnes 0-3 repos, 4-11 marche,
12-19 course, 20-21 geste, 22 clignement. Cellule 96x120, sol a y=112. Accordee a src/render/sprite.ts."""
import json,os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from natif import *
ICI=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','dessins','personnages');W,H,G=96,120,112;VUES=['s','se','e','ne','n']
def isoler(im,q=4):
    """les cinq figures d'une planche, meme si leurs colonnes se chevauchent : composantes connexes, les petits morceaux vont a la figure la plus proche"""
    from collections import deque
    A=np.asarray(im);h,w=A.shape[:2];m=(A[:h//q*q,:w//q*q,3]>128).reshape(h//q,q,w//q,q).any((1,3));E=np.zeros(m.shape,int);T=[]
    for y,x in np.argwhere(m):
        if E[y,x]:continue
        k=len(T)+1;E[y,x]=k;Q=deque([(y,x)]);n=0;X=[]
        while Q:
            i,j=Q.popleft();n+=1;X.append(j)
            for u in(-1,0,1):
                for v in(-1,0,1):
                    a,b=i+u,j+v
                    if 0<=a<m.shape[0] and 0<=b<m.shape[1] and m[a,b] and not E[a,b]:E[a,b]=k;Q.append((a,b))
        T.append((n,k,(min(X)+max(X))/2))
    G=sorted([t for t in sorted(T,reverse=True)[:5] if t[0]*q*q>9000],key=lambda t:t[2]);R=[]
    for g in G:
        ks=[g[1]]+[t[1] for t in T if t not in G and t[0]>1 and min(G,key=lambda u:abs(u[2]-t[2])) is g];M=np.kron(np.isin(E,ks),np.ones((q,q),bool));a=np.zeros_like(A);a[:M.shape[0],:M.shape[1]][M]=A[:M.shape[0],:M.shape[1]][M];R.append(Image.fromarray(a))
    return R
def tour(f,C,X=None):
    im=Image.open(f).convert('RGBA');F=[im.crop((max(0,s-6),0,min(im.width,t+6),im.height)) for s,t in figures(im)];L=[];K=[]
    for q in (4,2,1): # figures qui se frolent : maille de plus en plus fine
        if len(F)==5:break
        F=isoler(im,q)
    for c in F:
        bb=Image.fromarray(((np.asarray(c)[...,3]>128)*255).astype(np.uint8)).getbbox();K.append(c.crop((max(0,bb[0]-3),max(0,bb[1]-3),bb[2]+3,bb[3]+3)))
    pas=C.get('pas') or float(np.median([c.height-6 for c in K]))/C['taille']
    for i,c in enumerate(K):
        if X and abs(X[i]-1)>.01:c=c.resize((max(8,round(c.width*X[i])),c.height),0)
        o=poussiere(reduire(c,pas),C.get('poussiere',3));v=o[...,3]>0;r=np.flatnonzero(v.any(1));k=np.flatnonzero(v.any(0));L.append(o[r[0]:r[-1]+1,k[0]:k[-1]+1])
    return palette(L,C['couleurs'])
def detourer(x):
    """image livree sur fond uni : le fond part du bord (remplissage par voisinage), le personnage reste"""
    a=np.asarray(x).copy()
    if (a[...,3]<128).mean()>.2:return x
    c=np.median(np.concatenate([a[0],a[-1],a[:,0],a[:,-1]])[:,:3].astype(float),0);p=(np.abs(a[...,:3]-c).max(2)<70)&(a[...,:3].min(2)>105);m=np.zeros_like(p);m[0]=p[0];m[-1]=p[-1];m[:,0]=p[:,0];m[:,-1]=p[:,-1]
    while 1:
        n=m.copy();n[1:]|=m[:-1];n[:-1]|=m[1:];n[:,1:]|=m[:,:-1];n[:,:-1]|=m[:,1:];n&=p
        if (n==m).all():break
        m=n
    a[m]=0;return Image.fromarray(a)
def cycle(f,h,pal,ref,rouges=False,x=1):
    """toutes les images d'une boucle sur la meme grille, ramenees a la palette du personnage"""
    g=Image.open(f);F=[]
    for i in range(g.n_frames):g.seek(i);F.append(detourer(g.convert('RGBA')))
    if abs(x-1)>.01:F=[f.resize((round(f.width*x),f.height),0) for f in F]
    larg=round(g.width*x);B=[f.getbbox() for f in F];p=sorted(b[3]-b[1] for b in B)[len(B)//2]/h;c=(max(0,min(b[0] for b in B)-4),max(0,min(b[1] for b in B)-4),min(larg,max(b[2] for b in B)+4),min(g.height,max(b[3] for b in B)+4));R=[]
    def tete(o):r=np.flatnonzero((o[...,3]>0).any(1))[0];z=o[r+4:r+26].reshape(-1,4);z=z[(z[:,3]>0)&(z[:,:3].astype(int).sum(1)>200)];return z[:,:3].astype(float).mean(0)
    O=[reduire(x.crop(c),p) for x in F];k=np.clip(tete(ref)/np.mean([tete(o) for o in O],0),.85,1.18) # meme teinte que la pose de repos
    pt=ref[np.flatnonzero((ref[...,3]>0).any(1))[0]:][:30].reshape(-1,4);pt=np.unique(pt[pt[:,3]>0][:,:3],axis=0).astype(float);pt=np.concatenate([pt,pal[rouges&(pal[:,0]>110)&(pal[:,1]<70)&(pal[:,2]<90)]]) # la tete n'emploie que ses couleurs et les rouges de l'echarpe
    for o in O:
        v=o[...,3]>0;o[v,:3]=np.clip(o[v][:,:3]*k,0,255);r=np.flatnonzero(v.any(1))[0]
        for z,q in ((o[:r+30],pt),(o[r+30:],pal)):w=z[...,3]>0;z[w,:3]=q[((z[w][:,None,:3].astype(float)-q[None])**2).sum(2).argmin(1)]
        R.append(o)
    return R
def zone(R):
    """boite du visage deduite des images : la ou au moins deux expressions s'ecartent nettement du neutre"""
    n=R[0][...,:3].astype(int);d=sum((np.abs(e[...,:3].astype(int)-n).sum(2)>110).astype(int) for e in R[1:])>1;y,x=np.nonzero(d);a,b=np.percentile(x,[1.5,98.5]);c,e=np.percentile(y,[1.5,98.5]);return int(a)-3,int(c)-3,int(b)+4,int(e)+4
def expressions(D,C):
    """boucle d'expressions -> bustes 116x112 (96x112 pour le heros), jamais rognes. Toutes les images partagent une grille ; hors du visage, tout vient du portrait neutre,
    et la frange du neutre reste devant : une meche ne peut ni bouger ni se dedoubler."""
    q=C['portraits'];g=Image.open(os.path.join(D,'expressions.gif'));F=[]
    for i in range(g.n_frames):g.seek(i);F.append(detourer(g.convert('RGBA')))
    B=[x.getbbox() for x in F];c=(min(b[0] for b in B),min(b[1] for b in B),max(b[2] for b in B),max(b[3] for b in B));p=(c[3]-c[1])/q['hauteur']
    c=(max(0,round(c[0]-2*p)),max(0,round(c[1]-p)),min(g.width,round(c[2]+2*p)),c[3]);R=reduire_ensemble([x.crop(c) for x in F],p);R=palette(R,q['couleurs']);n=R[0];h,w=n.shape[:2]
    x0,y0,x1,y1=q['visage'] if any(q.get('visage',[0])) else zone(R);y,x=np.mgrid[:h,:w];m=(x>=x0)&(x<x1)&(y>=y0)&(y<y1)&(n[...,3]>0)
    ch=np.array(q['cheveux']) if q.get('cheveux') else None;est=lambda o:(np.abs(o[...,:3].astype(int)[...,None,:]-ch).sum(3).min(2)<q.get('tol',30)) if ch is not None else np.zeros((h,w),bool)
    H=est(n)&(y<q.get('frange',0));O=[n]
    for e in R[1:]:
        z=n.copy();k=m&~H&(e[...,3]>0);z[k]=e[k];f=k&est(e)&(y<q.get('frange',0));z[f]=[*q.get('peau',[0,0,0]),255];O.append(z) # meche deplacee dans l'expression : la peau reprend sa place
    L=96 if os.path.basename(D).startswith('heros') else 116;assert w<=L or L==96,('buste trop large',D,w);S=Image.new('RGBA',(L*len(O),112));dx=(L-w)//2+(q.get('dx',0) if L==96 else 0)
    for i,o in enumerate(O):
        t=Image.new('RGBA',(L,112));t.paste(Image.fromarray(o),(dx,112-h));S.paste(t,(L*i,0))
    return S
def retouche(o,v,C,pal):
    """correction de costume (reglage 'cou') : le col du manteau ne passe plus devant l'echarpe. Sur chaque ligne de l'anneau, on part de l'echarpe
    vers le cote du col et l'on retisse en rouge ce qui n'est ni peau, ni cuir, jusqu'a retrouver l'echarpe ou le bord"""
    q=C.get('cou')
    if not q or v not in q['vues']:return o
    dx,sens,larg,haut=q['vues'][v];c=o[...,:3].astype(int);V=o[...,3]>0;R=V&(c[...,0]>95)&(c[...,1]<62)&(c[...,2]<80)&(c[...,0]-c[...,1]>70);t=np.flatnonzero(V.any(1))[0];m=int(round(ancre(o)))+dx;T=o.copy()
    y0=next((y for y in range(t+28,min(len(o),t+56)) if R[y,m-2:m+3].sum()>=4 and R[min(y+1,len(o)-1),m-2:m+3].sum()>=3),None)
    if y0 is None:return o
    A,B,N=[np.array([*k,255],np.uint8) for k in q['tons']]
    vif=lambda y,z:(c[y,z][2]>c[y,z][0]+8 and c[y,z][2]>45) or (c[y,z][0]>140 and 90<c[y,z][1]<215 and c[y,z][2]<100 and c[y,z][0]-c[y,z][2]>85 and c[y,z][1]>c[y,z][2]*1.7) # bleu du manteau ou galon
    for y in range(y0-4,y0+haut):
        ys=y if y>=y0 else y0;x=m
        while 0<x<o.shape[1]-1 and (R[ys,x] or R[ys,x+sens]):x+=sens # bord de l'anneau
        if y<y0: # pointe du col au-dessus de l'anneau : ombre sous le menton
            for z in range(max(0,min(m,x+sens*larg)),min(o.shape[1],max(m,x+sens*larg)+1)):
                if V[y,z] and vif(y,z):T[y,z]=N
            continue
        L=[]
        for k in range(1,larg+1):
            z=x+sens*(k-1) if not R[ys,x] else x+sens*k
            if not 0<=z<o.shape[1] or not V[y,z]:break
            r,g,b=c[y,z];peau=r>200 and g>125 and b>70 and not vif(y,z);cuir=70<r<165 and 38<g<100 and b<75 and r-b>45 and not vif(y,z)
            if peau or cuir or (R[y,z] and k>1):break
            L.append(z)
        if not any(vif(y,z) for z in L):continue
        libre=len(L)==larg or (L and not V[y,min(max(L[-1]+sens,0),o.shape[1]-1)])
        for i,z in enumerate(L):T[y,z]=N if libre and i==len(L)-1 else B if (y-y0) in (2,haut-1) else A
    return T
def gomme(o,v,C):
    """reglage 'gomme' : le cristal du casque, fixe devant, ne depasse pas quand on voit le personnage de dos"""
    if v not in C.get('gomme',{}):return o
    o=o.copy();c=o[...,:3].astype(int);V=o[...,3]>0;t=np.flatnonzero(V.any(1))[0];cu=V&(c[...,0]-c[...,2]>45)&(c[...,0]>90)
    for y in range(t,t+C['gomme'][v]): # rien ne depasse du bord droit du casque, dont le contour est referme
        k=np.flatnonzero(cu[y])
        if len(k)<4:o[y,(V[y]&((c[y,:,2]>c[y,:,0]+15)|(np.arange(o.shape[1])>ancre(o)+8)))]=0;continue
        o[y,k[-1]+1:]=0
        if k[-1]+1<o.shape[1]:o[y,k[-1]+1]=[34,16,20,255]
    return o
def greffe(a,o,q):
    """reglage 'greffe' [image, x0, y0, x1, y1] : la pose de repos recoit de la marche ce qui lui manque (une pelle derriere l'epaule), sans rien recouvrir ; coordonnees prises depuis l'axe et le haut de la tete"""
    x0,y0,x1,y1=q;W2=max(0,-x0-int(ancre(a)))+2;a=np.pad(a,((0,0),(W2,2),(0,0)));A=int(round(ancre(a)));B=int(round(ancre(o)));u=np.flatnonzero((a[...,3]>0).any(1))[0];w=np.flatnonzero((o[...,3]>0).any(1))[0]
    for y in range(y0,y1):
        for x in range(x0,x1):
            if 0<=B+x<o.shape[1] and 0<=A+x<a.shape[1] and o[w+y,B+x,3] and not a[u+y,A+x,3]:a[u+y,A+x]=o[w+y,B+x]
    return poussiere(a,6)
def poussiere(o,n=3):
    """pixels perdus : tout morceau detache d'au plus n pixels disparait"""
    V=o[...,3]>0;o=o.copy();vu=np.zeros_like(V)
    for y,x in np.argwhere(V):
        if vu[y,x]:continue
        P=[(y,x)];vu[y,x]=True
        for i,j in P:
            for u in(-1,0,1):
                for w in(-1,0,1):
                    a,b=i+u,j+w
                    if 0<=a<V.shape[0] and 0<=b<V.shape[1] and V[a,b] and not vu[a,b]:vu[a,b]=True;P.append((a,b))
        if len(P)<=n:
            for p in P:o[p]=0
    return o
FEN=[8,30] # lignes de la tete qui servent d'axe (reglage 'ancre')
def ancre(o):
    v=o[...,3]>0;r=np.flatnonzero(v.any(1));k=np.flatnonzero(v[r[0]+FEN[0]:r[0]+FEN[1]].any(0));return (k[0]+k[-1])/2 if FEN[0]!=8 else k.mean()
def unir(o,C,pal):
    """piece cousue dessinee tantot sur une jambe, tantot sur l'autre : le pantalon redevient uni dans toutes les vues"""
    if 'piece' not in C:return o
    o=o.copy();b=bas(o);z=o[max(0,b-42):b-18];m=(np.abs(z[...,:3].astype(int)-C['piece']).sum(2)<C.get('tol',60))&(z[...,3]>0);z[m,:3]=pal[((pal-C['pantalon'])**2).sum(1).argmin()];return o
def bas(o):return int(np.flatnonzero((o[...,3]>0).any(1))[-1])
ZT=[.10,.27] # part de la hauteur ou lire la tete (reglage 'tete', pour ceux dont un accessoire depasse au-dessus)
def tete(o):
    """largeur de la tete : plus long trait plein des lignes hautes (une canne ou un baton a cote ne compte pas)"""
    V=o[...,3]>0;r=np.flatnonzero(V.any(1));t,h=r[0],r[-1]-r[0]+1;L=[]
    for y in range(t+int(h*ZT[0]),t+int(h*ZT[1])):
        m=n=0
        for q in V[y]:n=n+1 if q else 0;m=max(m,n)
        L.append(m)
    return float(np.median(L))
def carrures(D,C,P5,pal):
    """le modele dessine souvent la tete plus etroite sur la planche des cinq vues que dans la marche : le personnage gonflerait a chaque depart.
    L'ecart mesure est partage entre l'arret et la marche -> facteurs de largeur par vue"""
    A=[1.]*5;M={}
    if C.get('carrure')==0:return A,M
    for l,v in enumerate(VUES):
        f=os.path.join(D,f'marche_{v}.gif')
        if os.path.exists(f):q=float(np.clip(np.median([tete(o) for o in cycle(f,len(P5[l]),pal,P5[l])])/tete(P5[l]),.85,1.3));k=1 if v in C.get('repos',{}) else 0;A[l]=q**.6;M[v]=q**-.4
    for l,(a,b) in ((1,(0,2)),(3,(2,4))): # les trois quarts sans marche prennent la moyenne de leurs voisines
        if VUES[l] not in M:A[l]=(A[a]*A[b])**.5
    return A,M
def planche(nom):
    global W,H,G
    D=os.path.join(ICI,nom);C=json.load(open(os.path.join(D,'reglage.json')));ZT[:]=C.get('tete',[.10,.27]);W,H,G=C.get('cellule',[96,120,112]);P5=tour(os.path.join(D,'tour.png'),C);tons=lambda P:np.array(sorted({tuple(c[:3]) for a in P for c in a.reshape(-1,4) if c[3]}),float);A,M=carrures(D,C,P5,tons(P5))
    if any(abs(x-1)>.01 for x in A):P5=tour(os.path.join(D,'tour.png'),C,A)
    pal=tons(P5);S=Image.new('RGBA',(W*23,H*5));FEN[:]=C.get('ancre',[8,30])
    def pose(o,col,l,dy=0):S.paste(Image.fromarray(o),(col*W+round(W/2-ancre(o)),l*H+G-1-bas(o)+dy))
    for l,v in enumerate(VUES):
        a=unir(P5[l],C,pal);brut=a;a=gomme(a,v,C);jb=C.get('jambes',34);k=C.get('repos',{}).get(v)
        if k is not None: # la pose de repos vient de la marche (pieds joints) quand la planche tient l'accessoire autrement
            a=cycle(os.path.join(D,f'marche_{v}.gif'),len(a),pal,a,x=M.get(v,1))[k];y=np.flatnonzero((a[...,3]>0).any(1));x=np.flatnonzero((a[...,3]>0).any(0));a=a[y[0]:y[-1]+1,x[0]:x[-1]+1]
        g=C.get('greffe',{}).get(v)
        if g:a=greffe(a,cycle(os.path.join(D,f'marche_{v}.gif'),len(a),pal,a,x=M.get(v,1))[g[0]],g[1:])
        for i,d in enumerate((0,1,1,0)): # respiration : le buste descend d'un pixel, les jambes ne bougent pas
            b=a.copy()
            if d:c=len(a)-jb;h=a[:c];b[:c]=0;m=np.zeros_like(a);m[1:c+1]=h;k=m[...,3]>0;b[k]=m[k]
            pose(b,i,l)
        for i in (20,21):pose(a,i,l)
        c=a.copy() # paupieres : peau sur l'oeil, cil sur l'avant-derniere ligne
        for x0,y0,x1,y1 in C.get('yeux',{}).get(v,[]):
            R=c[y0:y1,x0:x1];R[...]=[*pal[((pal-C['peau'])**2).sum(1).argmin()],255];c[y1-2,x0:x1]=[*pal[((pal-C['cil'])**2).sum(1).argmin()],255]
        pose(c,22,l)
        for x0,y0,x1,y1 in C.get('paupieres',{}).get(v,[]):
            u=1 if v in C.get('repos',{}) or C.get('paupieres_finales') else A[l];x0,x1=(x0 if u==1 else int(np.floor(W/2+(x0-W/2)*u+.35))),(x1 if u==1 else int(np.ceil(W/2+(x1-W/2)*u-.35))) # memes yeux, en coordonnees de cellule : la paupiere prend la peau juste au-dessous
            r=[S.getpixel((22*W+x,l*H+y1+C.get('sous',0))) for x in range(x0,x1)];p=max(set(r),key=r.count)
            for x in range(x0,x1):
                for y in range(y0,y1):S.putpixel((22*W+x,l*H+y),p if y!=y1-2 else tuple(C.get('cil',[50,20,26]))+(255,))
        for allure,d in (('marche',4),('course',12)):
            f=os.path.join(D,f'{allure}_{v}.gif')
            if not os.path.exists(f):f=os.path.join(D,f'marche_{v}.gif');allure='marche'
            if not os.path.exists(f):
                for i in range(8):pose(a,d+i,l)
                continue
            R=C.get(allure,{});L=cycle(f,R.get('hauteur',{}).get(v,len(brut)),pal,brut if k is None else a,'cou' in C,M.get(v,1));L=[unir(retouche(o,v,C,pal) if allure=='marche' else o,C,pal) for o in L];L=[poussiere(gomme(o,v,C)) for o in L]
            ht=[bas(o)-np.flatnonzero((o[...,3]>0).any(1))[0] for o in L];vol={k:max(ht)-ht[k]+R.get('elan',2) for k in R.get('vol',[])} # phases de vol : la tete reste a hauteur, ce sont les pieds qui quittent le sol
            for i,k in enumerate(R.get('ordre',{}).get(v,range(8))):pose(L[k],d+i,l,-R.get('saut',{}).get(v,[0]*8)[i]-vol.get(k,0))
    os.makedirs(os.path.join(ICI,'../../assets/hd'),exist_ok=True);S.save(os.path.join(ICI,'../../assets/hd',nom+'.png'))
    if os.path.exists(os.path.join(D,'expressions.gif')):expressions(D,C).save(os.path.join(ICI,'../../assets/hd',nom+'_p.png')) # sans boucle d'expressions, pas de portrait : le jeu garde l'ancien
    return S
if __name__=='__main__':
    for n in sys.argv[1:]:
        S=planche(n);print(n,S.size)
        if os.environ.get('VOIR'):V=Image.new('RGBA',S.size,(110,143,90,255));V.paste(S,(0,0),S);[V.crop((W*k,0,W*(k+8),H*5)).resize((W*16,H*10),0).save(os.environ['VOIR']+f'_{q}.png') for q,k in (('marche',4),('course',12))];V.crop((22*W,0,23*W,3*H)).resize((W*4,H*12),0).save(os.environ['VOIR']+'_clin.png')
