// Tourbillon de sable : un entonnoir plein de grains qui tourne vraiment, calculé pixel par pixel (64 par unité).
import * as THREE from 'three';
import { U, NOISE } from './shared'; import { NIGHT } from './buildings'; import { MapData, PropInst, groundY } from '../world/types'; import { hash2 } from '../core/rng';
let mat: THREE.ShaderMaterial | null = null; const L = 2.7, H = 3.9;
const V = 'attribute vec2 aP; varying vec2 u; varying vec2 g; void main(){ u=uv; g=aP; gl_Position=projectionMatrix*viewMatrix*vec4((modelMatrix*vec4(position,1.)).xyz,1.); }';
const F = `uniform float uTime,uNight; varying vec2 u; varying vec2 g; ${NOISE}
/** bruit qui se referme sur lui-même après un tour */
float tour(float a,float y,float n){ float k=a*n; vec2 i=vec2(floor(k),floor(y)),f=vec2(fract(k),fract(y)); f=f*f*(3.-2.*f); float x0=mod(i.x,n),x1=mod(i.x+1.,n); return mix(mix(h21(vec2(x0,i.y)),h21(vec2(x1,i.y)),f.x),mix(h21(vec2(x0,i.y+1.)),h21(vec2(x1,i.y+1.)),f.x),f.y); }
void main(){
  vec2 T=vec2(${(L * 64).toFixed(1)},${(H * 64).toFixed(1)}), p=(floor(u*T)+.5)/64.; float x=p.x-${(L / 2).toFixed(2)}, y=p.y-.3, h=y/3.15, t=uTime+g.x*17.;
  if(h>1.08) discard;
  float hc=clamp(h,0.,1.), cx=(sin(hc*3.4-t*1.7)*.13+sin(hc*6.1-t*2.6+g.x*5.)*.05)*hc*g.y;
  float R=(.2+.22*hc+.42*hc*hc)*g.y+.03*sin(y*13.-t*9.), q=(x-cx)/R; vec3 c=vec3(0.); float a=0.;
  if(h>-.02&&abs(q)<1.35){
    float s=clamp(q,-.999,.999), an=asin(s)/6.2832, sp=t*(1.05-.45*hc);
    // longues traînées penchées : le sable monte en vrille
    float n=tour(fract(an+sp+y*.34),y*5.5-t*1.1,9.)*.55+tour(fract(an+sp*1.25+y*.5+.37),y*13.-t*2.,17.)*.3+h21(floor(vec2(fract(an+sp)*90.,p.y*64.)))*.15;
    float creux=tour(fract(an+sp*.9+y*.42),y*2.2-t*.7,4.);
    float v=.63+(n-.5)*1.15-.42*smoothstep(.1,1.,s)-.2*smoothstep(-.55,-1.,s)-.26*smoothstep(.42,.12,creux)+hc*.08;
    // les bords s'effilochent, le sommet se défait
    float bord=1.-abs(q)+(n-.5)*.62, haut=1.-smoothstep(.72,1.06,h+(n-.5)*.62+.1*s*s+(vno(vec2(x*3.+t*1.5,t*.9))-.5)*.2);
    if(bord<.17&&haut>.45) v-=.3;
    a=step(.1,bord)*(bord<.2?.62:.97)*step(.3,haut)*(haut<.5?.65:1.);
    v=floor(clamp(v,0.,.999)*6.);
    c=v<1.?vec3(.42,.27,.15):v<2.?vec3(.62,.42,.23):v<3.?vec3(.79,.58,.33):v<4.?vec3(.91,.73,.45):v<5.?vec3(.98,.86,.61):vec3(1.,.95,.79);
  }
  // le nuage soulevé au pied
  { float e=x/.98, m=vno(vec2(x*4.2+t*2.4,y*5.-t*.8))*.6+vno(vec2(x*9.-t*3.2,y*10.-t))*.4, yb=p.y-.3-.14*e*e+(m-.45)*.42, d=1.-e*e-pow(yb/(yb>0.?.46:.26),2.)-m*.5; if(d>.0){ float w=floor(clamp(m*1.5+(p.y-.1)*.9,0.,.99)*4.); vec3 k=w<1.?vec3(.66,.47,.27):w<2.?vec3(.80,.61,.36):w<3.?vec3(.90,.74,.48):vec3(.97,.86,.63); float b=d<.16?.5:.86; c=mix(c,k,a>0.?b*.8:1.); a=max(a,b); } }
  // brindilles et cailloux emportés
  for(int i=0;i<7;i++){ float k=float(i), hh=fract(h21(vec2(k,g.x*9.))+t*(.13+.03*k)), w=6.2832*(h21(vec2(k,3.))+t*(1.1-.4*hh)), r=(.34+.2*hh+.42*hh*hh)*g.y; vec2 o=vec2(cos(w)*r,.35+hh*2.8+sin(w)*.12); vec2 dd=abs(vec2(x,p.y)-o)*64.; if((sin(w)<0.||a<.1)&&dd.x<(mod(k,3.)<1.?3.:1.6)&&dd.y<1.6){ c=mod(k,2.)<1.?vec3(.30,.20,.13):vec3(1.,.93,.74); a=1.; } }
  if(a<.02) discard;
  c=pow(c,vec3(2.2)); gl_FragColor=vec4(mix(c,c*vec3(.30,.36,.62),uNight*.85),a);
}`;
export function tornades(m: MapData, list: PropInst[]) {
  mat ??= new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uTime: U.uTime, uNight: NIGHT }, vertexShader: V, fragmentShader: F }); const G = new THREE.Group();
  for (const p of list) { const s = p.s ?? 1, n = hash2(p.x * 7.1, p.z * 3.3), g = new THREE.PlaneGeometry(L * s, H * s); g.setAttribute('aP', new THREE.BufferAttribute(new Float32Array([0, 1, 2, 3].flatMap(() => [n, .9 + hash2(p.z, p.x) * .22])), 2)); const me = new THREE.Mesh(g, mat), y = groundY(m, p.x, p.z); me.position.set(p.x, y + H * s / 2 + .02, p.z + .3 + n * .08); me.renderOrder = 4; G.add(me);
    const o = new THREE.Mesh(new THREE.CircleGeometry(.62 * s, 20), new THREE.MeshBasicMaterial({ color: 0x5a3a1e, transparent: true, opacity: .26, depthWrite: false })); o.rotation.x = -Math.PI / 2; o.position.set(p.x, y + .03, p.z); o.renderOrder = 1; G.add(o); }
  return G;
}
