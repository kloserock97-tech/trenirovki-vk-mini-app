import { writeFileSync } from 'node:fs';
import { STROKE, HEAD, FRAME, poses, DUR, KEY_TIMES, SEQUENCE, SPLINES, pathOf } from '../src/logo-mark.js';

const an = (attr, values) => `<animate attributeName="${attr}" dur="${DUR}s" repeatCount="indefinite" calcMode="spline" keyTimes="${KEY_TIMES.join(';')}" keySplines="${SPLINES.join(';')}" values="${values.join(';')}"/>`;
const seq = f => SEQUENCE.map(k => f(poses[k]));

/**
 * @param o.tile   'gradient' | 'none'  — square brand tile behind the mark (VK rounds corners itself, so the tile is full-bleed)
 * @param o.radius tile corner radius in 120-unit space (0 for store icons)
 */
export function mark({ size = 120, tile = 'gradient', radius = 0, animated = false, id = 'm' } = {}) {
  const p = poses.rest;
  const a = (attr, v) => animated ? an(attr, v) : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 120 120">
  <defs>
    <linearGradient id="${id}bg" x1="0.1" y1="0" x2="0.75" y2="1"><stop offset="0" stop-color="#4aa6ff"/><stop offset=".55" stop-color="#1580ff"/><stop offset="1" stop-color="#005fd6"/></linearGradient>
    <radialGradient id="${id}gl" cx="0.28" cy="0.12" r="0.85"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}sh" cx="0.5" cy="1.05" r="0.7"><stop offset="0" stop-color="#003c96" stop-opacity=".35"/><stop offset="1" stop-color="#003c96" stop-opacity="0"/></radialGradient>
    <filter id="${id}ds" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.6" flood-color="#00337f" flood-opacity=".28"/></filter>
  </defs>
  ${tile === 'gradient' ? `<rect width="120" height="120" rx="${radius}" fill="url(#${id}bg)"/><rect width="120" height="120" rx="${radius}" fill="url(#${id}sh)"/><rect width="120" height="120" rx="${radius}" fill="url(#${id}gl)"/>` : ''}
  <g transform="translate(60 60) scale(1) translate(-60 -60) ${FRAME}" ${tile === 'gradient' ? `filter="url(#${id}ds)"` : ''}>
    <path d="${pathOf(p)}" fill="none" stroke="#fff" stroke-width="${STROKE.toFixed(2)}" stroke-linecap="round" stroke-linejoin="round">${a('d', seq(pathOf))}</path>
    <circle cx="${p.head[0]}" cy="${p.head[1]}" r="${HEAD.toFixed(2)}" fill="#fff">${a('cx', seq(q => q.head[0]))}${a('cy', seq(q => q.head[1]))}</circle>
  </g>
</svg>`;
}

const out = name => new URL('../brand/' + name, import.meta.url);
writeFileSync(out('logo.svg'), mark({ size: 512, radius: 30, id: 'l' }) + '\n');
writeFileSync(out('icon-square.svg'), mark({ size: 576, id: 's' }) + '\n');
writeFileSync(out('logo-animated.svg'), mark({ size: 512, radius: 30, animated: true, id: 'a' }) + '\n');
