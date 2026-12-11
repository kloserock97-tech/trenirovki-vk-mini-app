import { useRef } from 'react';
import { Button, IconButton } from '../components/Button';
import { CollectionCard, EmptyList, ExerciseRow, ListRow } from '../components/Cards';
import { ElasticScroll } from '../components/ElasticScroll';
import { Icon } from '../components/Icon';
import { Screen, ScreenHeader } from '../components/Screen';
import { ChoiceChip } from '../components/Sheet';
import { catalogPlans, exercisesLabel, plans } from '../data';
import { topics } from '../catalog-programs';
import { catalogListTitles, catalogSorts, collectionCount, collectionResults, collections, normalized, queryWords, showCatalogControls } from '../catalog';
import { haptic } from '../motion';

const catalogTitle = 'Подборки тренировок';
const previewCount = 3;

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
  const title = topic?.title ?? collection?.title ?? catalogListTitles[screen] ?? (controls ? catalogTitle : 'Все комплексы');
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
        <div className="wk-card wk-group"><ListRow icon="question" title="Как выбрать комплекс"
          showChevron={false} onClick={() => setSheet('collection-help')} /></div>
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
          {visibleExercises.map(move => <ExerciseRow key={move.id} image={move.catalogPoster} title={move.name}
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
      <ChoiceChip mark={false} selected={!hasCatalogControls} onClick={resetCatalogControls}>Все</ChoiceChip>
      <ChoiceChip mark={false} selected={exploreShort} onClick={() => setExploreShort(!exploreShort)}>До 10 мин</ChoiceChip>
      <ChoiceChip mark={false} selected={exploreNoMat} onClick={() => setExploreNoMat(!exploreNoMat)}>Без коврика</ChoiceChip>
      <ChoiceChip mark={false} selected={exploreSupport} onClick={() => setExploreSupport(!exploreSupport)}>С опорой</ChoiceChip>
    </div>
  </div>;
}

function CatalogCards({ items, onOpen }) {
  return <div className="wk-catalog__cards">
    {items.map(plan => <CollectionCard key={plan.key} image={plan.catalogCover} title={plan.title} showChevron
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

export function SavedCollections({ app }) {
  const { state, back, openComplex, toggleSaved } = app;
  const results = state.saved.map(key => plans[key]).filter(Boolean);
  return <Screen app={app} className="wk-screen--account" onBack={back}>
    <ScreenHeader title="Сохранённые" onBack={back} />
    <ElasticScroll className="wk-screen__scroll" contentClassName="wk-explore__content">
      {results.length ? <section className="wk-catalog__cards">{results.map(p =>
        <CollectionCard key={p.key} image={p.catalogCover} title={p.title} caption={<CatalogCardMeta plan={p} exercises />} right={p.focus === 'balance'}
          imageAnchor={p.needsMat ? 'center' : undefined} onClick={() => openComplex(p.key, null, null, false, 'catalog')} action={<IconButton icon="heart-filled" variant="plain" label={'Убрать из сохранённых: ' + p.title}
            size={40} iconSize={30} className="wk-collection-card__favorite" aria-pressed="true" feedback={haptic.select} onClick={() => toggleSaved(p.key)} />} />)}</section>
        : <>
          <EmptyList icon="heart" title="Сохранённых комплексов пока нет">Чтобы сохранить комплекс, нажмите на сердечко в его карточке.</EmptyList>
          <Button block variant="secondary" onClick={back}>К подборкам</Button>
        </>}
    </ElasticScroll>
  </Screen>;
}
