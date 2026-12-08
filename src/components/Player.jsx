import { AnimatePresence, motion } from 'motion/react';
import { Icon } from './Icon';
import { Button, IconButton } from './Button';
import { haptic, pop, spring, tapSmall } from '../motion';

export const clock = s => Math.floor(Math.max(0, s) / 60) + ':' + String(Math.max(0, Math.floor(s)) % 60).padStart(2, '0');
export const clock2 = s => String(Math.floor(Math.max(0, s) / 60)).padStart(2, '0') + ':' + String(Math.max(0, Math.floor(s)) % 60).padStart(2, '0');

/** Плеер / Сегмент — state: done | current | upcoming. The fill grows on a spring. */
export function ProgressSegment({ state = 'upcoming', value = 0 }) {
  const fill = state === 'current' ? value : state === 'done' ? 1 : 0;
  return <span className="wk-segment" data-state={state}>
    <motion.i initial={false} animate={{ scaleX: fill }} transition={state === 'current' ? { duration: 0.4, ease: 'linear' } : spring} />
  </span>;
}

/** Плеер / Прогресс упражнений */
export function ExerciseProgress({ total, current, value = 0, completed }) {
  return <div className="wk-progress" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={current + 1}
    aria-label={`Упражнение ${current + 1} из ${total}`}>
    {Array.from({ length: total }, (_, i) => <ProgressSegment key={i} state={(completed ? completed.includes(i) : i < current) ? 'done' : i === current ? 'current' : 'upcoming'} value={value} />)}
  </div>;
}

/** Плеер / Шапка — close, title with elapsed and remaining time, more, progress. */
export function PlayerHeader({ title, subtitle, total, current, value, completed, onClose, onMore, closeLabel = 'Пауза и выход' }) {
  return <header className="wk-player-header">
    <div className="wk-player-header__bar">
      <IconButton icon="close" label={closeLabel} variant="frost" onClick={onClose} />
      <div className="wk-player-header__title">
        <AnimatePresence mode="wait" initial={false}>
          <motion.strong key={title} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.16 }}>{title}</motion.strong>
        </AnimatePresence>
        <span>{subtitle}</span>
      </div>
      {onMore ? <IconButton icon="more" label="Пауза" variant="frost" onClick={onMore} /> : <span />}
    </div>
    <ExerciseProgress total={total} current={current} value={value} completed={completed} />
  </header>;
}

/** Плеер / Далее — frosted card over the illustration with the next step. */
export function NextCard({ label = 'Далее', image, title, dose }) {
  return <AnimatePresence mode="popLayout" initial={false}>
    <motion.div key={title + label} className="wk-next-card" initial={{ opacity: 0, y: 16, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.97 }} transition={spring}>
      {image && <img src={image} alt="" />}
      <span className="wk-next-card__text"><span className="wk-caption">{label}</span><strong>{title}</strong></span>
      {dose && <span className="wk-next-card__dose">{dose}</span>}
    </motion.div>
  </AnimatePresence>;
}

/** Плеер / Подсказка — one-line technique tip; opens the full technique. */
export function TipRow({ children, onClick }) {
  return <motion.button type="button" className="wk-tip-row" whileTap={{ scale: 0.98 }} transition={spring} onClick={() => { haptic.tap(); onClick?.(); }}>
    <Icon name="bulb" size={22} className="wk-tip-row__bulb" />
    <span>{children}</span>
    <Icon name="chevron-right" size={20} />
  </motion.button>;
}

/** Плеер / Повторы — big count with a −/+ stepper. The number rolls when it changes. */
export function RepsCounter({ value, unit = 'раз', label, onMinus, onPlus }) {
  return <div className="wk-reps">
    <div className="wk-reps__value" aria-live="polite">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.strong key={value} initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -18, opacity: 0 }} transition={pop}>{value}</motion.strong>
      </AnimatePresence>
      {unit && <span>{unit}</span>}
    </div>
    {(onMinus || onPlus) && <div className="wk-stepper" role="group" aria-label="Изменить количество">
      <motion.button type="button" whileTap={tapSmall} aria-label="Меньше" onClick={() => { haptic.select(); onMinus?.(); }} disabled={!onMinus}><Icon name="minus" size={22} /></motion.button>
      <motion.button type="button" whileTap={tapSmall} aria-label="Больше" onClick={() => { haptic.select(); onPlus?.(); }} disabled={!onPlus}><Icon name="plus" size={22} /></motion.button>
    </div>}
    {label && <span className="wk-caption wk-reps__label">{label}</span>}
  </div>;
}

/** Плеер / Таймер — ring countdown. type: timer (accent) | rest (accent, «отдых» label). */
export function TimerRing({ seconds, total, caption, size = 128 }) {
  const r = 56, c = 2 * Math.PI * r, part = total ? Math.max(0, Math.min(1, seconds / total)) : 0;
  return <div className="wk-ring" style={{ width: size, height: size }} role="timer" aria-label={'Осталось ' + clock(seconds)}>
    <svg viewBox="0 0 128 128" aria-hidden="true">
      <circle cx="64" cy="64" r={r} fill="none" stroke="var(--wk-calendar-planned)" strokeWidth="8" />
      <motion.circle cx="64" cy="64" r={r} fill="none" stroke="var(--wk-accent)" strokeWidth="8" strokeLinecap="round"
        strokeDasharray={c} initial={false} animate={{ strokeDashoffset: c * (1 - part) }} transition={{ duration: 0.95, ease: 'linear' }}
        transform="rotate(-90 64 64)" />
    </svg>
    <div className="wk-ring__value"><strong>{clock(seconds)}</strong>{caption && <span>{caption}</span>}</div>
  </div>;
}

/** Плеер / Навигация — ← main action →. */
export function PlayerNav({ action, onAction, variant = 'primary', onPrev, onNext }) {
  return <div className="wk-player-nav">
    <IconButton icon="arrow-left" label="Предыдущее упражнение" size={52} onClick={onPrev} disabled={!onPrev} />
    <Button block variant={variant} onClick={onAction}>{action}</Button>
    <IconButton icon="arrow-right" label="Следующее упражнение" size={52} onClick={onNext} disabled={!onNext} />
  </div>;
}

/** Плеер / Медиа · состояние — state: ready | loading | error. The figure «breathes» while the exercise runs. */
export function PlayerMedia({ state = 'ready', image, playing = true, alt = '', onRetry, onLoad, onError }) {
  return <div className="wk-media" data-state={state}>
    <AnimatePresence initial={false} mode="popLayout">
      {state === 'ready' && <motion.img key={image} src={image} alt={alt} draggable={false} onLoad={onLoad} onError={onError}
        initial={{ opacity: 0, scale: 1.06 }} animate={playing ? { opacity: 1, scale: [1, 1.025, 1] } : { opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }} transition={playing ? { opacity: { duration: 0.3 }, scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' } } : spring} />}
    </AnimatePresence>
    {state === 'loading' && <div className="wk-media__status" role="status"><span className="wk-spinner wk-spinner--dark" aria-hidden="true" />Загружаем упражнение</div>}
    {state === 'error' && <div className="wk-media__status" role="alert">
      <span className="wk-media__icon"><Icon name="wifi" size={24} /></span>
      <strong>Не удалось загрузить</strong>
      <span className="wk-caption">Проверьте интернет и попробуйте ещё раз</span>
      {onRetry && <Button size="small" variant="secondary" icon="refresh" onClick={onRetry}>Повторить</Button>}
    </div>}
  </div>;
}

/** Плеер / Лист · скелетон */
export function PlayerSkeleton() {
  return <div className="wk-skeleton" aria-hidden="true">
    <span style={{ width: '87%', height: 24 }} />
    <span style={{ width: '55%', height: 24 }} />
    <span style={{ width: '100%', height: 60, borderRadius: 18, marginTop: 20 }} />
    <span style={{ width: '40%', height: 56, borderRadius: 14 }} />
  </div>;
}
