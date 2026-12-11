import { useRef } from 'react';
import { Button, IconButton } from './components/Button';
import { CollectionCard, ExerciseRow } from './components/Cards';
import { ElasticScroll } from './components/ElasticScroll';
import { Icon } from './components/Icon';
import { Screen, ScreenHeader } from './components/Screen';
import { ChoiceChip } from './components/Sheet';
import { catalogPlans, exercisesLabel, plans, pluralize } from './data';
import { topics } from './catalog-programs';

export const catalogTitle = 'Подборки тренировок';
export const catalogScreens = new Set(['explore', 'catalog-topic', 'catalog-topics', 'catalog-plans', 'catalog-exercises']);

export const catalogSorts = [
  { id: 'short', label: 'Сначала короткие', compare: (a, b) => a.minutes - b.minutes },
  { id: 'long', label: 'Сначала длинные', compare: (a, b) => b.minutes - a.minutes },
  { id: 'easy', label: 'Меньше упражнений', compare: (a, b) => a.moves.length - b.moves.length },
  { id: 'saved', label: 'Сначала сохранённые', compare: (a, b, saved) => Number(saved.includes(b.key)) - Number(saved.includes(a.key)) },
];

export const collectionCount = n => n + ' ' + pluralize(n, 'комплекс', 'комплекса', 'комплексов');

const collections = [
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
const previewCount = 3;
const listTitles = {
  'catalog-topics': 'Все темы',
  'catalog-plans': 'Все комплексы',
  'catalog-exercises': 'Все упражнения',
};
const normalized = text => text.toLocaleLowerCase('ru').replaceAll('ё', 'е');
const queryWords = query => normalized(query).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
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

export function WorkoutCatalog({ app }) {
  const { screen, goBackInApp, go, setSheet, exploreTopic, openTopic, openComplex,
    exploreQuery, hasCatalogControls, resetCatalogControls } = app;
  const listTopics = screen === 'catalog-topics';
  const listPlans = screen === 'catalog-plans';
  const listExercises = screen === 'catalog-exercises';
  const scopedTopic = topics.find(item => item.id === exploreTopic);
  const topic = screen === 'catalog-topic' ? scopedTopic : null;
  const scopedCollection = collections.find(item => item.id === exploreTopic);
  const collection = screen === 'catalog-topic' ? scopedCollection : null;
  const controls = showCatalogControls(screen, exploreTopic);
  const searching = Boolean(exploreQuery.trim());
  const overview = screen === 'explore' && !hasCatalogControls;
  const results = collectionResults(app);
  const words = queryWords(exploreQuery);
  const exercises = topic || collection || listExercises || searching ? [...new Map(results.flatMap(plan => plan.moves)
    .filter(move => words.every(word => normalized(move.name).includes(word)))
    .map(move => [move.id, move])).values()] : [];
  const previewPlans = topic && !hasCatalogControls && results.length > previewCount;
  const previewExercises = !listExercises && !searching && exercises.length > previewCount;
  const visiblePlans = previewPlans ? results.slice(0, previewCount) : results;
  const visibleExercises = previewExercises ? exercises.slice(0, previewCount) : exercises;
  const title = topic?.title ?? collection?.title ?? listTitles[screen] ?? (controls ? catalogTitle : 'Все комплексы');
  const description = topic?.description ?? collection?.description ??
    ((listPlans || listExercises) && (scopedTopic?.title ?? scopedCollection?.title));
  const openPlan = plan => openComplex(plan.key, null, null, false, 'catalog');

  return <Screen app={app} className="wk-screen--account wk-catalog" onBack={goBackInApp}>
    <ScreenHeader title={title} onBack={goBackInApp} action={controls ?
      <IconButton icon="heart" iconSize={30} variant="plain" label="Сохранённые комплексы" onClick={() => go('saved')} /> : undefined
    } />
    <ElasticScroll className="wk-screen__scroll" contentClassName="wk-catalog__content">
      {description && <p className="wk-catalog__topic-description">{description}</p>}
      {controls && <CatalogControls app={app} />}
      {(overview || listTopics) && <section className="wk-catalog__section" aria-label="Темы тренировок">
        {overview && <div className="wk-catalog__section-head">
          <h2>По темам</h2>
          <button type="button" className="wk-link" aria-label="Все темы" onClick={() => go('catalog-topics')}>Все</button>
        </div>}
        <div className="wk-catalog__topics">
          {(listTopics ? topics : topics.slice(0, 4)).map(item => <CollectionCard key={item.id} image={item.cover} title={item.title}
            caption={collectionCount(catalogPlans.filter(plan => plan.focus === item.id).length)}
            onClick={() => openTopic(item.id)} />)}
        </div>
      </section>}
      {overview && <>
        {collections.map(item => <section key={item.id} className="wk-catalog__section" aria-labelledby={'catalog-' + item.id}>
          <div className="wk-catalog__section-head">
            <h2 id={'catalog-' + item.id}>{item.title}</h2>
            <button type="button" className="wk-link" aria-label={'Все ' + item.title.toLowerCase()} onClick={() => openTopic(item.id)}>Все</button>
          </div>
          <CatalogCards items={item.featured.map(key => plans[key])} onOpen={openPlan} />
        </section>)}
        <Button variant="secondary" block onClick={() => openTopic('all')}>Все комплексы</Button>
      </>}
      {!overview && !listTopics && !listExercises && <section className="wk-catalog__section" aria-labelledby="catalog-results">
        <div className="wk-catalog__section-head">
          <h2 id="catalog-results" aria-live="polite">{results.length ? collectionCount(results.length) : 'Нет подходящих комплексов'}</h2>
          {controls && hasCatalogControls && results.length > 0 &&
            <button type="button" className="wk-link" onClick={resetCatalogControls}>Сбросить</button>}
          {previewPlans && <button type="button" className="wk-link" aria-label="Все комплексы темы"
            onClick={() => go('catalog-plans')}>Все</button>}
        </div>
        {results.length ? <CatalogCards items={visiblePlans} onOpen={openPlan} /> :
          <div className="wk-catalog__empty">
            <p>Попробуйте другой запрос или сбросьте условия.</p>
            <Button variant="secondary" size="medium" onClick={resetCatalogControls}>Сбросить условия</Button>
          </div>}
      </section>}
      {!listTopics && !listPlans && exercises.length > 0 && <section className="wk-catalog__section" aria-label="Упражнения">
        {!listExercises && <div className="wk-catalog__section-head">
          <h2>Упражнения</h2>
          {previewExercises && <button type="button" className="wk-link" aria-label="Все упражнения"
            onClick={() => go('catalog-exercises')}>Все</button>}
        </div>}
        <div className="wk-catalog__rows" id="catalog-exercise-list">
          {visibleExercises.map(move => <ExerciseRow key={move.id} image={move.poster} title={move.name}
            dose={move.muscles} onClick={() => setSheet('technique:' + move.id)} />)}
        </div>
      </section>}
    </ElasticScroll>
  </Screen>;
}

function CatalogControls({ app }) {
  const { setSheet, sort, exploreQuery, setExploreQuery, exploreShort, setExploreShort, exploreNoMat, setExploreNoMat,
    exploreSupport, setExploreSupport, hasCatalogControls, resetCatalogControls } = app;
  const input = useRef(null);

  return <div className="wk-catalog__controls">
    <div className="wk-catalog__searchbar">
      <div className="wk-catalog__search">
        <Icon name="search" size={22} />
        <input ref={input} type="search" aria-label="Поиск по тренировкам и упражнениям"
          placeholder="Поиск по каталогу" value={exploreQuery}
          onChange={event => setExploreQuery(event.target.value)} />
        {exploreQuery && <IconButton icon="close" label="Очистить поиск" variant="plain" onClick={() => {
          setExploreQuery('');
          input.current?.focus();
        }} />}
      </div>
      <IconButton icon="sort" variant="outline" corner="rounded" iconSize={24} aria-haspopup="dialog" aria-pressed={Boolean(sort)}
        label={'Сортировка: ' + (catalogSorts.find(item => item.id === sort)?.label ?? 'По умолчанию')}
        onClick={() => setSheet('sort')} />
    </div>
    <div className="wk-catalog__chips" role="group" aria-label="Условия тренировки">
      <ChoiceChip showCheck={false} selected={!hasCatalogControls} onClick={resetCatalogControls}>Все</ChoiceChip>
      <ChoiceChip showCheck={false} selected={exploreShort} onClick={() => setExploreShort(!exploreShort)}>До 10 мин</ChoiceChip>
      <ChoiceChip showCheck={false} selected={exploreNoMat} onClick={() => setExploreNoMat(!exploreNoMat)}>Без коврика</ChoiceChip>
      <ChoiceChip showCheck={false} selected={exploreSupport} onClick={() => setExploreSupport(!exploreSupport)}>С опорой</ChoiceChip>
    </div>
  </div>;
}

function CatalogCards({ items, onOpen }) {
  return <div className="wk-catalog__cards">
    {items.map(plan => <CollectionCard key={plan.key} image={plan.cover} title={plan.title} showChevron
      imageAnchor={plan.needsMat ? 'center' : undefined} caption={<CatalogCardMeta plan={plan} />}
      onClick={() => onOpen(plan)} />)}
  </div>;
}

export function CatalogCardMeta({ plan, exercises = false }) {
  const label = exercises ? exercisesLabel(plan.moves.length) : plan.setupLabel;
  const icon = exercises ? 'list' : plan.setupIcon;
  return <span className="wk-catalog-card-meta">
    <span><Icon name="clock" size={16} />{plan.minutes} мин</span>
    {label && <span><Icon name={icon} size={16} />{label}</span>}
  </span>;
}
