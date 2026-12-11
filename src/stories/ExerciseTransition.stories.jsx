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
const ease = 'cubic-bezier(.22,.72,.18,1)';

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
  const [settings] = useState(() => ({
    duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : duration,
    easing: ease,
  }));

  useLayoutEffect(() => {
    if (!trigger) return;
    const original = trigger.querySelector('.wk-exercise-row__thumb, .wk-collection-card__image');
    const bounds = layer.current.getBoundingClientRect();
    const start = original.getBoundingClientRect();
    const end = hero.current.getBoundingClientRect();
    const from = { left: start.left - bounds.left + 'px', top: start.top - bounds.top + 'px',
      width: start.width + 'px', height: start.height + 'px', borderRadius: getComputedStyle(original).borderRadius };
    const to = { left: '0px', top: '0px', width: end.width + 'px', height: end.height + 'px', borderRadius: '0px' };
    const distance = bounds.bottom - panel.current.getBoundingClientRect().top;
    original.style.visibility = 'hidden';
    animations.current = [
      hero.current.animate([from, to], settings),
      panel.current.animate([{ transform: 'translateY(' + distance + 'px)' }, { transform: 'translateY(0)' }], settings),
      layer.current.querySelector('.wk-motion-demo__backdrop').animate([{ opacity: 0 }, { opacity: 1 }], settings),
      navigation.current.animate([{ opacity: 0 }, { opacity: 1 }], settings),
    ];
    navigation.current.querySelector('button').focus({ preventScroll: true });
    return () => {
      original.style.removeProperty('visibility');
      animations.current.forEach(animation => animation.cancel());
    };
  }, [trigger, settings]);

  async function close() {
    if (closing.current || !trigger) return;
    closing.current = true;
    const sequence = animations.current;
    // Reverse from the current frame, including a back tap during the opening.
    if (settings.duration) {
      sequence.forEach(animation => animation.reverse());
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
    <img ref={hero} className="wk-motion-demo__hero" src={image} alt={move?.name ?? plan.title} draggable={false} />
    {trigger && <div ref={navigation} className="wk-motion-demo__back">
      <IconButton icon="arrow-left" label="Назад" variant="surface" onClick={close} />
    </div>}
    <section ref={panel} className="wk-motion-demo__panel">
      <header><span className="wk-caption">{move ? 'Техника упражнения' : 'Комплекс'}</span>
        <h1>{move?.techniqueTitle ?? plan.title}</h1>
        <p className="wk-secondary-sm">{move?.techniqueDose ?? plan.meta}</p>
      </header>
      {move ? <ol className="wk-technique__steps">{move.steps.map((step, i) => <li key={step}>
        <span className="wk-technique__step-number" aria-hidden="true">{i + 1}</span><span>{step}</span>
      </li>)}</ol> : <Exercises plan={plan} open={(item, button) => { if (!closing.current) open(item, button); }} />}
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
