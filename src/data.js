import exercises from './exercises.json';
import bodyCover from './assets/body.jpg';
import squatThumb from './assets/balance.jpg';
import balanceThumb from './assets/balance-thumb.jpg';
import altCover from './assets/alt.jpg';
import stretchCover from './illustrations/cover.jpg';

/** body = balancing figure (complex hero), balance = stretching figure, thumb = squat used in compact rows (Figma 1.8, 4.1). */
export const covers = { body: bodyCover, balance: stretchCover, alt: altCover, thumb: squatThumb };

/** 3D white-figure illustrations from the Figma screens. */
const illustrations = import.meta.glob('./illustrations/[0-9]*.jpg', { eager: true, import: 'default', query: '?url' });
const techniqueIllustrations = import.meta.glob('./illustrations/technique/*.{jpg,png}', { eager: true, import: 'default', query: '?url' });

const programs = {
  body: { title: 'Занятие на всё тело', caption: 'Основные группы мышц', minutes: 20, cover: bodyCover, thumb: squatThumb,
    ids: ['1689', '3132', '0659', '1373', '1407'] },
  balance: { title: 'Подвижность и баланс', caption: 'Суставы, равновесие, мягкая нагрузка', minutes: 15, cover: stretchCover, thumb: balanceThumb,
    ids: ['1368', '1689', '1373', '0669'] },
};

/** Dose, one-line tip shown in the player, what to prepare during the rest before it, and a rough duration. */
const details = {
  '1689': { dose: '8 раз', label: 'Один подход · в своём темпе', tip: 'Корпус неподвижен, лопатки сводите плавно на выдохе', estimate: 1 },
  '3132': { dose: '2 × 8', tip: 'Колени смотрят туда же, куда носки', prep: 'Поставьте стул или опору рядом', estimate: 3 },
  '0659': { dose: '2 × 8', tip: 'Тело — прямая линия от пяток до макушки', prep: 'Подойдите к стене', estimate: 3 },
  '1373': { dose: '2 × 10', tip: 'Поднимайтесь медленно, можно держаться за опору', prep: 'Встаньте рядом с опорой', estimate: 3 },
  '1407': { dose: '20 сек', seconds: 20, sides: ['Левая нога', 'Правая нога'], tip: 'Пятка на полу, тянитесь грудью к стене', prep: 'Подойдите к стене', estimate: 1 },
  '0669': { dose: '20 сек', seconds: 20, sides: ['Левая рука', 'Правая рука'], tip: 'Плечо опущено, тяните мягко, без боли', estimate: 1 },
  '1368': { dose: '8 раз', label: 'В каждую сторону', tip: 'Держитесь за опору, вращайте стопу медленно', prep: 'Встаньте рядом с опорой', estimate: 2 },
};

export const focuses = Object.entries(programs).map(([id, p]) => ({ id, title: p.title, caption: p.caption, cover: p.cover }));

function plural(n, one, few, many) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}
export const exercisesLabel = n => n + ' ' + plural(n, 'упражнение', 'упражнения', 'упражнений');
export const pluralize = plural;

export const plans = Object.fromEntries(Object.entries(programs).flatMap(([focus, program]) =>
  [10, program.minutes].map(minutes => {
    const short = minutes === 10;
    const ids = short ? [program.ids[0], program.ids.find(id => ['3132', '1373'].includes(id)), program.ids.at(-1)] : program.ids;
    const key = focus + '-' + minutes;
    const moves = ids.map(id => {
      const d = details[id];
      const dose = short ? d.dose.replace('2 ×', '1 ×') : d.dose;
      const techniquePath = './illustrations/technique/' + id;
      return { id, ...exercises[id], ...d, dose, estimate: short ? Math.max(1, Math.round(d.estimate / 2)) : d.estimate,
        poster: illustrations['./illustrations/' + id + '.jpg'],
        techniquePoster: techniqueIllustrations[techniquePath + '.jpg'] ?? techniqueIllustrations[techniquePath + '.png'] };
    });
    return [key, { key, focus, title: program.title, cover: program.cover, thumb: program.thumb, minutes, moves,
      meta: minutes + ' мин · ' + exercisesLabel(moves.length) }];
  })));

export const planFor = (focus, minutes) => plans[focus + '-' + minutes] ?? plans[focus + '-10'];

/** Player steps: exercises with sides become two timed steps («Левая нога», «Правая нога»). */
export function stepsFor(plan) {
  return plan.moves.flatMap((move, index) => (move.sides ?? [null]).map((side, s) => ({ move, index, side, sideIndex: s, sides: move.sides?.length ?? 1 })));
}
