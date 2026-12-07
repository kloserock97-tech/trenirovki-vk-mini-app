import { Icon } from './Icon';
import { Button } from './Button';

/** Плеер / Сегмент — state: done | current | upcoming */
export function ProgressSegment({ state = 'upcoming', value = 0 }) {
  return <span className="wk-segment" data-state={state} style={{ '--value': state === 'current' ? value : state === 'done' ? 1 : 0 }} />;
}

/** Плеер / Прогресс упражнений */
export function ExerciseProgress({ total, current, value = 0 }) {
  return <div className="wk-progress" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={current + 1}
    aria-label={`Упражнение ${current + 1} из ${total}`}>
    {Array.from({ length: total }, (_, i) => <ProgressSegment key={i} state={i < current ? 'done' : i === current ? 'current' : 'upcoming'} value={value} />)}
  </div>;
}

/** Плеер / Счётчик — type: reps | timer | rest */
export function Counter({ type = 'reps', value, unit, label, progress = 0 }) {
  const r = 54, c = 2 * Math.PI * r;
  return <div className="wk-counter" data-type={type}>
    {type !== 'reps' && <svg viewBox="0 0 128 128" aria-hidden="true">
      <circle cx="64" cy="64" r={r} fill="none" stroke="var(--wk-calendar-planned)" strokeWidth="8" />
      <circle cx="64" cy="64" r={r} fill="none" stroke={type === 'rest' ? 'var(--wk-text-tertiary)' : 'var(--wk-accent)'} strokeWidth="8"
        strokeLinecap="round" strokeDasharray={`${c * progress} ${c}`} transform="rotate(-90 64 64)" />
    </svg>}
    <div className="wk-counter__value" aria-live="polite"><strong>{value}</strong>{unit && <span>{unit}</span>}</div>
    {label && <span className="wk-caption">{label}</span>}
  </div>;
}

/** Плеер / Кнопка управления */
export function ControlButton({ icon, label, primary = false, onClick, disabled }) {
  return <button type="button" className="wk-control" data-primary={primary || undefined} aria-label={label} title={label} onClick={onClick} disabled={disabled}>
    <Icon name={icon} size={primary ? 28 : 22} />
  </button>;
}

/** Плеер / Панель управления — state: playing | paused | last | rest */
export function PlayerControls({ state = 'playing', onPrev, onToggle, onNext, onDone, onSkip }) {
  if (state === 'last') return <div className="wk-controls wk-controls--stack">
    <Button block onClick={onDone}>Завершить тренировку</Button>
    <Button block variant="tertiary" onClick={onSkip}>Пропустить упражнение</Button>
  </div>;
  return <div className="wk-controls">
    <ControlButton icon="prev" label="Предыдущее упражнение" onClick={onPrev} disabled={!onPrev} />
    <ControlButton primary icon={state === 'paused' ? 'play' : 'pause'} label={state === 'paused' ? 'Продолжить' : 'Пауза'} onClick={onToggle} />
    <ControlButton icon="next" label={state === 'rest' ? 'Пропустить отдых' : 'Следующее упражнение'} onClick={onNext} />
  </div>;
}

/** Плеер / Следующее упражнение */
export function NextExercise({ image, title, dose }) {
  return <div className="wk-next">
    <img src={image} alt="" />
    <span><span className="wk-caption">Далее</span><strong>{title}</strong></span>
    <span className="wk-caption">{dose}</span>
  </div>;
}

/** Плеер / Подсказка техники */
export function TechniqueHint({ children, onClick }) {
  return <button type="button" className="wk-technique-hint" onClick={onClick}>
    <Icon name="info" size={20} />
    <span>{children}</span>
    <Icon name="chevron-right" size={18} className="wk-muted" />
  </button>;
}

/** Плеер / Медиа · состояние — state: ready | loading | error */
export function PlayerMedia({ state = 'ready', image, gif, playing = true, alt = '', onRetry }) {
  return <div className="wk-media" data-state={state}>
    {state === 'ready' && <img src={playing ? gif ?? image : image} alt={alt} />}
    {state === 'loading' && <div className="wk-media__status" role="status"><span className="wk-spinner wk-spinner--dark" aria-hidden="true" />Загружаем упражнение</div>}
    {state === 'error' && <div className="wk-media__status" role="alert">
      <span className="wk-media__icon"><Icon name="wifi" size={24} /></span>
      <strong>Не удалось загрузить видео</strong>
      <span className="wk-caption">Проверьте интернет. Инструкция ниже доступна без видео.</span>
      {onRetry && <Button size="small" variant="secondary" icon="refresh" onClick={onRetry}>Повторить</Button>}
    </div>}
  </div>;
}

/** Плеер / Лист · скелетон */
export function PlayerSkeleton() {
  return <div className="wk-skeleton" aria-hidden="true">
    <span style={{ width: '40%', height: 14 }} />
    <span style={{ width: '85%', height: 28 }} />
    <span style={{ width: '60%', height: 18 }} />
    <span style={{ width: '100%', height: 60, borderRadius: 16 }} />
    <span style={{ width: '100%', height: 52, borderRadius: 999, marginTop: 'auto' }} />
  </div>;
}
