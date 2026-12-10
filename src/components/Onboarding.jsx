import { forwardRef, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from 'motion/react';
import { Button } from './Button';
import { Icon } from './Icon';
import { Logo } from './Logo';
import { OptionRow, WeekdayToggle } from './Sheet';
import { ReminderModeOptions } from './Account';
import { covers, plans } from '../data';
import { weekday, weekdayAccusative, weekdayFull, weekdayShort, weekdayTitle } from '../calendar';
import bodyArt from '../assets/schedule-body.png';
import balanceArt from '../assets/schedule-balance.png';
import shortArt from '../assets/schedule-short.png';
import workoutGlyph from '../assets/calendar/workout.svg';
import { haptic, pop, spring } from '../motion';

const goals = [
  { id: 'body', title: 'Укрепить тело', caption: 'Сила и тонус · основные группы мышц', image: covers.thumb },
  { id: 'balance', title: 'Подвижность и баланс', caption: 'Суставы, равновесие, мягкая нагрузка', image: plans['balance-15'].thumb },
  { id: 'start', title: 'Просто начать двигаться', caption: 'Лёгкий старт по 10 минут', image: covers.alt },
];
const frequencies = [2, 3, 4];
const countHint = n => n === 3 ? 'Оптимально для старта: день занятий, день отдыха' : n < 3 ? 'Мягкий старт, легко встроить в неделю' : 'Больше нагрузки — оставляйте день на отдых';

/** Evenly spread n workout days over the week, starting today. */
export function suggestDays(n, today) {
  const start = weekday(today);
  return [...new Set(Array.from({ length: n }, (_, i) => (start + Math.round(i * 7 / n)) % 7))].sort();
}

const listWords = items => items.length > 1 ? items.slice(0, -1).join(', ') + ' и ' + items.at(-1) : items[0] ?? '';

const heroCards = [
  { id: 'body', image: bodyArt, title: 'Занятие на всё тело', meta: '20 мин · 5 упражнений', minutes: 20 },
  { id: 'balance', image: balanceArt, title: 'Подвижность и баланс', meta: '15 мин · 4 упражнения', minutes: 15 },
  { id: 'short', image: shortArt, title: 'Короткое занятие', meta: '10 мин · 3 упражнения', minutes: 10 },
];
/** Slot 0 = front, 1 = back right, 2 = back left. */
const slots = [
  { x: 0, y: 0, rotate: 0, scale: 1, zIndex: 3, filter: 'brightness(1)' },
  { x: 84, y: 22, rotate: 9, scale: 0.85, zIndex: 2, filter: 'brightness(0.96)' },
  { x: -84, y: 28, rotate: -9, scale: 0.85, zIndex: 1, filter: 'brightness(0.93)' },
];
/** Fan-in order on first show: back cards land first, the front one last. */
const entryDelay = [0.34, 0.12, 0.2];
const cardSpring = { type: 'spring', stiffness: 230, damping: 24, mass: 1 };

function StackCard({ card, slot, entered, onFlick, reduced }) {
  const front = slot === 0;
  return <motion.article className="wk-ob-card" aria-hidden={!front}
    initial={reduced ? false : { opacity: 0, x: 0, y: 96, rotate: 0, scale: 0.9 }}
    animate={{ opacity: 1, ...slots[slot] }}
    transition={{ ...cardSpring, delay: entered ? 0 : entryDelay[slot] }}
    drag={front && !reduced ? 'x' : false} dragSnapToOrigin dragElastic={0.55} whileDrag={{ scale: 1.03, rotate: 0, cursor: 'grabbing' }}
    onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 60 || Math.abs(info.velocity.x) > 500) onFlick(); }}>
    <img className="wk-ob-card__image" src={card.image} alt="" draggable={false} />
    <div className="wk-ob-card__label">
      <strong>{card.title}</strong>
      <span>{card.meta}</span>
    </div>
  </motion.article>;
}

function Roll({ children, className = 'wk-ob-roll' }) {
  return <span className={className}>
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span key={String(children)} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={spring}>{children}</motion.span>
    </AnimatePresence>
  </span>;
}

export function CardStack({ playing = true }) {
  const [turn, setTurn] = useState(0);
  const [entered, setEntered] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => { const t = setTimeout(() => setEntered(true), 900); return () => clearTimeout(t); }, []);
  useEffect(() => {
    if (!playing || reduced) return undefined;
    const t = setTimeout(() => setTurn(n => n + 1), turn === 0 ? 4200 : 3600);
    return () => clearTimeout(t);
  }, [turn, playing, reduced]);
  const flick = () => { haptic.select(); setTurn(n => n + 1); };
  const frontCard = heroCards[(3 - (turn % 3)) % 3];
  const chipMotion = reduced ? undefined : { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.6 };
  return <div className="wk-ob-stack" aria-hidden="true">
    <motion.svg className="wk-ob-ring wk-ob-ring--back" viewBox="0 0 360 120" aria-hidden="true">
      <motion.path d="M10 64 C40 6 320 6 350 64" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: 0.55, ease: [0.3, 0.7, 0.2, 1] }} />
    </motion.svg>
    <motion.div className="wk-ob-stack__deck">
      {heroCards.map((card, i) => <StackCard key={card.id} card={card} slot={(i + turn) % 3} entered={entered} onFlick={flick} reduced={reduced} />)}
    </motion.div>
    <motion.svg className="wk-ob-ring wk-ob-ring--front" viewBox="0 0 360 120" aria-hidden="true">
      <defs><linearGradient id="wk-ob-ring" x1="0" x2="1"><stop offset="0" stopColor="#0077ff" stopOpacity="0" /><stop offset=".3" stopColor="#0077ff" /><stop offset=".75" stopColor="#4aa6ff" /><stop offset="1" stopColor="#4aa6ff" stopOpacity="0" /></linearGradient></defs>
      <motion.path d="M10 64 C40 122 320 122 350 64" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: 0.75, ease: [0.3, 0.7, 0.2, 1] }} />
    </motion.svg>
    <motion.div className="wk-ob-stack__chips">
      <motion.span className="wk-ob-chip wk-ob-chip--time" initial={{ opacity: 0, scale: 0.5, x: -20 }}
        animate={{ opacity: 1, scale: 1, x: 0, y: reduced ? 0 : [0, -6, 0] }}
        transition={{ ...pop, delay: 0.95, y: chipMotion }}>
        <Icon name="clock" size={18} /><Roll>{frontCard.minutes} мин</Roll>
      </motion.span>
      <motion.span className="wk-ob-chip wk-ob-chip--day" initial={{ opacity: 0, scale: 0.5, x: 20 }}
        animate={{ opacity: 1, scale: 1, x: 0, y: reduced ? 0 : [0, 5, 0] }}
        transition={{ ...pop, delay: 1.1, y: chipMotion }}>
        <span className="wk-ob-chip__day"><span style={{ maskImage: `url("${workoutGlyph}")`, WebkitMaskImage: `url("${workoutGlyph}")` }} /></span>
        <span><strong>Чт</strong> · в 19:00</span>
      </motion.span>
    </motion.div>
  </div>;
}

/* ── Pieces shared by the question steps ───────────────────────────────────── */

/** Staggered rise for the content of a step. */
const Rise = ({ i = 0, children, className }) => <motion.div className={className} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
  transition={{ ...spring, delay: 0.04 + i * 0.05 }}>{children}</motion.div>;

/** Segmented control with a sliding thumb. */
function Segmented({ label, options, value, onChange }) {
  const id = useId();
  return <div className="wk-ob-seg" role="group" aria-label={label}>
    {options.map(option => <button key={option.value} type="button" aria-pressed={value === option.value}
      onClick={() => { haptic.select(); onChange(option.value); }}>
      {value === option.value && <motion.span className="wk-ob-seg__thumb" layoutId={id} transition={{ type: 'spring', stiffness: 520, damping: 38 }} />}
      <span>{option.label}</span>
    </button>)}
  </div>;
}

/** «Нижняя панель действий / Wizard»: progress over the full width, then «Назад» and the primary action. */
function WizardBar({ step, total = 3, onBack, label, onNext, disabled }) {
  return <div className="wk-ob-wizard">
    <div className="wk-ob-wizard__progress" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step} aria-label={`Шаг ${step} из ${total}`}>
      {Array.from({ length: total }, (_, i) => <span key={i}>
        <motion.i initial={false} animate={{ scaleX: i < step - 1 ? 1 : i === step - 1 ? 0.5 : 0 }} transition={{ type: 'spring', stiffness: 260, damping: 30 }} />
      </span>)}
    </div>
    <div className="wk-ob-wizard__bar">
      <Button variant="tertiary" size="small" onClick={onBack}>Назад</Button>
      <Button className="wk-ob-wizard__next" disabled={disabled} onClick={onNext}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={label} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={spring}>{label}</motion.span>
        </AnimatePresence>
      </Button>
    </div>
  </div>;
}

export function Commitment({ days, minutes }) {
  const names = days.map(d => weekdayShort[d]);
  return <motion.p className="wk-ob-commitment" layout transition={spring}>
    Занимаюсь {days.length === 7 ? <Roll className="wk-ob-token">каждый день</Roll> : <>по <Roll className="wk-ob-token">{names.length ? listWords(names) : '…'}</Roll></>} по <Roll className="wk-ob-token">{minutes} минут</Roll>
  </motion.p>;
}

/** Notification preview: shows what the chosen reminder mode will look like. */
function NotificationPreview({ mode, plan, firstDay, today }) {
  const isToday = firstDay === weekday(today);
  const texts = {
    both: ['Завтра тренировка', plan.title + ' · ' + plan.minutes + ' мин. Утром напомним ещё раз'],
    day: [isToday ? 'Сегодня тренировка' : 'В ' + weekdayAccusative[firstDay] + ' тренировка', plan.title + ' · ' + plan.minutes + ' мин'],
    before: ['Завтра тренировка', plan.title + ' · ' + plan.minutes + ' мин'],
  };
  const text = texts[mode];
  return <div className="wk-ob-notice-slot" aria-live="polite">
    <AnimatePresence mode="popLayout" initial={false}>
      {text ? <motion.div key={mode} className="wk-ob-notice" initial={{ y: -28, opacity: 0, scale: 0.95 }} animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: -10, opacity: 0, scale: 0.98 }} transition={{ type: 'spring', stiffness: 420, damping: 30 }}>
        <Logo size={38} title="" />
        <span className="wk-ob-notice__text"><span className="wk-ob-notice__meta">Тренировки<span>{mode === 'day' ? '9:00' : '18:00'}</span></span>
          <strong>{text[0]}</strong><span>{text[1]}</span></span>
      </motion.div> : <motion.div key="off" className="wk-ob-notice wk-ob-notice--off" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <Icon name="bell" size={20} /><span>Напоминаний не будет. Включить можно в профиле</span>
      </motion.div>}
    </AnimatePresence>
  </div>;
}

/** Check that draws itself, used in «Собираем план». */
const DrawnCheck = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <motion.path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.32, ease: [0.3, 0.7, 0.2, 1] }} />
</svg>;

const buildSteps = ['Подбираем комплекс', 'Расставляем дни', 'Настраиваем напоминания'];
const pageVariants = {
  enter: direction => ({ x: direction > 0 ? 56 : -56, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: direction => ({ x: direction > 0 ? -56 : 56, opacity: 0 }),
};

const WizardPage = forwardRef(function WizardPage({ direction, children }, ref) {
  const present = useIsPresent();
  return <motion.div ref={ref} className="wk-ob__page" inert={!present} custom={direction}
    variants={pageVariants} initial="enter" animate="center" exit="exit" transition={spring}>{children}</motion.div>;
});

/* ── Flow ──────────────────────────────────────────────────────────────────── */

/**
 * initial: { step, goal, count, days, short, mode, built, freeze } — lets Storybook open any step.
 * onSave(plan) saves the schedule; onDone() opens the home screen, which celebrates the new plan; onSkip() leaves without a schedule.
 */
export function Onboarding({ today, initial = {}, onSave, onDone, onSkip }) {
  const todayIndex = weekday(today);
  const [step, setStep] = useState(initial.step ?? 0);
  const [dir, setDir] = useState(1);
  const [goal, setGoal] = useState(initial.goal ?? null);
  const [days, setDays] = useState(initial.days ?? suggestDays(initial.count ?? 3, today));
  const count = days.length;
  const [short, setShort] = useState(initial.short ?? null);
  const [mode, setMode] = useState(initial.mode ?? 'both');
  const [built, setBuilt] = useState(initial.built ?? 0);
  const goalsId = useId();
  const reduced = useReducedMotion();
  const [saveError, setSaveError] = useState(false);

  const focus = goal === 'balance' ? 'balance' : 'body';
  const isShort = short ?? goal === 'start';
  const plan = plans[focus + '-' + (isShort ? 10 : focus === 'balance' ? 15 : 20)];
  const long = focus === 'balance' ? 15 : 20;
  const firstDay = days.find(d => d >= todayIndex) ?? days[0];

  const go = next => { setDir(next > step ? 1 : -1); setStep(next); haptic.tap(); };
  const chooseGoal = id => {
    setGoal(id); haptic.select();
    if (id === 'start') { setShort(true); if (count > 2) { setDays(suggestDays(2, today)); } } else setShort(null);
  };
  const chooseCount = n => setDays(suggestDays(n, today));
  const toggleDay = day => setDays(current =>
    current.includes(day) ? current.filter(value => value !== day) : [...current, day].sort());
  const finish = useRef(null);
  finish.current = () => {
    const saved = onSave?.({ days, key: plan.key, mode });
    if (saved === false) {
      setSaveError(true);
      setDir(-1);
      setStep(2);
    } else onDone?.();
  };
  useEffect(() => {
    if (step !== 4 || initial.freeze) return;
    const beat = [haptic.select, haptic.tap, haptic.press];
    const timers = reduced ? [] : buildSteps.map((_, index) => setTimeout(() => {
      setBuilt(index + 1);
      beat[index](buildSteps[index]);
    }, 450 + index * 420));
    timers.push(setTimeout(() => finish.current(), reduced ? 0 : 2060));
    return () => timers.forEach(clearTimeout);
  }, [step, initial.freeze, reduced]);

  let body, footer;
  if (step === 0) {
    body = <AnimatePresence><div className="wk-ob-hero">
      <div className="wk-ob-stage"><CardStack /></div>
      <div className="wk-ob-hero__text">
        <h1>{['Тренировки дома', 'по своему расписанию'].map((line, i) => <span key={line} className="wk-ob-line">
          <motion.span initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 30, delay: 0.5 + i * 0.08 }}>{line}</motion.span>
        </span>)}</h1>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.72 }}>
          Выберите удобные дни. Занятия занимают 10–20 минут, специальный инвентарь не нужен.
        </motion.p>
      </div>
    </div></AnimatePresence>;
    footer = <motion.div className="wk-ob-hero__actions" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.85 }}>
      <Button block onClick={() => go(1)}>Составить расписание</Button>
      <Button block variant="tertiary" onClick={onSkip}>Посмотреть без расписания</Button>
    </motion.div>;
  } else if (step === 1) {
    body = <div className="wk-ob-step">
      <Rise className="wk-ob-step__intro"><h1>Что хотите от тренировок?</h1><p>Подберём комплекс. Его можно сменить в расписании.</p></Rise>
      <div className="wk-sheet-choices wk-ob-goals" role="radiogroup" aria-label="Цель">
        {goals.map((item, i) => <Rise key={item.id} i={i + 1}>
          <motion.div className="wk-ob-goal" data-selected={goal === item.id || undefined} whileTap={{ scale: 0.98 }}
            animate={goal === item.id ? { scale: [1, 1.025, 1] } : { scale: 1 }} transition={{ duration: 0.32 }}>
            <OptionRow name={goalsId} value={item.id} title={item.title} caption={item.caption} image={item.image} mark={false}
              selected={goal === item.id} onSelect={() => chooseGoal(item.id)} />
            <AnimatePresence>{goal === item.id && <motion.span className="wk-ob-goal__check" initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} transition={pop}>
              <Icon name="check" size={14} stroke={2.6} /></motion.span>}</AnimatePresence>
          </motion.div>
        </Rise>)}
      </div>
    </div>;
    footer = <WizardBar step={1} onBack={() => go(0)} label="Продолжить" disabled={!goal} onNext={() => go(2)} />;
  } else if (step === 2) {
    body = <div className="wk-ob-step">
      <Rise className="wk-ob-step__intro"><h1>Как часто удобно заниматься?</h1><p>Для старта лучше 2–3 раза с перерывом в день</p></Rise>
      <Rise i={1}><Commitment days={days} minutes={isShort ? 10 : long} /></Rise>
      <Rise i={2} className="wk-ob-field">
        <h2>Сколько раз в неделю</h2>
        <Segmented label="Тренировок в неделю" value={count} onChange={chooseCount} options={frequencies.map(n => ({ value: n, label: String(n) }))} />
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={Math.min(Math.max(count, 2), 4)} className="wk-ob-field__hint" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.16 }}>
            {countHint(count)}
          </motion.span>
        </AnimatePresence>
      </Rise>
      <Rise i={3} className="wk-ob-field">
        <h2>Дни <span>· сегодня {weekdayFull[todayIndex]}</span></h2>
        <div className="wk-weekdays" role="group" aria-label="Дни недели">
          {weekdayTitle.map((d, i) => <WeekdayToggle key={d} label={d} fullLabel={weekdayFull[i]} selected={days.includes(i)} onToggle={() => toggleDay(i)} />)}
        </div>
      </Rise>
      <Rise i={4} className="wk-ob-field">
        <h2>Длительность занятия</h2>
        <Segmented label="Длительность" value={isShort ? 10 : long} onChange={v => setShort(v === 10)}
          options={[{ value: 10, label: '10 минут' }, { value: long, label: long + ' минут' }]} />
      </Rise>
      {saveError && <p role="alert">В один из выбранных дней уже есть три занятия. Попробуйте выбрать другие дни.</p>}
    </div>;
    footer = <WizardBar step={2} onBack={() => go(1)} label={days.length ? 'Продолжить' : 'Выберите день'} disabled={!days.length} onNext={() => go(3)} />;
  } else if (step === 3) {
    body = <div className="wk-ob-step">
      <Rise className="wk-ob-step__intro"><h1>Напомнить о тренировке?</h1><p>Выберите, когда показать напоминание.</p></Rise>
      <Rise i={1}><NotificationPreview mode={mode} plan={plan} firstDay={firstDay} today={today} /></Rise>
      <Rise i={2}><ReminderModeOptions detailed selected={mode} onSelect={id => { haptic.select(); setMode(id); }} /></Rise>
    </div>;
    footer = <WizardBar step={3} onBack={() => go(2)} label="Собрать план" onNext={() => { setBuilt(0); go(4); }} />;
  } else {
    body = <div className="wk-ob-step wk-ob-final">
      <div className="wk-ob-building">
        <motion.div className="wk-ob-building__logo" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 18 }}>
          <Logo size={88} animated title="" />
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.1 }}>Собираем план</motion.h1>
        <ul>{buildSteps.map((label, i) => <motion.li key={label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.15 + i * 0.1 }}
          data-done={built > i || undefined}>
          <span className="wk-ob-building__mark">{built > i ? <DrawnCheck /> : <span className="wk-spinner" />}</span>{label}
        </motion.li>)}</ul>
      </div>
    </div>;
    footer = null;
  }

  return <div className="wk-ob" data-step={step}>
    <div className="wk-ob__viewport">
      <AnimatePresence mode="popLayout" initial={false} custom={dir}>
        <WizardPage key={step} direction={dir}>{body}</WizardPage>
      </AnimatePresence>
    </div>
    {footer && <div className="wk-ob__footer" data-kind={step === 0 ? 'hero' : 'wizard'}>{footer}</div>}
  </div>;
}
