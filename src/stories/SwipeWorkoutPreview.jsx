import { useEffect, useRef } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import bridge from '@vkontakte/vk-bridge';
import { Icon } from '../components/Icon';
import { haptic } from '../motion';

const snap = { type: 'spring', stiffness: 460, damping: 32, mass: 0.75, restDelta: 0.4 };
const actionWidth = 74;
const singleActionWidth = 92;
const actionGap = 8;
const cardGap = 14;
const openThreshold = 0.48;

const actions = [
  { id: 'move', label: 'Перенести', icon: 'reminder-calendar', tilt: -16 },
  { id: 'cancel', label: 'Отменить', icon: 'trash', tilt: 12 },
];

function SwipeAction({ action, progress, start, reduced, onAction }) {
  const reveal = useTransform(progress, [start, 1], [0, 1]);
  const iconOpacity = useTransform(reveal, [0, 0.4], [0, 1]);
  const iconY = useTransform(reveal, [0, 0.64, 1], [7, -2, 0]);
  const iconRotate = useTransform(reveal, [0, 0.64, 1], [action.tilt, -action.tilt * 0.2, 0]);
  const iconScale = useTransform(reveal, [0, 0.64, 1], [0.84, 1.05, 1]);
  const labelOpacity = useTransform(reveal, [0.23, 0.8], [0, 1]);
  const labelY = useTransform(reveal, [0.23, 1], [5, 0]);

  return <motion.button type="button" className="wk-swipe-preview__action" data-action={action.id}
    whileTap={reduced ? undefined : { scale: 0.97 }} transition={snap} onClick={() => onAction(action.id)}>
    <motion.span className="wk-swipe-preview__icon" aria-hidden="true"
      style={reduced ? undefined : { opacity: iconOpacity, y: iconY, rotate: iconRotate, scale: iconScale }}>
      <Icon name={action.icon} size={20} />
    </motion.span>
    <motion.span style={reduced ? undefined : { opacity: labelOpacity, y: labelY }}>{action.label}</motion.span>
  </motion.button>;
}

function signalDetent(state) {
  if (!state.canVibrate) return;
  if (bridge.isWebView()) {
    haptic.select('Порог раскрытия действий');
  } else {
    // Storybook's preview is an iframe too. Use browser vibration outside the VK webview.
    if (navigator.userActivation?.hasBeenActive === false) return;
    navigator.vibrate?.(8);
  }
  state.canVibrate = false;
}

export function SwipeWorkoutPreview({ id, status, open, onOpenChange, onAction, children }) {
  const visibleActions = status === 'missed' ? actions.slice(0, 1) : actions;
  const tileWidth = visibleActions.length === 1 ? singleActionWidth : actionWidth;
  const width = cardGap + visibleActions.length * tileWidth + (visibleActions.length - 1) * actionGap;
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const progress = useTransform(x, [-width, 0], [1, 0]);
  const frontActionOpacity = useTransform(progress, [0.16, 0.6], [1, 0]);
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
    drag.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY, previousX: event.clientX,
      at: event.timeStamp, velocity: 0, canVibrate: !open && event.pointerType !== 'mouse',
    };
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
    const bounded = position < -width ? -width - Math.min(8, (-width - position) * 0.2) : Math.min(0, position);
    x.set(bounded);
    if (-bounded >= width * openThreshold) signalDetent(state);
  }

  function end(event, cancelled = false) {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    drag.current = null;
    if (!state.captured) return;
    const travelled = Math.abs(event.clientX - state.x);
    const flicked = travelled >= 28 && event.timeStamp - state.at < 90 && Math.abs(state.velocity) >= 0.5;
    const next = cancelled ? open : flicked ? state.velocity < 0 : -x.get() >= width * openThreshold;
    if (next === open) {
      snapTo(open ? -width : 0);
      return;
    }
    if (next) signalDetent(state);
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
    style={{ '--swipe-tile-width': tileWidth + 'px', '--swipe-action-gap': actionGap + 'px', '--swipe-card-gap': cardGap + 'px' }}
    data-action-count={visibleActions.length} onPointerDown={start} onPointerMove={move} onPointerUp={end}
    onPointerCancel={event => end(event, true)} onLostPointerCapture={event => {
      if (event.target === event.currentTarget) end(event, true);
    }}>
    <motion.div className="wk-swipe-preview__actions" style={{ x }} aria-hidden={!open} inert={!open}>
      {visibleActions.map((action, index) => <SwipeAction key={action.id} action={action} progress={progress}
        start={(cardGap + index * (tileWidth + actionGap) + tileWidth * 0.17) / width}
        reduced={reduced} onAction={onAction} />)}
    </motion.div>
    <motion.div className="wk-swipe-preview__front"
      style={{ x, '--swipe-front-action-opacity': reduced ? Number(!open) : frontActionOpacity }}
      onClickCapture={handleFrontClick}>
      {children}
    </motion.div>
  </div>;
}
