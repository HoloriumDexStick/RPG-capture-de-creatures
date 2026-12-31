// Toile de fond des combats : ciel de l'heure, astres, nuages et reliefs du biome.
import * as THREE from 'three';
import { U } from './shared';
const H: Record<string, [string, string, number]> = { plaine: ['#5c8f6a', '#8fb6a0', .25], foret: ['#2e5a4a', '#5a8a78', .4], montagne: ['#6a7290', '#a4aec8', 1.1], cimes: ['#8c9cc4', '#d8e0f4', 1.0], carriere: ['#b8a47c', '#ddd0b0', .5], desert: ['#c08a58', '#e4bc8c', .3], lagune: ['#3a7a9a', '#7ab4c8', .08], marais: ['#4a5a48', '#7a8a6a', .25], tourbe: ['#7a5a48', '#b48c68', .28], serre: ['#2e6a5a', '#7ab89a', .35], volcan: ['#4a2c38', '#7a4448', 1.0], neige: ['#8aa4cc', '#c4d8ee', .9], ruines: ['#5a5272', '#8a82a4', .6], reve: ['#7a5ac0', '#b48ae0', .7] };
const SKY = [['#6a74c8', '#f4a8b0', '#ffe0b0'], ['#3a86d8', '#8cc8f0', '#e4f4f4'], ['#4a3a86', '#e0705e', '#ffc070'], ['#0e1238', '#28306e', '#4a4c94']].map(L => L.map(c => new THREE.Color(c)));
export class Sky {
  mesh: THREE.Mesh; u: Record<string, { value: any }>;
  constructor(biome: string) {
    const h = H[biome] ?? H.plaine; this.u = { uTime: U.uTime, a: { value: SKY[1][0].clone() }, b: { value: SKY[1][1].clone() }, c: { value: SKY[1][2].clone() }, h1: { value: new THREE.Color(h[0]) }, h2: { value: new THREE.Color(h[1]) }, hh: { value: h[2] }, night: { value: 0 }, hour: { value: 1 }, lit: { value: 1 }, warm: { value: 0 } };
    const m = new THREE.ShaderMaterial({ depthWrite: false, fog: false, uniforms: this.u, vertexShader: 'varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 u; uniform vec3 a,b,c,h1,h2; uniform float hh,night,hour,lit,uTime,warm;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){return n(p)*.55+n(p*2.1)*.3+n(p*4.3)*.15;}
void main(){ vec2 g=vec2(420.,150.), p=floor(u*g)/g, q=p*vec2(2.8,1.); float y=clamp((p.y-.2)/.8,0.,1.); float dt=(h(p*g)-.5)*.02; vec3 k=mix(c,b,smoothstep(0.,.32,y+dt)); k=mix(k,a,smoothstep(.22,.95,y+dt));
 float s=h(floor(p*g*.5)); if(s>.9955&&y>.12) k+=night*(.5+.5*sin(uTime*2.+s*900.))*vec3(.9,.95,1.1);
 float an=(hour-1.)*1.05; vec2 sp=vec2(1.4+sin(an)*1.05,.62+cos(an)*.2-.05); vec2 mp=vec2(1.95,.78); float d=length(q-sp); k+=(1.-night)*vec3(1.,.8,.5)*(smoothstep(.35,0.,d)*.35+step(d,.045)*1.4); float e=length(q-mp); float cr=step(e,.055)*step(.048,length(q-mp-vec2(.028,.014))); k+=night*(vec3(.8,.85,1.)*(cr*1.3+smoothstep(.32,0.,e)*.16));
 float cl=fb(vec2(q.x*2.6+uTime*.012,q.y*7.)); float cm=smoothstep(.55,.62,cl)*smoothstep(.1,.35,y)*smoothstep(1.,.6,y); vec3 cc=mix(b*1.12+.12,c*1.08+.1,smoothstep(.55,.78,cl)); k=mix(k,cc,cm*.62);
 float r2=.235+hh*.16*fb(vec2(q.x*2.2+3.,1.))+.02*n(vec2(q.x*30.,2.)); float r1=.205+hh*.09*fb(vec2(q.x*4.+9.,5.))+.018*n(vec2(q.x*46.,7.)); vec3 L=mix(vec3(1.),vec3(.34,.38,.68),night)*mix(vec3(1.),c*1.2,.35); if(p.y<r2)k=mix(h2*L,b,.32); if(p.y<r1)k=mix(h1*L,b,.12); gl_FragColor=vec4(k*lit,1.); }` });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(84, 30), m); this.mesh.renderOrder = -10; this.mesh.frustumCulled = false;
  }
  /** p : 0 aube … 3 nuit (valeur continue) */
  set(p: number) { const i = Math.floor(p) % 4, j = (i + 1) % 4, t = p % 1; ['a', 'b', 'c'].forEach((k, q) => (this.u[k].value as THREE.Color).copy(SKY[i][q]).lerp(SKY[j][q], t)); const nk = (x: number) => x === 3 ? 1 : 0; this.u.night.value = nk(i) * (1 - t) + nk(j) * t; this.u.hour.value = p; }
}
