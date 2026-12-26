// Matière lumineuse des attaques : un seul programme graphique, plusieurs silhouettes d'énergie, toutes en pixels, animées et prises par le halo de l'écran.
import * as THREE from 'three';
import { U } from './shared';
/** bord, corps, clair, cœur ; 5e valeur = opacité (0 lumière pure, 1 matière qui cache le fond) */
const G: Record<string, [string, string, string, string, number]> = {
  or: ['#c87818', '#ffb52e', '#ffe27a', '#ffffff', .35], blanc: ['#8a9ad0', '#cfdcff', '#f4f8ff', '#ffffff', .3], fauve: ['#8a4a20', '#e08a3a', '#ffd08a', '#ffffff', .4], sang: ['#7a1020', '#e0302a', '#ff8a5a', '#fff0c0', .45],
  seve: ['#1f7a34', '#4fd04a', '#b8ff6a', '#fbffd8', .4], rose: ['#a02a78', '#ff6ab0', '#ffc0dc', '#ffffff', .35], feu: ['#a01c14', '#ff5a18', '#ffb02a', '#fff6b8', .45], lave: ['#5a0c10', '#d82a10', '#ff8a1a', '#fff0a0', .7], violet: ['#4a1a9a', '#9a4aff', '#d8a0ff', '#ffffff', .4],
  eau: ['#1648b0', '#2a90ff', '#7ad8ff', '#f0ffff', .5], ecume: ['#3a90e0', '#8ad8ff', '#d8f8ff', '#ffffff', .4], roche: ['#6a4a30', '#c08a50', '#f0cc90', '#fff8e0', .6], sable: ['#9a6a28', '#e0ac50', '#ffe09a', '#fffbe0', .5], vent: ['#2a9a90', '#7aeed8', '#d0fff4', '#ffffff', .25],
  foudre: ['#c88a10', '#ffd82a', '#fff69a', '#ffffff', .3], azur: ['#2a50d0', '#5aa0ff', '#c0e0ff', '#ffffff', .3], givre: ['#2a78d0', '#7ad0ff', '#d0f6ff', '#ffffff', .4], poison: ['#4a1280', '#a03ae0', '#e08aff', '#fbe0ff', .5], acide: ['#3a7a10', '#8ae020', '#e0ff6a', '#fdffe0', .5],
  songe: ['#7a2ab0', '#e070f0', '#ffc0ff', '#ffffff', .35], lune: ['#3a48b0', '#8aa0ff', '#d8e4ff', '#ffffff', .35], nuit: ['#080414', '#1c0f3c', '#5a30b0', '#c09aff', .95], ombre: ['#120828', '#4a2494', '#8a50f0', '#e0c8ff', .8], fumee: ['#3a3444', '#6a6276', '#a49cac', '#dcd6e0', .85], vapeur: ['#8aa8c0', '#c8dcec', '#f0f8ff', '#ffffff', .55], laiton: ['#8a4a18', '#e0962e', '#ffd878', '#fffbe0', .4],
};
export type Gamme = keyof typeof G;
const FORMES = ['orbe', 'nuee', 'flamme', 'pilier', 'eclat', 'onde', 'cadran', 'spirale', 'croissant', 'vague', 'fissure', 'epines', 'fente', 'voile', 'gouffre', 'toile', 'jet', 'bulle', 'tornade', 'croc'] as const;
export type Forme = typeof FORMES[number];
const VERT = 'varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const FRAG = /* glsl */`varying vec2 u; uniform int f; uniform float uTime,op,gr,n,a,cou,vif; uniform vec2 px; uniform vec3 c[4];
float h(vec2 p){p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y);}
float b(vec2 p){vec2 i=floor(p),q=fract(p); q=q*q*(3.-2.*q); return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
float w(vec2 p){return b(p)*.55+b(p*2.1+7.)*.3+b(p*4.3+3.)*.15;}
void main(){ vec2 s=floor(u*px)+.5, q=s/px*2.-1.; float t=uTime+gr, r=length(q), o=atan(q.y,q.x), v=0.; vec2 e=vec2(gr*7.,gr*3.);
 if(f==0) v=pow(max(0.,1.-r),1.35)*1.35+(b(q*3.+t*3.)-.5)*.14*step(r,.9);
 else if(f==1){ float m=w(q*2.3+e-vec2(0.,t*1.4)); v=(1.-r)*1.15+(m-.52)*1.7; v*=smoothstep(1.,.8,r); }
 else if(f==2){ float y=u.y, l=(1.-y*.85)*(.55+.45*smoothstep(0.,.18,y)), m=w(vec2(q.x*2.4,y*3.4-t*4.2)+e); v=1.-abs(q.x+(m-.5)*y*.7)/l-y*.55+(m-.5)*1.3; v*=smoothstep(.0,.06,y)*smoothstep(1.,.85,abs(q.x)); v=min(v,1.4-y*1.35); }
 else if(f==3){ float m=b(vec2(q.x*7.+e.x,u.y*2.4-t*7.*n)); v=(1.-pow(abs(q.x),1.4))*1.1+(m-.55)*.8; v*=smoothstep(0.,.05,u.y)*mix(1.,1.-u.y,.55); }
 else if(f==4){ float p=6.28318/n, k=o-a; k-=floor(k/p+.5)*p; vec2 z=vec2(cos(k),sin(k))*r; float l=(mod(floor((o-a)/p+.5),2.)<.5)?1.:.62; v=max(0.,1.-z.x/l)*1.15-abs(z.y)*15.*(.35+z.x); v=max(v,pow(max(0.,1.-r*2.1),1.2)*1.3); }
 else if(f==5){ float m=w(vec2(o*2.2,r*3.)+e+t); v=1.-abs(r-.8+(m-.5)*.12)/(.16*n); }
 else if(f==6){ float d=min(abs(r-.95),abs(r-.78))-.014; v=.9-d*34.; float p=6.28318/n, k=o+1.5708; k-=floor(k/p+.5)*p; vec2 z=vec2(cos(k),sin(k))*r; v=max(v,.95-max(abs(z.y)-.022,abs(z.x-.68)-.07)*34.); if(a<90.){ float A=1.5708-a; vec2 z1=vec2(q.x*cos(A)+q.y*sin(A),q.y*cos(A)-q.x*sin(A)); float A2=1.5708-a/12.; vec2 z2=vec2(q.x*cos(A2)+q.y*sin(A2),q.y*cos(A2)-q.x*sin(A2)); v=max(v,1.1-max(abs(z1.y)-.02,abs(z1.x-.3)-.33)*30.); v=max(v,1.1-max(abs(z2.y)-.03,abs(z2.x-.2)-.22)*30.); v=max(v,(1.-r*8.)*1.5); } v=max(v,(1.-r)*.24*step(r,.78)); }
 else if(f==7){ float m=.5+.5*sin(o*n+r*11.*sign(a+.001)-t*9.*sign(a+.001)); v=smoothstep(.35,1.,m)*1.1*(1.-r)*smoothstep(.0,.2,r)*1.5+(b(q*6.+e)-.5)*.3*step(r,.8); v+=max(0.,.3-r)*1.6; v*=smoothstep(1.,.85,r); }
 else if(f==8){ float d=length(q-vec2(-.55,0.))-1.42, d2=length(q-vec2(-1.06,0.))-1.5; v=min(-d*5.,d2*3.4); v*=smoothstep(1.,.7,abs(q.y)); }
 else if(f==9){ float X=q.x, H=X<.3?.1+.84*exp(-pow((X-.3)*1.5,2.)):.94-.75*pow((X-.3)/.7,2.4); float m=w(vec2(X*3.-t*2.5,q.y*2.5-t*1.2)+e), y=u.y+(m-.5)*.09; float d=H-y; v=d<0.?0.:(.16+.95*exp(-d*11.)+smoothstep(.48,.78,m)*.55); float cv=length((q-vec2(.72,-.05))*vec2(1.,.8))-.5; if(cv<0.) v=0.; else if(cv<.07) v=max(v,.85); v*=smoothstep(-1.,-.55,X); }
 else if(f==10){ float z=(b(vec2(q.x*5.+e.x,1.))-.5)*1.1+(b(vec2(q.x*15.+e.x,4.))-.5)*.5; float l=.34*(1.-abs(q.x)); v=step(u.x,a)*(1.-abs(q.y-z)/max(.02,l)); }
 else if(f==11){ float p=6.28318/n, i=floor(o/p), k=o-(i+.5)*p, l=.45+.55*h(vec2(i,gr*9.)); vec2 z=vec2(cos(k),sin(k))*r; float g=(1.-z.x/l)*sin(p*.5)*.75; v=z.x<l?(g-abs(z.y))*6.+.12:0.; v=max(v,(1.-r*2.6)*1.4); if(z.y>0.)v*=.72; }
 else if(f==12){ float H=.62*(1.-q.x*q.x)*a; v=(H-abs(q.y))*3.4; float i=length(q/vec2(.36,.36))-1.; if(v>.0&&v<.42)v=.42; if(i<0.&&v>0.)v=mix(.95,.2,smoothstep(-1.,0.,i)); if(abs(q.x)<.055*(1.-abs(q.y))&&abs(q.y)<.36&&v>0.)v=.01; }
 else if(f==13){ float z=sin(q.x*4.+t*1.6)*.12+sin(q.x*9.-t*2.1)*.06, m=b(vec2(q.x*9.+e.x+sin(t)*.4,q.y*.5)); float y=u.y+z; v=smoothstep(.02,.22,y)*(1.-smoothstep(.15,1.,y))*1.15*(.4+m*.9); v*=1.-pow(abs(q.x),2.5); }
 else if(f==14){ float m=w(vec2(o*1.5+r*3.-t*4.,r*4.)+e); if(r<.62)v=.05; else v=(1.-(r-.62)/.36)*.95+(m-.5)*1.1; }
 else if(f==15){ float p=.785398, k=o-floor(o/p+.5)*p; vec2 z=vec2(cos(k),sin(k))*r; float g=abs(z.y)-.012, R=(z.x+abs(z.y)*.35)*5.; g=min(g,(abs(R-floor(R+.5))-.05)/5.); v=(1.-g*26.)*.9*step(r,.97); }
 else if(f==16){ float m=w(vec2(q.x*px.x*.05-t*10.,q.y*2.)+e), y=q.y+(m-.5)*n; float te=a<1.?a*1.5:9., qe=a<1.?a*1.5-.55:-1.; float l=a<1.?sin(clamp((u.x-qe)/.55,0.,1.)*3.1416):smoothstep(0.,.03,u.x); if(u.x<te&&u.x>qe) v=(l-abs(y)*1.05)*1.15+(m-.5)*.5*n; }
 else if(f==17){ float d=1.-abs(r-.86)/.1; v=d*.75; vec2 z=q-vec2(-.32,.36); v=max(v,1.-length(z*vec2(1.,1.4))*4.6); v=max(v,step(r,.86)*(.05+.16*r*r)); }
 else if(f==19){ float y=u.y, z=q.x-a*(y*y*1.3-.45), l=.5*pow(1.-y,.75)+.02; v=(1.-abs(z)/l)*1.25+.12-(b(vec2(q.x*4.+e.x,y*5.))-.5)*.25; if(abs(z)>l)v=0.; v*=smoothstep(0.,.12,y); }
 else { float y=u.y, R=.16+.8*y*y*.6+.28*y, x0=q.x+sin(y*7.-t*5.)*.1*y; float z=x0/R; float m=.5+.5*sin(y*30.+asin(clamp(z,-1.,1.))*2.2-t*17.); v=abs(z)<1.?(1.-z*z)*.25+smoothstep(.45,1.,m)*.95*(.5+.5*sqrt(1.-z*z)):0.; v*=smoothstep(0.,.05,y)*smoothstep(1.,.86,y); }
 v*=vif; v-=(1.-op)*(.35+.9*b(s*.31+e)); v+=(mod(s.x+s.y,2.)-.5)*.05*step(.07,v); if(v<=.0)discard;
 vec3 K=v>.8?c[3]*1.4:v>.5?c[2]*1.25:v>.22?c[1]*1.15:c[0]; gl_FragColor=vec4(K,v>.5||cou>.9?cou:cou*.85); }`;
const DENS = 34;
/** une lumière dans la scène de combat */
export class Lueur {
  m: THREE.Mesh; u: Record<string, { value: any }>;
  constructor(forme: Forme, gamme: string, public l: number, public h: number, o: { n?: number; a?: number; sol?: boolean; dos?: boolean; vif?: number; geo?: THREE.BufferGeometry } = {}) {
    const g = G[gamme]; if (!g) throw new Error('gamme inconnue : ' + gamme); const C = (g.slice(0, 4) as string[]).map(c => new THREE.Color(c)); this.u = { uTime: U.uTime, f: { value: FORMES.indexOf(forme) }, op: { value: 1 }, gr: { value: Math.random() * 9 }, n: { value: o.n ?? 1 }, a: { value: o.a ?? 0 }, cou: { value: g[4] }, vif: { value: o.vif ?? 1 }, px: { value: new THREE.Vector2(Math.max(4, Math.round(l * DENS)), Math.max(4, Math.round(h * DENS))) }, c: { value: C } };
    this.m = new THREE.Mesh(o.geo ?? new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: !!(o.sol || o.dos), side: THREE.DoubleSide, uniforms: this.u, vertexShader: VERT, fragmentShader: FRAG, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, premultipliedAlpha: true }));
    this.m.frustumCulled = false; this.m.renderOrder = o.sol ? 2 : o.dos ? 1 : 9; if (o.sol) this.m.rotation.x = -Math.PI / 2; if (!o.geo) this.m.scale.set(l, h, 1);
  }
}
