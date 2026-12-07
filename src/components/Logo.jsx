import { useId } from 'react';
import { useReducedMotion } from 'motion/react';
import { pose } from '../logo-pose';

export { pose };

/**
 * «Тренировки» logo: a figure in profile doing a squat inside a progress ring — the ring that tracks the weekly goal in the app.
 * Animated, it stands with arms up, sinks into the squat with arms forward and rises again; each rep closes the ring.
 * Pose geometry lives in logo-pose.js and is shared with the catalog assets (scripts/brand-svg.mjs). SMIL keeps the animation working in an <img> too.
 */
const DUR = '3.2s';
const KEY_TIMES = '0;0.22;0.5;0.62;0.9;1';
const SPLINES = Array(5).fill('0.45 0 0.25 1').join(';');
const seq = key => [pose.stand, pose.stand, pose.squat, pose.squat, pose.stand, pose.stand].map(p => p[key]);

function Anim({ attr, values }) {
  return <animate attributeName={attr} dur={DUR} repeatCount="indefinite" calcMode="spline" keyTimes={KEY_TIMES} keySplines={SPLINES} values={values.join(';')} />;
}

export function Logo({ size = 96, animated = false, tile = true, className = '', title = 'Тренировки' }) {
  const uid = useId().replace(/:/g, '');
  const reduced = useReducedMotion();
  const play = animated && !reduced;
  const p = animated ? pose.stand : pose.squat;
  const ink = tile ? '#fff' : 'var(--wk-accent, #0077ff)';
  return <svg className={'wk-logo' + (className ? ' ' + className : '')} width={size} height={size} viewBox="0 0 120 120" role={title ? 'img' : undefined} aria-label={title || undefined} aria-hidden={!title || undefined}>
    <defs>
      <linearGradient id={uid + 'bg'} x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stopColor="#3d97ff" />
        <stop offset="1" stopColor="#0062db" />
      </linearGradient>
      <radialGradient id={uid + 'glow'} cx="0.3" cy="0.15" r="0.9">
        <stop offset="0" stopColor="#fff" stopOpacity=".28" />
        <stop offset=".6" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
    </defs>
    {tile && <><rect width="120" height="120" rx="30" fill={`url(#${uid}bg)`} /><rect width="120" height="120" rx="30" fill={`url(#${uid}glow)`} /></>}
    <g fill="none" stroke={ink} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="60" cy="60" r="43" strokeWidth="6" opacity=".22" />
      <circle cx="60" cy="60" r="43" strokeWidth="6" pathLength="100" strokeDasharray="72 100" transform="rotate(-90 60 60)">
        {play && <animate attributeName="stroke-dasharray" dur={DUR} repeatCount="indefinite" calcMode="spline" keyTimes={KEY_TIMES} keySplines={SPLINES}
          values="72 100;72 100;58 100;58 100;100 100;72 100" />}
      </circle>
      <circle cx={p.head[0]} cy={p.head[1]} r="7.5" fill={ink} stroke="none">
        {play && <><Anim attr="cx" values={seq('head').map(h => h[0])} /><Anim attr="cy" values={seq('head').map(h => h[1])} /></>}
      </circle>
      <polyline points={p.torso} strokeWidth="9">{play && <Anim attr="points" values={seq('torso')} />}</polyline>
      <polyline points={p.leg} strokeWidth="8">{play && <Anim attr="points" values={seq('leg')} />}</polyline>
      <polyline points={p.arm} strokeWidth="7">{play && <Anim attr="points" values={seq('arm')} />}</polyline>
    </g>
  </svg>;
}
