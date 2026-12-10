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
