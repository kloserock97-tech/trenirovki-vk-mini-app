// Lottie for the VK launch screen: the «Повтор» mark does one rep on the brand tile. Geometry: src/logo-mark.js.
import { writeFileSync } from 'node:fs';
import { STROKE, HEAD, poses, DUR, KEY_TIMES, SEQUENCE, SPLINES, lottieOf } from '../src/logo-mark.js';

const FPS = 30, OP = Math.round(DUR * FPS);
const value = k => ({ a: 0, k });
const white = [1, 1, 1, 1];
const frames = KEY_TIMES.map(t => Math.round(t * OP));
const ease = SPLINES.map(s => s.split(' ').map(Number));
const animated = values => ({
  a: 1,
  k: values.map((s, index) => ({
    t: frames[index], s,
    ...(index < frames.length - 1 ? { o: { x: [ease[index][0]], y: [ease[index][1]] }, i: { x: [ease[index][2]], y: [ease[index][3]] } } : {}),
  })),
});
const sequence = f => SEQUENCE.map(k => f(poses[k]));
const transform = (extra = {}) => ({ ty: 'tr', p: value([0, 0]), a: value([0, 0]), s: value([100, 100]), r: value(0), o: value(100), sk: value(0), sa: value(0), ...extra });
const group = (nm, items, tr) => ({ ty: 'gr', nm, it: [...items, tr || transform()] });

// Same framing as FRAME in logo-mark.js: scale .9 around (59, 62), moved to the tile centre.
const frame = transform({ a: value([59, 62]), p: value([60, 60]), s: value([90, 90]) });

const artwork = {
  v: '5.7.4', fr: FPS, ip: 0, op: OP, w: 96, h: 96, nm: 'Тренировки', ddd: 0, assets: [],
  layers: [{
    ddd: 0, ind: 1, ty: 4, nm: 'Логотип', sr: 1, ip: 0, op: OP, st: 0, bm: 0,
    ks: { p: value([0, 0, 0]), a: value([0, 0, 0]), s: value([80, 80, 100]), r: value(0), o: value(100) },
    shapes: [
      group('Знак', [
        group('Голова', [{ ty: 'el', d: 1, p: animated(sequence(p => p.head)), s: value([HEAD * 2, HEAD * 2]) }, { ty: 'fl', c: value(white), o: value(100), r: 1 }]),
        group('Повтор', [{ ty: 'sh', ks: animated(sequence(p => [lottieOf(p)])) }, { ty: 'st', c: value(white), w: value(STROKE), o: value(100), lc: 2, lj: 2 }]),
      ], frame),
      // Same diagonal gradient as the catalog icon: #4AA6FF → #1580FF → #005FD6.
      group('Фон', [{ ty: 'rc', d: 1, p: value([60, 60]), s: value([120, 120]), r: value(30) }, {
        ty: 'gf', o: value(100), r: 1, t: 1, s: value([12, 0]), e: value([90, 120]),
        g: { p: 3, k: value([0, 0.29, 0.651, 1, 0.55, 0.082, 0.502, 1, 1, 0, 0.373, 0.839]) },
      }]),
    ],
  }],
};

writeFileSync(new URL('../brand/vk/launch-icon.json', import.meta.url), JSON.stringify(artwork) + '\n');
