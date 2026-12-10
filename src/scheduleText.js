import { formatWeekdayDay, iso, monthGenitive, parse, startOfWeek, weekday, weekdayFull, weekdayShort, weekdayTitle } from './calendar';
import { pluralize } from './data';

export function needsSchedule(state) {
  if (!state.schedule?.days?.length) return { title: 'Сначала составьте расписание', caption: 'После этого можно добавить разовое занятие.', label: 'Составить расписание' };
  return {
    title: 'План тренировок закончился',
    caption: 'Выберите дни для нового расписания.',
    label: 'Составить новое расписание',
  };
}
export const daysLabel = days => days.length ? days.slice().sort().map(d => weekdayTitle[d]).join(', ') : 'Дни не выбраны';
export const daysWords = days => {
  const names = days.slice().sort().map(d => weekdayFull[d]);
  return names.length > 1 ? names.slice(0, -1).join(', ') + ' и ' + names.at(-1) : names[0] ?? '';
};
export const dayMonth = d => d.getDate() + ' ' + monthGenitive[d.getMonth()];
export const shortDate = formatWeekdayDay;
export const perWeek = n => n + ' ' + pluralize(n, 'тренировка', 'тренировки', 'тренировок') + ' в неделю';
function relDay(d, today) {
  const diff = Math.round((parse(iso(d)) - parse(iso(today))) / 864e5);
  return diff === 0 ? 'Сегодня' : diff === 1 ? 'Завтра' : diff === -1 ? 'Вчера' : null;
}
export const relDate = (d, today) => { const r = relDay(d, today); return r ? r + ' · ' + weekdayShort[weekday(d)] + ', ' + dayMonth(d) : shortDate(d); };
export const weeksBetween = (a, b) => Math.round((startOfWeek(a) - startOfWeek(b)) / (7 * 864e5));

export const countLabel = count => count + ' ' + pluralize(count, 'занятие', 'занятия', 'занятий');
