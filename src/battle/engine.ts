// Moteur de combat pur (aucun rendu) : produit une liste d'événements que la scène met en images.
import { Creature, statsTenu, tenuDe, entraine, pvMax, nomDe, spOf, gainXp, LvUp, ensureFree } from '../creatures/creature';
import { MOVES, Move, StatK, STATUS, StatusId } from '../data/moves';
import { TYPES, efficacite } from '../data/types';
import { ITEMS } from '../data/items';
import { PHASES, Phase } from '../render/env';
import { Rng } from '../core/rng';
import { chance, roll } from './capture';
export type Side = 0 | 1;
export type Action = { k: 'move'; id: string } | { k: 'switch'; i: number } | { k: 'item'; id: string; i: number } | { k: 'catch'; id: string } | { k: 'flee' } | { k: 'focus' };
export interface Battler { c: Creature; st: number[]; mod: Record<StatK, number>; ecl: number; nim: number; nimMax: number; bris: number; guard: boolean; ebl: number; used: Set<string>; /** capacité imposée par un objet d'obstination */ fixe?: string }
export interface Snap { b: { uid: string; pv: number; max: number; ecl: number; nim: number; nimMax: number; bris: number; st: StatusId | null }[]; phase: Phase; left: number }
export type Ev = { s: Snap } & ({ t: 'msg'; m: string } | { t: 'move'; side: Side; id: string } | { t: 'hit'; side: Side; dmg: number; eff: number; crit: boolean; brk: boolean } | { t: 'miss'; side: Side } | { t: 'heal'; side: Side; n: number } | { t: 'status'; side: Side; st: StatusId | null } | { t: 'dot'; side: Side; st: StatusId; dmg: number } | { t: 'mod'; side: Side; st: StatK; n: number } | { t: 'nimbe'; side: Side; n: number } | { t: 'break'; side: Side } | { t: 'phase'; to: Phase; by?: Side } | { t: 'faint'; side: Side } | { t: 'out'; side: Side } | { t: 'in'; side: Side; c: Creature } | { t: 'guard'; side: Side } | { t: 'focus'; side: Side } | { t: 'catch'; id: string; ok: boolean; shakes: number } | { t: 'xp'; c: Creature; n: number; ups: LvUp[] } | { t: 'end'; r: Result } | { t: 'item'; id: string });
export type Result = 'win' | 'lose' | 'flee' | 'caught';
export const ECL_MAX = 10, PH_LEN = 3;
/** chances de coup critique par cran : ordinaire, capacité tranchante ou Griffe d'ivoire, les deux */ const CRITIQUE = [1 / 24, 1 / 8, 1 / 2];
const MODF = (n: number) => n >= 0 ? (2 + n) / 2 : 2 / (2 - n);
export interface BattleOpt { team: Creature[]; foes: Creature[]; wild: boolean; phase: Phase; seed?: number; dark?: boolean; known?: (sp: string) => boolean; first?: Side; foeName?: string; ai?: number; noflee?: boolean; hasNeedle?: boolean; foeNeedle?: boolean }
export class Battle {
  b: [Battler, Battler]; idx = [0, 0]; phase: number; left = PH_LEN; tour = 1; over: Result | null = null; ev: Ev[] = []; rng: Rng; needle: number; foeNeedle: number; seen = new Set<string>(); caught: Creature | null = null; flees = 0; /** objets à usage unique déjà servis dans ce combat */ servi = new Set<string>();
  constructor(public o: BattleOpt) { this.rng = new Rng(o.seed); this.phase = PHASES.indexOf(o.phase); this.idx[0] = Math.max(0, o.team.findIndex(c => c.pv > 0)); this.needle = o.hasNeedle ? 1 : 0; this.foeNeedle = o.foeNeedle ? 1 : 0; o.foes.forEach(ensureFree); this.b = [this.mk(o.team[this.idx[0]]), this.mk(o.foes[0])]; if (o.first === 0) { this.b[1].nim = Math.max(1, this.b[1].nim - 1); this.b[0].ecl += 2; } if (o.first === 1) this.b[1].ecl += 2; this.seen.add(this.b[0].c.uid); }
  get ph(): Phase { return PHASES[this.phase]; }
  mk(c: Creature): Battler { const t = tenuDe(c), n = spOf(c).nimbe + (t.anneau ?? 0); return { c, st: statsTenu(c), mod: { atk: 0, def: 0, esp: 0, res: 0, vit: 0, pre: 0 }, ecl: Math.min(ECL_MAX, 4 + (t.energie ?? 0)), nim: n, nimMax: n, bris: 0, guard: false, ebl: 0, used: new Set() }; }
  snap(): Snap { return { b: this.b.map(b => ({ uid: b.c.uid, pv: b.c.pv, max: b.st[0], ecl: b.ecl, nim: b.nim, nimMax: b.nimMax, bris: b.bris, st: b.c.st ?? null })), phase: this.ph, left: this.left }; }
  e(x: any) { this.ev.push({ ...x, s: this.snap() }); }
  msg(m: string) { this.e({ t: 'msg', m }); }
  nm(s: Side) { return nomDe(this.b[s].c) + (s ? (this.o.wild ? ' sauvage' : ' adverse') : ''); }
  exalt(t: Move['type']) { const p = TYPES[t].phase; if (!p) return 0; if (p === this.ph) return 1; return (PHASES.indexOf(p) + 2) % 4 === this.phase ? -1 : 0; }
  /** pourquoi une capacité est interdite par l'objet tenu ('' si elle est permise) */
  bloque(s: Side, id: string) { const b = this.b[s], t = tenuDe(b.c); if (t.obstine && b.fixe && b.fixe !== id) return `Obstiné : ${MOVES[b.fixe].nom} jusqu’au relais.`; if (t.frappe && !MOVES[id].pow) return 'Sa cape interdit les capacités de soutien.'; return ''; }
  /** objet à usage unique : vrai la première fois */
  sert(s: Side) { const u = this.b[s].c.uid; if (this.servi.has(u)) return false; this.servi.add(u); return true; }
  obj(s: Side) { return ITEMS[this.b[s].c.tenu!].nom; }
  costOf(m: Move) { return Math.max(0, m.cost - (m.cost > 1 && this.exalt(m.type) > 0 ? 1 : 0)); }
  speed(b: Battler) { return b.st[5] * MODF(b.mod.vit) * (b.c.st === 'engourdi' ? .5 : 1); }
  setPhase(p: number, by?: Side) { p = (p + 4) % 4; if (p === this.phase) { this.left = PH_LEN; return; } this.phase = p; this.left = PH_LEN; this.e({ t: 'phase', to: this.ph, by }); }
  turnNeedle(d: 1 | -1) { this.ev = []; if (this.needle <= 0) return this.ev; this.needle--; this.msg('L’Aiguille vibre : l’heure tourne !'); this.setPhase(this.phase + d, 0); return this.ev; }
  /** estimation des dégâts, sans aléa */
  estimate(s: Side, m: Move, crit = false) { const A = this.b[s], D = this.b[1 - s]; if (!m.pow) return 0; const phy = m.cat === 'phy', a = (phy ? A.st[1] * MODF(crit ? Math.max(0, A.mod.atk) : A.mod.atk) * (A.c.st === 'brulure' ? .67 : 1) : A.st[3] * MODF(crit ? Math.max(0, A.mod.esp) : A.mod.esp)), d = phy ? D.st[2] * MODF(crit ? Math.min(0, D.mod.def) : D.mod.def) : D.st[4] * MODF(crit ? Math.min(0, D.mod.res) : D.mod.res); let x = ((2 * A.c.lv / 5 + 2) * m.pow * a / d / 50 + 2) * (spOf(A.c).types.includes(m.type) ? 1.25 : 1) * efficacite(m.type, spOf(D.c).types); const ex = this.exalt(m.type), t = tenuDe(A.c); x *= ex > 0 ? t.pendule ?? 1.3 : ex < 0 && !t.ancre ? .85 : 1; if (t.type === m.type) x *= 1.2; if (t.orbe) x *= t.orbe; if (t.loupe && efficacite(m.type, spOf(D.c).types) > 1.1) x *= t.loupe; if (crit) x *= 1.5; if (D.bris) x *= 1.5; if (D.guard) x *= .4; return x; }
  hurt(s: Side, n: number, coup = false) { const b = this.b[s]; if (coup && n >= b.c.pv && b.c.pv === b.st[0] && tenuDe(b.c).survie && this.sert(s)) { const d = b.c.pv - 1; b.c.pv = 1; this.tient = s; return d; } const d = Math.min(b.c.pv, Math.max(1, Math.floor(n))); b.c.pv -= d; return d; }
  tient: Side | null = null;
  /** objets qui réagissent à une blessure */
  reagit(s: Side) { const b = this.b[s], t = tenuDe(b.c); if (this.tient === s) { this.tient = null; this.msg(`${this.nm(s)} tient bon grâce à l’objet « ${this.obj(s)} » !`); } if (t.fiole && b.c.pv > 0 && b.c.pv <= b.st[0] / 2 && this.sert(s)) { this.msg(`${this.nm(s)} boit sa ${this.obj(s)}.`); this.healB(s, b.st[0] * t.fiole); } }
  crack(s: Side, n: number) { const b = this.b[s]; if (b.bris || b.c.pv <= 0 || n <= 0) return; b.nim = Math.max(0, b.nim - n); this.e({ t: 'nimbe', side: s, n: -n }); if (b.nim === 0) { b.bris = 2; b.ecl = Math.max(0, b.ecl - 2); this.e({ t: 'break', side: s }); this.msg(`L’anneau de ${this.nm(s)} se brise ! Il est sonné.`); if (s === 1) this.b[0].c.bris++; } }
  mod(s: Side, k: StatK, n: number) { const b = this.b[s], o = b.mod[k]; b.mod[k] = Math.max(-4, Math.min(4, o + n)); if (b.mod[k] !== o) this.e({ t: 'mod', side: s, st: k, n }); else this.msg('Aucun effet supplémentaire.'); }
  give(s: Side, st: StatusId, parEnnemi = false) { const b = this.b[s]; if (b.c.pv <= 0) return false; const t = spOf(b.c).types; if (b.c.st || (st === 'brulure' && t.includes('braise')) || (st === 'venin' && (t.includes('venin') || t.includes('rouage'))) || (st === 'engourdi' && t.includes('foudre')) || (st === 'racines' && t.includes('seve')) || (st === 'ebloui' && (t.includes('lueur') || !!tenuDe(b.c).vue)) || (st === 'torpeur' && t.includes('songe'))) return false; b.c.st = st; b.c.stN = st === 'torpeur' ? this.rng.int(1, 3) : st === 'ebloui' ? 3 : 0; this.e({ t: 'status', side: s, st }); this.msg({ brulure: 'est brûlé !', venin: 'est empoisonné !', torpeur: 'sombre dans la torpeur…', engourdi: 'est engourdi !', ebloui: 'est ébloui !', racines: 'est pris dans les racines !' }[st].replace(/^/, this.nm(s) + ' ')); if (tenuDe(b.c).pur && this.sert(s)) { this.msg(`Le ${this.obj(s)} tinte : l’altération s’efface.`); this.cure(s); } const f = (1 - s) as Side; if (parEnnemi && tenuDe(b.c).miroir && this.b[f].c.pv > 0) { this.msg(`Le ${this.obj(s)} renvoie l’altération !`); this.give(f, st); } return true; }
  cure(s: Side) { const b = this.b[s]; if (b.c.st) { b.c.st = null; b.c.stN = 0; this.e({ t: 'status', side: s, st: null }); } }
  healB(s: Side, n: number) { const b = this.b[s], v = Math.min(b.st[0] - b.c.pv, Math.max(1, Math.floor(n))); if (v <= 0) { this.msg('Les PV sont déjà au maximum.'); return; } b.c.pv += v; this.e({ t: 'heal', side: s, n: v }); }
  use(s: Side, id: string) {
    const A = this.b[s], f = (1 - s) as Side, D = this.b[f], m = MOVES[id]; if (A.c.pv <= 0 || this.over) return;
    if (A.bris) { this.msg(`${this.nm(s)} est sonné et ne peut agir !`); return; }
    if (A.c.st === 'torpeur') { if ((A.c.stN ?? 0) <= 0) { this.cure(s); this.msg(`${this.nm(s)} se réveille !`); } else { A.c.stN!--; this.e({ t: 'dot', side: s, st: 'torpeur', dmg: 0 }); this.msg(`${this.nm(s)} dort profondément.`); return; } }
    if (A.c.st === 'engourdi' && this.rng.chance(.25)) { this.e({ t: 'dot', side: s, st: 'engourdi', dmg: 0 }); this.msg(`${this.nm(s)} est engourdi et ne bouge pas !`); return; }
    A.ecl = Math.max(0, A.ecl - this.costOf(m)); A.used.add(id); const TA = tenuDe(A.c), TD = tenuDe(D.c); if (TA.obstine) A.fixe ??= id; this.e({ t: 'move', side: s, id });
    const self = m.cat === 'sta' && !m.eff.some(e => e.k === 'st' || (e.k === 'mod' && e.qui === 'foe') || (e.k === 'eclat' && e.qui === 'foe'));
    if (!self) { let acc = m.acc / 100 * MODF(A.mod.pre); if (A.c.st === 'ebloui') acc *= .6; acc *= TA.vue ?? 1; if (D.bris) acc = 1; if (!this.rng.chance(acc)) { this.e({ t: 'miss', side: f }); this.msg(`${this.nm(s)} rate sa cible !`); return; } }
    let tot = 0; const ex = this.exalt(m.type), eff = efficacite(m.type, spOf(D.c).types);
    if (m.pow) { const mu = m.eff.find(e => e.k === 'multi') as any, n = mu ? this.rng.int(mu.a, mu.b) : 1; let hits = 0; for (let i = 0; i < n && D.c.pv > 0; i++) { const cr = this.rng.chance(CRITIQUE[(m.crit ? 1 : 0) + (TA.crit ?? 0)]), d = this.hurt(f, this.estimate(s, m, cr) * (.88 + this.rng.next() * .12), true); tot += d; hits++; this.e({ t: 'hit', side: f, dmg: d, eff, crit: cr, brk: D.bris > 0 }); } if (n > 1) this.msg(`Touché ${hits} fois !`); if (eff > 1.1) this.msg(eff > 2 ? 'C’est dévastateur !' : 'C’est très efficace !'); else if (eff < .9) this.msg('Ce n’est pas très efficace…'); if (D.c.st === 'torpeur' && D.c.pv > 0 && this.rng.chance(.4)) { this.cure(f); this.msg(`${this.nm(f)} est réveillé par le choc !`); } this.crack(f, (eff > 1.1 ? 1 + (ex > 0 ? 1 : 0) + (TA.marteau ?? 0) : 0)); this.reagit(f); if (tot > 0 && TD.epines && m.cat === 'phy' && !m.loin && A.c.pv > 0) { const d = this.hurt(s, A.st[0] * TD.epines); this.e({ t: 'hit', side: s, dmg: d, eff: 1, crit: false, brk: false }); this.msg(`${this.nm(s)} se pique sur l’${this.obj(f)}.`); } if (tot > 0 && TA.orbe && A.c.pv > 0) { const d = this.hurt(s, A.st[0] * .1); this.e({ t: 'hit', side: s, dmg: d, eff: 1, crit: false, brk: false }); this.msg(`L’${this.obj(s)} brûle un peu de vie.`); } if (A.c.pv > 0) this.reagit(s); }
    for (const e of m.eff) switch (e.k) {
      case 'st': if (this.rng.chance(e.p) && D.c.pv > 0) { if (!this.give(f, e.s, true) && !m.pow) this.msg('Cela n’a aucun effet.'); } break;
      case 'mod': if (this.rng.chance(e.p ?? 1)) { if (e.qui === 'soi') this.mod(s, e.st, e.n); else if (D.c.pv > 0) this.mod(f, e.st, e.n); } break;
      case 'soin': { let v = e.v; if (m.eff.some(q => q.k === 'phasebonus')) v *= this.ph === 'aube' || this.ph === 'zenith' ? 1.5 : .7; this.healB(s, A.st[0] * v * (TA.racine ?? 1)); break; }
      case 'drain': if (tot > 0 && A.c.pv < A.st[0]) this.healB(s, tot * e.v * (TA.racine ?? 1)); break;
      case 'recul': if (tot > 0) { const d = this.hurt(s, tot * e.v); this.e({ t: 'hit', side: s, dmg: d, eff: 1, crit: false, brk: false }); this.msg(`${this.nm(s)} est blessé par le contrecoup.`); } break;
      case 'cadran': this.setPhase(e.n >= 7 ? { 7: 0, 8: 1, 10: 2, 9: 3 }[e.n]! : this.phase + e.n, s); break;
      case 'nimbe': this.crack(f, e.n); break;
      case 'nimbesoi': if (!A.bris) { A.nim = Math.min(A.nimMax, A.nim + e.n); this.e({ t: 'nimbe', side: s, n: e.n }); } break;
      case 'garde': A.guard = true; this.e({ t: 'guard', side: s }); break;
      case 'eclat': { const b = e.qui === 'soi' ? A : D; b.ecl = Math.max(0, Math.min(ECL_MAX, b.ecl + e.n)); this.msg(e.n > 0 ? `${this.nm(s)} concentre son Énergie !` : `${this.nm(f)} perd de l’Énergie !`); break; }
      case 'purge': this.cure(s); break;
    }
  }
  faints() { for (const s of [1, 0] as Side[]) { const b = this.b[s]; if (b.c.pv <= 0 && !(b as any).gone) { (b as any).gone = true; b.c.st = null; this.e({ t: 'faint', side: s }); this.msg(`${this.nm(s)} s’évanouit.`); if (s === 1) this.award(); else { b.c.lien = Math.max(0, b.c.lien - 3); } } } }
  award() { const f = this.b[1].c, tot = spOf(f).xp * f.lv / 6 * (this.o.wild ? 1 : 1.4); for (const c of this.o.team) if (c.pv > 0) { const n = Math.max(1, Math.floor(tot * (this.seen.has(c.uid) ? 1 : .55) * Math.min(1.6, Math.max(.35, (f.lv + 6) / (c.lv + 6))) * (tenuDe(c).xp ?? 1))); if (this.seen.has(c.uid)) entraine(c, f.sp); const ups = gainXp(c, n); if (c.uid === this.b[0].c.uid) this.b[0].st = statsTenu(c); this.e({ t: 'xp', c, n, ups }); } this.seen.clear(); if (this.b[0].c.pv > 0) this.seen.add(this.b[0].c.uid); }
  swap(s: Side, i: number) { const L = s ? this.o.foes : this.o.team; if (this.b[s].c.pv > 0) this.e({ t: 'out', side: s }); this.idx[s] = i; const ecl = this.b[s].ecl; this.b[s] = this.mk(L[i]); this.b[s].ecl = Math.max(3 + (tenuDe(L[i]).energie ?? 0), Math.min(6, ecl)); if (s === 0) this.seen.add(L[i].uid); else if (this.b[0].c.pv > 0) this.seen.add(this.b[0].c.uid); this.e({ t: 'in', side: s, c: L[i] }); }
  canSwitch() { return this.b[0].c.st !== 'racines'; }
  fleeChance() { return this.o.wild && !this.o.noflee ? Math.min(1, .5 + (this.speed(this.b[0]) / Math.max(1, this.speed(this.b[1])) - .7) * .6 + this.flees * .25) : 0; }
  /** joue un tour complet ; renvoie les événements */
  turn(a: Action): Ev[] {
    this.ev = []; if (this.over) return this.ev; const P = this.b[0], F = this.b[1]; P.guard = F.guard = false;
    if (a.k === 'flee') { if (this.rng.chance(this.fleeChance())) { this.msg('Tu t’éclipses sans bruit.'); return this.end('flee'); } this.flees++; this.msg('Impossible de fuir !'); }
    if (a.k === 'switch') this.swap(0, a.i);
    if (a.k === 'item') { const it = ITEMS[a.id], c = this.o.team[a.i], on = c === this.b[0].c; this.e({ t: 'item', id: a.id }); this.msg(`Tu utilises : ${it.nom}.`); if (it.revive && c.pv <= 0) { c.pv = Math.floor(pvMax(c) * it.revive); this.msg(`${nomDe(c)} rouvre les yeux.`); } else { if (it.soin || it.full) { const v = it.full ? 9999 : it.soin!; if (on) this.healB(0, v); else c.pv = Math.min(pvMax(c), c.pv + v); } if (it.cure && (it.cure === 'tout' || c.st === it.cure)) { if (on) this.cure(0); else { c.st = null; } } } }
    if (a.k === 'catch') { const p = chance(F.c, a.id, { phase: this.ph, tour: this.tour, connu: !!this.o.known?.(F.c.sp), brise: F.bris > 0, dark: !!this.o.dark }), r = roll(p, this.rng.next); this.e({ t: 'catch', id: a.id, ok: r.ok, shakes: r.shakes }); if (r.ok) { this.caught = F.c; F.c.lanterne = a.id; this.award(); return this.end('caught'); } this.msg(['Oh non ! Il s’est échappé aussitôt.', 'La flamme vacille… et s’éteint.', 'Il y était presque !'][r.shakes] ?? ''); }
    if (a.k === 'focus') { P.guard = true; P.ecl = Math.min(ECL_MAX, P.ecl + 3); if (!P.bris) P.nim = Math.min(P.nimMax, P.nim + 1); this.e({ t: 'focus', side: 0 }); this.msg(`${this.nm(0)} se recueille.`); }
    const fm = this.think(); if (fm === 'focus') { F.guard = true; }
    const pm = a.k === 'move' ? a.id : null, pr = pm ? MOVES[pm].prio ?? 0 : 9, fr = fm && fm !== 'focus' ? MOVES[fm].prio ?? 0 : 9; const h0 = !!pm && this.rng.chance(tenuDe(P.c).hate ?? 0), h1 = !!fm && fm !== 'focus' && this.rng.chance(tenuDe(F.c).hate ?? 0); if (h0 !== h1 && pr === fr) this.msg(`${this.nm(h0 ? 0 : 1)} prend les devants grâce à sa ${this.obj(h0 ? 0 : 1)} !`); const first: Side = pr === fr && h0 !== h1 ? (h0 ? 0 : 1) : pr !== fr ? (pr > fr ? 0 : 1) : this.speed(this.b[0]) >= this.speed(F) * (.97 + this.rng.next() * .06) ? 0 : 1;
    for (const s of (first === 0 ? [0, 1] : [1, 0]) as Side[]) { if (this.over) break; if (s === 0) { if (pm) this.use(0, pm); } else if (F.c.pv > 0) { if (fm === 'focus') { F.ecl = Math.min(ECL_MAX, F.ecl + 3); if (!F.bris) F.nim = Math.min(F.nimMax, F.nim + 1); this.e({ t: 'focus', side: 1 }); this.msg(`${this.nm(1)} se recueille.`); } else if (fm) this.use(1, fm); } this.faints(); if (this.b[0].c.pv <= 0 || F.c.pv <= 0) break; }
    this.upkeep(); return this.ev;
  }
  upkeep() {
    for (const s of [0, 1] as Side[]) { const b = this.b[s]; if (b.c.pv <= 0) continue; const t = b.c.st; if (t === 'brulure' || t === 'racines' || t === 'venin') { b.c.stN = (b.c.stN ?? 0) + 1; const d = this.hurt(s, b.st[0] * (t === 'brulure' ? 1 / 14 : t === 'racines' ? 1 / 12 : Math.min(5, b.c.stN) / 20)); this.e({ t: 'dot', side: s, st: t, dmg: d }); } if (b.c.pv > 0 && tenuDe(b.c).gourde && b.c.pv < b.st[0]) this.healB(s, b.st[0] * tenuDe(b.c).gourde!); this.reagit(s); if (t === 'ebloui' && --b.c.stN! <= 0) this.cure(s); if (b.bris && --b.bris === 0) { b.nim = b.nimMax; this.e({ t: 'nimbe', side: s, n: b.nimMax }); this.msg(`L’anneau de ${this.nm(s)} se reforme.`); } b.ecl = Math.min(ECL_MAX, b.ecl + 2 + (spOf(b.c).types.some(x => TYPES[x].phase === this.ph) ? 1 + (tenuDe(b.c).montre ?? 0) : 0)); }
    this.faints(); if (--this.left <= 0) this.setPhase(this.phase + 1); this.tour++;
    if (this.b[1].c.pv <= 0) { const n = this.o.foes.findIndex(c => c.pv > 0); if (n < 0) { this.end('win'); return; } this.swap(1, n); }
    if (this.b[0].c.pv <= 0 && !this.o.team.some(c => c.pv > 0)) this.end('lose');
  }
  needSwitch() { return !this.over && this.b[0].c.pv <= 0; }
  replace(i: number) { this.ev = []; this.swap(0, i); return this.ev; }
  end(r: Result) { this.over = r; /* les deux derniers tombent ensemble : la victoire reste acquise, et l'on ne repart jamais avec une équipe entière à terre */ if (r !== 'lose' && !this.o.team.some(c => c.pv > 0)) { const c = this.b[0].c; c.pv = 1; this.msg(`${nomDe(c)} se relève de justesse…`); } this.e({ t: 'end', r }); return this.ev; }
  /** choix de l'adversaire ; o.ai : 0 sauvage, 1 normal, 2 expert */
  think(): string | 'focus' | null {
    const F = this.b[1], P = this.b[0], ai = this.o.ai ?? (this.o.wild ? 0 : 1); if (F.bris) return F.c.moves[0];
    if (this.foeNeedle && ai >= 2) { const best = (p: number) => { const o = this.phase; this.phase = (p + 4) % 4; const v = Math.max(...F.c.moves.map(m => this.estimate(1, MOVES[m]))) - .7 * Math.max(...P.c.moves.map(m => this.estimate(0, MOVES[m]))); this.phase = o; return v; }; const now = best(this.phase); for (const d of [1, -1]) if (best(this.phase + d) > now + F.st[0] * .06) { this.foeNeedle--; this.msg(`${this.o.foeName ?? 'L’adversaire'} fait tourner l’heure !`); this.setPhase(this.phase + d, 1); break; } }
    const L = F.c.moves.map(id => MOVES[id]).filter(m => this.costOf(m) <= F.ecl && !this.bloque(1, m.id)); if (!L.length) return 'focus';
    const sc = L.map(m => { let v = 0; if (m.pow) { const mu = m.eff.find(e => e.k === 'multi') as any, d = this.estimate(1, m) * (mu ? (mu.a + mu.b) / 2 : 1) * m.acc / 100; v = Math.min(1.25, d / Math.max(1, P.c.pv)) * 100; if (efficacite(m.type, spOf(P.c).types) > 1.1 && !P.bris) v += P.nim === 1 ? 30 : 8; } for (const e of m.eff) { if (e.k === 'st') v += P.c.st ? 0 : e.p * (F.used.has(m.id) ? 14 : 30); if (e.k === 'soin') v += F.c.pv < F.st[0] * .45 ? 60 : -30; if (e.k === 'mod') v += F.used.has(m.id) ? 0 : (e.p ?? 1) * 11 * Math.abs(e.n); if (e.k === 'eclat') v += e.qui === 'soi' ? (F.ecl < 4 ? 26 : -20) : 6; if (e.k === 'cadran' && !m.pow) v += F.used.has(m.id) ? -10 : 12; if (e.k === 'garde') v += F.nim <= 1 ? 22 : 2; if (e.k === 'nimbe') v += 5; } if (m.cat === 'sta' && F.used.has(m.id)) v -= 8; v -= this.costOf(m) * 1.2; return { m, w: v }; });
    if (ai === 0) { const q = sc.map(x => ({ m: x.m, w: Math.max(6, x.w) })); return this.rng.weighted(q).m.id; } sc.sort((a, b) => b.w - a.w); if (ai >= 2 && sc[0].w < 25 && F.ecl < 5 && P.c.pv > 0 && this.rng.chance(.5)) return 'focus'; return (ai === 1 && sc.length > 1 && this.rng.chance(.25) ? sc[1] : sc[0]).m.id;
  }
}
