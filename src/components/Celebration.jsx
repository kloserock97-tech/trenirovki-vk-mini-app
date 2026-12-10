import { useMemo } from 'react';
import { weekdayTitle } from '../calendar';
import { haptic } from '../motion';

/**
 * Праздник на главной после первого расписания. Такты:
 *   blue  — шапка-календарь заливается синим, дни плана загораются по очереди, сверху падает конфетти
 *   card  — шапка возвращается к белому, появляется карточка занятия
 *   shake — кнопка «Начать тренировку» трясётся из стороны в сторону
 *   rest  — выезжает всё остальное, что должно быть внизу
 */
/** Pseudo-random but repeatable: the same confetti every time, so screenshots and tests don't flicker. */
function seeded(seed) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
const COLORS = ['#0077ff', '#4aa6ff', '#ffffff', '#ffc542', '#ff9f43', '#4bb34b', '#ff6f91'];

/** Confetti falls from the top edge to the bottom. CSS-only: cheap, and the browser skips it for reduced motion. */
export function FallingConfetti({ count = 46, delay = 0.25 }) {
  const pieces = useMemo(() => {
    const rnd = seeded(20261210);
    return Array.from({ length: count }, (_, i) => ({
      id: i, x: rnd() * 100, size: 6 + rnd() * 6, long: 1.4 + rnd() * 0.8, color: COLORS[i % COLORS.length], round: i % 6 === 0,
      fall: 2.3 + rnd() * 1.5, wait: delay + rnd() * 0.9, sway: (rnd() - 0.5) * 90, spin: (rnd() > 0.5 ? 1 : -1) * (240 + rnd() * 420), flip: 0.5 + rnd() * 0.7,
    }));
  }, [count, delay]);
  return <div className="wk-confetti" aria-hidden="true">
    {pieces.map(p => <i key={p.id} style={{ left: p.x + '%', '--sway': p.sway + 'px', '--spin': p.spin + 'deg', animationDuration: p.fall + 's', animationDelay: p.wait + 's' }}>
      <b style={{ width: p.size, height: p.round ? p.size : p.size * p.long, background: p.color, borderRadius: p.round ? '50%' : 2, animationDuration: p.flip + 's', animationDelay: p.wait + 's' }} />
    </i>)}
  </div>;
}

/**
 * Haptic score of the celebration, in step with the animation (times in ms from the start of each stage):
 *   blue  — a firm press as the confetti bursts, a light tick for every day that lights up (the CSS delay is 350 + 100 ms per weekday,
 *           the pop peaks ~150 ms later), then a success pulse when the last day is on
 *   card  — one tap as the workout card lands
 *   shake — a tap on every turn of the shake: 8 turns in 750 ms
 *   rest  — a soft tick as the remaining blocks slide in
 * Returns a cleanup that cancels whatever has not fired yet (the user tapped to skip, or left the screen).
 */
export function celebrationHaptics(stage, litWeekdays = []) {
  const timers = [];
  const at = (ms, pulse, label) => timers.push(setTimeout(() => pulse(label), ms));
  if (stage === 'blue') {
    at(250, haptic.press, 'Конфетти');
    for (const day of litWeekdays) at(500 + day * 100, haptic.select, 'День в календаре · ' + weekdayTitle[day]);
    at(770 + Math.max(0, ...litWeekdays) * 100, haptic.success, 'Дни расписания подсвечены');
  } else if (stage === 'card') {
    at(120, haptic.tap, 'Карточка занятия');
  } else if (stage === 'shake') {
    for (let i = 0; i < 8; i++) at(i * 94, i === 0 ? haptic.press : haptic.tap, 'Движение кнопки · ' + (i + 1) + ' из 8');
  } else if (stage === 'rest') {
    at(60, haptic.select, 'Появились остальные блоки');
  }
  return () => timers.forEach(clearTimeout);
}
