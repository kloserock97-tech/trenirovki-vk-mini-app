import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Icon, WorkoutKindIcon } from './Icon';
import { Button, IconButton } from './Button';
import { LoadingImage } from './LoadingImage';
import { HintTrigger } from './Popup';
import planStartCover from '../assets/plan-start.webp';
import { weekdayTitle } from '../calendar';
import { haptic, pop, spring } from '../motion';

/** Карточка / Старт плана — the cover itself shows what to do: an example week. */
export function PlanStartCard({ image = planStartCover, tag, title, description, exampleDays = [0, 2, 4], setupLabel = 'Составить расписание', onSetup }) {
  return <motion.article className="wk-plan-start" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={spring}>
    <div className="wk-plan-start__cover" data-custom-image={image !== planStartCover || undefined}>
      <LoadingImage className="wk-plan-start__image" src={image} fetchPriority="high" />
      {tag && <span className="wk-tag"><Icon name="sparkles" size={16} />{tag}</span>}
      <ol className="wk-plan-start__week" aria-label={'Пример недели: ' + exampleDays.map(d => weekdayTitle[d]).join(', ')}>
        {weekdayTitle.map((d, i) => <li key={d} data-on={exampleDays.includes(i) || undefined}>
          <span>{d}</span>
          <motion.span className="wk-plan-start__dot" initial={exampleDays.includes(i) ? { scale: 0 } : false} animate={{ scale: 1 }}
            transition={{ ...pop, delay: 0.3 + i * 0.05 }}>{exampleDays.includes(i) && <Icon name="check" size={14} />}</motion.span>
        </li>)}
      </ol>
    </div>
    <div className="wk-plan-start__body">
      <h3 className="wk-title-lg">{title}</h3>
      {description && <p className="wk-secondary">{description}</p>}
      <Button block corner="rounded" iconAfter="calendar" onClick={onSetup}>{setupLabel}</Button>
    </div>
  </motion.article>;
}

/** Карточка / Строка занятия — compact session row (thumb, overline, title, meta). */
function SessionContent({ image, overline, title, caption, accent, status }) {
  return <>
    <span className="wk-session-thumb">
      <LoadingImage src={image} />
      {(status === 'done' || status === 'partial') && <span className="wk-session-thumb__status" data-status={status} aria-hidden="true">
        <Icon name={status === 'done' ? 'check' : 'minus'} size={13} />
      </span>}
    </span>
    <span className="wk-session-text">
      {overline && <span className="wk-caption wk-session-overline" data-accent={accent || undefined} data-status={status}>{overline}</span>}
      <strong>{title}</strong>
      <span className="wk-caption">{caption}</span>
    </span>
  </>;
}

export function SessionRow({ onClick, action, tone, showChevron = true, ...content }) {
  const Tag = onClick ? motion.button : 'div';
  return <div className="wk-session-row" data-tone={tone}>
    <Tag type={onClick ? 'button' : undefined} className="wk-session-row__body" onClick={onClick}
      whileTap={onClick ? { scale: 0.98 } : undefined} transition={spring}>
      <SessionContent {...content} />
      {onClick && !action && showChevron && <Icon name="chevron-right" size={20} className="wk-muted" />}
    </Tag>
    {action}
  </div>;
}

export function CancelledList({ items }) {
  if (!items.length) return null;
  return <motion.section className="wk-cancelled" aria-label="Отменённые занятия" layout transition={spring}
    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
    <h3 className="wk-cancelled__title">Отменено{items.length > 1 ? ' · ' + items.length : ''}</h3>
    <AnimatePresence initial={false}>
      {items.map(item => <CancelledCard key={item.id} item={item} />)}
    </AnimatePresence>
  </motion.section>;
}

function CancelledCard({ item }) {
  return <motion.div layout transition={spring} exit={{ opacity: 0, height: 0 }}>
    <div className="wk-cancelled__row">
      <LoadingImage className="wk-cancelled__thumb" src={item.image} loading="lazy" />
      <span className="wk-cancelled__text"><strong>{item.title}</strong><span className="wk-caption">{item.caption}</span></span>
      {item.onRestore && (item.restoreDisabled
        ? <HintTrigger label={'Почему нельзя вернуть занятие: ' + item.title}>
          Уже три занятия. Освободите место, чтобы вернуть отменённое.
        </HintTrigger>
        : <Button size="compact" variant="secondary" aria-label={'Вернуть занятие: ' + item.title}
          onClick={item.onRestore}>Вернуть</Button>)}
      <IconButton icon="trash" variant="plain" size={40} corner="rounded" className="wk-cancelled__delete"
        label={'Удалить отменённое занятие: ' + item.title} onClick={item.onDelete} />
    </div>
  </motion.div>;
}

/** The same surface moves from the floating confirmation into the Home feed. */
export function PlanSavedNotice({ phase = 'docked', caption, layoutId, onPhaseComplete }) {
  const loading = phase === 'progress';
  const docked = phase === 'docked';
  return <motion.article className="wk-plan-saved" data-phase={phase} aria-hidden={layoutId && !docked || undefined}
    layoutId={layoutId} style={{ borderRadius: 'var(--wk-radius-card)' }}
    initial={docked ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
    transition={{ layout: spring, opacity: { duration: 0.15 }, y: spring }}>
    <span className="wk-plan-saved__badge-slot" aria-hidden="true">
      <motion.span className="wk-plan-saved__badge" layoutId={layoutId && layoutId + '-badge'}
        transition={{ layout: spring }}
        onAnimationEnd={event => {
          if (phase === 'success' && event.target === event.currentTarget) onPhaseComplete?.();
        }}>
        {!docked && <svg viewBox="0 0 48 48" className="wk-plan-saved__ring">
          <circle cx="24" cy="24" r="20" />
          <circle cx="24" cy="24" r="20" pathLength="1" onAnimationEnd={loading ? onPhaseComplete : undefined} />
        </svg>}
        {!loading && <>
          <span className="wk-plan-saved__fill" />
          <span className="wk-plan-saved__check"><Icon name="check" size={docked ? 20 : 24} /></span>
        </>}
      </motion.span>
    </span>
    <motion.div className="wk-plan-saved__text" layoutId={layoutId && layoutId + '-text'}>
      <strong>{loading ? 'Сохраняем план…' : 'План составлен'}</strong>
      {docked && caption && <p className="wk-caption">{caption}</p>}
    </motion.div>
  </motion.article>;
}

export function ResumePanel({ onResume, variant = 'primary' }) {
  return <motion.div className="wk-resume-reveal" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} transition={spring}>
    <motion.div className="wk-resume-panel" initial={{ y: -18 }} animate={{ y: 0 }} transition={spring}>
      <Button block size="medium" variant={variant} onClick={onResume}>Продолжить тренировку</Button>
    </motion.div>
  </motion.div>;
}

/** Карточка / Уведомление — grey info card with a link (physical limitations). */
export function NoticeCard({ icon = 'info', title, children, action, onAction }) {
  return <article className="wk-notice">
    <h3><Icon name={icon} size={22} />{title}</h3>
    <p className="wk-secondary-sm">{children}</p>
    {action && <button type="button" className="wk-link" onClick={onAction}>{action}</button>}
  </article>;
}

/** Первое запланированное занятие сегодня, с главным действием и управлением. */
export function ScheduledCard({ image, overline, title, caption, action = 'Начать тренировку', onOpen, onDetails, onMore, swiped }) {
  const timer = useRef(null);
  const pointer = useRef(null);
  const longPressed = useRef(false);
  const clear = () => { clearTimeout(timer.current); pointer.current = null; };
  const Body = onDetails ? 'button' : 'div';
  useEffect(() => clear, []);
  return <article className="wk-scheduled" data-details-only={!onOpen || undefined} onPointerDown={event => {
    longPressed.current = false;
    if (!onMore || swiped || !event.isPrimary || event.button !== 0 || event.target.closest('.wk-scheduled__actions')) return;
    pointer.current = { x: event.clientX, y: event.clientY };
    timer.current = setTimeout(() => { longPressed.current = true; haptic.press(); onMore(); }, 550);
  }} onPointerMove={event => {
    const start = pointer.current;
    if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8) clear();
  }} onPointerUp={clear} onPointerLeave={clear} onPointerCancel={clear}
    onClickCapture={event => { if (longPressed.current) { event.stopPropagation(); longPressed.current = false; } }}>
    <Body className="wk-scheduled__body" type={onDetails ? 'button' : undefined}
      aria-label={onDetails ? 'Открыть занятие: ' + title : undefined} aria-description={onDetails ? overline : undefined} onClick={onDetails}
      inert={swiped || undefined} aria-hidden={swiped || undefined}>
      <SessionContent image={image} overline={overline} title={title} caption={caption} accent />
    </Body>
    {(onOpen || onMore) && <div className="wk-scheduled__actions" data-swipe-front-action="" inert={Boolean(swiped)} aria-hidden={swiped || undefined}>
      {onOpen && <Button block size="medium" corner="rounded" onClick={onOpen}>{action}</Button>}
      {onMore && <IconButton icon="more" label="Управлять занятием" corner="rounded" data-swipe-menu="" onClick={onMore} />}
    </div>}
  </article>;
}

export function CollectionCard({ image, title, caption, right, onClick, action, showChevron = false, imageAnchor }) {
  return <article className="wk-collection-card">
    <motion.button type="button" className="wk-collection-card__main" data-right={right || undefined} data-chevron={showChevron || undefined} onClick={onClick} whileTap={{ scale: 0.98 }}>
      <span className="wk-collection-card__media" data-anchor={imageAnchor}><LoadingImage src={image} loading="lazy" /></span>
      <span className="wk-collection-card__text"><strong>{title}</strong><span className="wk-caption">{caption}</span></span>
      {showChevron && <Icon name="chevron-right" size={18} className="wk-collection-card__chevron" />}
    </motion.button>
    {action}
  </article>;
}

export function ScheduleHeading({ children, subsection = false }) {
  return <h2 className="wk-schedule-heading" data-subsection={subsection || undefined}>{children}</h2>;
}

export function ScheduleSection({ title, subsection, actions, children }) {
  return <section className="wk-schedule-section">
    <ScheduleHeading subsection={subsection}>{title}</ScheduleHeading>
    <div className="wk-schedule-section__content">{children}</div>
    <div className="wk-schedule-section__actions">{actions}</div>
  </section>;
}

/** Карточка / День (3.13) — content of a day picked in the week strip. */
export function DayCard({ title, tag, caption, children, footer }) {
  return <motion.article className="wk-card wk-day-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={spring}>
    <ScheduleSection title={title} actions={children}>
      {tag && <span className="wk-day-card__tag">{tag}</span>}
      {caption && <p className="wk-secondary-sm">{caption}</p>}
    </ScheduleSection>
    {footer}
  </motion.article>;
}

/** Карточка / Комплекс для выбора */
export function ComplexPickCard({ image, title, meta, selected = false, onSelect, name, value, minutes, onPreview, imageAnchor, priority = false }) {
  const radio = <input type="radio" className="wk-sr-only" name={name} value={value} checked={selected} onChange={onSelect} />;
  if (onPreview) {
    return <article className="wk-complex-pick wk-complex-pick--poster" data-selected={selected || undefined}>
      <label>
        {radio}
        <span className="wk-complex-pick__poster" data-anchor={imageAnchor}><LoadingImage className="wk-complex-pick__image" src={image}
          loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
          <span className="wk-complex-pick__duration"><Icon name="clock" size={16} />{minutes} мин</span>
          <span className="wk-complex-pick__radio" aria-hidden="true">{selected && <Icon name="check" size={18} />}</span>
        </span>
        <span className="wk-complex-pick__text"><strong>{title}</strong><span className="wk-caption">{meta}</span></span>
      </label>
      <button type="button" className="wk-link wk-complex-pick__preview" onClick={onPreview}>Смотреть упражнения <Icon name="chevron-right" size={16} /></button>
    </article>;
  }
  return <label className="wk-complex-pick" data-selected={selected || undefined}>
    {radio}
    <LoadingImage className="wk-complex-pick__image" src={image} />
    <span className="wk-complex-pick__text"><strong>{title}</strong><span className="wk-caption">{meta}</span></span>
    <span className="wk-radio" aria-hidden="true" />
  </label>;
}

/** Сводка недели — progress ring + counts. The arc fills on mount. */
export function WeekSummary({ done, total, caption, kind = 'body' }) {
  const part = total > 0 ? Math.min(1, Math.max(0, done / total)) : 0;
  return <motion.section className="wk-card wk-week-summary" aria-label="Эта неделя" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={spring}>
    <span className="wk-week-summary__ring">
      <svg className="wk-week-summary__progress" width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
        <circle cx="26" cy="26" r="24" fill="none" stroke="var(--wk-border-divider)" strokeWidth="4" />
        {part > 0 && <g transform="rotate(-90 26 26)">
          <motion.circle cx="26" cy="26" r="24" fill="none" stroke="var(--wk-accent)" strokeWidth="4" strokeLinecap="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: part }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1], delay: 0.15 }} />
        </g>}
      </svg>
      <WorkoutKindIcon kind={kind} size={22} />
    </span>
    <div>
      <span className="wk-caption">Эта неделя</span>
      <strong className="wk-title-sm">{done} из {total} {total === 1 ? 'занятия' : 'занятий'}</strong>
      {caption && <span className="wk-secondary-sm">{caption}</span>}
    </div>
  </motion.section>;
}

export function CalendarWorkoutCard({ title, caption, onOpen }) {
  return <motion.button type="button" className="wk-calendar-workout-card" whileTap={{ scale: .98 }} transition={spring} onClick={onOpen}>
    <span><strong>{title}</strong><span className="wk-caption">{caption} <Icon name="chevron-right" size={14} /></span></span>
    <span className="wk-calendar-workout-card__glyph"><Icon name="calendar" size={24} /></span>
  </motion.button>;
}

export function EmptyList({ icon, title, children }) {
  return <div className="wk-empty-list">
    <Icon name={icon} size={32} />
    <h2>{title}</h2>
    <p className="wk-caption">{children}</p>
  </div>;
}

/** Комплекс / Метка на обложке */
export function CoverTag({ icon, children }) {
  return <span className="wk-tag">{icon && <Icon name={icon} size={16} />}{children}</span>;
}

/** Комплекс / Обложка (2.1) — illustration hero with date, title and chips. Like and share sit on the right. */
export function ComplexCover({ image, overline, title, tags = [], children, onBack, onShare, liked = false, onLike, imageStyle, portrait = false }) {
  return <header className="wk-cover" data-portrait={portrait || undefined}>
    <LoadingImage className="wk-cover__image" src={image} style={imageStyle} fetchPriority="high" />
    <div className="wk-cover__bar">
      {onBack ? <IconButton icon="arrow-left" label="Назад" variant="frost" onClick={onBack} /> : <span />}
      <span className="wk-cover__actions">
        {onShare && <IconButton icon="share" label="Поделиться" variant="plain" className="wk-cover__share" onClick={onShare} />}
        {onLike && <IconButton icon={liked ? 'heart-filled' : 'heart'} variant="frost" className="wk-cover__favorite"
          aria-pressed={liked} label={liked ? 'Убрать из избранного' : 'В избранное'}
          feedback={() => haptic.select(liked ? 'Комплекс убран из избранного' : 'Комплекс добавлен в избранное')} onClick={onLike} />}
      </span>
    </div>
    <div className="wk-cover__content">
      {overline && <span className="wk-cover__overline">{overline}</span>}
      <h1>{title}</h1>
      <div className="wk-cover__tags">{tags.map(t => <CoverTag key={t.label} icon={t.icon}>{t.label}</CoverTag>)}</div>
      {children}
    </div>
  </header>;
}

/** Комплекс / Строка упражнения — state: default | done. The (i) opens the technique. */
export function ExerciseRow({ image, title, dose, state = 'default', onClick, index = 0 }) {
  return <motion.button type="button" className="wk-exercise-row" data-state={state} onClick={onClick}
    initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.05 * index }} whileTap={{ scale: 0.98 }}>
    <span className="wk-exercise-row__thumb"><LoadingImage src={image} loading="lazy" />{state === 'done' && <span className="wk-exercise-row__check"><Icon name="check" size={18} /></span>}</span>
    <span className="wk-exercise-row__text"><strong>{title}</strong><span className="wk-secondary-sm">{dose}</span></span>
    <span className="wk-exercise-row__info" aria-hidden="true"><Icon name="info" size={20} /></span>
  </motion.button>;
}

/** Строка списка — navigation row. */
export function ListRow({ icon, title, caption, onClick, trailing, showChevron = true }) {
  return <motion.button type="button" className="wk-list-row" onClick={onClick} whileTap={{ scale: 0.98 }} transition={spring}>
    <span className="wk-list-row__icon"><Icon name={icon} size={24} /></span>
    <span className="wk-list-row__text"><strong>{title}</strong>{caption && <span className="wk-caption">{caption}</span>}</span>
    {trailing ?? (showChevron && <Icon name="chevron-right" size={20} className="wk-muted" />)}
  </motion.button>;
}

/** Список / День — state: today | planned | free | done | missed */
export function DayRow({ weekday, date, title, caption, state = 'planned', onClick, onAdd }) {
  return <div className="wk-day-row" data-state={state}>
    <span className="wk-day-row__tile"><span>{weekday}</span><strong>{date}</strong></span>
    <span className="wk-day-row__text"><strong>{title}</strong>{caption && <span className="wk-caption">{caption}</span>}</span>
    {state === 'free'
      ? <Button size="small" variant="tertiary" onClick={onAdd}>Добавить</Button>
      : <button type="button" className="wk-icon-button wk-icon-button--plain" aria-label={'Открыть: ' + title} onClick={onClick}><Icon name="chevron-right" size={20} /></button>}
  </div>;
}

/** Плавающая кнопка */
export function FloatingButton({ icon = 'play', children, variant = 'primary', onClick }) {
  return <motion.button type="button" className="wk-fab" data-variant={variant} onClick={onClick} whileTap={{ scale: 0.95 }} transition={spring}>
    <Icon name={icon} size={20} />{children}
  </motion.button>;
}
