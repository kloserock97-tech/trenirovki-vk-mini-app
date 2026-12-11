import { addDays, buildWeek, iso, parse, sessionsOn, startOfWeek } from './calendar';
import { plans } from './data';
import { workoutReminderAt } from './workoutTiming';

export const reminderModes = [
  { id: 'both', label: 'За день и в день тренировки', caption: 'Вечером накануне и утром в день занятия' },
  { id: 'day', label: 'В день тренировки', caption: 'Утром в день занятия' },
  { id: 'before', label: 'За день до тренировки', caption: 'Вечером накануне' },
  { id: 'off', label: 'Не напоминать', caption: 'Можно включить позже в профиле' },
];

export function reminderMode(state) {
  return reminderModes.find(mode => mode.id === state.reminderMode) ??
    (state.reminders === false ? reminderModes.at(-1) : reminderModes[0]);
}

export function withScheduleUpdate(state, type, from, to, created, session) {
  const id = [type, session.id, from, to, Date.now()].filter(Boolean).join(':');
  const { id: sessionId, key, oneOff, time, reminder, movedFrom } = session;
  const update = { id, type, from, to, created, sessionId, key, oneOff, ...(time ? { time } : {}), reminder, movedFrom };
  return { ...state, reminderUpdates: [update, ...state.reminderUpdates.slice(0, 19)] };
}

function previousWeek(state, today, offset) {
  const sessions = buildWeek(state, today, offset).flatMap(day => day.sessions);
  const done = sessions.filter(session => session.status === 'done');
  return { total: sessions.length, done: done.length, minutes: done.reduce((sum, session) => sum + plans[session.key].minutes, 0) };
}

function personalReminder(session) {
  return session.time && session.reminderLead
    ? workoutReminderAt(session.day, session.time, session.reminderLead)
    : { day: session.day, time: session.reminder };
}

export function reminderItems(state, today) {
  const mode = reminderMode(state).id;
  const todayKey = iso(today);
  const minimumDay = iso(addDays(today, -14));
  const items = state.reminderUpdates.filter(item => item.created >= minimumDay);
  for (const offset of mode === 'off' ? [] : [0, 1]) {
    const date = addDays(today, offset);
    const day = iso(date);
    for (const session of sessionsOn(state, date, today)) {
      if (session.status !== 'planned' || session.reminder === 'off') continue;
      const usesSchedule = session.reminder == null;
      const before = offset === 1;
      if (usesSchedule && (before ? mode === 'day' : mode === 'before')) continue;
      const personal = usesSchedule ? null : personalReminder(session);
      if (personal && personal.day !== todayKey) continue;
      const plan = plans[session.key];
      const id = ['workout', offset, session.id, day].join(':');
      const legacyId = usesSchedule ? ['workout', offset, day, plan.key].join(':') : null;
      items.push({ id, legacyId, type: 'workout', day, created: todayKey, offset, plan, sessionId: session.id,
        nextMorning: usesSchedule && before && mode === 'both', workoutTime: session.time,
        time: personal?.time ?? (before ? '18:00' : '09:00') });
    }
  }
  const week = iso(startOfWeek(today));
  const last = previousWeek(state, today, -1);
  if (last.done) {
    items.push({ id: 'weekly:' + week, type: 'weekly', created: week, ...last });
    const preceding = previousWeek(state, today, -2);
    if (last.done === last.total && preceding.done > 0 && preceding.done === preceding.total) {
      items.push({ id: 'streak:' + week, type: 'streak', created: week });
    }
  }
  return items.sort((a, b) => b.created.localeCompare(a.created) || Number(Boolean(a.offset)) - Number(Boolean(b.offset)) || (b.time ?? '').localeCompare(a.time ?? '')).map(item => ({
    ...item, unread: !state.readReminders.includes(item.id) && !state.readReminders.includes(item.legacyId),
  }));
}


export function scheduledReminders(state, today) {
  if (reminderMode(state).id === 'off') return [];
  const currentDay = iso(today);
  return Object.keys(state.addedSessions)
    .filter(day => day > currentDay)
    .flatMap(day => sessionsOn(state, parse(day), today)
      .filter(session => session.status === 'planned' && session.time && session.reminder && session.reminder !== 'off')
      .map(session => ({ session, reminder: personalReminder(session) }))
      .filter(({ reminder }) => reminder.day > currentDay)
      .map(({ session, reminder }) => ({
        id: 'scheduled-reminder:' + session.id, type: 'workout', scheduled: true, day,
        sessionId: session.id, plan: plans[session.key], workoutTime: session.time,
        reminderDay: reminder.day, time: reminder.time,
      })))
    .sort((a, b) => a.reminderDay.localeCompare(b.reminderDay) || a.time.localeCompare(b.time));
}
