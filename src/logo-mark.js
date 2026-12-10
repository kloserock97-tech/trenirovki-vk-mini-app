/**
 * «Тренировки» mark, «Повтор» (viewBox 0 0 120 120): one stroke with a head over it.
 * The figure drops into a squat (the dip) and comes up higher than it started (the rise).
 * The same stroke reads as a checkmark: the workout is done.
 *
 * The stroke is a start point plus three cubic segments. Every key pose has the same structure,
 * so SVG (SMIL), Lottie and the React component can morph between them.
 * Used by src/components/Logo.jsx and the generators in scripts/.
 */
export const STROKE = 15;
export const HEAD = 11.5;

/** Centres the mark in the tile and leaves room for VK's circular crop. */
export const FRAME = 'translate(60 60) scale(.9) translate(-59 -62)';

const pose = (y, dip, end, endC, head) => ({
  start: [18, y],
  segs: [
    [[22, y], [26, y], [30, y]],
    [[41, y], [44, dip], [58, dip]],
    [[72, dip], endC, end],
  ],
  head,
});

export const poses = {
  rest: pose(60, 92, [100, 33], [76, 44], [57, 46]),
  squat: pose(64, 98, [100, 54], [78, 58], [56, 58]),
  launch: pose(58, 90, [101, 24], [74, 36], [57, 34]),
};

/** Animation: rest → squat → launch → rest. */
export const DUR = 2.6;
export const KEY_TIMES = [0, 0.18, 0.42, 0.58, 0.78, 1];
export const SEQUENCE = ['rest', 'rest', 'squat', 'launch', 'rest', 'rest'];
export const SPLINES = ['0.45 0 0.55 1', '0.5 0 0.3 1', '0.3 0 0.2 1', '0.4 0 0.2 1', '0 0 1 1'];

export const pathOf = ({ start, segs }) =>
  `M${start.join(' ')}` + segs.map(([a, b, c]) => ` C${a.join(' ')} ${b.join(' ')} ${c.join(' ')}`).join('');

/** Lottie shape vertices: v, with in/out tangents relative to each vertex. */
export function lottieOf({ start, segs }) {
  const v = [start, ...segs.map(s => s[2])];
  const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
  const i = v.map((p, k) => (k ? sub(segs[k - 1][1], p) : [0, 0]));
  const o = v.map((p, k) => (k < segs.length ? sub(segs[k][0], p) : [0, 0]));
  return { c: false, v, i, o };
}
