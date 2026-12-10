import { useId } from 'react';
import { useReducedMotion } from 'motion/react';
import { STROKE, HEAD, FRAME, poses, DUR, KEY_TIMES, SEQUENCE, SPLINES, pathOf } from '../logo-mark';

/**
 * «Тренировки» logo, «Повтор»: one stroke with a head over it. The figure drops into a squat and comes up higher
 * than it started; the same stroke reads as a checkmark.
 * Animated, it does one rep: dips, launches up and settles. Geometry lives in logo-mark.js, shared with the catalog
 * assets (scripts/brand-kit) and the Lottie launch screen. SMIL keeps the animation working in an <img> too.
 */
const seq = f => SEQUENCE.map(k => f(poses[k])).join(';');

function Anim({ attr, values }) {
  return <animate attributeName={attr} dur={DUR + 's'} repeatCount="indefinite" calcMode="spline" keyTimes={KEY_TIMES.join(';')} keySplines={SPLINES.join(';')} values={values} />;
}

export function Logo({ size = 96, animated = false, tile = true, className = '', title = 'Тренировки' }) {
  const uid = useId().replace(/:/g, '');
  const reduced = useReducedMotion();
  const play = animated && !reduced;
  const p = poses.rest;
  const ink = tile ? '#fff' : 'var(--wk-accent, #0077ff)';
  return <svg className={'wk-logo' + (className ? ' ' + className : '')} width={size} height={size} viewBox="0 0 120 120" role={title ? 'img' : undefined} aria-label={title || undefined} aria-hidden={!title || undefined}>
    {tile && <>
      <defs>
        <linearGradient id={uid + 'bg'} x1="0.1" y1="0" x2="0.75" y2="1">
          <stop offset="0" stopColor="#4aa6ff" />
          <stop offset=".55" stopColor="#1580ff" />
          <stop offset="1" stopColor="#005fd6" />
        </linearGradient>
        <radialGradient id={uid + 'glow'} cx="0.28" cy="0.12" r="0.85">
          <stop offset="0" stopColor="#fff" stopOpacity=".3" />
          <stop offset=".55" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="120" height="120" rx="30" fill={`url(#${uid}bg)`} />
      <rect width="120" height="120" rx="30" fill={`url(#${uid}glow)`} />
    </>}
    <g transform={FRAME}>
      <path d={pathOf(p)} fill="none" stroke={ink} strokeWidth={STROKE} strokeLinecap="round" strokeLinejoin="round">
        {play && <Anim attr="d" values={seq(pathOf)} />}
      </path>
      <circle cx={p.head[0]} cy={p.head[1]} r={HEAD} fill={ink}>
        {play && <><Anim attr="cx" values={seq(q => q.head[0])} /><Anim attr="cy" values={seq(q => q.head[1])} /></>}
      </circle>
    </g>
  </svg>;
}
