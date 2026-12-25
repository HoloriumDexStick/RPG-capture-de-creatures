// Le héros, entièrement posé au pixel. Aucune forme calculée : chaque lettre est un pixel, chaque pose est dessinée.
import { Plume } from './plume.mjs';
export const T = { z: '#1b1120', 1: '#5e2626', 2: '#8f4128', 3: '#c8692f', 4: '#ec9a45', 5: '#ffcf7a', a: '#7a3a34', b: '#b8654f', c: '#e2976f', d: '#f9c99c', e: '#ffe6c6', K: '#2a1626', W: '#ffffff', P: '#14305e', I: '#2f78c0', i: '#7fd0ee', r: '#f0a184', m: '#a04a44',
  q: '#5c1226', s: '#a32036', t: '#dc3f3c', u: '#ff7d58', M: '#141a44', N: '#23377a', O: '#2f5cad', Q: '#5490d8', R: '#92c4f0', g: '#c07c28', G: '#f6cc58', y: '#fff6e0', x: '#d3bfb0', X: '#a08a92', n: '#2c2546', v: '#4a4070', 6: '#4a2420', 7: '#7d4528', 8: '#b06c36', 9: '#dba25c' };
const TETE = { s: [
  '...........zz.............',
  '....zz....z4z...zz........',
  '....z4zz.z44z..z3z........',
  '.....z44z443zzz33z..zzz...',
  '.zzz.z44444344333zzz32z...',
  '.z44zz4444444333333332z...',
  '..z4444444443333333332zzz.',
  '..z44455544433333333322 2z'.replace(' ', ''),
  '.z44555444444333333332221z',
  'zz4455444444333333333221z.',
  'z44454444344333433332221z.',
  '.z4444434334333343332221zz',
  '.z43443343343333343322211z',
  'z4334334334333233423322 1z'.replace(' ', ''),
  'zz33d333d33323d333d2322zz.',
  '..z3dd32dd3323dd32dd221z..',
  '.zd2dKKKKd32dKKKKdd22adz..',
  '.zcadWPIKd2ddKPIWddcacz...',
  '..zadWPIKdddeKPIWddcaz....',
  '...zdWIiddddddiIWdcaz.....',
  '....zrddddddddddrcaz......',
  '.....zcddddmmdddcaz.......',
  '......zzccddddcazz........'],
 n: [
  '.............zz...........',
  '........zz...z4z....zz....',
  '........z3z..z44z.zz4z....',
  '...zzz..z33zzz444z44z.....',
  '...z23zzz33344444444z.zzz.',
  '...z233333333444444444z4z.',
  '.zzz23333333344444444444z.',
  '.z2233333333344555444444z.',
  'z122233333333344455544444z',
  '.z12223333333334444444444z',
  '.z122223323333333444434 4zz'.replace(' ', ''),
  'zz11222332333323334433444z',
  'z112222322333233333333 443z'.replace(' ', ''),
  '.z11222222332233323334333z',
  '..z1122222322233223333 33zz'.replace(' ', ''),
  '..zd112222222322223323zz..',
  '.zcaz1122212222222322zdaz.',
  '.zcaz1112212221222221zacz.',
  '..zaaz11121122212221zaaz..',
  '...zzz1z11112211121zzzz...',
  '.....zz.z111111z1zz.......',
  '........zz1z11zzz.........',
  '..........zczz............'],
 e: [
  '............zz............',
  '.....zz.....z4z....zz.....',
  '.....z3zz...z44z..z4z.....',
  '..zz..z33z.zz444zz44z.zzz.',
  '..z2zzz33zz3344444444z44z.',
  '...z223333333444444444 44z.'.replace(' ', ''),
  '....z22333333344455544444z',
  '.zzz222333333334444555444z',
  '.z22222333333333444444444z',
  '..z112223333333333444344zz',
  '...z112222333333333434 34z.'.replace(' ', ''),
  '.zz1112222333333333343 33z.'.replace(' ', ''),
  '.z111122222333323333d3343z',
  '..zz1112222233222333d33d3z',
  '...z1111222223d2d33dd3dzz.',
  '..z1111122acc2ddd3dKKKdz..',
  '...zz11112cdbddddddKPWdz..',
  '....z1111zcabddddddKIWddz.',
  '.....z1z1zaacdddddeiiWddz.',
  '......z.zz.zaccdddrddddz..',
  '...........zaccddddddmz...',
  '............zaaccddddz....',
  '.............zzzzzzzz.....'] };
/** jambes : arrêt, contact, passage ; de face elles se lisent en miroir pour l'autre pied */
const JAMBES = {
 s: { arret: ['....znvvnnzznvvnnnz....', '....z88776zz887766z....', '....z98776zz987766z....', '...z9877666zz9877666z..', '...z8776666zz8776666z..', '....zzzzzzz..zzzzzzz...'],
  contact: ['....znvvnnzznnnnz......', '....zvvnnnzz77766z.....', '....z88776zz87766z.....', '....z98776zz66666z.....', '...z9877666zzzzzz......', '...z8776666z...........', '....zzzzzzz............'],
  passage: ['.....zvvnnzznnnz.......', '.....z88776z7766z......', '.....z98776z6666z......', '....z9877666zzzz.......', '....z8776666z..........', '.....zzzzzzz...........'] },
 e: { arret: ['.......zvvvnnnz.......', '.......z888776z.......', '.......z988776zz......', '.......z9887766zz.....', '.......z88777666z.....', '........zzzzzzzzz.....'],
  contact: ['.....znnnvvvvvnz......', '....z6666zzvv887z.....', '...z66766z.z98876z....', '..z66766z..z98877zz...', '..z6666z...z8877766z..', '...zzzz.....zzzzzzz...'],
  passage: ['.......zvvvnnnz.......', '.....zzz888776z.......', '....z666z988776z......', '....z666z988776zz.....', '.....zzzz8877766z.....', '.........zzzzzzz......'],
  contact2: ['.....zvvvvnnnnz.......', '....z8887zznn66z......', '...z98877z.z6666z.....', '..z98877z..z6766zz....', '..z8887z...z676666z...', '...zzzz.....zzzzzz....'],
  passage2: ['.......zvvvnnnz.......', '.....z88877z66z.......', '....z98877z6666z......', '....z8887zz6766zz.....', '.....zzzzz676666z.....', '.........zzzzzzz......'] } };
JAMBES.n = JAMBES.s;
/** bras de profil : au repos, en avant, en arrière */
const BRAS = { bas: [7, 5, ['zQOONz', 'zQOONz', 'zOONNz', 'zGGggz', 'zdccbz', '.zaaz.']], avant: [8, 5, ['zQQOOz....', 'zQOOOOzz..', '.zOOONGz..', '..zNNgddz.', '...zzzcbz.', '......zz..']], arriere: [3, 5, ['...zQQOOz', '..zQOOONz', '.zGOONNz.', 'zdgGNzz..', 'zccbz....', '.zzz.....']] };
/** pan d'écharpe de profil : pendant, puis deux temps au vent */
const PAN = [[1, 2, ['....zss', '...zstq', '..zstsq', '..ztssz', '.zttsqz', '.ztssqz', '.zstsqz', '.zsssz.', '.zzszz.', '...z...']], [-3, 2, ['.....zzzsss', '...zzttttsq', '..zttttssqz', '.zttsssqzz.', 'zstssqzz...', '.zzsszz....', '...zz......']], [-4, 1, ['..zzz.......', '.zttszzzzsss', 'zstttttttssq', '.zsstttsssqz', '..zsssssqzz.', 'zssqqqzzz...', '.zzzzz......']]];
const CORPS = { s: [
  '..zqstuuutttttsssssqz.',
  '.zqsttttttttttssssssqz',
  '.zqqssttttttsssssssqqz',
  '.zMqqqsssssssssqqqqMNz',
  'zQROMqqqqqqqqzutssqOONz',
  'zQOOMQGxyyyyxzttsqMOONz',
  'zQOOMOGxyyyyxzttsqMONNz',
  'zOOOMOOGyyyxXztssqMONNz',
  'zONNM8887GG77zttsqMNNNz',
  'zGGgMQOOOGMOOztssqMGggz',
  'zdcbMQOOOGMOOzqzqzMdcbz',
  '.zaaMOOOOGMOOOzNzNMaaz.',
  '..zzzGGGGGMggggggzzzz..',
  ],
 n: [
  '...zqstttttttttssssqz..',
  '..zqsttttttttttsssssqz.',
  '..zqqsssssssssssssqqqz.',
  '..zMqqqqqqqqqztttsqMNz.',
  '.zQRMQOOOOOOOzttssqOONz',
  '.zQOMQOOOOONNzttssqMONz',
  '.zQOMOOOONONNzttsqzMONz',
  '.zOOMOOOONONNzttsqzMNNz',
  '.zONM887777776ztsqzMNNz',
  '.zGGMOOOOMONNNzsqzNMggz',
  '.zdcMOOOOMONNNNzzNNMcbz',
  '..zaMOOOOMONNNNNNNNMaz.',
  '...zzGGGGzGggggggggzz..'],
 e: [
  '......zqstttttsssqz...',
  '.....zqsttttttsssssqz.',
  '.....zqqsssstttsssqqz.',
  '.....zqqqqqssssqqqqz..',
  '.....zMQRQOOMqqGyyz...',
  '.....zMQQOOONMOGyxz...',
  '.....zMQOOOONMOGyxz...',
  '.....zMOOOONNMOOGXz...',
  '.....zM8887777677Gz...',
  '.....zMOOOONNMOOGNz...',
  '.....zOOOOONNMOOGNz...',
  '.....zOOOOONNMOOGNz...',
  '.....zGGGGGGGGGGggz...'] };
/** vue s | n | e ; pose : arret, contact, passage, contact2, passage2 ; o : dy (buste), pan (0-2), clos, geste, penche */
export function dessin(v, pose = 'arret', o = {}) {
  const d = new Plume(64, 84), X = 21, dy = o.dy ?? 0, deux = pose.endsWith('2'), J = JAMBES[v], j = v === 'e' ? J[pose] : J[pose.replace('2', '')], c = CORPS[v], pas = pose.startsWith('contact'), mir = L => L.map(l => [...l.padEnd(23, '.')].reverse().join(''));
  d.pose(X, 70, deux && v !== 'e' ? mir(j) : j, T); const Y = 57 + dy, k = o.penche ?? 0;
  if (v === 'e') { const [px, py, P] = PAN[o.pan ?? 0]; d.pose(X + k + px, Y + py, P, T); if (pas) d.pose(X + k + (deux ? 4 : 15), Y + 7, deux ? ['zNNz', 'zgbz', '.zz.'] : ['NNz.', 'zgcz', '.zz.'], T); d.pose(X + k, Y, c, T); const [bx, by, b] = BRAS[o.geste ? 'avant' : pas ? deux ? 'avant' : 'arriere' : 'bas']; d.pose(X + k + bx, Y + by - (o.geste ?? 0), b, T); }
  else { d.pose(X, Y, c, T); if (pas || o.geste) { const n = v === 'n' ? 1 : 0, L = [n, n + 3], R = [c[5].length - 4, c[5].length - 1], haut = deux ? R : L, m = o.geste ?? 1, q = d.p.slice(); for (let x = X + haut[0]; x <= X + haut[1]; x++) for (let y = Y + 6; y < Y + 13 - (o.geste ? 0 : 1); y++) d.p[y * 64 + x] = y + m < Y + 13 ? q[(y + m) * 64 + x] : -1; } }
  const h = v === 'n' ? TETE.n.map(l => [...l.padEnd(26, '.')].reverse().join('')) : TETE[v], tx = X - 1 + k; d.pose(tx, Y - 21, h, T);
  if (o.clos && v === 's') { d.pose(tx + 5, Y - 5, ['2222d32d2222', 'dddd.2ddddd', 'KKKKdddeKKKK', '.ccddddddcc'], T); } if (o.clos && v === 'e') d.pose(tx + 19, Y - 6, ['222d', 'dddd', 'KKKd', 'ccd'], T);
  return d;
}
/** pas : contact (buste bas), poussée, passage (buste haut), puis l'autre pied */
const PAS = [['contact', 1], ['contact', 0], ['passage', 0], ['passage', 0], ['contact2', 1], ['contact2', 0], ['passage2', 0], ['passage2', 0]];
/** même table de gestes que les autres personnages : { g, i } */
export function dessiner(v, a) {
  if (a.g === 'repos') return dessin(v, 'arret', { dy: a.i > 1 ? 1 : 0 });
  if (a.g === 'clin') return dessin(v, 'arret', { clos: 1 });
  if (a.g === 'geste') return dessin(v, 'arret', { geste: a.i ? 3 : 1 });
  const [p, dy] = PAS[a.i], R = a.g === 'course'; return dessin(v, p, { dy: dy + (R && dy ? 1 : 0), pan: R ? 1 + (a.i >> 1 & 1) : (a.i >> 1 & 1), penche: R && v === 'e' ? 2 : 0 });
}
export const GESTES = [...[0, 1, 2, 3].map(i => ({ g: 'repos', i })), ...[...PAS.keys()].map(i => ({ g: 'marche', i })), ...[...PAS.keys()].map(i => ({ g: 'course', i })), { g: 'geste', i: 0 }, { g: 'geste', i: 1 }, { g: 'clin', i: 0 }];
