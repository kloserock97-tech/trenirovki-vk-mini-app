import exercises from './exercises.json';
import { catalogPrograms, topics } from './catalog-programs';
import bodyCover from './assets/body.webp';
import squatThumb from './assets/balance.webp';
import balanceThumb from './assets/balance-thumb.webp';
import altCover from './assets/alt.webp';
import stretchCover from './illustrations/cover.webp';

/** body = balancing figure (complex hero), balance = stretching figure, thumb = squat used in compact rows (Figma 1.8, 4.1). */
export const covers = { body: bodyCover, balance: stretchCover, alt: altCover, thumb: squatThumb };

const exerciseArtwork = import.meta.glob('./assets/catalog/exercises/*.webp', { eager: true, import: 'default', query: '?url' });
const workoutArtwork = import.meta.glob('./assets/catalog/workouts/*.webp', { eager: true, import: 'default', query: '?url' });
const workoutThumbnails = import.meta.glob('./assets/catalog/workout-thumbs/*.webp', { eager: true, import: 'default', query: '?url' });
const illustrations = import.meta.glob('./illustrations/[0-9]*.{jpg,webp}', { eager: true, import: 'default', query: '?url' });

const techniqueIllustrations = import.meta.glob('./illustrations/technique/*.webp', { eager: true, import: 'default', query: '?url' });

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
  '1368': { dose: '8 раз', label: 'На каждую ногу в обе стороны', tip: 'Держитесь за опору, вращайте стопу медленно', prep: 'Встаньте рядом с опорой', estimate: 2 },
  '1428': { dose: '6 раз', label: 'В каждую сторону', tip: 'Вращайте кистями, удерживая предплечья неподвижно', estimate: 1 },
  '1167': { dose: '8 раз', tip: 'Разводите руки плавно, без рывков', estimate: 1 },
  '3221': { dose: '30 сек', seconds: 30, tip: 'Поднимайте колени по очереди в удобном темпе', estimate: 2 },
  '1548': { dose: '8 раз', label: 'На каждую ногу', tip: 'Плавно выпрямите ногу и опустите стопу', prep: 'Сядьте на устойчивый стул', estimate: 2 },
  '0690': { dose: '20 сек', seconds: 20, sides: ['В одну сторону', 'В другую сторону'],
    tip: 'Обе стопы на полу, наклоняйтесь плавно', prep: 'Сядьте на устойчивый стул', estimate: 2 },
  '2567': { dose: '20 сек', seconds: 20, sides: ['Левая нога', 'Правая нога'],
    tip: 'Наклоняйтесь плавно, до комфортного ощущения растяжения', prep: 'Сядьте на устойчивый стул', estimate: 2 },
  '1377': { dose: '20 сек', seconds: 20, sides: ['Левая нога', 'Правая нога'],
    tip: 'Задняя пятка остаётся на полу', prep: 'Подойдите к стене', estimate: 2 },
  '1355': { dose: '15 сек', seconds: 15, sides: ['Левая рука', 'Правая рука'],
    tip: 'Поставьте стопы устойчиво и двигайтесь плавно', prep: 'Встаньте боком к стене', estimate: 2 },
  '0795': { dose: '8 раз', label: 'На каждую ногу', tip: 'Держитесь за опору, поднимая пятку', prep: 'Встаньте рядом с устойчивой опорой', estimate: 2 },
  '0628': { dose: '30 сек', seconds: 30, tip: 'Шагайте в удобном темпе, мягко ставьте стопы', estimate: 2 },
  '0730': { dose: '8 раз', label: 'На каждую ногу', tip: 'Скользите пяткой по коврику', prep: 'Лягте на спину на коврик', estimate: 2 },
  '0710': { dose: '2 × 8', label: 'Два подхода на каждую сторону', tip: 'Поднимайте ногу плавно, таз остаётся на месте', prep: 'Лягте на бок на коврик', estimate: 4 },
  '0276': { dose: '2 × 6', label: 'Два подхода на каждую сторону', tip: 'Чередуйте противоположные руку и ногу', prep: 'Лягте на спину на коврик', estimate: 4 },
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

const setupOptions = {
  wall: { label: 'Стена', ids: ['0659', '1407', '1377', '1355'] },
  support: { label: 'Устойчивая опора', ids: ['3132', '1368', '1373', '0795'] },
  chair: { label: 'Стул', ids: ['1548', '0690', '2567'] },
  mat: { label: 'Коврик', ids: ['0730', '0710', '0276'] },
};

const muscleGroups = {
  '0659': 'Грудь и руки',
  '3132': 'Бёдра и ягодицы',
  '1689': 'Грудь и плечи',
  '1373': 'Икры',
  '1407': 'Икры',
  '0669': 'Задняя часть плеча',
  '1368': 'Голень',
  '1428': 'Предплечья',
  '1167': 'Грудь и плечи',
  '3221': 'Бёдра и голени',
  '1548': 'Передняя поверхность бедра',
  '0690': 'Боковая часть корпуса',
  '2567': 'Ягодицы',
  '1377': 'Икры',
  '1355': 'Широчайшие мышцы спины',
  '0795': 'Задняя поверхность бедра',
  '0628': 'Бёдра и ягодицы',
  '0730': 'Задняя поверхность бедра',
  '0710': 'Боковая часть ягодиц',
  '0276': 'Мышцы живота',
};

function createPlan({ key, focus, title, cover, thumb, minutes, ids, short }) {
  const moves = ids.map(id => {
    const detail = details[id];
    const exercise = exercises[id];
    const sourceSteps = exercise.catalogSteps ?? exercise.steps;
    const catalogSteps = id === '1548' ? [
      'Сядьте на устойчивый стул без колёс или на скамью, выпрямите спину и поставьте стопы на пол.',
      ...sourceSteps.slice(1),
    ] : setupOptions.support.ids.includes(id) && id !== '3132' ? [
      'Встаньте рядом с устойчивой опорой и держитесь за неё на протяжении упражнения.',
      ...sourceSteps,
    ] : sourceSteps;
    const catalogPoster = exerciseArtwork['./assets/catalog/exercises/' + id + '.webp']
      ?? illustrations['./illustrations/' + id + '.webp'] ?? illustrations['./illustrations/' + id + '.jpg'];
    return { ...exercise, ...detail, id, catalogSteps, muscles: muscleGroups[id],
      dose: short ? detail.dose.replace('2 ×', '1 ×') : detail.dose,
      estimate: short ? Math.max(1, Math.round(detail.estimate / 2)) : detail.estimate,
      catalogPoster, poster: illustrations['./illustrations/' + id + '.webp'] ?? catalogPoster,
      techniquePoster: techniqueIllustrations['./illustrations/technique/' + id + '.webp'],
    };
  });
  const setup = Object.entries(setupOptions).filter(([, option]) => ids.some(id => option.ids.includes(id)));
  const portrait = workoutArtwork['./assets/catalog/workouts/' + key + '.webp'];
  const scheduled = Object.hasOwn(programs, focus) && key === focus + '-' + minutes;
  const catalogCover = portrait ?? cover;
  return { key, focus, title, minutes, moves, portrait: Boolean(portrait), catalogCover, cover: scheduled ? cover : catalogCover,
    thumb: scheduled ? thumb : workoutThumbnails['./assets/catalog/workout-thumbs/' + key + '.webp'] ?? thumb,
    needsMat: setup.some(([id]) => id === 'mat'), usesSupport: setup.some(([id]) => id === 'support' || id === 'wall'),
    setupLabel: setup.map(([, option]) => option.label).join(' и ').toLowerCase(),
    setupIcon: setup.length === 1 ? setup[0][0] : 'equipment',
    meta: minutes + ' мин · ' + exercisesLabel(moves.length),
  };
}

const legacyPlans = Object.entries(programs).flatMap(([focus, program]) =>
  [10, program.minutes].map(minutes => {
    const short = minutes === 10;
    const ids = short ? [program.ids[0], program.ids.find(id => ['3132', '1373'].includes(id)), program.ids.at(-1)] : program.ids;
    return createPlan({ ...program, key: focus + '-' + minutes, ids, short, minutes, focus });
  }));

export const catalogPlans = [
  ...legacyPlans,
  ...catalogPrograms.map(program => {
    const cover = topics.find(topic => topic.id === program.focus).cover;
    return createPlan({ ...program, cover, thumb: cover });
  }),
];

export const plans = Object.fromEntries(catalogPlans.map(plan => [plan.key, plan]));

export const planFor = (focus, minutes) => plans[focus + '-' + minutes] ?? plans[focus + '-10'];

/** Player steps: exercises with sides become two timed steps («Левая нога», «Правая нога»). */
export function stepsFor(plan) {
  return plan.moves.flatMap((move, index) => (move.sides ?? [null]).map((side, s) => ({ move, index, side, sideIndex: s, sides: move.sides?.length ?? 1 })));
}
