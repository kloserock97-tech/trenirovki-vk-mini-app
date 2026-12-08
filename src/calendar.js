export const weekdayShort = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];
export const weekdayTitle = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
export const weekdayFull = ['понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота', 'воскресенье'];
export const weekdayAccusative = ['понедельник', 'вторник', 'среду', 'четверг', 'пятницу', 'субботу', 'воскресенье'];
export const monthNominative = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
export const monthGenitive = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

export const iso = date => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
export const parse = value => { const [y, m, d] = value.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (date, n) => { const next = new Date(date); next.setDate(next.getDate() + n); return next; };
/** Monday-based weekday index: 0 = Monday … 6 = Sunday. */
export const weekday = date => (date.getDay() + 6) % 7;
export const startOfWeek = date => addDays(date, -weekday(date));
export const sameDay = (a, b) => iso(a) === iso(b);

export function formatDay(date, today) {
  const label = date.getDate() + ' ' + monthGenitive[date.getMonth()];
  if (today && sameDay(date, today)) return label + ' · сегодня';
  if (today && sameDay(date, addDays(today, 1))) return label + ' · завтра';
  return label;
}
export const formatWeekdayDay = date => weekdayTitle[weekday(date)] + ', ' + date.getDate() + ' ' + monthGenitive[date.getMonth()];

export function periodTitle(days) {
  const first = days[0], last = days[days.length - 1];
  if (first.getMonth() === last.getMonth()) return monthNominative[first.getMonth()] + ' ' + first.getFullYear();
  return monthNominative[first.getMonth()] + ' — ' + monthNominative[last.getMonth()].toLowerCase();
}

/** Planned plan key for a day, or null. Honours one-off sessions, moves and cancellations. */
export function plannedOn(state, date) {
  const key = iso(date);
  if (state.cancelled?.includes(key)) return null;
  if (state.oneOff?.[key]) return state.oneOff[key];
  if (Object.values(state.moved ?? {}).includes(key)) return state.schedule?.key ?? null;
  if (state.moved?.[key]) return null;
  if (state.schedule?.days?.includes(weekday(date))) return state.schedule.key;
  return null;
}

/** done | partial | missed | planned | rest */
export function dayStatus(state, date, today) {
  const key = iso(date);
  const entry = state.history?.find(item => item.day === key);
  if (entry) return entry.completed >= entry.total ? 'done' : entry.completed > 0 || entry.checkpoint ? 'partial' : 'missed';
  const planned = plannedOn(state, date);
  if (!planned) return 'rest';
  return iso(date) < iso(today) ? 'missed' : 'planned';
}

export function buildWeek(state, today, offset = 0) {
  const start = addDays(startOfWeek(today), offset * 7);
  return Array.from({ length: 7 }, (_, i) => {
    const date = addDays(start, i);
    return { date, key: iso(date), status: dayStatus(state, date, today), plan: plannedOn(state, date), today: sameDay(date, today) };
  });
}

export function buildMonth(state, today, year, month) {
  const first = new Date(year, month, 1);
  const start = startOfWeek(first);
  const weeks = [];
  for (let w = 0; w < 6; w++) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const date = addDays(start, w * 7 + d);
      const inMonth = date.getMonth() === month;
      week.push(inMonth ? { date, key: iso(date), status: dayStatus(state, date, today), plan: plannedOn(state, date), today: sameDay(date, today) } : null);
    }
    if (week.some(Boolean)) weeks.push(week);
  }
  return weeks;
}
