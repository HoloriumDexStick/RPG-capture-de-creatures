// Uniformes et fragments GLSL communs à tous les matériaux du monde.
import * as THREE from 'three';
/** masque d'une carte, un point par case, adouci entre deux cases */
export const plein = (w: number, h: number, d: Uint8Array) => { const t = new THREE.DataTexture(d as any, w, h, THREE.RedFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t; };
export const U = {
  /** soleil vu par les panneaux : x = côté d'où vient la lumière (-1 gauche … 1 droite), yzw = couleur du liseré */
  uSoleil: { value: new THREE.Vector4(-.5, .3, .28, .2) },
  uTime: { value: 0 }, uPlayer: { value: new THREE.Vector3() }, uGlow: { value: 1.6 }, uCloud: { value: .25 }, uWind: { value: 1 }, /** hauteur des personnages quand la vue se relève : ils gardent la même stature à l'image */ uAplomb: { value: 1 }, uAspect: { value: 1.77 },
  /** verrière : sens d'où vient le jour (x, z), et force de l'ombre des fers au sol (0 : ailleurs que sous un toit de verre) */
  uVerre: { value: new THREE.Vector3(0, 0, 0) }, /** ce que couvre la verrière (blanc : dedans), et la taille de la carte : dehors, l'herbe ne reçoit pas l'ombre des fers */ uToit: { value: plein(1, 1, new Uint8Array([255])) }, uToitT: { value: new THREE.Vector2(1, 1) },
  /** abîme : sous l'altitude x, la brume s'épaissit de y par unité de profondeur (0 : partout ailleurs que dans un gouffre) */
  uAbime: { value: new THREE.Vector2(0, 0) },
};
// la brume de three.js apprend la profondeur : ce qui est loin sous le héros se perd dans le noir
{ const C = THREE.ShaderChunk as Record<string, string>; C.fog_pars_vertex = '#ifdef USE_FOG\n varying float vFogDepth; uniform vec2 uAbime;\n#endif'; C.fog_vertex = '#ifdef USE_FOG\n vFogDepth = -mvPosition.z; if (uAbime.y > 0.) vFogDepth += uAbime.y * max(0., uAbime.x - cameraPosition.y - dot(viewMatrix[1].xyz, mvPosition.xyz));\n#endif'; }
export const NOISE = /* glsl */`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vno(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
`;
export const CLOUD = /* glsl */`
float cloudShade(vec3 w){ if(uVerre.z>0.) return mix(1.,verre(floor(w*32.)/32.),smoothstep(.35,.65,texture2D(uToit,w.xz/uToitT).r)); if(uCloud<=0.)return 1.; vec2 p=w.xz*.085+vec2(uTime*.022,uTime*.012); float n=vno(p)*.65+vno(p*2.3+7.)*.35; return 1.-uCloud*smoothstep(.5,.66,n);}
`;
/** le jour qui tombe d'un toit de verre : des losanges clairs, cernés par l'ombre des fers, étirés du côté opposé au jour ; quelques grands volets plus sombres */
export const VERRE = /* glsl */`
float verre(vec3 w){ if(uVerre.z<=0.) return 1.; vec2 d=normalize(uVerre.xy+1e-4), p=vec2(w.xz)+w.y*.8*d; float a=dot(p,d)*.62, b=dot(p,vec2(-d.y,d.x)); vec2 q=vec2(a+b,a-b)*.5/1.7; vec2 f=abs(fract(q)-.5); float fer=smoothstep(.455,.478,max(f.x,f.y)); float pan=h21(floor(q)); float feu=smoothstep(.42,.62,vno(w.xz*.21+vec2(uTime*.012,3.))*.6+vno(w.xz*.8+uTime*.03)*.4); float k=mix(.62+.12*pan,1.24-.55*fer,1.-feu*.85); return mix(1.,k,uVerre.z); }
`;
export const HEAD = `uniform float uTime,uGlow,uCloud,uAspect; uniform vec3 uPlayer,uVerre; uniform sampler2D uToit; uniform vec2 uToitT;\n` + NOISE + VERRE + CLOUD;
export function bind(sh: any) { for (const k in U) sh.uniforms[k] = (U as any)[k]; }
