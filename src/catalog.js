import { catalogPlans, plans, pluralize } from './data';
import { topics } from './catalog-programs';

export const scheduleChoices = ['body-20', 'balance-15', 'body-10', 'balance-10'].map(key => plans[key]);

export const catalogScreens = new Set(['explore', 'catalog-topic', 'catalog-topics', 'catalog-plans', 'catalog-exercises']);

export const catalogSorts = [
  { id: 'short', label: 'Сначала короткие', compare: (a, b) => a.minutes - b.minutes },
  { id: 'long', label: 'Сначала длинные', compare: (a, b) => b.minutes - a.minutes },
  { id: 'easy', label: 'Меньше упражнений', compare: (a, b) => a.moves.length - b.moves.length },
  { id: 'saved', label: 'Сначала сохранённые', compare: (a, b, saved) => Number(saved.includes(b.key)) - Number(saved.includes(a.key)) },
];

export const collectionCount = n => n + ' ' + pluralize(n, 'комплекс', 'комплекса', 'комплексов');

export const collections = [
  {
    id: 'short', title: 'Короткие тренировки', description: 'До 10 минут',
    matches: plan => plan.minutes <= 10, featured: ['warmup-morning-5', 'seated-break-5'],
  },
  {
    id: 'supported', title: 'Тренировки с опорой', description: 'Понадобится стена или устойчивая опора',
    matches: plan => plan.usesSupport, featured: ['strength-wall-8', 'balance-support-8'],
  },
  {
    id: 'longer', title: 'Тренировки от 12 минут', description: 'От 12 до 20 минут',
    matches: plan => plan.minutes >= 12, featured: ['strength-mat-12', 'body-20'],
  },
];
export const catalogListTitles = {
  'catalog-topics': 'Все темы',
  'catalog-plans': 'Все комплексы',
  'catalog-exercises': 'Все упражнения',
};
export const normalized = text => text.toLocaleLowerCase('ru').replaceAll('ё', 'е');
export const queryWords = query => normalized(query).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const searchablePlans = catalogPlans.map(plan => {
  const topic = topics.find(item => item.id === plan.focus);
  const searchText = [plan.title, plan.setupLabel, topic.title, ...plan.moves.map(move => move.name)].join(' ');
  return { plan, searchText: normalized(searchText) };
});

export function showCatalogControls(screen, exploreTopic) {
  return screen === 'explore' || (screen === 'catalog-topic' && topics.some(topic => topic.id === exploreTopic));
}

export function collectionResults(app, sort = app.sort) {
  const { state, screen, exploreTopic, exploreShort, exploreNoMat, exploreSupport, exploreQuery } = app;
  const scope = screen === 'explore' || screen === 'catalog-topics' ? null : exploreTopic;
  const collection = collections.find(item => item.id === scope);
  const inScope = collection?.matches ?? (plan => !scope || scope === 'all' || plan.focus === scope);
  const words = queryWords(exploreQuery);
  const { compare } = catalogSorts.find(item => item.id === sort) ?? catalogSorts[0];
  return searchablePlans.filter(({ plan, searchText }) =>
    inScope(plan) &&
    (!exploreShort || plan.minutes <= 10) &&
    (!exploreNoMat || !plan.needsMat) &&
    (!exploreSupport || plan.usesSupport) &&
    words.every(word => searchText.includes(word)))
    .map(({ plan }) => plan)
    .sort((a, b) => compare(a, b, state.saved) || a.minutes - b.minutes);
}
