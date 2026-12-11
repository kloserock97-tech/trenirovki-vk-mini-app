import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { CollectionCard, ExerciseRow } from '../components/Cards';
import { IconButton } from '../components/Button';
import { plans } from '../data';
import { phoneDecorator } from './Specimen';
import '../app.css';
import './exercise-transition.css';

const choices = Object.values(plans);
const initialPlan = plans['body-20'];
// One clock for spatial motion. Opacity is staged separately in normalized time.
const travelEase = 'cubic-bezier(.26,.04,.16,1)';

function coverRect(box, aspect) {
  const width = Math.max(box.width, box.height * aspect);
  const height = width / aspect;
  return { x: box.x + (box.width - width) / 2, y: box.y + (box.height - height) / 2, width, height };
}

function sharedPhoto(original, mask, image, stage, destination, timing) {
  const box = original.getBoundingClientRect();
  const source = { x: box.left - stage.left, y: box.top - stage.top, width: box.width, height: box.height };
  const target = { x: 0, y: 0, width: destination.width, height: destination.height };
  const thumbnail = original.querySelector('img');
  const aspect = thumbnail?.naturalWidth / thumbnail?.naturalHeight || image.naturalWidth / image.naturalHeight || 1;
  const first = coverRect(source, aspect);
  const last = coverRect(target, aspect);
  const clip = (rect, radius) => `inset(${rect.y}px ${stage.width - rect.x - rect.width}px ${stage.height - rect.y - rect.height}px ${rect.x}px round ${radius})`;
  const size = { width: last.width + 'px', height: last.height + 'px' };
  const place = (rect, scale) => `translate3d(${rect.x}px, ${rect.y}px, 0) scale(${scale})`;
  return [
    mask.animate([{ clipPath: clip(source, getComputedStyle(original).borderTopLeftRadius) }, { clipPath: clip(target, '0px') }], timing),
    image.animate([{ ...size, transform: place(first, first.width / last.width) }, { ...size, transform: place(last, 1) }], timing),
  ];
}

function Exercises({ plan, open }) {
  return <>
    <h2>Упражнения</h2>
    {plan.moves.map(move => <ExerciseRow key={move.id} image={move.techniquePoster ?? move.poster}
      title={move.name} dose={move.dose} onClick={event => open({ move }, event.currentTarget)} />)}
  </>;
}

function Detail({ entry, open, goBack, duration, active }) {
  const { move, plan, trigger } = entry;
  const layer = useRef(null);
  const hero = useRef(null);
  const panel = useRef(null);
  const navigation = useRef(null);
  const animations = useRef([]);
  const closing = useRef(false);
  const mask = useRef(null);

  function createTransition() {
    const stage = layer.current.getBoundingClientRect();
    const original = trigger.querySelector('.wk-exercise-row__thumb, .wk-collection-card__image');
    const destination = hero.current.getBoundingClientRect();
    const distance = stage.bottom - panel.current.getBoundingClientRect().top;
    const travel = { duration, easing: travelEase };
    const fade = { duration, easing: 'linear' };
    return [
      ...sharedPhoto(original, mask.current, hero.current, stage, destination, travel),
      panel.current.animate([{ transform: 'translateY(' + distance + 'px)' }, { transform: 'translateY(0)' }], travel),
      layer.current.querySelector('.wk-motion-demo__backdrop').animate([
        { opacity: 0 }, { opacity: .88, offset: .38 }, { opacity: 1, offset: .7 }, { opacity: 1 },
      ], fade),
      panel.current.firstElementChild.animate([
        { opacity: 0 }, { opacity: 0, offset: .18 }, { opacity: 1, offset: .78 }, { opacity: 1 },
      ], fade),
      navigation.current.animate([{ opacity: 0 }, { opacity: 0, offset: .36 }, { opacity: 1 }], fade),
    ];
  }

  useLayoutEffect(() => {
    if (!trigger) return;
    const original = trigger.querySelector('.wk-exercise-row__thumb, .wk-collection-card__image');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) animations.current = createTransition();
    original.style.visibility = 'hidden';
    navigation.current.querySelector('button').focus({ preventScroll: true });
    return () => {
      original.style.removeProperty('visibility');
      animations.current.forEach(animation => animation.cancel());
    };
  }, [trigger]);

  async function close() {
    if (closing.current || !trigger) return;
    closing.current = true;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      let sequence = animations.current;
      if (!sequence.length || sequence.every(animation => animation.playState === 'finished')) {
        // Remeasure both ends: orientation, viewport and list position can change while reading.
        sequence.forEach(animation => animation.cancel());
        sequence = animations.current = createTransition();
        sequence.forEach(animation => { animation.currentTime = duration; });
      }
      sequence.forEach(animation => { animation.updatePlaybackRate(-1.25); animation.play(); });
      await Promise.allSettled(sequence.map(animation => animation.finished));
    }
    if (!layer.current) return;
    flushSync(goBack);
    trigger.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!active || !trigger) return;
    const onKey = event => { if (event.key === 'Escape') { event.preventDefault(); close(); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  const image = move ? move.techniquePoster ?? move.poster : plan.cover;
  return <section ref={layer} className="wk-motion-demo__detail" inert={!active}>
    <div className="wk-motion-demo__backdrop" />
    <div className="wk-motion-demo__mask" ref={mask}>
      <img ref={hero} className="wk-motion-demo__hero" src={image} alt={move?.name ?? plan.title} draggable={false} />
    </div>
    {trigger && <div ref={navigation} className="wk-motion-demo__back">
      <IconButton icon="arrow-left" label="Назад" variant="surface" onClick={close} />
    </div>}
    <section ref={panel} className="wk-motion-demo__panel">
      <div className="wk-motion-demo__panel-content">
        <header><span className="wk-caption">{move ? 'Техника упражнения' : 'Комплекс'}</span>
          <h1>{move?.techniqueTitle ?? plan.title}</h1>
          <p className="wk-secondary-sm">{move?.techniqueDose ?? plan.meta}</p>
        </header>
        {move ? <ol className="wk-technique__steps">{move.steps.map((step, i) => <li key={step}>
          <span className="wk-technique__step-number" aria-hidden="true">{i + 1}</span><span>{step}</span>
        </li>)}</ol> : <Exercises plan={plan} open={(item, button) => { if (!closing.current) open(item, button); }} />}
      </div>
    </section>
  </section>;
}

function TransitionDemo({ catalog = false, duration }) {
  const [stack, setStack] = useState(() => catalog ? [] : [{ plan: initialPlan }]);
  const open = (item, trigger) => setStack(current => [...current, { ...item, trigger }]);
  const back = () => setStack(current => current.slice(0, -1));
  return <div className="wk-root wk-motion-demo">
    {catalog && <section className="wk-motion-demo__catalog" inert={stack.length > 0}>
      <h1>Подборки тренировок</h1>
      {choices.map(plan => <CollectionCard key={plan.key} image={plan.cover} title={plan.title} caption={plan.meta}
        onClick={event => open({ plan }, event.currentTarget)} />)}
    </section>}
    {stack.map((entry, i) => <Detail key={entry.move?.id ?? entry.plan.key} entry={entry} active={i === stack.length - 1}
      goBack={back} open={open} duration={duration} />)}
  </div>;
}

export default {
  title: 'Сценарии/Переход из карточки',
  decorators: [phoneDecorator],
  parameters: { layout: 'fullscreen', fitPhone: true },
  args: { duration: 420, insets: { top: 47, bottom: 34 } },
  argTypes: { duration: { name: 'Длительность, мс', control: { type: 'range', min: 200, max: 800, step: 20 } }, insets: { table: { disable: true } } },
};

export const Exercise = { name: 'Упражнение → техника', render: args => <TransitionDemo {...args} /> };
export const Collection = { name: 'Подборка → комплекс', render: args => <TransitionDemo {...args} catalog /> };
