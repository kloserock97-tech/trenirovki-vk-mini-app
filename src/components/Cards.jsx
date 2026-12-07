import { Icon } from './Icon';
import { Button, IconButton, PillAction } from './Button';
import { weekdayTitle } from '../calendar';

/** Карточка / Старт плана — the cover itself shows what to do: an example week. */
export function PlanStartCard({ image, tag = 'Для новичков', title, description, exampleDays = [0, 2, 4], onSetup, onOneOff }) {
  return <article className="wk-plan-start">
    <div className="wk-plan-start__cover" style={{ backgroundImage: `url(${image})` }}>
      {tag && <span className="wk-tag"><Icon name="sparkles" size={16} />{tag}</span>}
      <ol className="wk-plan-start__week" aria-label={'Пример недели: ' + exampleDays.map(d => weekdayTitle[d]).join(', ')}>
        {weekdayTitle.map((d, i) => <li key={d} data-on={exampleDays.includes(i) || undefined}>
          <span>{d}</span><span className="wk-plan-start__dot">{exampleDays.includes(i) && <Icon name="check" size={14} stroke={2.4} />}</span>
        </li>)}
      </ol>
    </div>
    <div className="wk-plan-start__body">
      <h3 className="wk-title-lg">{title}</h3>
      <p className="wk-secondary">{description}</p>
      <div className="wk-stack-4">
        <Button block onClick={onSetup}>Составить расписание</Button>
        {onOneOff && <Button block variant="tertiary" onClick={onOneOff}>Начать разовое занятие</Button>}
      </div>
    </div>
  </article>;
}

/** Карточка / План сохранён */
export function PlanSavedCard({ image, title = 'План сохранён', days, complex, onOpen, onEdit }) {
  return <article className="wk-card wk-plan-saved">
    <div className="wk-plan-saved__head">
      <span className="wk-plan-saved__check"><Icon name="check" size={18} stroke={2.4} /></span>
      <div><h3 className="wk-title-md">{title}</h3><p className="wk-secondary">{days}</p></div>
    </div>
    <button type="button" className="wk-plan-saved__complex" onClick={onOpen}>
      <img src={image} alt="" />
      <span><strong>{complex.title}</strong><span className="wk-caption">{complex.meta}</span></span>
      <Icon name="chevron-right" size={20} className="wk-muted" />
    </button>
    {onEdit && <Button variant="secondary" block onClick={onEdit}>Изменить расписание</Button>}
  </article>;
}

/** Карточка / Запланированное занятие — full-bleed photo, CTA pill and «Ещё» for manage actions. */
export function ScheduledCard({ image, badge, title, caption, action = 'Открыть комплекс', onOpen, onMore, state = 'default' }) {
  return <article className="wk-scheduled" data-state={state}>
    <img className="wk-scheduled__photo" src={image} alt="" />
    <div className="wk-scheduled__shade" aria-hidden="true" />
    {badge && <span className="wk-tag wk-tag--glass">{badge}</span>}
    <div className="wk-scheduled__content">
      <h3>{title}</h3>
      <p>{caption}</p>
      <div className="wk-scheduled__actions">
        <PillAction onClick={onOpen}>{action}</PillAction>
        {onMore && <IconButton icon="more" label="Управлять занятием" variant="glass" size={52} onClick={onMore} />}
      </div>
    </div>
  </article>;
}

/** Карточка / Комплекс для выбора */
export function ComplexPickCard({ image, title, meta, selected = false, onSelect, name, value }) {
  return <label className="wk-complex-pick" data-selected={selected || undefined}>
    <input type="radio" className="wk-sr-only" name={name} value={value} checked={selected} onChange={onSelect} />
    <img src={image} alt="" />
    <span className="wk-complex-pick__text"><strong>{title}</strong><span className="wk-caption">{meta}</span></span>
    <span className="wk-radio" aria-hidden="true" />
  </label>;
}

/** Сводка недели — progress ring + counts. */
export function WeekSummary({ done, total, caption }) {
  const r = 20, c = 2 * Math.PI * r, part = total ? done / total : 0;
  return <section className="wk-card wk-week-summary" aria-label="Эта неделя">
    <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
      <circle cx="26" cy="26" r={r} fill="none" stroke="var(--wk-calendar-planned)" strokeWidth="5" />
      {part > 0 && <circle cx="26" cy="26" r={r} fill="none" stroke="var(--wk-text-primary)" strokeWidth="5" strokeLinecap="round"
        strokeDasharray={`${c * part} ${c}`} transform="rotate(-90 26 26)" />}
    </svg>
    <div>
      <span className="wk-caption">Эта неделя</span>
      <strong className="wk-title-sm">{done} из {total} {total === 1 ? 'занятия' : 'занятий'}</strong>
      {caption && <span className="wk-secondary-sm">{caption}</span>}
    </div>
  </section>;
}

/** Комплекс / Метка на обложке */
export function CoverTag({ icon, children }) {
  return <span className="wk-tag wk-tag--glass">{icon && <Icon name={icon} size={16} />}{children}</span>;
}

/** Комплекс / Обложка — full-bleed hero for the complex page. */
export function ComplexCover({ image, title, tags = [], children, onBack, onShare }) {
  return <header className="wk-cover" style={{ backgroundImage: `url(${image})` }}>
    <div className="wk-cover__bar">
      {onBack && <IconButton icon="chevron-left" label="Назад" variant="glass" onClick={onBack} />}
      <span />
      {onShare && <IconButton icon="share" label="Поделиться" variant="glass" onClick={onShare} />}
    </div>
    <div className="wk-cover__content">
      <div className="wk-cover__tags">{tags.map(t => <CoverTag key={t.label} icon={t.icon}>{t.label}</CoverTag>)}</div>
      <h1>{title}</h1>
      {children}
    </div>
  </header>;
}

/** Комплекс / Строка упражнения — state: default | done */
export function ExerciseRow({ index, image, title, dose, state = 'default', onClick }) {
  return <button type="button" className="wk-exercise-row" data-state={state} onClick={onClick}>
    <span className="wk-exercise-row__thumb"><img src={image} alt="" />{state === 'done' && <span><Icon name="check" size={18} stroke={2.4} /></span>}</span>
    <span className="wk-exercise-row__text"><span className="wk-caption">{index}</span><strong>{title}</strong><span className="wk-secondary-sm">{dose}</span></span>
    <Icon name="info" size={20} className="wk-muted" />
  </button>;
}

/** Строка списка — navigation row. */
export function ListRow({ icon, title, caption, onClick, trailing }) {
  return <button type="button" className="wk-list-row" onClick={onClick}>
    <span className="wk-list-row__icon"><Icon name={icon} size={22} /></span>
    <span className="wk-list-row__text"><strong>{title}</strong>{caption && <span className="wk-caption">{caption}</span>}</span>
    {trailing ?? <Icon name="chevron-right" size={20} className="wk-muted" />}
  </button>;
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
  return <button type="button" className="wk-fab" data-variant={variant} onClick={onClick}>
    <Icon name={icon} size={20} />{children}
  </button>;
}
