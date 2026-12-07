import { writeFileSync } from 'node:fs';
import { pose } from '../src/logo-pose.js';

const value = k => ({ a: 0, k });
const white = [1, 1, 1, 1];
const frames = [0, 21, 48, 60, 86, 96];
const poses = [pose.stand, pose.stand, pose.squat, pose.squat, pose.stand, pose.stand];
const animated = values => ({
  a: 1,
  k: values.map((s, index) => ({
    t: frames[index], s,
    ...(index < frames.length - 1 ? { i: { x: [0.25], y: [1] }, o: { x: [0.45], y: [0] } } : {}),
  })),
});
const transform = { ty: 'tr', p: value([0, 0]), a: value([0, 0]), s: value([100, 100]), r: value(0), o: value(100), sk: value(0), sa: value(0) };
const group = (nm, ...items) => ({ ty: 'gr', nm, it: [...items, transform] });
const ellipse = (p, size) => ({ ty: 'el', d: 1, p, s: value([size, size]) });
const fill = (color, opacity = 100) => ({ ty: 'fl', c: value(color), o: value(opacity), r: 1 });
const stroke = (width, opacity = 100) => ({ ty: 'st', c: value(white), w: value(width), o: value(opacity), lc: 2, lj: 2 });
const limb = (key, width) => group(key, {
  ty: 'sh',
  ks: animated(poses.map(p => {
    const v = p[key].split(' ').map(pair => pair.split(',').map(Number));
    const tangents = v.map(() => [0, 0]);
    return [{ c: false, v, i: tangents, o: tangents }];
  })),
}, stroke(width));

const artwork = {
  v: '5.7.4', fr: 30, ip: 0, op: 96, w: 96, h: 96, nm: 'Тренировки', ddd: 0, assets: [],
  layers: [{
    ddd: 0, ind: 1, ty: 4, nm: 'Логотип', sr: 1, ip: 0, op: 96, st: 0, bm: 0,
    ks: { p: value([0, 0, 0]), a: value([0, 0, 0]), s: value([80, 80, 100]), r: value(0), o: value(100) },
    shapes: [
      group('Голова', ellipse(animated(poses.map(p => p.head)), 15), fill(white)),
      limb('arm', 7), limb('torso', 9), limb('leg', 8),
      group('Прогресс', ellipse(value([60, 60]), 86), stroke(6), {
        ty: 'tm', s: value(0), e: animated([[72], [72], [58], [58], [100], [72]]), o: value(0), m: 1,
      }),
      group('Кольцо', ellipse(value([60, 60]), 86), stroke(6, 22)),
      group('Фон', { ty: 'rc', d: 1, p: value([60, 60]), s: value([120, 120]), r: value(30) }, fill([0, 0.4, 0.88, 1])),
    ],
  }],
};

writeFileSync(new URL('../brand/vk/launch-icon.json', import.meta.url), JSON.stringify(artwork) + '\n');
