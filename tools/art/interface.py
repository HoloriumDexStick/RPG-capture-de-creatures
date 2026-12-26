"""planches peintes de l'interface -> assets/signes.png (9 signes puis 12 icônes de menu, cases de 48 px). Usage : python3 tools/art/interface.py"""
from PIL import Image
import numpy as np, os
D=os.path.dirname(os.path.abspath(__file__));A=os.path.join(D,'../../assets');T=48
o=Image.new('RGBA',(T*21,T))
def range_(nom,C,L,k0):
    im=Image.open(D+'/../../dessins/interface/'+nom).convert('RGBA');W,H=im.width/C,im.height/L
    for k in range(C*L):
        c=im.crop((round(k%C*W),round(k//C*H),round((k%C+1)*W),round((k//C+1)*H)));c=c.crop(c.getchannel('A').point(lambda v:255*(v>40)).getbbox())
        s=(T-2)/max(c.size);p=c.convert('RGBa').resize((round(c.width*s),round(c.height*s)),Image.LANCZOS).convert('RGBA');o.alpha_composite(p,((k0+k)*T+(T-p.width)//2,(T-p.height)//2))
range_('signes.png',3,3,0);range_('menu.png',4,3,9);o.save(A+'/signes.png',optimize=True)
print(os.path.getsize(A+'/signes.png')//1024,'Ko')
