import { useMemo } from 'react';
import { motion } from 'motion/react';
import { weekdayTitle } from '../calendar';
import { haptic } from '../motion';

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
  return <motion.div className="wk-confetti" aria-hidden="true" exit={{ opacity: 0 }} transition={{ duration: 0.28 }}>
    {pieces.map(p => <i key={p.id} style={{ left: p.x + '%', '--sway': p.sway + 'px', '--spin': p.spin + 'deg', animationDuration: p.fall + 's', animationDelay: p.wait + 's' }}>
      <b style={{ width: p.size, height: p.round ? p.size : p.size * p.long, background: p.color, borderRadius: p.round ? '50%' : 2, animationDuration: p.flip + 's', animationDelay: p.wait + 's' }} />
    </i>)}
  </motion.div>;
}

/** Match the confetti and calendar pulses to the existing sweep across the week. */
export function calendarCelebrationHaptics(litWeekdays = []) {
  const timers = [];
  const at = (ms, pulse, label) => timers.push(setTimeout(() => pulse(label), ms));
  at(250, haptic.press, 'Конфетти');
  for (const day of litWeekdays) at(500 + day * 100, haptic.select, 'День в календаре · ' + weekdayTitle[day]);
  at(770 + Math.max(0, ...litWeekdays) * 100, haptic.success, 'Дни расписания подсвечены');
  return () => timers.forEach(clearTimeout);
}
