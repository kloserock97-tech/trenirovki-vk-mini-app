import { useEffect, useId, useRef } from 'react';
import { Icon } from './Icon';
import { Button } from './Button';

/** Шторка v2 / Заголовок — grabber, centred title, close button. */
export function SheetHeader({ title, onClose, divider = true, id }) {
  return <header className="wk-sheet-header" data-divider={divider || undefined}>
    <span className="wk-sheet-header__grabber" aria-hidden="true" />
    <div className="wk-sheet-header__bar">
      <span />
      <h2 id={id}>{title}</h2>
      {onClose ? <button type="button" className="wk-icon-button wk-icon-button--secondary" style={{ '--size': '36px' }} aria-label="Закрыть" onClick={onClose}>
        <Icon name="close" size={18} stroke={2} /></button> : <span />}
    </div>
  </header>;
}

/** Шторка v2 / Футер — one or two actions pinned to the bottom. */
export function SheetFooter({ primary, secondary, onPrimary, onSecondary, disabled, divider = true }) {
  return <footer className="wk-sheet-footer" data-divider={divider || undefined} data-type={secondary ? 'two' : 'one'}>
    {secondary && <Button variant="secondary" onClick={onSecondary}>{secondary}</Button>}
    <Button block={!secondary} onClick={onPrimary} disabled={disabled}>{primary}</Button>
  </footer>;
}

/** Bottom sheet (iOS-style half modal) with scrim. Focus moves into the sheet and Escape closes it. */
export function Sheet({ open = true, title, onClose, footer, children, inline = false, label }) {
  const ref = useRef(null);
  const titleId = useId();
  useEffect(() => {
    if (!open || inline) return;
    const previous = document.activeElement;
    ref.current?.focus();
    const onKey = event => { if (event.key === 'Escape') onClose?.(); };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); previous?.focus?.(); };
  }, [open, inline, onClose]);
  if (!open) return null;
  const sheet = <div className="wk-sheet" role="dialog" aria-modal={!inline || undefined} aria-labelledby={title ? titleId : undefined}
    aria-label={title ? undefined : label} ref={ref} tabIndex={-1}>
    {title && <SheetHeader id={titleId} title={title} onClose={onClose} />}
    <div className="wk-sheet__body">{children}</div>
    {footer}
  </div>;
  if (inline) return sheet;
  return <div className="wk-sheet-layer">
    <button type="button" className="wk-scrim" aria-label="Закрыть" tabIndex={-1} onClick={onClose} />
    {sheet}
  </div>;
}

/** Шторка v2 / Опция — single choice row with a radio mark. */
export function OptionRow({ title, caption, selected = false, onSelect, name, value, image }) {
  return <label className="wk-option" data-selected={selected || undefined}>
    <input type="radio" className="wk-sr-only" name={name} value={value} checked={selected} onChange={onSelect} />
    {image && <img className="wk-option__image" src={image} alt="" />}
    <span className="wk-option__text"><strong>{title}</strong>{caption && <span>{caption}</span>}</span>
    <span className="wk-radio" aria-hidden="true" />
  </label>;
}

/** Шторка v2 / День недели — round weekday toggle. */
export function WeekdayToggle({ label, selected = false, onToggle, fullLabel }) {
  return <button type="button" className="wk-weekday" aria-pressed={selected} aria-label={fullLabel} onClick={onToggle}>{label}</button>;
}

/** Переключатель (тумблер) */
export function Toggle({ checked, onChange, label }) {
  return <label className="wk-toggle">
    <input type="checkbox" role="switch" className="wk-sr-only" checked={checked} onChange={event => onChange?.(event.target.checked)} aria-label={label} />
    <span aria-hidden="true" />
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
    {trailing === 'chevron' ? <Icon name="chevron-right" size={20} className="wk-muted" /> : <Toggle checked={checked} onChange={onToggle} label={label} />}
  </>;
  return trailing === 'chevron'
    ? <button type="button" className="wk-setting" data-divider={divider || undefined} onClick={onClick}>{content}</button>
    : <div className="wk-setting" data-divider={divider || undefined}>{content}</div>;
}

/** Шторка v2 / Подсказка выбора — dark tooltip pointing at the preselected chip. */
export function SelectionTip({ children, arrow = true, align = 'center' }) {
  return <div className="wk-tip" data-align={align} role="note">
    {arrow && <span className="wk-tip__arrow" aria-hidden="true" />}
    <span className="wk-tip__bubble">{children}</span>
  </div>;
}

/** Шторка v2 / Действие — action row in an action sheet. destructive = red label. */
export function ActionRow({ icon, title, caption, destructive = false, onClick }) {
  return <button type="button" className="wk-action-row" data-destructive={destructive || undefined} onClick={onClick}>
    <span className="wk-action-row__icon"><Icon name={icon} size={22} /></span>
    <span className="wk-action-row__text"><strong>{title}</strong>{caption && <span className="wk-caption">{caption}</span>}</span>
  </button>;
}

/** Шторка v2 / Дата — date option used when moving a session. state: free | busy | selected */
export function DateOption({ weekday, date, month, state = 'free', onClick }) {
  return <button type="button" className="wk-date-option" data-state={state} disabled={state === 'busy'} aria-pressed={state === 'selected'} onClick={onClick}>
    <span className="wk-date-option__weekday">{weekday}</span>
    <strong>{date}</strong>
    <span className="wk-date-option__month">{state === 'busy' ? 'занято' : month}</span>
  </button>;
}

/** Чип выбора — choice chip (time, reasons). */
export function ChoiceChip({ children, selected = false, onClick, icon }) {
  return <button type="button" className="wk-choice-chip" aria-pressed={selected} onClick={onClick}>
    {selected ? <Icon name="check" size={16} stroke={2.2} /> : icon && <Icon name={icon} size={16} />}
    {children}
  </button>;
}
