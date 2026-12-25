// Uniformes et fragments GLSL communs à tous les matériaux du monde.
import * as THREE from 'three';
export const U = {
  uTime: { value: 0 }, uPlayer: { value: new THREE.Vector3() }, uPScr: { value: new THREE.Vector3(0, 0, 0) }, uGlow: { value: 1.6 }, uCloud: { value: .25 }, uWind: { value: 1 }, uAspect: { value: 1.77 }, uFade: { value: 1 },
};
export const NOISE = /* glsl */`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vno(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
`;
export const CLOUD = /* glsl */`
float cloudShade(vec3 w){ if(uCloud<=0.)return 1.; vec2 p=w.xz*.085+vec2(uTime*.022,uTime*.012); float n=vno(p)*.65+vno(p*2.3+7.)*.35; return 1.-uCloud*smoothstep(.5,.66,n);}
`;
/** pointillé de transparence autour du joueur quand un décor le masque */
export const SEE = /* glsl */`
void seeThrough(vec3 base, vec2 scr){ if(uFade>.5 && base.z>uPlayer.z+.45 && base.z<uPlayer.z+7.){ vec2 d=(scr-uPScr.xy)*vec2(uAspect,1.); float r=length(d*vec2(1.,.8)); if(r<.17){ vec2 q=mod(floor(gl_FragCoord.xy/2.),2.); float t=(q.x+q.y*2.+.5)/4.; if(t<1.25-r*5.6)discard; } } }
`;
export const HEAD = `uniform float uTime,uGlow,uCloud,uAspect,uFade; uniform vec3 uPlayer,uPScr;\n` + NOISE + CLOUD + SEE;
export function bind(sh: any) { for (const k in U) sh.uniforms[k] = (U as any)[k]; }
