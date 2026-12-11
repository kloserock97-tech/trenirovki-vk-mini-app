import { iso } from './calendar.js';
import { timeMinutes } from './workoutTiming.js';

export function arrangeToday(sessions, clock, minutesRemaining) {
  const currentMinute = clock.getHours() * 60 + clock.getMinutes();
  const pending = [];
  const results = [];

  for (const session of sessions) {
    if (session.status === 'done' || session.status === 'partial' && session.entry.leftUnfinished) {
      results.push(session);
      continue;
    }
    const start = timeMinutes(session.time);
    const savedAt = Number.isFinite(session.entry?.savedAt) ? new Date(session.entry.savedAt) : null;
    const savedMinute = savedAt && iso(savedAt) === session.day
      ? Math.min(currentMinute, savedAt.getHours() * 60 + savedAt.getMinutes()) : -1;
    const resume = session.status === 'partial';
    const due = start !== null && start <= currentMinute;
    pending.push({ session, start, resume, due, priority: Math.max(due ? start : -1, savedMinute) });
  }

  pending.sort((a, b) => (a.start ?? Infinity) - (b.start ?? Infinity));
  const upcoming = pending.filter(item => item.start !== null && !item.due);
  const ready = pending.filter(item => {
    if (!item.due && !item.resume && item.start !== null) return false;
    const next = upcoming.find(other => other !== item);
    return !next || minutesRemaining(item.session, item.resume) <= next.start - currentMinute;
  });
  ready.sort((a, b) => b.priority - a.priority || Number(b.resume) - Number(a.resume));
  const featured = ready[0] ?? upcoming[0];

  return {
    featured: featured && { ...featured, ready: featured === ready[0] },
    remaining: pending.filter(item => item !== featured),
    results,
    allDone: results.length > 0 && results.length === sessions.length && results.every(session => session.status === 'done'),
  };
}

export function todayTimeLabel({ session, start, due, resume }, clock) {
  if (resume) return session.entry.completed
    ? 'Выполнено ' + session.entry.completed + ' из ' + session.entry.total + ' упражнений' : 'Начато';
  if (start === null) return 'В любое время';
  if (!due) return 'В ' + session.time;
  return start === clock.getHours() * 60 + clock.getMinutes() ? session.time : 'По плану в ' + session.time;
}
