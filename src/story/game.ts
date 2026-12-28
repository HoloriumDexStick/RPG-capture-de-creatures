import { essai } from '../ui/menus';
// Chef d'orchestre : relie monde, combats, dialogues, quêtes et scripts.
import { fond } from '../ui/fond';
import { World, Hooks, Npc, Wild } from '../scenes/world'; import { runBattle, BattleReq } from '../scenes/battle';
import { S, give, has, take, flag, healAll, receive, save, seen, cond, fresh, alerte } from '../core/state'; import { say, ask, choose, confirm } from '../ui/dialog'; import { toast, itemIcon, wait, figure, h, st, root, open, close, icon, nomNimbe, typeTag, argent } from '../ui/kit';
import { Creature, make, pvMax, nomDe } from '../creatures/creature'; import { ITEMS } from '../data/items'; import { champion } from '../data/butin'; import { TRAINERS } from '../data/trainers'; import { Q } from '../data/quests'; import { sound, music, currentMusic, cry } from '../core/audio'; import { wipeIn, wipeOut, app, anim, ease, screenFlash } from '../core/app'; import { mainMenu, mapScreen, boites, PLACES, shop, askName, sheet, title } from '../ui/menus'; import { REGIONS, REG_OF } from '../data/regions'; import { getMap } from '../data/maps'; import { SCRIPTS } from './scripts'; import { MOVES } from '../data/moves'; import { Dir, dirOf } from '../world/dir'; import { BY } from '../data/species'; import { phaseAt } from '../render/env'; import * as THREE from 'three';
/** le compagnon de Naël, toujours complémentaire du tien */
export function rivalForm(lv: number) { let s = ({ Mousselin: 'Tisonnet', Tisonnet: 'Lotlune', Lotlune: 'Mousselin' } as any)[S.g.flags.starter] ?? 'Tisonnet'; for (let e; (e = BY[s].evo[0]) && lv >= (e.c.lv ?? 99);) s = e.to; return s as string; }
export class Game implements Hooks {
  w: World; quit: () => void = () => { }; constructor() {
    this.w = new World(this); let dit = false; alerte.f = ok => { if (!ok && !dit) toast('Attention : la partie n’a pas pu être enregistrée. Copie-la dans un fichier depuis « Sauvegarder ».'); dit = !ok; };
    essai.f = sp => { void this.w.exec(async () => { healAll(); await this.fight({ foes: [make(sp, 40)], wild: true, nocatch: true, perdable: true } as any); healAll(); }); };
    essai.voyage = id => { essai.parti = true; void this.w.exec(() => this.travel(id)); };
  }
  // ---- outils de script
  say = say; ask = ask; choose = choose; confirm = confirm; wait = wait; shop = shop; has = has; flag = flag; music = music; sound = sound; cond = cond; nameBox = askName;
  talk(n: Npc | { d: { look: string; name?: string } } | null, nom: string, ...L: string[]) { return L.reduce((p, t) => p.then(() => say(nom, t, n?.d.look)), Promise.resolve()); }
  set(f: string, v: any = 1) { S.g.flags[f] = v; }
  q(id: string) { return S.g.quests[id] ?? 0; }
  /** fait avancer une quête (jamais en arrière) */
  async quest(id: string, n: number) { const q = Q[id], o = S.g.quests[id] ?? 0; if (n <= o) return; S.g.quests[id] = n; sound('quete'); if (n > q.pas.length) { toast('Quête achevée : ' + q.nom); if (S.g.suivi === id) S.g.suivi = undefined; } else toast(o === 0 ? 'Nouvelle quête : ' + q.nom : 'Journal mis à jour'); await this.w.refreshNpcs(); }
  async give(id: string, n = 1, txt?: string, trouve = false) { const it = ITEMS[id]; give(id, n); sound(it.cat === 'cles' ? 'sceau' : it.prix >= 300 ? 'objet_rare' : 'objet'); await say(`${trouve ? 'Tu trouves' : 'Tu reçois'} : ${it.nom}${n > 1 ? ' ×' + n : ''}`, txt ?? it.desc, '#' + id); }
  gold(n: number) { S.g.or += n; sound('objet'); toast(`+${n} éclats`); }
  /** grande révélation d'un sceau */
  async seal(id: string) { const old = currentMusic(); music('victoire'); const e = h('div', 'full c', fond(), st(h('div', ''), { position: 'absolute', left: '50%', top: '40%', width: '280px', height: '280px', margin: '-140px 0 0 -140px', background: 'radial-gradient(circle,#ffe28a55,#ffe28a00 65%)' }), st(h('div', '', itemIcon(id, 5)), { position: 'absolute', left: '50%', top: '40%', margin: '-60px 0 0 -60px' }), st(h('div', 'big gold', ITEMS[id].nom), { position: 'absolute', left: '0', right: '0', top: '66%' }), st(h('div', '', ITEMS[id].desc), { position: 'absolute', left: '0', right: '0', top: '74%' })); root.append(e); give(id); sound('sceau'); screenFlash('#fff0b0', .8, 600); (e.children[1] as HTMLElement).animate([{ transform: 'scale(.1) rotate(-180deg)' }, { transform: 'scale(1.15)' }, { transform: 'none' }], { duration: 900, easing: 'ease-out' }); await wait(700); await say(null, `Tu reçois le Sceau : ${ITEMS[id].nom}.`); e.remove(); music(old); }
  async join(c: Creature, txt?: string) { const e = h('div', 'lay voilee', h('div', 'fr col arr', h('div', 'arf', figure(c.sp, 1, { prisme: c.prisme })), h('div', 'row', nomNimbe(c.sp, c.prisme, 'big gold')), h('div', 'row', BY[c.sp].types.map(t => typeTag(t)), h('span', 'gold', 'Niv. ' + c.lv)), c.prisme ? h('div', 'pri', 'Robe prismatique') : null)); root.append(e); cry(c.sp); sound('capture'); if (!c.lieu) c.lieu = this.w.m.name; await say(null, txt ?? `${c.sp} se joint à toi !`); const inTeam = receive(c); if (await confirm(`Donner un surnom à ${c.sp} ?`)) { const n = await askName('Surnom', c.sp, 12); if (n && n.trim() && n.trim() !== c.sp) c.surnom = n.trim(); } e.remove(); if (!inTeam) await say(null, `Ton équipe est complète : ${nomDe(c)} est rangé dans la boîte ${Math.floor((S.g.box.length - 1) / PLACES) + 1}. Tu peux l’ouvrir depuis le menu.`); await this.w.setFollower(); }
  async fade(f: () => Promise<any> | any) { await wipeOut(2, 350); await f(); await wipeIn(2, 350); }
  async heal() { healAll(); sound('soin'); const p = this.w.p; for (let i = 0; i < 50; i++) this.w.ps.add({ x: p.x, y: p.y + Math.random() * .4, z: p.z, vx: 0, vy: 1 + Math.random() * 2, vz: 0, life: 1 + Math.random() * .6, size: .1, c: new THREE.Color(['#9ff0ff', '#ffffff', '#ffe8a0'][i % 3]), glow: 2, orbit: { x: p.x, z: p.z, r: .5 + Math.random() * .8, w: 3, a: Math.random() * 6.28 } }); await wait(700); }
  /** caméra vers un point, puis retour avec look(null) */
  async look(x: number | null, z = 0, ms = 700) { this.w.lookAt = x === null ? null : { x, z }; await wait(ms); }
  npc(id: string) { return this.w.npc(id); }
  async walk(id: string, x: number, z: number, sp = 3) { const n = this.npc(id); if (n) await this.w.walkTo(n, x, z, sp); }
  face(id: string, d: Dir) { const n = this.npc(id); if (n) n.dir = d; else this.w.p.dir = d; }
  async tp(map: string, x: number, z: number, d: Dir = 's') { await this.w.load(map, x, z, d); if (!this.w.m.indoor) save(); }
  // ---- combats
  async fight(q: Partial<BattleReq> & { foes: Creature[]; wild: boolean }) { this.w.hud.show(false); const m = this.w.m, r = await runBattle({ biome: m.indoor && !m.dark ? 'ruines' : m.biome, dark: m.dark, lieu: m.id, ...q }); if (r.r === 'lose' && !(q as any).perdable) { await this.lost(); return r; } if (r.caught) { const c = r.caught; c.lieu = m.name; const nw = !(S.g.dex[c.sp]?.pris); app.post.final.uniforms.wipe.value = 0; this.w.enter(); if (nw) await say(null, `${c.sp} : ${BY[c.sp].desc}`, '*' + c.sp); await this.join(c, `${c.sp} t’accompagne désormais.`); } this.w.enter(); await wipeIn(0, 450); return r; }
  async battle(w: Wild | Creature, first?: 0 | 1) { if (!S.g.team.some(c => c.pv > 0)) return this.lost(); const c = 'sp' in w ? w : w.c; const r = await this.fight({ foes: [c], wild: true, first }); if (r.r !== 'lose') this.w.wilds.filter(x => Math.hypot(x.x - this.w.p.x, x.z - this.w.p.z) < 3).forEach(x => this.w.rmWild(x)); this.w.safe = 2; if (r.caught && !flag('premiere_capture')) { this.set('premiere_capture'); if (this.q('cadran') === 2) await this.quest('cadran', 3); } }
  /** défaite : on se réveille au gîte de la dernière ville, soigné, avec un dixième de sa bourse en moins */
  async lost() {
    app.post.final.uniforms.wipe.value = 1; const b = S.g.beacon, l = Math.floor(S.g.or * .1); S.g.or -= l; healAll(); await this.w.load(b.map, b.x, b.z, 's'); this.w.enter(); await wipeIn(2, 900); await this.heal();
    const n = this.npc('gite') ?? this.npc('mere'), nom = n?.d.id === 'mere' ? 'Ta mère' : this.w.m.name; if (n) n.dir = dirOf(this.w.p.x - n.x, this.w.p.z - n.z); await this.talk(n ?? null, n ? nom : '', 'Doucement… Te revoilà parmi nous. Des voyageurs t’ont vu tomber, et ils m’ont prévenue.', 'Tes Nimbes ont bien dormi. Ils sont comme neufs.');
    if (l) { toast(`−${argent(l)}`); await say(null, `Ta bourse s’est ouverte dans la chute : ${argent(l)} ${l > 1 ? 'ont' : 'a'} roulé dans l’herbe.`); } save(); }
  /** duel contre un dresseur ; vrai si gagné */
  async duel(id: string, look?: string): Promise<boolean> { const t = TRAINERS[id]; if (!S.g.team.some(c => c.pv > 0)) { await say(t.nom, 'Reviens quand un Nimbe pourra t’accompagner.', t.look); return false; } const r = await this.fight({ foes: t.team.map(([s, l], i) => { const sp = s === '@' ? rivalForm(l) : s; return make(sp, l, { prisme: false, iv: [18, 18, 18, 18, 18, 18], tenu: i === t.team.length - 1 && t.ai >= 2 && l >= 14 ? champion(id, sp) : undefined }); }), wild: false, foe: { nom: t.nom, look: look ?? t.look, ai: t.ai, intro: t.intro, fin: t.fin, needle: t.needle }, music: t.music ?? 'combat', ...(t.biome ? { biome: t.biome } : {}) }); if (r.r !== 'win') return false; S.g.flags['t_' + id] = 1; this.gold(Math.round(t.or * Math.max(1, ...S.g.team.map(c => (c.tenu && ITEMS[c.tenu].tenu?.or) || 1)))); if (t.don) await this.give(...t.don); await this.w.refreshNpcs(); return true; }
  /** l'encens s'éteint : on propose aussitôt d'en rallumer un */
  async encens() { const L = ['encens', 'encens2', 'encens3'].filter(i => has(i)); if (!L.length) { await say(null, 'L’encens s’est consumé. Les Nimbes sauvages s’approchent de nouveau.'); return; } const r = await ask<string>(null, 'L’encens s’est consumé. En brûler un autre ?', [...L.map(i => [`${ITEMS[i].nom} (${S.g.bag[i]})`, i] as [string, string]), ['Non', '']], undefined, ''); if (r) { take(r); S.g.encens = ITEMS[r].pas; sound('soin'); } }
  async trainer(n: Npc) { const id = n.d.trainer!; if (flag('t_' + id)) return this.talkAfter(n); const ok = await this.duel(id); if (ok && n.d.talk && SCRIPTS[n.d.talk]) await SCRIPTS[n.d.talk](this, n); }
  async talkAfter(n: Npc) { const t = TRAINERS[n.d.trainer!]; await say(t.nom, t.apres, t.look); }
  // ---- scripts
  async run(s: string, n?: Npc) {
    if (s.startsWith('msg:')) return say(null, s.slice(4)); const [k, a, b, c] = s.split(':'); if (k === 'objet') return this.give(a, +b, undefined, true); if (k === 'encens') return this.encens(); if (k === 'obstacle') return this.obstacle(a, b); if (k === 'veilleuse') return this.beacon(a, +b, +c);
    if (n?.d.trainer && flag('t_' + n.d.trainer) && !SCRIPTS[s]) return this.talkAfter(n); const f = SCRIPTS[s]; if (!f) { console.error('Script manquant : ' + s); return; } await f(this, n); }
  async obstacle(id: string, kind: string) { const need = { ronces: 'sceau_seve', rocher_fele: 'sceau_roche', feu: 'sceau_braise', tempete: 'sceau_sable' }[kind]!, txt = { ronces: 'Un mur de ronces. Les tiges se resserrent quand on approche.', rocher_fele: 'Un rocher fendu de part en part. Un bon coup de poing suffirait… si l’on avait un poing de pierre.', feu: 'Un feu qui ne s’éteint pas. Même la pluie l’évite.', tempete: 'Une colonne de sable tourne sur elle-même. Un pas de plus, et on ne voit plus ses propres mains.' }[kind]!; if (!has(need)) return say(null, txt); sound({ ronces: 'ronces', rocher_fele: 'explose', feu: 'eteint', tempete: 'vent' }[kind]!); await this.w.clearObst(id); await wait(400); }
  /** Veilleuse : un point de voyage, rien d'autre ; on dort et on se soigne au gîte */
  async beacon(id: string, x: number, z: number) {
    if (!flag('v_' + id)) { this.set('v_' + id); sound('objet_rare'); await say(null, 'La Veilleuse s’éveille à ton approche. D’une Veilleuse éveillée à une autre, sa lumière te fait voyager.'); save(); if (!this.ailleurs(id)) return; }
    if (!this.ailleurs(id)) return say(null, 'Cette Veilleuse est éveillée. Trouves-en une autre, et tu pourras voyager de l’une à l’autre.');
    let to = ''; await mapScreen(i => to = i); if (to) await this.travel(to); void x; void z; }
  ailleurs(id: string) { return Object.keys(S.g.flags).some(k => k.startsWith('v_') && k !== 'v_' + id && S.g.flags[k]); }
  /** gîte : soins aussitôt, sommeil jusqu'à l'heure voulue ; c'est là que l'on revient après une défaite */
  async gite(n: Npc) {
    const m = this.w.m, nom = m.name; const r = await ask<number>(nom, 'Bienvenue ! Un lit, une soupe, et de quoi remettre tes Nimbes d’aplomb. Que puis-je faire pour toi ?', [['Soigner mes Nimbes', 0], ['Dormir jusqu’à l’aube', 5.5], ['Dormir jusqu’à midi', 11], ['Dormir jusqu’à la brune', 17.6], ['Dormir jusqu’à la nuit', 22], ['Rien, merci', -1]], n.d.look, -1);
    if (r < 0) return say(nom, 'La porte est toujours ouverte. Cherche le toit framboise : il y a un gîte dans chaque ville.', n.d.look);
    if (r > 0) await this.fade(async () => { if (r <= S.g.hour) S.g.day++; S.g.hour = r; this.w.setAmb(); await wait(500); });
    await this.heal(); await say(nom, r ? 'Bien dormi ? Tes Nimbes sont frais comme la rosée.' : 'Voilà, ils sont comme neufs.', n.d.look); save(); }
  async travel(reg: string) { const id = Object.keys(S.g.flags).includes('vm_' + reg) ? S.g.flags['vm_' + reg] : reg, m = getMap(id), b = m.beacons.find(b => b.id === reg); if (!b) return; sound('aura'); await wipeOut(1, 600, '#e8fbff'); await this.tp(id, b.x, b.z + 2, 's'); await wipeIn(1, 600); app.post.final.uniforms.wcol.value.set('#0d0a1c'); this.w.hud.place(this.w.m); }
  // ---- menus
  menu() { if (!flag('jeu')) return; this.w.exec(async () => { await mainMenu(() => this.quit()); await this.w.setHero(); }); }
  map() { if (flag('jeu')) this.w.exec(() => mapScreen()); }
  async enterLoaded() { app.post.final.uniforms.wipe.value = 1; const g = S.g; Object.assign(g, World.sure(g)); g.beacon = World.sure(g.beacon); await this.w.load(g.map, g.x, g.z, g.dir); this.w.enter(); await wipeIn(0, 500); }
}
export { ease, anim, pvMax, seen, dirOf, REGIONS, REG_OF, MOVES, sheet, title, icon, phaseAt, open, close, fresh, take, make, S };
