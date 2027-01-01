// Particules pixel (carrés additifs ou opaques) : ambiance et effets.
import * as THREE from 'three';
export interface P { x: number; y: number; z: number; vx: number; vy: number; vz: number; g?: number; life: number; t?: number; size: number; c: THREE.Color; c2?: THREE.Color; glow?: number; drag?: number; sway?: number; grow?: number; floor?: number; orbit?: { x: number; z: number; r: number; w: number; a: number }; stretch?: number }
export class Particles {
  list: P[] = []; mesh: THREE.InstancedMesh; N: number; private o = new THREE.Object3D(); private al: THREE.InstancedBufferAttribute;
  constructor(scene: THREE.Object3D, n = 900, public tilt = -.45) { this.N = n; const g = new THREE.PlaneGeometry(1, 1), m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'attribute float aA; varying vec4 c; varying vec2 u; void main(){u=uv; c=vec4(instanceColor,aA); gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}', fragmentShader: 'varying vec4 c; varying vec2 u; void main(){ vec2 q=abs(floor(u*5.)-2.); if(q.x+q.y>3.5)discard; gl_FragColor=c; }' }); this.mesh = new THREE.InstancedMesh(g, m, n); this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); this.al = new THREE.InstancedBufferAttribute(new Float32Array(n), 1); g.setAttribute('aA', this.al); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5; this.mesh.count = 0; scene.add(this.mesh); }
  add(p: P) { if (this.list.length < this.N) { p.t = 0; this.list.push(p); } return p; }
  update(dt: number, wind = 0) {
    const L = this.list, o = this.o; let n = 0; for (let i = 0; i < L.length; i++) { const p = L[i]; p.t! += dt; if (p.t! >= p.life) continue; if (p.orbit) { const q = p.orbit; q.a += q.w * dt; p.x = q.x + Math.cos(q.a) * q.r; p.z = q.z + Math.sin(q.a) * q.r; p.y += p.vy * dt; } else { p.vy -= (p.g ?? 0) * dt; const d = 1 - (p.drag ?? 0) * dt; p.vx *= d; p.vy *= d; p.vz *= d; p.x += (p.vx + (p.sway ? Math.sin(p.t! * 2 + p.z * 3) * p.sway + wind * p.sway : 0)) * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.floor !== undefined && p.y < p.floor) { p.y = p.floor; p.vy *= -.3; p.vx *= .5; } } L[n++] = p; } L.length = n;
    const col = this.mesh.instanceColor!.array as Float32Array, al = this.al.array as Float32Array; for (let i = 0; i < n; i++) { const p = L[i], k = p.t! / p.life, s = p.size * (1 + (p.grow ?? 0) * k); o.position.set(p.x, p.y, p.z); o.rotation.set(this.tilt, 0, 0); o.scale.set(s, s * (p.stretch ?? 1), 1); o.updateMatrix(); this.mesh.setMatrixAt(i, o.matrix); const a = p.c, b = p.c2 ?? a, g = 1 + (p.glow ?? 0); col[i * 3] = (a.r + (b.r - a.r) * k) * g; col[i * 3 + 1] = (a.g + (b.g - a.g) * k) * g; col[i * 3 + 2] = (a.b + (b.b - a.b) * k) * g; al[i] = Math.min(1, Math.min(k * 8, (1 - k) * 3)); }
    this.mesh.count = n; this.mesh.instanceMatrix.needsUpdate = true; this.mesh.instanceColor!.needsUpdate = true; this.al.needsUpdate = true;
  }
}
const C = (h: string) => new THREE.Color(h), rnd = (a: number, b: number) => a + Math.random() * (b - a);
const LEAF = ['#8fd060', '#c4e070', '#5fae52'].map(C), SNOW = C('#ffffff'), SAND = C('#f6e0ac'), ASH = C('#8a7a80'), EMB = C('#ff8a3a'), EMB2 = C('#c8302a'), FF = C('#e8ff7a'), PET = ['#ffc8dc', '#f6a8c8'].map(C), DR = ['#ffe8ff', '#c8a8ff', '#8ae8ff'].map(C), SPO = C('#b8e07a'), DUST = C('#a8a0d0'), GOLD = C('#ffe6a0');
const ORS = ['#fff0a8', '#ffd060', '#ffb0a0', '#a8f4e6'].map(C);
/** les feuilles que l'Arbre qui rêve perd sans arrêt : elles tournoient sur toute la clairière, et des lueurs remontent du sol */
export function petales(ps: Particles, a: { x: number; z: number }, y: number, dt: number) {
  for (let n = 15 * dt; n > 0; n--) if (Math.random() < n) ps.add({ x: a.x + rnd(-12, 12), y: y + rnd(9, 14), z: a.z + rnd(1, 7), vx: rnd(-.3, .5), vy: rnd(-1.3, -.8), vz: rnd(0, .35), sway: rnd(.6, 1.3), life: rnd(9, 13), floor: y + .04, size: rnd(.12, .21), c: ORS[Math.random() * 3 | 0], glow: .45 });
  for (let n = 7 * dt; n > 0; n--) if (Math.random() < n) ps.add({ x: a.x + rnd(-9, 9), y: y + .1, z: a.z + rnd(2, 9), vx: 0, vy: rnd(.5, 1.1), vz: 0, sway: .4, life: rnd(5, 9), size: rnd(.08, .14), c: ORS[3], glow: 1.4 });
}
const RAIN = new THREE.Color('#b8b0e8');
/** Ambiance propre au biome autour du point p. */
export function ambient(ps: Particles, biome: string, p: THREE.Vector3, night: number, dt: number, dens = 1) {
  const e = (rate: number, f: () => P) => { let n = rate * dens * dt; while (n > 0) { if (Math.random() < n) ps.add(f()); n--; } }, X = () => p.x + rnd(-13, 13), Z = () => p.z + rnd(-10, 7), y = p.y;
  const ff = () => e(5 * night, () => ({ x: X(), y: y + rnd(.3, 1.8), z: Z(), vx: rnd(-.2, .2), vy: rnd(-.1, .15), vz: 0, sway: .5, life: rnd(2, 5), size: .075, c: FF, glow: 1.6 }));
  switch (biome) {
    case 'plaine': e(2.2 * (1 - night), () => ({ x: X() - 4, y: y + rnd(2, 6), z: Z(), vx: rnd(.6, 1.3), vy: -.35, vz: .1, sway: .5, life: 6, size: .1, c: LEAF[Math.random() * 3 | 0] })); e(5 * (1 - night), () => ({ x: X(), y: y + rnd(.2, 3), z: Z(), vx: .2, vy: .06, vz: 0, sway: .25, life: 5, size: .045, c: GOLD, glow: .3 })); ff(); break;
    case 'foret': e(3, () => ({ x: X(), y: y + rnd(3, 7), z: Z(), vx: rnd(-.1, .5), vy: -.5, vz: 0, sway: .7, life: 7, size: .1, c: LEAF[Math.random() * 3 | 0] })); e(9 * (1 - night), () => ({ x: X(), y: y + rnd(.2, 4), z: Z(), vx: .1, vy: .08, vz: 0, sway: .2, life: 5, size: .05, c: GOLD, glow: .5 })); ff(); ff(); break;
    case 'verger': e(7, () => ({ x: X() - 3, y: y + rnd(2, 6), z: Z(), vx: rnd(.4, 1), vy: -.45, vz: .1, sway: .6, life: 7, size: .09, c: PET[Math.random() * 2 | 0] })); ff(); break;
    case 'neige': e(46, () => ({ x: X() - 3, y: y + rnd(4, 8), z: Z(), vx: rnd(.2, .8), vy: rnd(-1.4, -.8), vz: .1, sway: .5, life: 6, size: rnd(.05, .1), c: SNOW, glow: .15 })); break;
    case 'carriere': e(6 * (1 - night), () => ({ x: X() - 4, y: y + rnd(.1, 2.4), z: Z(), vx: rnd(.4, 1.1), vy: rnd(-.05, .08), vz: 0, sway: .3, life: 6, size: .05, c: SNOW, glow: .2 })); ff(); break;
    case 'desert': e(16, () => ({ x: X() - 8, y: y + rnd(.05, 1.6), z: Z(), vx: rnd(2.5, 5), vy: rnd(-.05, .1), vz: 0, life: 4, size: .05, stretch: .6, c: SAND })); break;
    case 'volcan': e(12, () => ({ x: X(), y: y + rnd(0, 1), z: Z(), vx: rnd(-.2, .5), vy: rnd(.5, 1.4), vz: 0, sway: .5, life: 4, size: .07, c: EMB, c2: EMB2, glow: 1.5 })); e(14, () => ({ x: X(), y: y + rnd(4, 7), z: Z(), vx: .3, vy: -.7, vz: 0, sway: .4, life: 7, size: .08, c: ASH })); break;
    case 'marais': e(9, () => ({ x: X(), y: y + rnd(0, 1.4), z: Z(), vx: .05, vy: rnd(.1, .3), vz: 0, sway: .3, life: 5, size: .06, c: SPO, glow: .4 + night })); ff(); break;
    case 'serre': /* pollen dans la lumière, qui monte sans se presser */ e(9, () => ({ x: X(), y: y + rnd(.2, 2.6), z: Z(), vx: rnd(-.1, .1), vy: rnd(.03, .14), vz: rnd(-.08, .08), sway: .3, life: 6, size: rnd(.035, .06), c: GOLD, glow: 1.1 })); ff(); break;
    case 'tourbe': /* aigrettes de linaigrette, qui filent au ras de la mousse */ e(11 * (1 - night * .6), () => ({ x: X() - 4, y: y + rnd(.2, 1.9), z: Z(), vx: rnd(.35, 1), vy: rnd(-.04, .1), vz: rnd(-.08, .08), sway: .4, life: 6, size: rnd(.045, .075), c: SNOW, glow: .3 })); ff(); break;
    case 'reve': e(18, () => ({ x: X(), y: y + rnd(-.5, 3), z: Z(), vx: 0, vy: rnd(.15, .5), vz: 0, sway: .3, life: 6, size: rnd(.05, .11), c: DR[Math.random() * 3 | 0], glow: 1.2 })); break;
    case 'lagune': e(4, () => ({ x: X() - 3, y: y + rnd(.4, 4), z: Z(), vx: rnd(.4, 1), vy: .05, vz: 0, sway: .3, life: 5, size: .045, c: SNOW, glow: .3 })); break;
    case 'cristal': e(9, () => ({ x: X(), y: y + rnd(.3, 4), z: Z(), vx: .04, vy: -.05, vz: 0, sway: .12, life: 6, size: .05, c: new THREE.Color(['#58c8ff', '#8a9cff', '#d88aff'][Math.random() * 3 | 0]), glow: 1.3 })); break;
    case 'grotte': e(6, () => ({ x: X(), y: y + rnd(.3, 4), z: Z(), vx: .05, vy: -.08, vz: 0, sway: .1, life: 6, size: .045, c: DUST, glow: .6 })); break;
    case 'cimes': /* flocons de laine que le vent emporte */ e(9, () => ({ x: X() - 5, y: y + rnd(.3, 4), z: Z(), vx: rnd(1.1, 2.4), vy: rnd(-.12, .14), vz: rnd(-.1, .2), sway: .5, life: 6, size: rnd(.04, .09), c: SNOW })); ff(); break;
    case 'orage': /* la pluie, couchée par le vent, et ses éclaboussures sur la pierre */ e(150, () => ({ x: X() - 2, y: y + rnd(3, 8), z: Z(), vx: 2.2, vy: -15, vz: .6, life: .5, size: .028, stretch: 13, c: RAIN, glow: .35 })); e(34, () => ({ x: X(), y: y + .06, z: Z(), vx: rnd(-.5, .5), vy: rnd(.8, 1.4), vz: 0, g: 7, life: .22, size: .05, c: RAIN, glow: .4 })); break;
    case 'montagne': e(6, () => ({ x: X() - 4, y: y + rnd(.5, 5), z: Z(), vx: rnd(1, 2.4), vy: -.1, vz: 0, sway: .3, life: 5, size: .05, c: SNOW })); break;
    case 'ruines': e(9, () => ({ x: X(), y: y + rnd(0, 3), z: Z(), vx: 0, vy: rnd(.1, .35), vz: 0, sway: .2, life: 6, size: .06, c: GOLD, glow: 1 })); break;
  }
}
