"""planches peintes de l'interface -> assets/signes.png (9 signes puis 12 icônes de menu, cases de 48 px), assets/monture.png (l'ombre qui porte le héros sur l'eau : face, profil, dos) et assets/monde.webp (carte du monde). Usage : python3 tools/art/fin/interface.py"""
from PIL import Image
import numpy as np, os
D=os.path.dirname(os.path.abspath(__file__));A=os.path.join(D,'../../../assets');T=48
o=Image.new('RGBA',(T*21,T))
def range_(nom,C,L,k0):
    im=Image.open(D+'/interface/'+nom).convert('RGBA');W,H=im.width/C,im.height/L
    for k in range(C*L):
        c=im.crop((round(k%C*W),round(k//C*H),round((k%C+1)*W),round((k//C+1)*H)));c=c.crop(c.getchannel('A').point(lambda v:255*(v>40)).getbbox())
        s=(T-2)/max(c.size);p=c.convert('RGBa').resize((round(c.width*s),round(c.height*s)),Image.LANCZOS).convert('RGBA');o.alpha_composite(p,((k0+k)*T+(T-p.width)//2,(T-p.height)//2))
range_('signes.png',3,3,0);range_('menu.png',4,3,9);o.save(A+'/signes.png',optimize=True)
# monture : trois vues à 64 px par unité, posées sur la même ligne ; de dos, la queue est du côté du spectateur
im=Image.open(D+'/interface/monture.png').convert('RGBA');W=im.width/3;m=Image.new('RGBA',(160*3,96))
for k in range(3):
    c=im.crop((round(k*W),0,round((k+1)*W),im.height));c=c.crop(c.getchannel('A').point(lambda v:255*(v>40)).getbbox());s=140/c.width if k==1 else 104/c.width
    if k==2:c=c.transpose(Image.FLIP_TOP_BOTTOM)
    p=c.convert('RGBa').resize((round(c.width*s),round(c.height*s)),Image.BOX).convert('RGBA');a=p.getchannel('A').point(lambda v:255*(v>120));p.putalpha(a);m.alpha_composite(p,(k*160+(160-p.width)//2,94-p.height))
m.save(A+'/monture.png',optimize=True)
Image.open(D+'/interface/monde.png').convert('RGB').save(A+'/monde.webp',quality=93,method=6);print(os.path.getsize(A+'/signes.png')//1024,'+',os.path.getsize(A+'/monde.webp')//1024,'Ko')
