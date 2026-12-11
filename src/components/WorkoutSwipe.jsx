import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, motion, useIsPresent, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import bridge from '@vkontakte/vk-bridge';
import { Icon } from './Icon';
import { haptic } from '../motion';
import './workoutSwipe.css';

const snap = { type: 'spring', stiffness: 460, damping: 32, mass: 0.75, restDelta: 0.4 };
const actionWidth = 74;
const actionGap = 8;
const cardGap = 14;
const openThreshold = 0.48;
const midpointClearance = 8;
const midpointHysteresis = 6;
const moveFadeEnd = 0.45;

const moveAction = { id: 'move', label: 'Перенести', text: 'Пере\u00adнести', icon: 'reminder-calendar', tilt: -16 };
const cancelAction = { id: 'cancel', label: 'Отменить', text: 'Отме\u00adнить', icon: 'trash', tilt: 12 };

function swipeThresholds(card, screen = card.closest('.wk-app__frame') ?? card) {
  const bounds = screen.getBoundingClientRect();
  if (!bounds.width) return null;
  const right = card.getBoundingClientRect().right - bounds.left;
  return { expand: right - bounds.width / 2, commit: right - bounds.width / 3 };
}

function SwipeAction({ action, progress, start, reduced, onAction, style, hidden = false }) {
  const reveal = useTransform(progress, [start, 1], [0, 1]);
  const iconOpacity = useTransform(reveal, [0, 0.4], [0, 1]);
  const iconY = useTransform(reveal, [0, 0.64, 1], [7, -2, 0]);
  const iconRotate = useTransform(reveal, [0, 0.64, 1], [action.tilt, -action.tilt * 0.2, 0]);
  const iconScale = useTransform(reveal, [0, 0.64, 1], [0.84, 1.05, 1]);
  const labelOpacity = useTransform(reveal, [0.23, 0.8], [0, 1]);
  const labelY = useTransform(reveal, [0.23, 1], [5, 0]);

  return <motion.button type="button" className="wk-swipe-preview__action" data-action={action.id} style={style}
    aria-label={action.label} aria-hidden={hidden || undefined} inert={hidden}
    whileTap={reduced ? undefined : { scale: 0.97 }} transition={snap} onClick={() => onAction(action.id)}>
    <motion.span className="wk-swipe-preview__icon" aria-hidden="true"
      style={reduced ? undefined : { opacity: iconOpacity, y: iconY, rotate: iconRotate, scale: iconScale }}>
      <Icon name={action.icon} size={20} />
    </motion.span>
    <motion.span className="wk-swipe-preview__label"
      style={reduced ? undefined : { opacity: labelOpacity, y: labelY }}>{action.text}</motion.span>
  </motion.button>;
}

function signalCancel(state) {
  if (!state.canVibrate) return;
  if (!bridge.isWebView() && navigator.userActivation?.hasBeenActive === false) return;
  haptic.select('Порог отмены занятия');
  state.canVibrate = false;
}

export function WorkoutSwipe({ id, mode, onOpenChange, onDragChange, onAction, onSwipeCancel, children }) {
  const card = useRef(null);
  const present = useIsPresent();
  const [thresholds, setThresholds] = useState({ expand: 178, commit: 240 });
  const [dragArmed, setDragArmed] = useState(null);
  const open = Boolean(mode);
  const armed = dragArmed ?? mode === 'cancel';
  const tileWidth = Math.min(actionWidth, (thresholds.expand - cardGap - actionGap - midpointClearance) / 2);
  const actionsDistance = cardGap + 2 * tileWidth + actionGap;
  const cancelDistance = thresholds.expand + 28;
  const rest = mode === 'cancel' ? -cancelDistance : open ? -actionsDistance : 0;
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const expansion = useSpring(0, snap);
  const progress = useTransform(x, [-actionsDistance, 0], [1, 0]);
  const frontActionOpacity = useTransform(progress, [0.16, 0.6], [1, 0]);
  const gap = useTransform(expansion, [moveFadeEnd, 1], [actionGap + 'px', '0px']);
  const moveWidth = useTransform(expansion, [0, 1], [tileWidth, 0]);
  const moveOpacity = useTransform(expansion, [0, moveFadeEnd], [1, 0]);
  const actionsWidth = useTransform(() => {
    const extra = Math.max(0, -x.get() - actionsDistance);
    return actionsDistance - cardGap + extra * Math.max(0, Math.min(1, expansion.get()));
  });
  const drag = useRef(null);
  const suppressClick = useRef(false);

  useEffect(() => () => {
    if (drag.current?.captured) onDragChange?.(false);
  }, [onDragChange]);

  useLayoutEffect(() => {
    const element = card.current;
    const screen = element.closest('.wk-app__frame') ?? element;
    const measure = () => {
      const next = swipeThresholds(element, screen);
      if (next) setThresholds(next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(screen);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) expansion.jump(Number(armed));
    else expansion.set(Number(armed));
  }, [armed, expansion, reduced]);

  useEffect(() => {
    if (!present) return undefined;
    if (!drag.current) setDragArmed(null);
    if (reduced) {
      x.set(rest);
      return undefined;
    }
    const animation = animate(x, rest, snap);
    return () => animation.stop();
  }, [present, rest, reduced, x]);

  function start(event) {
    suppressClick.current = false;
    if (!present || !event.isPrimary || event.button !== 0 || event.target.closest('[data-swipe-menu], [data-action]')) return;
    if (event.pointerType === 'touch' && Math.min(event.clientX, innerWidth - event.clientX) < 20) return;
    const limits = swipeThresholds(event.currentTarget) ?? thresholds;
    setThresholds(limits);
    drag.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY, previousX: event.clientX, limits,
      at: event.timeStamp, velocity: 0, armed: mode === 'cancel', canVibrate: event.pointerType !== 'mouse',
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
      onDragChange?.(true);
      state.base = x.get();
      state.exitDistance = event.currentTarget.offsetWidth + cardGap;
      x.stop();
      suppressClick.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (event.timeStamp > state.at) state.velocity = (event.clientX - state.previousX) / (event.timeStamp - state.at);
    state.previousX = event.clientX;
    state.at = event.timeStamp;
    const distance = Math.min(state.exitDistance, Math.max(0, -(state.base + dx)));
    x.set(-distance);
    const pastMidpoint = distance >= state.limits.expand - (state.armed ? midpointHysteresis : 0);
    if (state.armed !== pastMidpoint) {
      state.armed = pastMidpoint;
      setDragArmed(pastMidpoint);
      if (pastMidpoint) {
        state.crossedCancel = true;
        signalCancel(state);
      }
    }
    if (distance < state.limits.commit) return;

    drag.current = null;
    onDragChange?.(false);
    if (!reduced) animate(x, -state.exitDistance, snap);
    onSwipeCancel();
  }

  function end(event, cancelled = false) {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    drag.current = null;
    if (!state.captured) return;
    onDragChange?.(false);
    const travelled = Math.abs(event.clientX - state.x);
    const flicked = travelled >= 28 && event.timeStamp - state.at < 90 && Math.abs(state.velocity) >= 0.5;
    let next = mode;
    if (!cancelled) {
      const revealActions = flicked ? state.velocity < 0 : -x.get() >= actionsDistance * openThreshold;
      next = state.armed ? 'cancel' : revealActions ? 'actions' : null;
      if (next === 'cancel' && state.crossedCancel) signalCancel(state);
    }
    setDragArmed(null);
    if (next !== mode) onOpenChange(next ? { id, mode: next } : null);
    else if (reduced) x.set(rest);
    else animate(x, rest, snap);
  }

  function handleFrontClick(event) {
    if ((suppressClick.current && event.detail !== 0) || (open && !event.target.closest('[data-swipe-menu]'))) {
      event.preventDefault();
      event.stopPropagation();
      if (!suppressClick.current && open) onOpenChange(null);
      suppressClick.current = false;
    }
  }

  return <div ref={card} className="wk-swipe-preview" data-swipe-card={id} data-open={open || undefined} inert={!present}
    data-cancel-armed={armed || undefined} style={{ '--swipe-card-gap': cardGap + 'px' }}
    onPointerDown={start} onPointerMove={move} onPointerUp={end}
    onPointerCancel={event => end(event, true)} onLostPointerCapture={event => {
      if (event.target === event.currentTarget) end(event, true);
    }}>
    <motion.div className="wk-swipe-preview__actions" style={{ x, width: actionsWidth, columnGap: gap }} aria-hidden={!open} inert={!open}>
      <SwipeAction action={moveAction} progress={progress} start={(cardGap + tileWidth * 0.17) / actionsDistance}
        style={{ width: moveWidth, opacity: moveOpacity }} hidden={armed} reduced={reduced} onAction={onAction} />
      <SwipeAction action={cancelAction} progress={progress}
        start={(cardGap + tileWidth + actionGap + tileWidth * 0.17) / actionsDistance}
        reduced={reduced} onAction={onAction} />
    </motion.div>
    <motion.div className="wk-swipe-preview__front"
      style={{ x, '--swipe-front-action-opacity': reduced ? Number(!open) : frontActionOpacity }}
      onClickCapture={handleFrontClick}>
      {children}
    </motion.div>
  </div>;
}
