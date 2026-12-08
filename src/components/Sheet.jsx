import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useDragControls, useMotionValue, useTransform } from 'motion/react';
import { Icon } from './Icon';
import { ElasticScroll } from './ElasticScroll';
import { Button, IconButton } from './Button';
import { haptic, pop, sheetSpring, spring, tapSmall } from '../motion';

/** Шторка v2 / Заголовок — grabber, centred title, close button. Dragging the header pulls the sheet. */
export function SheetHeader({ title, onClose, onBack, divider = true, id, onDragStart }) {
  return <header className="wk-sheet-header" data-divider={divider || undefined} onPointerDown={onDragStart}
    style={onDragStart ? { touchAction: 'none', cursor: 'grab' } : undefined}>
    <span className="wk-sheet-header__grabber" aria-hidden="true" />
    <div className="wk-sheet-header__bar">
      {onBack ? <span onPointerDown={event => event.stopPropagation()}><IconButton icon="chevron-left" label="Назад" size={36} onClick={onBack} /></span> : <span />}
      <h2 id={id}>{title}</h2>
      {onClose ? <motion.button type="button" className="wk-icon-button wk-icon-button--secondary" style={{ '--size': '36px' }} aria-label="Закрыть"
        whileTap={tapSmall} transition={spring} onPointerDown={event => event.stopPropagation()} onClick={onClose}>
        <Icon name="close" size={18} stroke={2} /></motion.button> : <span />}
    </div>
  </header>;
}

/** Шторка v2 / Футер — one or two actions pinned to the bottom. */
export function SheetFooter({ primary, secondary, onPrimary, onSecondary, disabled, divider = true, destructive = false }) {
  return <footer className="wk-sheet-footer" data-divider={divider || undefined} data-type={secondary ? 'two' : 'one'}>
    {secondary && <Button variant="secondary" onClick={onSecondary}>{secondary}</Button>}
    <Button block={!secondary} variant={destructive ? 'destructive' : 'primary'} onClick={onPrimary} disabled={disabled}>{primary}</Button>
  </footer>;
}

/**
 * Bottom sheet (iOS half modal). Slides up on a spring, the scrim fades with the drag,
 * and a downward swipe or flick on the header closes it. Escape closes it too.
 * Render it inside <AnimatePresence> so the exit animation plays.
 */
export function Sheet({ open = true, title, onClose, onBack, footer, children, inline = false, label, header, divider = true, scrimClassName }) {
  const ref = useRef(null);
  const titleId = useId();
  const closeAction = useRef(onClose);
  useEffect(() => { closeAction.current = onClose; }, [onClose]);
  const controls = useDragControls();
  const y = useMotionValue(0);
  const scrim = useTransform(y, [0, 420], [1, 0]);
  useEffect(() => {
    if (!open || inline) return undefined;
    const previous = document.activeElement;
    ref.current?.focus({ preventScroll: true });
    const onKey = event => { if (event.key === 'Escape') closeAction.current?.(); };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); previous?.focus?.({ preventScroll: true }); };
  }, [open, inline]);
  if (!open) return null;
  const content = <>
    {header ? <div className="wk-sheet__drag" onPointerDown={inline ? undefined : event => controls.start(event)} style={inline ? undefined : { touchAction: 'none' }}>{header}</div>
      : title && <SheetHeader id={titleId} title={title} onClose={onClose} onBack={onBack} divider={divider} onDragStart={inline ? undefined : event => controls.start(event)} />}
    {children && <ElasticScroll key={title} className="wk-sheet__body" contentClassName="wk-sheet__body-content">{children}</ElasticScroll>}
    {footer}
  </>;
  if (inline) return <div className="wk-sheet" role="dialog" aria-labelledby={title ? titleId : undefined} aria-label={title ? undefined : label}>{content}</div>;
  return <div className="wk-sheet-layer">
    <motion.div className="wk-sheet-layer__shade" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
      <motion.button type="button" className={scrimClassName ? 'wk-scrim ' + scrimClassName : 'wk-scrim'} aria-label="Закрыть шторку"
        tabIndex={-1} onClick={onClose} style={{ opacity: scrim }} />
    </motion.div>
    <motion.div className="wk-sheet" role="dialog" aria-modal aria-labelledby={title ? titleId : undefined} aria-label={title ? undefined : label}
      ref={ref} tabIndex={-1} style={{ y }}
      initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={sheetSpring}
      drag="y" dragListener={false} dragControls={controls} dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0.04, bottom: 0.9 }}
      onDragEnd={(_, info) => { if (info.offset.y > 110 || info.velocity.y > 650) { haptic.tap(); onClose?.(); } }}>
      {content}
    </motion.div>
  </div>;
}

export function ConfirmDialog({ title, children, onConfirm, onCancel, confirm = 'Отменить занятие', cancel = 'Оставить занятие' }) {
  const titleId = useId();
  const description = useId();
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); }, []);
  return <motion.div className="wk-confirm-layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <button type="button" className="wk-scrim" aria-label="Закрыть подтверждение" tabIndex={-1} onClick={onCancel} />
    <motion.div className="wk-confirm" role="alertdialog" aria-modal aria-labelledby={titleId} aria-describedby={description} ref={ref} tabIndex={-1}
      initial={{ scale: 0.96 }} animate={{ scale: 1 }} transition={spring}
      onKeyDown={event => { if (event.key === 'Escape') onCancel(); }}>
      <h2 id={titleId}>{title}</h2>
      <p id={description} className="wk-secondary-sm">{children}</p>
      <div className="wk-confirm__actions">
        <Button block variant="destructive" onClick={onConfirm}>{confirm}</Button>
        <Button block variant="secondary" onClick={onCancel}>{cancel}</Button>
      </div>
    </motion.div>
  </motion.div>;
}

/** Шторка v2 / Опция — single choice row with a radio mark. */
export function OptionRow({ title, caption, selected = false, onSelect, name, value, image, mark = true }) {
  return <label className="wk-option" data-selected={selected || undefined}>
    <input type="radio" className="wk-sr-only" name={name} value={value} checked={selected} onChange={onSelect} />
    {image && <img className="wk-option__image" src={image} alt="" />}
    <span className="wk-option__text"><strong>{title}</strong>{caption && <span>{caption}</span>}</span>
    {mark && <span className="wk-radio" aria-hidden="true" />}
  </label>;
}

/** Шторка v2 / День недели — round weekday toggle. */
export function WeekdayToggle({ label, selected = false, onToggle, fullLabel }) {
  return <motion.button type="button" className="wk-weekday" aria-pressed={selected} aria-label={fullLabel}
    whileTap={tapSmall} animate={{ scale: selected ? [1, 1.08, 1] : 1 }} transition={spring}
    onClick={() => { haptic.select(); onToggle?.(); }}>{label}</motion.button>;
}

/** Переключатель (тумблер) */
export function Toggle({ checked, onChange, label }) {
  return <label className="wk-toggle">
    <input type="checkbox" role="switch" className="wk-sr-only" checked={checked} onChange={event => onChange?.(event.target.checked)} aria-label={label} />
    <span aria-hidden="true">{checked && <Icon name="check" size={19} />}</span>
  </label>;
}

/**
 * Шторка v2 / Настройка
 * leading: icon | cover   trailing: chevron | toggle
 */
export function SettingRow({ label, value, icon = 'calendar', image, leading = image ? 'cover' : 'icon', trailing = 'chevron',
  checked, onToggle, onClick, divider = true }) {
  const content = <>
    {leading === 'cover' ? <img className="wk-setting__lead wk-setting__lead--cover" src={image} alt="" />
      : <span className="wk-setting__lead"><Icon name={icon} size={22} /></span>}
    <span className="wk-setting__text"><span className="wk-caption">{label}</span><strong>{value}</strong></span>
  </>;
  if (trailing === 'chevron') {
    return <button type="button" className="wk-setting" data-divider={divider || undefined} onClick={onClick}>
      {content}<Icon name="chevron-right" size={20} className="wk-muted" />
    </button>;
  }
  return <div className="wk-setting" data-divider={divider || undefined}>
    {onClick ? <button type="button" className="wk-setting__option" onClick={onClick}>{content}</button> : content}
    <Toggle checked={checked} onChange={onToggle} label={label} />
  </div>;
}

/** Шторка v2 / Подсказка выбора — dark tooltip pointing at the preselected chip. Pops in after the sheet settles. */
export function SelectionTip({ children, arrow = true, align = 'center' }) {
  return <motion.div className="wk-tip" data-align={align} role="note"
    initial={{ opacity: 0, y: -6, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -4 }}
    transition={{ ...spring, delay: 0.35 }}>
    {arrow && <span className="wk-tip__arrow" aria-hidden="true" />}
    <span className="wk-tip__bubble">{children}</span>
  </motion.div>;
}

export function ScheduleTip({ active, column }) {
  const [visible, setVisible] = useState(active);
  useEffect(() => {
    if (!active) { setVisible(false); return; }
    setVisible(true);
    const timeout = setTimeout(() => setVisible(false), 4000);
    return () => clearTimeout(timeout);
  }, [active]);
  return <AnimatePresence>
    {active && visible && <motion.div initial={false} animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }} transition={spring}>
      <div className="wk-tip-anchor" style={{ '--col': column }}><SelectionTip>Начнём с сегодня — добавьте ещё день</SelectionTip></div>
    </motion.div>}
  </AnimatePresence>;
}

/** Шторка v2 / Действие — action row in an action sheet. destructive = red label. */
export function ActionRow({ icon, title, caption, destructive = false, onClick }) {
  return <motion.button type="button" className="wk-action-row" data-destructive={destructive || undefined}
    whileTap={{ scale: 0.985, backgroundColor: 'rgba(0,0,0,0.04)' }} transition={spring}
    onClick={() => { haptic.tap(); onClick?.(); }}>
    <span className="wk-action-row__icon"><Icon name={icon} size={22} /></span>
    <span className="wk-action-row__text"><strong>{title}</strong>{caption && <span className="wk-caption">{caption}</span>}</span>
    <Icon name="chevron-right" size={20} className="wk-muted" />
  </motion.button>;
}

/** Шторка v2 / Занятие — summary of the session the sheet acts on. */
export function SessionSummary({ image, overline = 'Занятие дня', title, caption }) {
  return <div className="wk-session-summary">
    <img src={image} alt="" />
    <span><span className="wk-caption">{overline}</span><strong>{title}</strong><span className="wk-caption">{caption}</span></span>
  </div>;
}

/** Шторка v2 / Дата — day tile used when moving a session. state: free | busy | selected | other */
export function DateOption({ weekday, date, state = 'free', note, onClick }) {
  const other = state === 'other';
  return <motion.button type="button" className="wk-date-option" data-state={state} disabled={state === 'busy'} aria-pressed={state === 'selected'}
    whileTap={state === 'busy' ? undefined : tapSmall} animate={{ scale: state === 'selected' ? [1, 1.05, 1] : 1 }} transition={spring}
    onClick={() => { haptic.select(); onClick?.(); }}>
    {other ? <><Icon name="calendar" size={22} /><span className="wk-date-option__note">Другой</span></>
      : <><span className="wk-date-option__weekday">{weekday}</span><strong>{date}</strong>
        <span className="wk-date-option__note">{note ?? (state === 'busy' ? 'Занято' : 'Свободно')}</span></>}
  </motion.button>;
}

/** Чип выбора — choice chip (time, reasons). The check mark grows in when selected. */
export function ChoiceChip({ children, selected = false, onClick, icon }) {
  return <motion.button type="button" className="wk-choice-chip" aria-pressed={selected} layout transition={spring}
    whileTap={tapSmall} onClick={() => { haptic.select(); onClick?.(); }}>
    {selected ? <motion.span initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={pop} style={{ display: 'flex' }}>
      <Icon name="check" size={16} stroke={2.2} /></motion.span> : icon && <Icon name={icon} size={16} />}
    {children}
  </motion.button>;
}
