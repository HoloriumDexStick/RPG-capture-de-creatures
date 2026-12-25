"""Planche fine d'un personnage : python3 tools/art/fin/monter.py heros_a
Sources (dossier du personnage) : tour.png = 5 vues, marche_<vue>.gif et course_<vue>.gif = 8 images, portraits.png = grille d'expressions, reglage.json.
Sortie assets/hd/<nom>.png : lignes face, 3/4 face, profil, 3/4 dos, dos ; colonnes 0-3 repos, 4-11 marche,
12-19 course, 20-21 geste, 22 clignement. Cellule 96x120, sol a y=112. Accordee a src/render/sprite.ts."""
import json,os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from natif import *
ICI=os.path.dirname(os.path.abspath(__file__));W,H,G=96,120,112;VUES=['s','se','e','ne','n']
def tour(f,pas,n):
    im=Image.open(f).convert('RGBA');L=[]
    for s,t in figures(im):
        c=im.crop((max(0,s-6),0,min(im.width,t+6),im.height));bb=Image.fromarray(((np.asarray(c)[...,3]>128)*255).astype(np.uint8)).getbbox();c=c.crop((max(0,bb[0]-3),bb[1]-3,bb[2]+3,bb[3]+3))
        o=reduire(c,pas);v=o[...,3]>0;r=np.flatnonzero(v.any(1));k=np.flatnonzero(v.any(0));L.append(o[r[0]:r[-1]+1,k[0]:k[-1]+1])
    return palette(L,n)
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
def cycle(f,h,pal,ref):
    """toutes les images d'une boucle sur la meme grille, ramenees a la palette du personnage"""
    g=Image.open(f);F=[]
    for i in range(g.n_frames):g.seek(i);F.append(detourer(g.convert('RGBA')))
    B=[x.getbbox() for x in F];p=sorted(b[3]-b[1] for b in B)[len(B)//2]/h;c=(max(0,min(b[0] for b in B)-4),max(0,min(b[1] for b in B)-4),min(g.width,max(b[2] for b in B)+4),min(g.height,max(b[3] for b in B)+4));R=[]
    def tete(o):r=np.flatnonzero((o[...,3]>0).any(1))[0];z=o[r+4:r+26].reshape(-1,4);z=z[(z[:,3]>0)&(z[:,:3].astype(int).sum(1)>200)];return z[:,:3].astype(float).mean(0)
    O=[reduire(x.crop(c),p) for x in F];k=np.clip(tete(ref)/np.mean([tete(o) for o in O],0),.85,1.18) # meme teinte que la pose de repos
    pt=ref[np.flatnonzero((ref[...,3]>0).any(1))[0]:][:30].reshape(-1,4);pt=np.unique(pt[pt[:,3]>0][:,:3],axis=0).astype(float);pt=np.concatenate([pt,pal[(pal[:,0]>110)&(pal[:,1]<70)&(pal[:,2]<90)]]) # la tete n'emploie que ses couleurs et les rouges de l'echarpe
    for o in O:
        v=o[...,3]>0;o[v,:3]=np.clip(o[v][:,:3]*k,0,255);r=np.flatnonzero(v.any(1))[0]
        for z,q in ((o[:r+30],pt),(o[r+30:],pal)):w=z[...,3]>0;z[w,:3]=q[((z[w][:,None,:3].astype(float)-q[None])**2).sum(2).argmin(1)]
        R.append(o)
    return R
def portraits(D,C):
    """grille d'expressions -> bustes 96x112 ; seul le visage change : cheveux et vetements viennent du portrait neutre, rien ne tremble"""
    im=Image.open(os.path.join(D,'portraits.png')).convert('RGBA');q=C['portraits'];X,Y=q['colonnes'],q['lignes'];L=[]
    for j in range(Y):
        for i in range(X):
            c=im.crop((im.width*i//X,round(im.height*j/Y+q.get('dy',[0]*Y)[j]),im.width*(i+1)//X,round(im.height*(j+1)/Y+q.get('dy',[0]*Y+[0])[j+1])));b=Image.fromarray(((np.asarray(c)[...,3]>128)*255).astype(np.uint8)).getbbox();L.append(reduire(c.crop(b),(b[3]-b[1])/q['hauteur']))
    L=palette(L,q['couleurs']);O=[]
    def poser(o,x,y):
        z=np.zeros((112,96,4),np.uint8);h,w=o.shape[:2]
        for (a,b) in ((0,0),):
            y0,x0=max(0,y),max(0,x);y1,x1=min(112,y+h),min(96,x+w);z[y0:y1,x0:x1]=o[y0-y:y1-y,x0-x:x1-x]
        return z
    n=poser(L[0],(96-L[0].shape[1])//2,112-len(L[0]));x0,y0,x1,y1=q['visage'];O.append(n)
    for o in L[1:]:
        best=None
        for dx in range(-6,7):
            for dy in range(-6,7):
                z=poser(o,(96-L[0].shape[1])//2+dx,112-len(o)+dy);e=np.abs(z[...,:3].astype(int)-n[...,:3])[y0-12:y1+4,x0-8:x1+8].clip(0,90).sum()
                if best is None or e<best[0]:best=(e,z)
        z=n.copy();m=np.zeros((112,96),bool);m[y0:y1,x0:x1]=True;m&=best[1][...,3]>0;z[m]=best[1][m];O.append(z)
    S=Image.new('RGBA',(96*len(O),112))
    for i,o in enumerate(O):S.paste(Image.fromarray(o),(96*i,0))
    return S
def ancre(o):
    v=o[...,3]>0;r=np.flatnonzero(v.any(1));return np.flatnonzero(v[r[0]+8:r[0]+30].any(0)).mean()
def bas(o):return int(np.flatnonzero((o[...,3]>0).any(1))[-1])
def planche(nom):
    D=os.path.join(ICI,nom);C=json.load(open(os.path.join(D,'reglage.json')));P5=tour(os.path.join(D,'tour.png'),C['pas'],C['couleurs'])
    pal=np.array(sorted({tuple(c[:3]) for a in P5 for c in a.reshape(-1,4) if c[3]}),float);S=Image.new('RGBA',(W*23,H*5))
    def pose(o,col,l,dy=0):S.paste(Image.fromarray(o),(col*W+round(W/2-ancre(o)),l*H+G-1-bas(o)+dy))
    for l,v in enumerate(VUES):
        a=P5[l];jb=C['jambes']
        for i,d in enumerate((0,1,1,0)): # respiration : le buste descend d'un pixel, les jambes ne bougent pas
            b=a.copy()
            if d:c=len(a)-jb;h=a[:c];b[:c]=0;m=np.zeros_like(a);m[1:c+1]=h;k=m[...,3]>0;b[k]=m[k]
            pose(b,i,l)
        for i in (20,21):pose(a,i,l)
        c=a.copy() # paupieres : peau sur l'oeil, cil sur l'avant-derniere ligne
        for x0,y0,x1,y1 in C['yeux'].get(v,[]):
            R=c[y0:y1,x0:x1];R[...]=[*pal[((pal-C['peau'])**2).sum(1).argmin()],255];c[y1-2,x0:x1]=[*pal[((pal-C['cil'])**2).sum(1).argmin()],255]
        pose(c,22,l);
        for allure,d in (('marche',4),('course',12)):
            f=os.path.join(D,f'{allure}_{v}.gif')
            if not os.path.exists(f):f=os.path.join(D,f'marche_{v}.gif');allure='marche'
            if not os.path.exists(f):
                for i in range(8):pose(a,d+i,l)
                continue
            R=C[allure];L=cycle(f,R['hauteur'][v],pal,a)
            for k in R.get('sans_piece',{}).get(v,[]): # piece cousue dessinee sur la mauvaise jambe : retour a la couleur du pantalon
                o=L[k];b=bas(o);z=o[b-50:b-18];m=(np.abs(z[...,:3].astype(int)-C['piece']).sum(2)<C.get('tol',60))&(z[...,3]>0);z[m,:3]=pal[((pal-C['pantalon'])**2).sum(1).argmin()]
            ht=[bas(o)-np.flatnonzero((o[...,3]>0).any(1))[0] for o in L];vol={k:max(ht)-ht[k]+R.get('elan',2) for k in R.get('vol',[])} # phases de vol : la tete reste a hauteur, ce sont les pieds qui quittent le sol
            for i,k in enumerate(R.get('ordre',{}).get(v,range(8))):pose(L[k],d+i,l,-R.get('saut',{}).get(v,[0]*8)[i]-vol.get(k,0))
    os.makedirs(os.path.join(ICI,'../../../assets/hd'),exist_ok=True);S.save(os.path.join(ICI,'../../../assets/hd',nom+'.png'))
    if 'portraits' in C:portraits(D,C).save(os.path.join(ICI,'../../../assets/hd',nom+'_p.png'))
    return S
if __name__=='__main__':
    for n in sys.argv[1:]:
        S=planche(n);print(n,S.size)
        if os.environ.get('VOIR'):V=Image.new('RGBA',S.size,(110,143,90,255));V.paste(S,(0,0),S);[V.crop((W*k,0,W*(k+8),H*5)).resize((W*16,H*10),0).save(os.environ['VOIR']+f'_{q}.png') for q,k in (('marche',4),('course',12))];V.crop((22*W,0,23*W,3*H)).resize((W*4,H*12),0).save(os.environ['VOIR']+'_clin.png')
