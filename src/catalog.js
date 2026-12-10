import { plans, pluralize } from './data';

export const scheduleChoices = ['body-20', 'balance-15', 'body-10', 'balance-10'].map(key => plans[key]);

export const sorts = [
  { id: 'short', label: 'Сначала короткие', caption: 'От 10 до 20 минут', compare: (a, b) => a.minutes - b.minutes },
  { id: 'long', label: 'Сначала длинные', caption: 'От 20 до 10 минут', compare: (a, b) => b.minutes - a.minutes },
  { id: 'easy', label: 'Меньше упражнений', caption: 'Сначала комплексы из трёх упражнений', compare: (a, b) => a.moves.length - b.moves.length },
  { id: 'saved', label: 'Сначала сохранённые', caption: 'Комплексы, отмеченные сердечком', compare: (a, b, saved) => Number(saved.includes(b.key)) - Number(saved.includes(a.key)) },
];

export function collectionResults({ duration, workoutType, sort, state }) {
  const compare = sorts.find(item => item.id === sort).compare;
  return scheduleChoices
    .filter(p => !duration || (duration === 10 ? p.minutes <= 10 : p.minutes >= 15 && p.minutes <= 20))
    .filter(p => !workoutType || p.focus === workoutType)
    .sort((a, b) => compare(a, b, state.saved) || a.minutes - b.minutes || b.focus.localeCompare(a.focus));
}

export const collectionCount = n => n + ' ' + pluralize(n, 'комплекс', 'комплекса', 'комплексов');
