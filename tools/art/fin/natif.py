"""image « façon pixel » -> vrais sprites : grille retrouvée par programmation dynamique, une couleur par case, palette commune"""
import sys
from PIL import Image
import numpy as np
def coupes(g,p,tol=.34):
    """n/p cases exactement : la taille reste la même d'une image à l'autre ; les coupes se calent sur les vrais bords"""
    n=len(g);N=max(1,round(n/p));g=np.minimum(g/(g.mean()+1e-6),4);G=np.r_[0,g[:n-1],0];lo,hi=max(2,int(np.floor(p*(1-tol)))),int(np.ceil(p*(1+tol)))
    S=np.full(n+1,-1e9);S[0]=0;T=[]
    for k in range(N):
        U=np.full(n+1,-1e9);B=np.zeros(n+1,int)
        for d in range(lo,hi+1):
            c=np.r_[np.full(d,-1e9),S[:n+1-d]]-.9*((d-p)/p*3)**2;m=c>U;U[m]=c[m];B[m]=np.arange(n+1)[m]-d
        # derive bornee par rapport a la grille reguliere
        e=np.abs(np.arange(n+1)-(k+1)*n/N);S=np.where(e<p*1.6,U+G,-1e9);T.append(B)
    R=[n];i=n
    for B in T[::-1]:i=int(B[i]);R.append(i)
    return R[::-1]
def figures(im):
    a=np.asarray(im)[...,3]>128;c=a.sum(0)>3;e=np.flatnonzero(np.diff(np.r_[0,c.astype(int),0]))
    return [(s,t) for s,t in zip(e[::2],e[1::2]) if t-s>40]
def reduire(im,p):
    A=np.asarray(im).astype(float);m=A[...,3:]/255;C=A[...,:3]*m
    dx=np.abs(np.diff(np.c_[C,m*200],axis=1)).sum(2).clip(0,200).sum(0);dy=np.abs(np.diff(np.concatenate([C,m*200],2),axis=0)).sum(2).clip(0,200).sum(1)
    X=coupes(np.r_[dx,0],p);Y=coupes(np.r_[dy,0],p)
    o=np.zeros((len(Y)-1,len(X)-1,4),np.uint8)
    for j in range(len(Y)-1):
        for i in range(len(X)-1):
            h,w=Y[j+1]-Y[j],X[i+1]-X[i];b,c=(h>4),(w>4)
            q=A[Y[j]+b:Y[j+1]-b,X[i]+c:X[i+1]-c].reshape(-1,4)
            if len(q)==0 or (q[:,3]>128).mean()<.5:continue
            q=q[q[:,3]>128][:,:3];d=((q[:,None]-q[None])**2).sum(2)**.5;o[j,i]=[*q[d.sum(1).argmin()],255]
    return o
def palette(L,n):
    P=np.concatenate([o[o[...,3]>0][:,:3] for o in L]);im=Image.fromarray(P.reshape(1,-1,3).astype(np.uint8)).quantize(n,method=Image.Quantize.MAXCOVERAGE,kmeans=3,dither=0)
    pal=np.array(im.getpalette()[:n*3]).reshape(-1,3).astype(float);R=[]
    for o in L:
        q=o.copy();v=q[...,3]>0;k=((q[v][:,None,:3].astype(float)-pal[None])**2).sum(2).argmin(1);q[v,:3]=pal[k];R.append(q)
    return R
