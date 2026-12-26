"""planches d'objets -> assets/icons.png : une case de 128 px par objet, seize par rangée, dans l'ordre de src/data/items.ts. Usage : python3 tools/art/objets.py"""
from PIL import Image
import numpy as np, os, re
D=os.path.dirname(os.path.abspath(__file__));A=os.path.join(D,'../..');T=128
P=[('lanternes',3,3,'verre argent or heures eveil echo abysse felure astrale'),('soins_tresors',4,3,'baie nectar elixir infusion braisette miel eclat_sagesse coeur_givre prisme_pur poussiere perle plume_or'),('cles_sceaux',3,3,'luminaire aiguille sceau_seve sceau_roche sceau_onde sceau_sable sceau_brume sceau_braise sceau_givre'),
 ('remedes',4,4,'ambroisie elixir_royal baume antidote clochette huile collyre serpette brasier tartine soupe ragout gateau encens encens2 encens3'),
 ('elevage',4,4,'fruit_pv fruit_atk fruit_def fruit_mag fruit_res fruit_vit tisane arome_atk arome_def arome_mag arome_res arome_vit arome_neutre SANGLE medaille BRELOQUE'),
 ('tenus',4,4,'foulard monocle grelot coeur_ardent gourde ruban cape ecorce coquille loupe griffe_ivoire fiole_cou grelot_clair plume_hate double_anneau reserve'),
 ('tenus2',3,3,'montre marteau pendule plume_eleve sou miroir veilleuse_poche racine ancre')]
def lots(v,n):
    """bandes occupées ; on fusionne les plus proches jusqu'à en garder n"""
    e=np.flatnonzero(np.diff(np.r_[0,v.astype(int),0]));L=[[a,b] for a,b in zip(e[::2],e[1::2])]
    while len(L)>n:
        i=min(range(len(L)-1),key=lambda i:L[i+1][0]-L[i][1]);L[i][1]=L.pop(i+1)[1]
    return L if len(L)==n else [[round(i*len(v)/n),round((i+1)*len(v)/n)] for i in range(n)]
F={}
from scipy import ndimage as nd
import json
for f,nx,ny,ids in P:
    im=Image.open(f'{A}/dessins/objets/{f}.png').convert('RGBA');A0=np.asarray(im);a=A0[...,3]>40;ids=ids.split()
    if f in('lanternes','soins_tresors','cles_sceaux'):
        for j,(y0,y1) in enumerate(lots(a.sum(1)>2,ny)):
            for i,(x0,x1) in enumerate(lots(a[y0:y1].sum(0)>1,nx)):
                c=im.crop((x0,y0,x1,y1));c=c.crop(c.getchannel('A').point(lambda v:255*(v>40)).getbbox());F[ids[j*nx+i]]=c
        continue
    # chaque morceau de dessin rejoint la case de son centre : la fumée d'un voisin ne déborde jamais
    L,n=nd.label(a,np.ones((3,3)));H,W=a.shape;C0=nd.center_of_mass(a,L,range(1,n+1));T0=nd.sum(a,L,range(1,n+1));cell=np.array([-1]+[int(y*ny/H)*nx+int(x*nx/W) if t>6 else -1 for (y,x),t in zip(C0,T0)])[L]
    for k,nom in enumerate(ids):
        m=cell==k;q=A0.copy();q[~nd.binary_dilation(m,iterations=2)|(a&~m)]=0;ys,xs=np.nonzero(m);F[nom]=Image.fromarray(q[ys.min():ys.max()+1,xs.min():xs.max()+1])
src=open(A+'/src/data/items.ts').read();ordre=re.findall(r"^I\('(\w+)'",src,re.M);COL=dict(re.findall(r"^I\('(\w+)', '[^']+', '\w+', \d+, '\w+', '(#\w+)'",src,re.M))
def teinte(im,col):
    """colore la pierre grise du milieu (peu saturée) à la couleur de la statistique ou du type, le cuir et le métal ne changent pas"""
    a=np.asarray(im).astype(float).copy();r=a[...,:3];mx=r.max(-1);mn=r.min(-1);h,w=mx.shape;y,x=np.mgrid[:h,:w];
    if h>w*.8:cy,cx,R=h-w/2,w/2,w*.415
    else:cy,cx,R=h*.6,w/2,h*.27
    m=(np.hypot(x-cx,y-cy)<R)&(a[...,3]>200)
    c=np.array([int(col[i:i+2],16) for i in (1,3,5)],float);l=(mx/255.)[...,None];t=np.where(l<.6,c*(l/.6),c+(255-c)*(np.maximum(0,l-.6)/.4)**1.3);a[...,:3]=np.where(m[...,None],t,r);return Image.fromarray(a.clip(0,255).astype('uint8'))
def grave(im,k):
    """grave le symbole du type au milieu de la breloque"""
    M=json.load(open(A+'/assets/meta.json'))['pictos'];pl=Image.open(A+'/assets/pictos.png').convert('RGBA');z=pl.height;s=pl.crop((M.index(k)*z,0,(M.index(k)+1)*z,z)).getchannel('A');n=round(im.width*.44/z);s=s.resize((z*n,z*n),Image.NEAREST);x,y=(im.width-z*n)//2,round(im.height-im.width/2-z*n/2);im=im.copy()
    for d,c in(((n//2,n//2),(20,14,40,150)),((0,0),(255,250,235,235))):
        q=Image.new('RGBA',im.size);q.paste(Image.new('RGBA',s.size,c),(x+d[0],y+d[1]),s.point(lambda v:c[3] if v>100 else 0));im.alpha_composite(q)
    return im
for k in ordre:
    if k.startswith('sangle_'):F[k]=teinte(F['SANGLE'],COL[k])
    if k.startswith('breloque_'):F[k]=grave(teinte(F['BRELOQUE'],COL[k]),k[9:])
F.pop('SANGLE');F.pop('BRELOQUE')
for k in 'tartine soupe ragout gateau'.split():F.pop(k)  # repas retirés du jeu : leur place reste dans la planche
assert set(ordre)==set(F),set(ordre)^set(F)
C=16;o=Image.new('RGBA',(T*C,T*-(-len(ordre)//C)))
for k,n in enumerate(ordre):
    c=F[n];s=(T-6)/max(c.size);p=Image.new('RGBA',c.size);p.alpha_composite(c);p=p.convert('RGBa').resize((round(c.width*s),round(c.height*s)),Image.LANCZOS).convert('RGBA');o.alpha_composite(p,(k%C*T+(T-p.width)//2,k//C*T+(T-p.height)//2))
o.save(A+'/assets/icons.png',optimize=True);
# l'ordre dessiné est noté à côté de l'image : node tools/test.mjs objets vérifie qu'il est bien celui du jeu
open(A+'/assets/icons.ordre.json','w').write(json.dumps(ordre));print(len(ordre),'objets',os.path.getsize(A+'/assets/icons.png')//1024,'Ko')
