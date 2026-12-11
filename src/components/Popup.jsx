import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Button, IconButton } from './Button';
import { spring } from '../motion';

export function Tooltip({ children, title, onClose, arrow = true, placement = 'below', className, ...rest }) {
  return <div className={['wk-tooltip', className].filter(Boolean).join(' ')} data-placement={placement}
    data-arrow={arrow || undefined} role={onClose ? 'note' : 'tooltip'} {...rest}>
    <div className="wk-tooltip__body">
      <div>{title && <strong>{title}</strong>}<p>{children}</p></div>
      {onClose && <IconButton icon="close" variant="plain" label="Закрыть подсказку" onClick={onClose} />}
    </div>
  </div>;
}

export function Hint({ children, id }) {
  return <span className="wk-hint" id={id} role="tooltip">{children}</span>;
}

export function HintTrigger({ label, children }) {
  const id = useId();
  const anchor = useRef(null);
  const hoverDelay = useRef(null);
  const [openedBy, setOpenedBy] = useState(null);

  useEffect(() => () => clearTimeout(hoverDelay.current), []);
  useLayoutEffect(() => {
    if (openedBy) anchor.current?.querySelector('[role="tooltip"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [openedBy]);

  useEffect(() => {
    if (!openedBy) return;
    const close = () => { clearTimeout(hoverDelay.current); setOpenedBy(null); };
    const onPointerDown = event => { if (!anchor.current?.contains(event.target)) close(); };
    const onKeyDown = event => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      close();
    };
    window.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('wheel', close, { passive: true, capture: true });
    window.addEventListener('touchmove', close, { passive: true, capture: true });
    return () => {
      window.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('wheel', close, true);
      window.removeEventListener('touchmove', close, true);
    };
  }, [openedBy]);

  return <span ref={anchor} className="wk-hint-trigger" data-open={Boolean(openedBy) || undefined}
    onPointerEnter={event => {
      if (event.pointerType === 'mouse') hoverDelay.current = setTimeout(() => setOpenedBy(current => current ?? 'hover'), 400);
    }}
    onPointerLeave={event => {
      clearTimeout(hoverDelay.current);
      if (event.pointerType === 'mouse') setOpenedBy(current => current === 'hover' ? null : current);
    }}>
    <IconButton icon="info" size={40} corner="rounded" label={label} title={null}
      aria-describedby={openedBy ? id : undefined} aria-expanded={Boolean(openedBy)}
      onFocus={event => {
        if (event.currentTarget.matches(':focus-visible')) setOpenedBy('focus');
      }}
      onBlur={() => { clearTimeout(hoverDelay.current); setOpenedBy(null); }}
      onClick={() => {
        clearTimeout(hoverDelay.current);
        setOpenedBy(current => current === 'press' ? null : 'press');
      }} />
    {openedBy && <Hint id={id}>{children}</Hint>}
  </span>;
}

export function Toast({ toast, onClose }) {
  return <motion.div className="wk-toast" data-tone={toast.tone} data-action={Boolean(toast.action) || undefined}
    initial={{ y: 64, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }}
    exit={{ y: 64, opacity: 0 }} transition={spring} drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0.1, bottom: 0.8 }}
    onDragEnd={(_, info) => { if (info.offset.y > 30 || info.velocity.y > 300) onClose?.(); }}>
    <p role={toast.tone === 'error' ? 'alert' : 'status'}>{toast.text}</p>
    {toast.action && <>
      <Button size="medium" variant="tertiary" onClick={() => { toast.action.run(); onClose?.(); }}>{toast.action.label}</Button>
      <IconButton icon="close" variant="plain" label="Закрыть уведомление" onClick={onClose} />
    </>}
  </motion.div>;
}
