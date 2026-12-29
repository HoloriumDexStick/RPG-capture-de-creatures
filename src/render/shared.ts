// Uniformes et fragments GLSL communs à tous les matériaux du monde.
import * as THREE from 'three';
export const U = {
  /** soleil vu par les panneaux : x = côté d'où vient la lumière (-1 gauche … 1 droite), yzw = couleur du liseré */
  uSoleil: { value: new THREE.Vector4(-.5, .3, .28, .2) },
  uTime: { value: 0 }, uPlayer: { value: new THREE.Vector3() }, uGlow: { value: 1.6 }, uCloud: { value: .25 }, uWind: { value: 1 }, /** hauteur des personnages quand la vue se relève : ils gardent la même stature à l'image */ uAplomb: { value: 1 }, uAspect: { value: 1.77 },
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
float cloudShade(vec3 w){ if(uCloud<=0.)return 1.; vec2 p=w.xz*.085+vec2(uTime*.022,uTime*.012); float n=vno(p)*.65+vno(p*2.3+7.)*.35; return 1.-uCloud*smoothstep(.5,.66,n);}
`;
export const HEAD = `uniform float uTime,uGlow,uCloud,uAspect; uniform vec3 uPlayer;\n` + NOISE + CLOUD;
export function bind(sh: any) { for (const k in U) sh.uniforms[k] = (U as any)[k]; }
