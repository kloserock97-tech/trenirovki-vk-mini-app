import { useId, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Icon } from './Icon';
import workoutGlyph from '../assets/calendar/workout.svg';
import balanceGlyph from '../assets/calendar/balance.svg';
import { Button } from './Button';
import { ResumePanel, SessionRow } from './Cards';
import { weekdayShort, weekdayTitle } from '../calendar';
import { haptic, slideVariants, spring, swiped, tapSmall } from '../motion';

const statusLabel = { rest: 'нет занятия', planned: 'занятие запланировано', done: 'занятие выполнено',
  partial: 'занятие выполнено частично', missed: 'занятие пропущено', double: 'два занятия' };

function KindGlyph({ kind }) {
  const asset = kind === 'balance' ? balanceGlyph : workoutGlyph;
  return <span className="wk-date-chip__glyph" style={{ '--wk-date-glyph': `url("${asset}")` }} />;
}

/**
 * Календарь / Чип даты.
 * status: rest | planned | double | done | partial | missed
 * accent: none | selected | today | today-selected
 * group: chips that share a group pass the selection highlight between each other with a shared-layout animation.
 */
export function DateChip({ weekday, date, status = 'rest', accent = 'none', kind = 'body', count, overall, compact = false, onClick, label, group, attention }) {
  const Tag = onClick ? motion.button : motion.div;
  const name = label ?? [date + (weekday ? ', ' + weekday : ''), status === 'double' ? (count ?? 2) + ' занятия' : statusLabel[status],
    accent.startsWith('today') ? 'сегодня' : null].filter(Boolean).join(' · ');
  const highlighted = accent === 'today-selected' || accent === 'selected';
  return <Tag type={onClick ? 'button' : undefined} className="wk-date-chip" data-status={status} data-overall={overall} data-accent={accent}
    data-compact={compact || undefined} data-attention={attention ? true : undefined} aria-describedby={attention} aria-label={name} aria-pressed={onClick ? accent.includes('selected') : undefined}
    whileTap={onClick ? tapSmall : undefined} transition={spring}
    onClick={onClick ? () => { haptic.select(); onClick(); } : undefined}>
    {highlighted && <motion.span className="wk-date-chip__highlight" data-kind={accent} layoutId={group ? group + '-highlight' : undefined}
      transition={spring} aria-hidden="true" />}
    {weekday && <span className="wk-date-chip__weekday">{weekday}</span>}
    <span className="wk-date-chip__date">{date}</span>
    <span className="wk-date-chip__mark" aria-hidden="true">
      {status !== 'rest' && <KindGlyph kind={kind} />}
      {status === 'double' && <span className="wk-date-chip__count">{count ?? 2}</span>}
    </span>
  </Tag>;
}

/** Ручка раскрытия недели и подсказка для сворачивания месяца. */
export function CalendarHandle({ expanded = false, onClick, stretch }) {
  return <motion.button type="button" className="wk-calendar-handle" aria-expanded={expanded}
    data-expanded={expanded || undefined} aria-label={expanded ? 'Свернуть календарь' : 'Открыть календарь на месяц'} whileTap={{ scale: 0.9 }}
    onClick={() => { haptic.tap(); onClick?.(); }}>
    {expanded
      ? <span className="wk-calendar-handle__hint" aria-hidden="true"><Icon name="chevron-down" size={20} /></span>
      : <motion.span className="wk-calendar-handle__bar" aria-hidden="true" style={stretch ? { scaleX: stretch } : undefined} />}
  </motion.button>;
}

/** Pulling on the handle opens the month without moving the weekly header. */
function PullToExpand({ onExpand, children }) {
  const armed = useRef(false);
  return <motion.div className="wk-week__handle-row" style={{ touchAction: 'none' }}
    onPan={(_, info) => {
      const ready = info.offset.y > 60;
      if (ready && !armed.current) haptic.select();
      armed.current = ready;
    }}
    onPanEnd={(_, info) => {
      armed.current = false;
      if (info.offset.y > 60 || info.velocity.y > 650) { haptic.press(); onExpand?.(); }
    }}>
    {children}
  </motion.div>;
}

/** Horizontal pager: swipe left/right (or flick) to move by one page. */
function Pager({ pageKey, direction, onPage, children, className }) {
  const dragging = useRef(false);
  return <div className={'wk-pager ' + (className ?? '')}>
    <AnimatePresence initial={false} custom={direction} mode="popLayout">
      <motion.div key={pageKey} custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={spring}
        drag={onPage ? 'x' : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.35} dragDirectionLock
        onDragStart={() => { dragging.current = true; }}
        onDragEnd={(_, info) => {
          setTimeout(() => { dragging.current = false; }, 0);
          if (swiped(info.offset.x, info.velocity.x, 60, 400)) { haptic.select(); onPage(info.offset.x < 0 ? 1 : -1); }
        }}
        onClickCapture={event => { if (dragging.current) { event.stopPropagation(); event.preventDefault(); } }}>
        {children}
      </motion.div>
    </AnimatePresence>
  </div>;
}

/**
 * Календарь / Неделя — week strip with a centred handle. «Сегодня» sits on the left so the handle stays centred.
 * Swipe sideways to change the week; pull the handle down to open the month.
 */
export function WeekStrip({ period, days, selected, onSelect, onExpand, expanded = false, showToday = false, onToday, onPage, direction = 0 }) {
  const group = useId();
  return <section className="wk-week" aria-label={'Неделя: ' + period}>
    <AnimatePresence initial={false} mode="wait">
      <motion.h2 key={period} className="wk-week__period" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.16 }}>{period}</motion.h2>
    </AnimatePresence>
    <Pager pageKey={days[0]?.key} direction={direction} onPage={onPage}>
      <div className="wk-week__days" role="group">
        {days.map((day, i) => {
          const isSel = selected === day.key;
          const accent = day.today ? (isSel || selected == null ? 'today-selected' : 'today') : isSel ? 'selected' : 'none';
          return <DateChip key={day.key} group={group} weekday={weekdayShort[i]} date={day.date.getDate()} status={day.status} count={day.count} overall={day.overall}
            kind={day.plan?.startsWith('balance') ? 'balance' : 'body'} accent={accent}
            onClick={onSelect ? () => onSelect(day) : undefined} />;
        })}
      </div>
    </Pager>
    {expanded ? <div className="wk-week__handle-row" aria-hidden="true" /> : <PullToExpand onExpand={onExpand}>
      <span className="wk-week__side" />
      <CalendarHandle onClick={onExpand} />
      <span className="wk-week__side">
        <AnimatePresence>{showToday && <motion.button type="button" className="wk-text-chip" onClick={() => { haptic.tap(); onToday?.(); }}
          onPointerDown={event => event.stopPropagation()}
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} whileTap={tapSmall} transition={spring}>Сегодня</motion.button>}
        </AnimatePresence>
      </span>
    </PullToExpand>}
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

/** Календарь / Месяц — swipe sideways to change the month. */
export function MonthCalendar({ title, weeks, selected, onSelect, onPrev, onNext, legend = true, direction = 0, attention }) {
  const group = useId();
  return <section className="wk-month" data-attention={attention ? true : undefined} aria-label={title}>
    <header className="wk-month__header">
      <AnimatePresence initial={false} mode="wait">
        <motion.h2 key={title} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.16 }}>{title}</motion.h2>
      </AnimatePresence>
      {(onPrev || onNext) && <div className="wk-month__nav">
        <motion.button type="button" whileTap={tapSmall} className="wk-icon-button wk-icon-button--plain" aria-label="Предыдущий месяц" onClick={onPrev} disabled={!onPrev}><Icon name="chevron-left" size={22} /></motion.button>
        <motion.button type="button" whileTap={tapSmall} className="wk-icon-button wk-icon-button--plain" aria-label="Следующий месяц" onClick={onNext} disabled={!onNext}><Icon name="chevron-right" size={22} /></motion.button>
      </div>}
    </header>
    <div className="wk-month__weekdays" aria-hidden="true">{weekdayTitle.map(d => <span key={d}>{d}</span>)}</div>
    <Pager pageKey={title} direction={direction} onPage={(onPrev || onNext) ? dir => (dir > 0 ? onNext : onPrev)?.() : undefined}>
      <div className="wk-month__grid">
        {weeks.map((week, row) => {
          const column = attention ? week.findIndex(day => day?.key === attention.day) : -1;
          const tipId = column >= 0 ? group + '-move' : undefined;
          return <div className="wk-month__row" key={row}>
            {week.map((day, col) => day ? <DateChip key={day.key} group={group} compact date={day.date.getDate()} status={day.status} count={day.count} overall={day.overall}
              kind={day.plan?.startsWith('balance') ? 'balance' : 'body'}
              accent={day.today ? (selected === day.key ? 'today-selected' : 'today') : selected === day.key ? 'selected' : 'none'}
              attention={col === column ? tipId : undefined} onClick={onSelect ? () => onSelect(day) : undefined} />
              : <span key={'e' + col} className="wk-month__empty" />)}
            {tipId && <motion.div className="wk-month__move-tip" data-below={row === 0 || undefined}
              style={{ '--wk-moved-date-x': ((column + 0.5) / 7 * 100) + '%' }}
              initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={spring}>
              <span id={tipId} role="status">{attention.text}</span>
            </motion.div>}
          </div>;
        })}
      </div>
    </Pager>
    {legend && <CalendarLegend />}
  </section>;
}

/** Календарь / Док дня — selected-day card under the month. Content cross-fades when the day changes. */
export function DayDock({ variant = 'planned', dayKey, dateLabel, title, caption, image, onOpen, onStart, onMove, onCancel, onAdd, onResume, children }) {
  return <motion.article className="wk-day-dock" data-variant={variant} layout transition={spring}
    initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }}>
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={dayKey ?? dateLabel} className="wk-day-dock__inner" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.16 }}>
        {children ?? (image ? <SessionRow image={image} overline={dateLabel} title={title} caption={caption} status={variant} onClick={onOpen} />
          : <div className="wk-day-dock__row">
            <span className="wk-day-dock__thumb wk-day-dock__thumb--empty"><Icon name="calendar" size={22} /></span>
            <div className="wk-day-dock__text"><span className="wk-caption">{dateLabel}</span><strong>{title}</strong>
              {caption && <span className="wk-caption">{caption}</span>}</div>
          </div>)}
        {!children && variant === 'planned' && (onStart || onMove || onCancel) && <div className="wk-day-dock__actions">
          {onStart && <Button block onClick={onStart}>Начать тренировку</Button>}
          {onMove && onCancel && <div className="wk-day-dock__pair">
            <Button variant="secondary" onClick={onMove}>Перенести</Button>
            <Button variant="secondary" onClick={onCancel}>Отменить</Button>
          </div>}
        </div>}
        {variant === 'free' && onAdd && <Button block onClick={onAdd}>Добавить занятие</Button>}
        {!children && variant === 'missed' && (onMove || onStart) && <div className="wk-day-dock__pair">
          <Button variant="secondary" onClick={onMove}>Перенести</Button>
          <Button onClick={onStart}>Сделать сейчас</Button>
        </div>}
        {onResume && <ResumePanel onResume={onResume} />}
      </motion.div>
    </AnimatePresence>
  </motion.article>;
}

/** Календарь / Баннер режима — shows while the user is picking a new date. */
export function ModeBanner({ children = 'Выберите новый день', onCancel }) {
  return <motion.div className="wk-mode-banner" role="status" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={spring}>
    <Icon name="calendar" size={18} />
    <span>{children}</span>
    {onCancel && <button type="button" onClick={onCancel}>Отмена</button>}
  </motion.div>;
}
