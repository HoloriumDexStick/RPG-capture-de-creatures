"""planches d'objets -> assets/icons.png : une case de 128 px par objet, dans l'ordre de src/data/items.ts. Usage : python3 tools/art/fin/objets.py"""
from PIL import Image
import numpy as np, os, re
D=os.path.dirname(os.path.abspath(__file__));A=os.path.join(D,'../../..');T=128
P=[('lanternes',3,3,'verre argent or heures eveil echo abysse felure astrale'),('soins_tresors',4,3,'baie nectar elixir infusion braisette miel eclat_sagesse coeur_givre prisme_pur poussiere perle plume_or'),('cles_sceaux',3,3,'luminaire aiguille sceau_seve sceau_roche sceau_onde sceau_sable sceau_brume sceau_braise sceau_givre')]
def lots(v,n):
    """bandes occupées ; on fusionne les plus proches jusqu'à en garder n"""
    e=np.flatnonzero(np.diff(np.r_[0,v.astype(int),0]));L=[[a,b] for a,b in zip(e[::2],e[1::2])]
    while len(L)>n:
        i=min(range(len(L)-1),key=lambda i:L[i+1][0]-L[i][1]);L[i][1]=L.pop(i+1)[1]
    return L if len(L)==n else [[round(i*len(v)/n),round((i+1)*len(v)/n)] for i in range(n)]
F={}
for f,nx,ny,ids in P:
    im=Image.open(f'{D}/objets/{f}.png').convert('RGBA');a=np.asarray(im)[...,3]>40;ids=ids.split()
    for j,(y0,y1) in enumerate(lots(a.sum(1)>2,ny)):
        for i,(x0,x1) in enumerate(lots(a[y0:y1].sum(0)>1,nx)):
            c=im.crop((x0,y0,x1,y1));c=c.crop(c.getchannel('A').point(lambda v:255*(v>40)).getbbox());F[ids[j*nx+i]]=c
ordre=re.findall(r"^I\('(\w+)'",open(A+'/src/data/items.ts').read(),re.M);assert set(ordre)==set(F),set(ordre)^set(F)
o=Image.new('RGBA',(T*len(ordre),T))
for k,n in enumerate(ordre):
    c=F[n];s=(T-6)/max(c.size);p=Image.new('RGBA',c.size);p.alpha_composite(c);p=p.convert('RGBa').resize((round(c.width*s),round(c.height*s)),Image.LANCZOS).convert('RGBA');o.alpha_composite(p,(k*T+(T-p.width)//2,(T-p.height)//2))
o.save(A+'/assets/icons.png',optimize=True);print(len(ordre),'objets',os.path.getsize(A+'/assets/icons.png')//1024,'Ko')
