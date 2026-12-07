import { addDays, dayStatus, iso, plannedOn } from './calendar';
import { plans } from './data';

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

export function withScheduleUpdate(state, type, from, to, created) {
  const id = [type, from, to, Date.now()].filter(Boolean).join(':');
  return { ...state, reminderUpdates: [{ id, type, from, to, created }, ...state.reminderUpdates.slice(0, 19)] };
}

export function reminderItems(state, today) {
  const mode = reminderMode(state).id;
  if (mode === 'off') return [];

  const minimumDay = iso(addDays(today, -7));
  const updates = state.reminderUpdates.filter(item => item.created >= minimumDay);
  const upcoming = [];
  for (const offset of [0, 1]) {
    if ((offset === 0 && mode === 'before') || (offset === 1 && mode === 'day')) continue;
    const date = addDays(today, offset);
    const plan = plans[plannedOn(state, date)];
    if (plan && dayStatus(state, date, today) === 'planned') {
      const day = iso(date);
      upcoming.push({ id: ['workout', offset, day, plan.key].join(':'), type: 'workout', day, offset, plan });
    }
  }
  return [...updates, ...upcoming].map(item => ({ ...item, unread: !state.readReminders.includes(item.id) }));
}
