// Moteur de sculpture v2 : lancer de rayons sur volumes implicites avec relief orienté (poil, plume, écaille…).
// Compiler : bash tools/art/moteur/compiler.sh (sdf.wasm est fourni, inutile pour jouer ou construire).
typedef float f; typedef unsigned char u8;
#define SQ __builtin_sqrtf
#define AB __builtin_fabsf
#define FL __builtin_floorf
#define MAXP 1400
#define MAXPX (320*320)
static inline f mn(f a,f b){return a<b?a:b;} static inline f mx(f a,f b){return a>b?a:b;} static inline f cl(f x){return x<0?0:x>1?1:x;}
// 0 type,1-3 c,4-12 m,13-15 xyz,16 rr,17 br,18 k,19-21 a,22-24 b,25 l2,26 relief,27 amp,28 lon,29 lar,30-32 flux,33-35 S,36-38 T,39 n,40 u0,41 part,42 poly off,43 poly n,44 rayon flux,45 graine,46 ligne
#define NF 48
f prims[MAXP*NF]; f poly[60000]; f param[32]; int NP;
int o_prim[MAXPX]; f o_nx[MAXPX],o_ny[MAXPX],o_nz[MAXPX],o_x[MAXPX],o_y[MAXPX],o_z[MAXPX],o_d[MAXPX],o_ao[MAXPX],o_sh[MAXPX],o_h[MAXPX],o_id[MAXPX],o_sx[MAXPX],o_sy[MAXPX],o_sz[MAXPX],o_cov[MAXPX];
f* p_prims(){return prims;} f* p_poly(){return poly;} f* p_param(){return param;}
int* p_out(int i){ void* t[]={o_prim,o_nx,o_ny,o_nz,o_x,o_y,o_z,o_d,o_ao,o_sh,o_h,o_id,o_sx,o_sy,o_sz,o_cov}; return (int*)t[i]; }
static f at2(f y,f x){ f ax=AB(x),ay=AB(y),a=mn(ax,ay)/(mx(ax,ay)+1e-12f),s=a*a,r=((-.0464964749f*s+.15931422f)*s-.327622764f)*s*a+a; if(ay>ax)r=1.57079637f-r; if(x<0)r=3.14159274f-r; return y<0?-r:r; }
static f asn(f x){ return at2(x,SQ(mx(0,1-x*x))); }
static f hs(int x,int y,int z){ unsigned h=(unsigned)x*374761393u+(unsigned)y*668265263u+(unsigned)z*1274126177u; h=(h^(h>>13))*1274126177u; return (f)((h^(h>>16))>>8)/16777216.f; }
static f g_h,g_id;
// tuiles en quinconce couchées dans le sens du flux ; type 1 poil, 2 plume, 3 écaille, 4 laine, 5 peau plissée, 6 écorce
static f relief(const f*q,f X,f Y,f Z){
  int ty=(int)q[26]; f px=X-q[1],py=Y-q[2],pz=Z-q[3],u=px*q[30]+py*q[31]+pz*q[32],s=px*q[33]+py*q[34]+pz*q[35],t=px*q[36]+py*q[37]+pz*q[38],R=q[44];
  if(q[0]!=1.f){ f v=u/R; u=asn(v<-1?-1:v>1?1:v)*R; }
  u+=q[40]; f an=at2(s,t)/6.2831853f+.5f; int n=(int)q[39],sd=(int)q[45];
  if(ty==4){ // boucles de laine : cellules rondes
    f U=u/q[28],V=an*n,b=1e9f; int iu=(int)FL(U),iv=(int)FL(V); f id=0; for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){ int cv=((iv+i)%n+n)%n; f du=iu+j+.15f+.7f*hs(iu+j,cv,sd)-U,dv=iv+i+.15f+.7f*hs(iu+j,cv,sd+9)-V,d=du*du+dv*dv; if(d<b){b=d;id=hs(iu+j,cv,sd+3);} } g_id=id; return g_h=mx(0,1-b*1.7f); }
  if(ty==5){ f U=u/q[28]; f w=U+.25f*at2(s,t); w-=FL(w); g_id=.5f; return g_h=1-mx(0,1-AB(w-.5f)*7)*1.f; }
  if(ty==6){ f V=an*n+.35f*hs((int)FL(u/q[28]),0,sd); f w=V-FL(V); g_id=hs((int)FL(V),(int)FL(u/q[28]),sd); f z=u/q[28]+g_id; z-=FL(z); return g_h=mn(mn(w,1-w)*5,1)*mn(mn(z,1-z)*7,1)*(.6f+.4f*g_id); }
  f U=u/q[28],b=0,id=.5f; int r0=(int)FL(U); f L=ty==3?1.35f:ty==2?1.7f:1.95f;
  for(int j=0;j<2;j++){ int r=r0-j; f V=an*n+((r&1)?.5f:0); int c=(int)FL(V); f fr=V-c-.5f; c=(c%n+n)%n; f h=hs(r,c,sd),l=ty==3?L:L*(.78f+.3f*h),t2=(U-r)/l; if(t2>=1)continue;
    f hw=ty==1?.6f*(1-t2*t2*.35f-t2*.6f):ty==2?.54f*SQ(1-t2*t2*t2):.53f*SQ(mx(0,1-t2*t2*t2*t2)); f off=ty==1?(h-.5f)*.35f*t2:0; f a=AB(fr-off); if(a>hw)continue; f e=a/hw;
    f hh=(.3f+.7f*t2)*(ty==1?1-.45f*e*e:ty==2?1-.3f*e+(e<.13f?-.12f:0):1-.35f*e*e*e); if(hh>b){b=hh;id=h;} }
  g_id=id; return g_h=b;
}
static inline f prim(const f*q,f X,f Y,f Z){
  int t=(int)q[0];
  if(t==1){ f px=X-q[19],py=Y-q[20],pz=Z-q[21],h=cl((px*q[22]+py*q[23]+pz*q[24])/q[25]); f dx=px-q[22]*h,dy=py-q[23]*h,dz=pz-q[24]*h; return SQ(dx*dx+dy*dy+dz*dz)-(q[13]+(q[14]-q[13])*h); }
  f px=X-q[1],py=Y-q[2],pz=Z-q[3]; const f*m=q+4; f x=m[0]*px+m[3]*py+m[6]*pz,y=m[1]*px+m[4]*py+m[7]*pz,z=m[2]*px+m[5]*py+m[8]*pz;
  if(t==0){ f a=x/q[13],b=y/q[14],e=z/q[15],k0=SQ(a*a+b*b+e*e),u=a/q[13],v=b/q[14],w=e/q[15],k1=SQ(u*u+v*v+w*w); return k1<1e-9f?-mn(q[13],mn(q[14],q[15])):k0*(k0-1)/k1; }
  if(t==2){ f a=AB(x)-q[13],b=AB(y)-q[14],e=AB(z)-q[15],A=mx(a,0),B=mx(b,0),E=mx(e,0); return SQ(A*A+B*B+E*E)+mn(mx(a,mx(b,e)),0)-q[16]; }
  if(t==3){ f a=SQ(x*x+z*z)-q[13],b=y*q[15]; return SQ(a*a+b*b)-q[14]; }
  if(t==5){ f ff=cl((y/q[14]+1)/2),rr=q[13]*(1+(q[15]-1)*ff),a=SQ(x*x+z*z)-rr,b=AB(y)-q[14],A=mx(a,0),B=mx(b,0); return (SQ(A*A+B*B)+mn(mx(a,b),0))*(q[15]==1.f?1:.85f)-q[16]; }
  const f*v=poly+(int)q[42]; int n=(int)q[43]; f dd=1e9f,s=1; for(int i=0,j=n-2;i<n;j=i,i+=2){ f ex=v[j]-v[i],ey=v[j+1]-v[i+1],wx=x-v[i],wy=y-v[i+1],tt=cl((wx*ex+wy*ey)/(ex*ex+ey*ey+1e-9f)),bx=wx-ex*tt,by=wy-ey*tt,g=bx*bx+by*by; if(g<dd)dd=g; int c1=y>=v[i+1],c2=y<v[j+1],c3=ex*wy>ey*wx; if((c1&&c2&&c3)||(!c1&&!c2&&!c3))s=-s; }
  f e=s*SQ(dd)-q[14],w=AB(z)-q[13],A=mx(e,0),B=mx(w,0); return SQ(A*A+B*B)+mn(mx(e,w),0);
}
static int best; static f bh,bid;
static f D(const short*C,int n,f X,f Y,f Z,int rel){ f d=1e9f,bd=1e9f; best=-1; f H=1,I=.5f; for(int i=0;i<n;i++){ const f*q=prims+C[i]*NF; f cx=X-q[1],cy=Y-q[2],cz=Z-q[3],lim=mx(d+q[18],bd)+q[17]; if(lim<50&&lim>0&&cx*cx+cy*cy+cz*cz>lim*lim)continue; f e=prim(q,X,Y,Z),h=1,id=.5f; if(rel&&q[26]>0&&e<q[27]*1.6f&&e>-q[27]*3){ h=relief(q,X,Y,Z); id=g_id; e-=q[27]*(h-.35f); } if(e<bd){bd=e;best=C[i];H=h;I=id;} f k=q[18]; if(d-e>k)d=e; else if(e-d<k&&k>0){ f g=1-AB(d-e)/k; d=mn(d,e)-g*g*k*.25f; } } bh=H;bid=I; return d; }
static short cell[44*44][420]; static short cn[44*44];
void render(int w,int h){
  f*R=param,*U=param+3,*F=param+6,*L=param+9,cx=param[12],base=param[13],sc=param[14]; const int cs=8; int gw=(w+7)/8,gh=(h+7)/8; for(int i=0;i<gw*gh;i++)cn[i]=0; f dn=-1e9f,df=1e9f;
  for(int p=0;p<NP;p++){ f*q=prims+p*NF; f u=q[1]*R[0]+q[2]*R[1]+q[3]*R[2],v=q[1]*U[0]+q[2]*U[1]+q[3]*U[2],d=q[1]*F[0]+q[2]*F[1]+q[3]*F[2],r=q[17]+q[27]+.06f; dn=mx(dn,d+r);df=mn(df,d-r); int x0=(int)FL((cx+(u-r)*sc)/cs),x1=(int)FL((cx+(u+r)*sc)/cs),y0=(int)FL((base-(v+r)*sc)/cs),y1=(int)FL((base-(v-r)*sc)/cs); if(x0<0)x0=0;if(y0<0)y0=0;if(x1>=gw)x1=gw-1;if(y1>=gh)y1=gh-1; for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){int i=y*gw+x;if(cn[i]<420)cell[i][cn[i]++]=p;} }
  f eps=.3f/sc;
  for(int y=0;y<h;y++)for(int x=0;x<w;x++){ int i=y*w+x,ci=(y/cs)*gw+x/cs; o_prim[i]=-1; o_d[i]=-1e9f; o_cov[i]=0; int n=cn[ci]; if(!n)continue; const short*C=cell[ci];
    int B[4],N=0; f T[4],HH[4],ID[4];
    for(int j=0;j<4;j++){ f u=(x+.25f+.5f*(j&1)-cx)/sc,v=(base-y-.25f-.5f*(j>>1))/sc,ox=R[0]*u+U[0]*v,oy=R[1]*u+U[1]*v,oz=R[2]*u+U[2]*v,t=dn; for(int s=0;s<110&&t>df;s++){ f d=D(C,n,ox+F[0]*t,oy+F[1]*t,oz+F[2]*t,1); if(d<eps*.5f){B[N]=best;T[N]=t;HH[N]=bh;ID[N]=bid;N++;break;} t-=mx(d*.7f,eps*.4f);} }
    o_cov[i]=N; if(N<2)continue; int bi=0,bc=0; for(int a=0;a<N;a++){int c=0;for(int b=0;b<N;b++)c+=B[a]==B[b];if(c>bc){bc=c;bi=a;}}
    f t=0,hh=0; int k=0; for(int a=0;a<N;a++)if(B[a]==B[bi]){t+=T[a];hh+=HH[a];k++;} t/=k; hh/=k; f u=(x+.5f-cx)/sc,v=(base-y-.5f)/sc,X=R[0]*u+U[0]*v+F[0]*t,Y=R[1]*u+U[1]*v+F[1]*t,Z=R[2]*u+U[2]*v+F[2]*t;
    f nn[2][3]; for(int r=0;r<2;r++){ f e=r?.016f:.028f,A=D(C,n,X+e,Y-e,Z-e,r),Bb=D(C,n,X-e,Y-e,Z+e,r),G=D(C,n,X-e,Y+e,Z-e,r),H=D(C,n,X+e,Y+e,Z+e,r),a=A-Bb-G+H,b=-A-Bb+G+H,c=-A+Bb-G+H,l=SQ(a*a+b*b+c*c)+1e-12f; nn[r][0]=a/l;nn[r][1]=b/l;nn[r][2]=c/l; }
    f*s=nn[0]; f ao=0; for(int q=1;q<=4;q++){ f r=q*.055f; ao+=mx(0,r-D(C,n,X+s[0]*r,Y+s[1]*r,Z+s[2]*r,0))/r; }
    f sh=1; if(s[0]*L[0]+s[1]*L[1]+s[2]*L[2]>-.1f) for(f q=.05f;q<.7f;){ f d=D(C,n,X+s[0]*.035f+L[0]*q,Y+s[1]*.035f+L[1]*q,Z+s[2]*.035f+L[2]*q,0); if(d<.003f){sh=0;break;} q+=mx(d,.03f); }
    o_prim[i]=B[bi];o_sx[i]=s[0];o_sy[i]=s[1];o_sz[i]=s[2];o_nx[i]=nn[1][0];o_ny[i]=nn[1][1];o_nz[i]=nn[1][2];o_x[i]=X;o_y[i]=Y;o_z[i]=Z;o_d[i]=t;o_ao[i]=ao/4;o_sh[i]=sh;o_h[i]=hh;o_id[i]=ID[bi]; }
}
void* memset(void*d,int c,__SIZE_TYPE__ n){ volatile u8*p=d; while(n--)*p++=c; return d; }
void setn(int n){NP=n;}
