import { catalogPlans } from '../data';
import { topics } from '../catalog-programs';
import './stories.css';

const exercises = [...new Map(catalogPlans.flatMap(plan => plan.moves).map(move => [move.id, move])).values()];

export default {
  title: 'Сценарии/Подборки тренировок',
  parameters: { layout: 'fullscreen' },
};

export const Images = {
  name: 'Каталог изображений',
  render: () => <main className="wk-root wk-asset-gallery">
    <h1 className="wk-title-lg">Каталог изображений</h1>
    <ImageSection title="Темы" kind="topics" items={topics.map(topic => ({ ...topic, image: topic.cover }))} />
    <ImageSection title="Комплексы" kind="workouts" items={catalogPlans.map(plan => ({
      id: plan.key, title: plan.title, caption: plan.minutes + ' мин', image: plan.cover,
    }))} />
    <ImageSection title="Упражнения" kind="exercises" items={exercises.map(move => ({
      id: move.id, title: move.name, caption: move.muscles, image: move.poster,
    }))} />
  </main>,
};

function ImageSection({ title, kind, items }) {
  return <section className="wk-asset-gallery__section" data-kind={kind}>
    <h2 className="wk-title-md">{title}</h2>
    <div>
      {items.map(item => <figure key={item.id}>
        <img src={item.image} alt="" loading="lazy" />
        <figcaption><strong>{item.title}</strong>{item.caption && <span className="wk-caption">{item.caption}</span>}</figcaption>
      </figure>)}
    </div>
  </section>;
}
