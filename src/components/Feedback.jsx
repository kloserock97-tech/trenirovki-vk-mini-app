import { AnimatePresence, motion } from 'motion/react';
import { Icon } from './Icon';
import { ChoiceChip } from './Sheet';
import { Button } from './Button';
import { haptic, pop, spring } from '../motion';

const loads = [
  { id: 'easy', label: 'Легко', bars: 1 },
  { id: 'ok', label: 'В меру', bars: 2 },
  { id: 'hard', label: 'Тяжело', bars: 3 },
];

/** Обратная связь / Нагрузка — three tiles with signal bars. */
export function LoadChoice({ value, onChange, name = 'load' }) {
  return <fieldset className="wk-load">
    <legend className="wk-sr-only">Как вам нагрузка?</legend>
    {loads.map(item => {
      const on = value === item.id;
      return <motion.label key={item.id} className="wk-load__item" data-selected={on || undefined} whileTap={{ scale: 0.96 }} transition={spring}>
        <input type="radio" className="wk-sr-only" name={name} value={item.id} checked={on} onChange={() => { haptic.select(); onChange?.(item.id); }} />
        <span className="wk-load__bars" aria-hidden="true">{[1, 2, 3].map(b => <motion.i key={b} data-on={b <= item.bars || undefined}
          style={{ height: 6 + b * 5 }} animate={on ? { scaleY: [1, 1.35, 1] } : { scaleY: 1 }} transition={{ ...pop, delay: b * 0.04 }} />)}</span>
        <strong>{item.label}</strong>
      </motion.label>;
    })}
  </fieldset>;
}

export const hardReasons = ['Темп', 'Отдельные упражнения', 'Длительность', 'Боль или дискомфорт'];
/** Обратная связь / Карточка — state: question | details | thanks */
export function FeedbackCard({ state = 'question', load, onLoad, reasons: picked = [], onReason, onEdit, next }) {
  if (state === 'thanks') return <motion.section className="wk-card wk-feedback" data-state="thanks"
    initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={spring}>
    <div className="wk-feedback__saved">
      <motion.span className="wk-status-icon" data-status="done" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...pop, delay: 0.1 }}>
        <Icon name="check" size={20} stroke={2.6} /></motion.span>
      <div role="status">
        <h3 className="wk-title-md">Оценка сохранена</h3>
        <p className="wk-caption">{[loads.find(option => option.id === load)?.label, picked.join(', ').toLowerCase()].filter(Boolean).join(' · ')}</p>
      </div>
      {onEdit && <Button size="small" variant="tertiary" onClick={onEdit}>Изменить</Button>}
    </div>
    {next && <div className="wk-feedback__next">
      <span className="wk-caption">Следующее занятие · {next.date}</span>
      <strong className="wk-title-sm">{next.title}</strong>
      <span className="wk-caption">{next.meta}</span>
    </div>}
  </motion.section>;
  return <motion.section className="wk-card wk-feedback" data-state={state} layout transition={spring}>
    <motion.div layout="position" className="wk-feedback__head">
      <h3 className="wk-title-md">Как вам нагрузка?</h3>
      <p className="wk-secondary-sm">По ответу подстроим следующие занятия</p>
    </motion.div>
    <motion.div layout="position"><LoadChoice value={load} onChange={onLoad} /></motion.div>
    <AnimatePresence initial={false}>
      {state === 'details' && <motion.div key="details" className="wk-feedback__details"
        initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={spring}>
        <div className="wk-feedback__details-inner">
          <div><h4 className="wk-title-sm">Что было тяжело?</h4><p className="wk-secondary-sm">Можно выбрать несколько или пропустить</p></div>
          <div className="wk-chip-row">{hardReasons.map(r => <ChoiceChip key={r} selected={picked.includes(r)} onClick={() => onReason?.(r)}>{r}</ChoiceChip>)}</div>
          <AnimatePresence>{picked.includes('Боль или дискомфорт') && <motion.p className="wk-note" key="note"
            initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={spring}>
            <Icon name="info" size={20} />Если боль повторяется, остановите занятие и обсудите нагрузку с врачом.</motion.p>}
          </AnimatePresence>
        </div>
      </motion.div>}
    </AnimatePresence>
  </motion.section>;
}

/** Результат / Карточка — status: done | partial | none */
export function ResultCard({ status = 'done', date, plan, metrics = [], note, completed, total }) {
  const title = status === 'done' ? 'Тренировка выполнена' : status === 'partial' ? 'Выполнено частично' : 'Тренировка в плане';
  return <motion.section className="wk-card wk-result-card" data-status={status} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={spring}>
    <span className="wk-caption">{date}</span>
    <div className="wk-result-card__title">
      <motion.span className="wk-status-icon" data-status={status} initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ ...pop, delay: 0.15 }}>
        {status === 'done' && <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <motion.path d="m5.5 12.5 4.2 4.2L18.5 8" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35, delay: 0.3 }} /></svg>}
        {status === 'partial' && <Icon name="minus" size={22} stroke={2.8} />}
        {status === 'none' && <Icon name="clock" size={20} />}
      </motion.span>
      <h1>{title}</h1>
    </div>
    <span className={status === 'none' ? 'wk-secondary-sm' : 'wk-result-card__plan'}>{plan}</span>
    {status === 'none' ? <strong className="wk-title-sm">Выполнено {completed} из {total} упражнений</strong>
      : <div className="wk-metrics">{metrics.map((m, i) => <motion.div key={m.label} className="wk-metric"
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.25 + i * 0.06 }}>
        <strong>{m.value}</strong><span>{m.label}</span></motion.div>)}</div>}
    {note && <p className="wk-secondary-sm">{note}</p>}
  </motion.section>;
}
