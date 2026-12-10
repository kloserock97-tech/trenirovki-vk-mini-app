import { Button, IconButton } from '../components/Button';
import { CollectionCard, EmptyList, ListRow } from '../components/Cards';
import { CatalogFilter } from '../components/CatalogFilter';
import { ElasticScroll } from '../components/ElasticScroll';
import { Screen, ScreenHeader } from '../components/Screen';
import { collectionCount, collectionResults, sorts } from '../catalog';
import { plans } from '../data';

export function Explore({ app }) {
  const { back, go, setSheet, duration, setDuration, workoutType, setWorkoutType, sort, openComplex } = app;
  const results = collectionResults(app);
  const order = sorts.find(item => item.id === sort).label;
  return <Screen app={app} className="wk-screen--account" onBack={back}>
    <ScreenHeader title="Подборки тренировок" onBack={back} action={
      <IconButton icon="heart" variant="plain" label="Сохранённые комплексы" onClick={() => go('saved')} />
    } />
    <ElasticScroll className="wk-screen__scroll" contentClassName="wk-explore__content">
      <div className="wk-explore-filters">
        <CatalogFilter kind="duration" value={duration} onChange={setDuration} />
        <CatalogFilter kind="type" value={workoutType} onChange={setWorkoutType} />
      </div>
      <div className="wk-card wk-group"><ListRow icon="question" title="Как выбрать комплекс" showChevron={false} onClick={() => setSheet('collection-help')} /></div>
      <section className="wk-section">
        <div className="wk-section__head wk-explore__results-header">
          <h2 aria-live="polite">{collectionCount(results.length)}</h2>
          {results.length > 1 && <Button variant="tertiary" size="compact" icon="sort" className="wk-catalog-order"
            aria-haspopup="dialog" aria-label={'Порядок комплексов: ' + order} onClick={() => setSheet('sort')}>{order}</Button>}
        </div>
        {results.map(p => <CollectionCard key={p.key} image={p.thumb} title={p.title} caption={p.meta}
          onClick={() => openComplex(p.key, null, null, false, 'catalog')} />)}
      </section>
    </ElasticScroll>
  </Screen>;
}

export function SavedCollections({ app }) {
  const { state, back, openComplex, toggleSaved } = app;
  const results = state.saved.map(key => plans[key]).filter(Boolean);
  return <Screen app={app} className="wk-screen--account" onBack={back}>
    <ScreenHeader title="Сохранённые" onBack={back} />
    <ElasticScroll className="wk-screen__scroll" contentClassName="wk-explore__content">
      {results.length ? <section className="wk-section">{results.map(p =>
        <CollectionCard key={p.key} image={p.thumb} title={p.title} caption={p.meta}
          onClick={() => openComplex(p.key, null, null, false, 'catalog')} action={<IconButton icon="heart-filled" variant="plain" label={'Убрать из сохранённых: ' + p.title}
            size={40} className="wk-collection-card__favorite" onClick={() => toggleSaved(p.key)} />} />)}</section>
        : <>
          <EmptyList icon="heart" title="Сохранённых комплексов пока нет">Чтобы сохранить комплекс, нажмите на сердечко в его карточке.</EmptyList>
          <Button block variant="secondary" onClick={back}>К подборкам</Button>
        </>}
    </ElasticScroll>
  </Screen>;
}
