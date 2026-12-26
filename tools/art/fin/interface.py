"""planches peintes de l'interface -> assets/signes.png (9 signes, cases de 48 px) et assets/monde.webp (carte du monde). Usage : python3 tools/art/fin/interface.py"""
from PIL import Image
import numpy as np, os
D=os.path.dirname(os.path.abspath(__file__));A=os.path.join(D,'../../../assets');T=48
im=Image.open(D+'/interface/signes.png').convert('RGBA');W=im.width/3;o=Image.new('RGBA',(T*9,T))
for k in range(9):
    c=im.crop((round(k%3*W),round(k//3*W),round((k%3+1)*W),round((k//3+1)*W)));c=c.crop(c.getchannel('A').point(lambda v:255*(v>40)).getbbox())
    s=(T-2)/max(c.size);p=c.convert('RGBa').resize((round(c.width*s),round(c.height*s)),Image.LANCZOS).convert('RGBA');o.alpha_composite(p,(k*T+(T-p.width)//2,(T-p.height)//2))
o.save(A+'/signes.png',optimize=True)
Image.open(D+'/interface/monde.png').convert('RGB').save(A+'/monde.webp',quality=93,method=6);print(os.path.getsize(A+'/signes.png')//1024,'+',os.path.getsize(A+'/monde.webp')//1024,'Ko')
