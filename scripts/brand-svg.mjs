// Logo artwork as standalone SVG strings, built from the same poses as src/components/Logo.jsx.
import { pose } from '../src/logo-pose.js';

const DUR = '3.2s';
const KEY_TIMES = '0;0.22;0.5;0.62;0.9;1';
const SPLINES = Array(5).fill('0.45 0 0.25 1').join(';');
const seq = key => [pose.stand, pose.stand, pose.squat, pose.squat, pose.stand, pose.stand].map(p => p[key]);
const anim = (attr, values) => `<animate attributeName="${attr}" dur="${DUR}" repeatCount="indefinite" calcMode="spline" keyTimes="${KEY_TIMES}" keySplines="${SPLINES}" values="${values.join(';')}"/>`;

/** @param {{ size?: number, radius?: number, animated?: boolean, background?: boolean }} o */
export function logoSvg({ size = 512, radius = 30, animated = false, background = true } = {}) {
  const p = animated ? pose.stand : pose.squat;
  const a = (attr, values) => animated ? anim(attr, values) : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 120 120">
  <title>Тренировки</title>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#3d97ff"/><stop offset="1" stop-color="#0062db"/></linearGradient>
    <radialGradient id="glow" cx="0.3" cy="0.15" r="0.9"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient>
  </defs>
  ${background ? `<rect width="120" height="120" rx="${radius}" fill="url(#bg)"/><rect width="120" height="120" rx="${radius}" fill="url(#glow)"/>` : ''}
  <g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="60" cy="60" r="43" stroke-width="6" opacity=".22"/>
    <circle cx="60" cy="60" r="43" stroke-width="6" pathLength="100" stroke-dasharray="72 100" transform="rotate(-90 60 60)">${a('stroke-dasharray', ['72 100', '72 100', '58 100', '58 100', '100 100', '72 100'])}</circle>
    <circle cx="${p.head[0]}" cy="${p.head[1]}" r="7.5" fill="#fff" stroke="none">${a('cx', seq('head').map(h => h[0]))}${a('cy', seq('head').map(h => h[1]))}</circle>
    <polyline points="${p.torso}" stroke-width="9">${a('points', seq('torso'))}</polyline>
    <polyline points="${p.leg}" stroke-width="8">${a('points', seq('leg'))}</polyline>
    <polyline points="${p.arm}" stroke-width="7">${a('points', seq('arm'))}</polyline>
  </g>
</svg>
`;
}
