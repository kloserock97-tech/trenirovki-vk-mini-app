import { useEffect, useRef } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { Icon } from '../components/Icon';
import { haptic } from '../motion';

const snap = { type: 'spring', stiffness: 500, damping: 40, mass: 0.8, restDelta: 0.5 };

const actions = [
  { id: 'move', label: 'Перенести', icon: 'reminder-calendar' },
  { id: 'cancel', label: 'Отменить', icon: 'trash' },
];

export function SwipeWorkoutPreview({ id, status, open, onOpenChange, onAction, children }) {
  const moveOnly = status === 'missed';
  const width = moveOnly ? 88 : 152;
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const opacity = useTransform(x, [-width, -width * 0.28, 0], [1, 0.4, 0]);
  const actionY = useTransform(x, [-width, 0], [0, 5]);
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const snapTo = target => {
    if (reduced) x.set(target);
    else animate(x, target, snap);
  };

  useEffect(() => {
    const target = open ? -width : 0;
    if (reduced) {
      x.set(target);
      return undefined;
    }
    const animation = animate(x, target, snap);
    return () => animation.stop();
  }, [open, width, reduced, x]);

  function start(event) {
    suppressClick.current = false;
    if (!event.isPrimary || event.button !== 0 || event.target.closest('[data-swipe-menu], [data-action]')) return;
    if (event.pointerType === 'touch' && Math.min(event.clientX, innerWidth - event.clientX) < 20) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, previousX: event.clientX, at: event.timeStamp, velocity: 0 };
  }

  function move(event) {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    const dx = event.clientX - state.x;
    const dy = event.clientY - state.y;
    if (!state.captured) {
      if (Math.hypot(dx, dy) < 10) return;
      if (Math.abs(dx) < 1.4 * Math.abs(dy) || (!open && dx > 0)) {
        drag.current = null;
        return;
      }
      state.captured = true;
      state.base = x.get();
      x.stop();
      suppressClick.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (event.timeStamp > state.at) state.velocity = (event.clientX - state.previousX) / (event.timeStamp - state.at);
    state.previousX = event.clientX;
    state.at = event.timeStamp;
    const position = state.base + dx;
    const bounded = position < -width ? -width - Math.min(12, (-width - position) * 0.22) : Math.min(0, position);
    x.set(bounded);
  }

  function end(event, cancelled = false) {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    drag.current = null;
    if (!state.captured) return;
    const travelled = Math.abs(event.clientX - state.x);
    const flicked = travelled >= 28 && event.timeStamp - state.at < 90 && Math.abs(state.velocity) >= 0.5;
    const next = cancelled ? open : flicked ? state.velocity < 0 : -x.get() >= width * 0.45;
    if (next === open) {
      snapTo(open ? -width : 0);
      return;
    }
    if (next) haptic.select('Быстрые действия открыты');
    onOpenChange(next ? id : null);
  }

  function handleFrontClick(event) {
    if ((suppressClick.current && event.detail !== 0) || (open && !event.target.closest('[data-swipe-menu]'))) {
      event.preventDefault();
      event.stopPropagation();
      if (!suppressClick.current && open) onOpenChange(null);
      suppressClick.current = false;
    }
  }

  return <div className="wk-swipe-preview" data-swipe-card={id} data-open={open || undefined}
    data-action-count={moveOnly ? 1 : 2} onPointerDown={start} onPointerMove={move} onPointerUp={end}
    onPointerCancel={event => end(event, true)} onLostPointerCapture={event => {
      if (event.target === event.currentTarget) end(event, true);
    }}>
    <motion.div className="wk-swipe-preview__actions" style={{ opacity, y: reduced ? 0 : actionY }}
      aria-hidden={!open} inert={!open}>
      {actions.slice(0, moveOnly ? 1 : 2).map(({ id: action, label, icon }) => <motion.button type="button"
        key={action} className="wk-swipe-preview__action" data-action={action}
        whileTap={reduced ? undefined : { scale: 0.96 }} onClick={() => onAction(action)}>
        <Icon name={icon} size={23} />
        <span>{label}</span>
      </motion.button>)}
    </motion.div>
    <motion.div className="wk-swipe-preview__front" style={{ x }} onClickCapture={handleFrontClick}>
      {children}
    </motion.div>
  </div>;
}
