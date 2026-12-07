import { Icon } from './Icon';
import { Button } from './Button';
import { weekdayShort, weekdayTitle } from '../calendar';

const statusLabel = { rest: 'нет занятия', planned: 'занятие запланировано', done: 'занятие выполнено',
  partial: 'занятие выполнено частично', missed: 'занятие пропущено', double: 'два занятия' };

/** Kind glyph shown inside a date chip. */
function KindGlyph({ kind }) {
  return <Icon name={kind === 'balance' ? 'balance' : 'body'} size={16} stroke={2} />;
}

/**
 * Календарь / Чип даты.
 * status: rest | planned | double | done | partial | missed
 * accent: none | selected | today | today-selected
 */
export function DateChip({ weekday, date, status = 'rest', accent = 'none', kind = 'body', count, compact = false, onClick, label }) {
  const Tag = onClick ? 'button' : 'div';
  const name = label ?? `${date}, ${weekday ?? ''} — ${statusLabel[status]}${accent.startsWith('today') ? ', сегодня' : ''}`;
  return <Tag type={onClick ? 'button' : undefined} className="wk-date-chip" data-status={status} data-accent={accent}
    data-compact={compact || undefined} onClick={onClick} aria-label={name} aria-pressed={onClick ? accent.includes('selected') : undefined}>
    {weekday && <span className="wk-date-chip__weekday">{weekday}</span>}
    <span className="wk-date-chip__date">{date}</span>
    <span className="wk-date-chip__mark" aria-hidden="true">
      {status !== 'rest' && <KindGlyph kind={kind} />}
      {status === 'double' && <span className="wk-date-chip__count">{count ?? 2}</span>}
    </span>
  </Tag>;
}

/** Календарь / Ручка — pill handle that expands the week into the month. */
export function CalendarHandle({ expanded = false, onClick }) {
  return <button type="button" className="wk-calendar-handle" onClick={onClick} aria-expanded={expanded}
    aria-label={expanded ? 'Свернуть календарь' : 'Открыть календарь на месяц'}>
    <span aria-hidden="true" />
  </button>;
}

/** Календарь / Неделя — week strip with a centred handle. «Сегодня» sits on the left so the handle stays centred. */
export function WeekStrip({ period, days, selected, onSelect, onExpand, showToday = false, onToday }) {
  return <section className="wk-week" aria-label={'Неделя: ' + period}>
    <h2 className="wk-week__period">{period}</h2>
    <div className="wk-week__days" role="group">
      {days.map((day, i) => {
        const isSel = selected === day.key;
        const accent = day.today ? (isSel || selected == null ? 'today-selected' : 'today') : isSel ? 'selected' : 'none';
        return <DateChip key={day.key} weekday={weekdayShort[i]} date={day.date.getDate()} status={day.status}
          kind={day.plan?.startsWith('balance') ? 'balance' : 'body'} accent={accent}
          onClick={onSelect ? () => onSelect(day) : undefined} />;
      })}
    </div>
    <div className="wk-week__handle-row">
      <span className="wk-week__side">{showToday && <button type="button" className="wk-text-chip" onClick={onToday}>Сегодня</button>}</span>
      <CalendarHandle onClick={onExpand} />
      <span className="wk-week__side" />
    </div>
  </section>;
}

/** Календарь / Легенда */
export function CalendarLegend() {
  return <ul className="wk-legend" aria-label="Обозначения">
    <li><span className="wk-legend__swatch" data-status="planned" />План</li>
    <li><span className="wk-legend__swatch" data-status="done" />Выполнено</li>
    <li><span className="wk-legend__swatch" data-status="partial" />Частично</li>
    <li><span className="wk-legend__swatch" data-status="missed" />Пропуск</li>
  </ul>;
}

/** Календарь / Месяц */
export function MonthCalendar({ title, weeks, selected, onSelect, onPrev, onNext, legend = true }) {
  return <section className="wk-month" aria-label={title}>
    <header className="wk-month__header">
      <h2>{title}</h2>
      {(onPrev || onNext) && <div className="wk-month__nav">
        <button type="button" className="wk-icon-button wk-icon-button--plain" aria-label="Предыдущий месяц" onClick={onPrev} disabled={!onPrev}><Icon name="chevron-left" size={22} /></button>
        <button type="button" className="wk-icon-button wk-icon-button--plain" aria-label="Следующий месяц" onClick={onNext} disabled={!onNext}><Icon name="chevron-right" size={22} /></button>
      </div>}
    </header>
    <div className="wk-month__weekdays" aria-hidden="true">{weekdayTitle.map(d => <span key={d}>{d}</span>)}</div>
    <div className="wk-month__grid">
      {weeks.map((week, w) => <div className="wk-month__row" key={w}>
        {week.map((day, d) => day ? <DateChip key={day.key} compact date={day.date.getDate()} status={day.status}
          kind={day.plan?.startsWith('balance') ? 'balance' : 'body'}
          accent={day.today ? (selected === day.key ? 'today-selected' : 'today') : selected === day.key ? 'selected' : 'none'}
          onClick={onSelect ? () => onSelect(day) : undefined} /> : <span key={'e' + d} className="wk-month__empty" />)}
      </div>)}
    </div>
    {legend && <CalendarLegend />}
  </section>;
}

/** Календарь / Док дня — selected-day card under the month. */
export function DayDock({ variant = 'planned', dateLabel, title, caption, image, onOpen, onStart, onMove, onCancel, onAdd }) {
  return <article className="wk-day-dock" data-variant={variant}>
    <div className="wk-day-dock__row" onClick={onOpen} role={onOpen ? 'button' : undefined} tabIndex={onOpen ? 0 : undefined}>
      {image ? <img className="wk-day-dock__thumb" src={image} alt="" /> : <span className="wk-day-dock__thumb wk-day-dock__thumb--empty"><Icon name="calendar" size={22} /></span>}
      <div className="wk-day-dock__text">
        <span className="wk-caption">{dateLabel}</span>
        <strong>{title}</strong>
        {caption && <span className="wk-caption">{caption}</span>}
      </div>
      {onOpen && <Icon name="chevron-right" size={20} className="wk-muted" />}
    </div>
    {variant === 'planned' && <div className="wk-day-dock__actions">
      {onStart && <Button block onClick={onStart}>Начать тренировку</Button>}
      <div className="wk-day-dock__pair">
        <Button variant="secondary" onClick={onMove}>Перенести</Button>
        <Button variant="secondary" onClick={onCancel}>Отменить</Button>
      </div>
    </div>}
    {variant === 'free' && <Button variant="secondary" block icon="plus" onClick={onAdd}>Добавить занятие</Button>}
    {variant === 'missed' && <div className="wk-day-dock__pair">
      <Button variant="secondary" onClick={onMove}>Перенести</Button>
      <Button onClick={onStart}>Сделать сейчас</Button>
    </div>}
  </article>;
}

/** Календарь / Баннер режима — shows while the user is picking a new date. */
export function ModeBanner({ children = 'Выберите новый день', onCancel }) {
  return <div className="wk-mode-banner" role="status">
    <Icon name="calendar" size={18} />
    <span>{children}</span>
    {onCancel && <button type="button" onClick={onCancel}>Отмена</button>}
  </div>;
}
