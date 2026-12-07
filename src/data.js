import exercises from './exercises.json';
import bodyCover from './assets/body.jpg';
import balanceCover from './assets/balance.jpg';
import altCover from './assets/alt.jpg';

export const covers = { body: bodyCover, balance: balanceCover, alt: altCover };

const media = import.meta.glob('./media/*', { eager: true, import: 'default', query: '?url' });

const programs = {
  body: { title: 'Занятие на всё тело', caption: 'Основные группы мышц', minutes: 20, cover: bodyCover,
    ids: ['1689', '3132', '0659', '1373', '1407'] },
  balance: { title: 'Подвижность и баланс', caption: 'Суставы, равновесие, мягкая нагрузка', minutes: 15, cover: balanceCover,
    ids: ['1368', '1689', '1373', '0669'] },
};
const doses = { '1368': '8 раз в каждую сторону', '1689': '8 раз', '1373': '2 × 10', '0669': '20 секунд',
  '3132': '2 × 8', '0659': '2 × 8', '1407': '20 секунд' };
const seconds = { '0669': 20, '1407': 20 };

export const focuses = Object.entries(programs).map(([id, p]) => ({ id, title: p.title, caption: p.caption, cover: p.cover }));

function plural(n, one, few, many) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}
export const exercisesLabel = n => n + ' ' + plural(n, 'упражнение', 'упражнения', 'упражнений');

export const plans = Object.fromEntries(Object.entries(programs).flatMap(([focus, program]) =>
  [10, program.minutes].map(minutes => {
    const short = minutes === 10;
    const ids = short ? [program.ids[0], program.ids.find(id => ['3132', '1373'].includes(id)), program.ids.at(-1)] : program.ids;
    const key = focus + '-' + minutes;
    const moves = ids.map(id => ({ id, ...exercises[id], dose: short ? doses[id].replace('2 ×', '1 ×') : doses[id], seconds: seconds[id],
      poster: media['./media/' + id + '.webp'], gif: media['./media/' + id + '.gif'] }));
    return [key, { key, focus, title: program.title, cover: program.cover, minutes, moves,
      meta: minutes + ' мин · ' + exercisesLabel(moves.length) }];
  })));

export const planFor = (focus, minutes) => plans[focus + '-' + minutes] ?? plans[focus + '-10'];
