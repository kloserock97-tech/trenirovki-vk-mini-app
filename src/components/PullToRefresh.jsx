import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { haptic, spring } from '../motion';
import { useElasticBottom } from './ElasticScroll';

const THRESHOLD = 84;   // pull distance that arms the refresh
const HOLD = 76;        // where the content rests while refreshing
const MAX = 150;        // rubber-band ceiling
const MIN_SPIN = 1100;  // keep the spinner visible long enough to read

/** Rubber band: follows the finger at first, then resists. */
const rubber = d => MAX * (1 - Math.exp(-d / (MAX * 1.15)));

/** Circular progress: fills while pulling, pops when armed, spins while refreshing. */
export function RefreshIndicator({ progress, phase }) {
  const reduced = useReducedMotion();
  const spinning = phase === 'refreshing';
  const length = useTransform(progress, v => Math.max(0.02, v));
  const rotate = useTransform(progress, v => v * 200 - 90);
  const opacity = useTransform(progress, [0, 0.25, 0.6], [0, 0.5, 1]);
  const scale = useTransform(progress, [0, 1], [0.55, 1]);
  return <div className="wk-ptr" role="status">
    <motion.span className="wk-ptr__ring" data-phase={phase} style={{ opacity: spinning ? 1 : opacity, scale: spinning ? 1 : scale }}>
      <motion.span className="wk-ptr__pop" key={phase === 'armed' ? 'armed' : 'rest'}
        initial={phase === 'armed' ? { scale: 1 } : false} animate={{ scale: phase === 'armed' ? [1, 1.16, 1.04] : 1 }} transition={{ duration: 0.3 }}>
        {spinning
          ? <motion.svg key="spin" width="30" height="30" viewBox="0 0 30 30" animate={reduced ? undefined : { rotate: [0, 360] }} transition={{ repeat: Infinity, ease: 'linear', duration: 0.85 }}>
            <circle cx="15" cy="15" r="12" className="wk-ptr__track" />
            <circle cx="15" cy="15" r="12" className="wk-ptr__arc" pathLength="1" strokeDasharray="0.7 0.3" />
          </motion.svg>
          : <motion.svg key="pull" width="30" height="30" viewBox="0 0 30 30" style={{ rotate }}>
            <circle cx="15" cy="15" r="12" className="wk-ptr__track" />
            <motion.circle cx="15" cy="15" r="12" className="wk-ptr__arc" style={{ pathLength: length }} />
          </motion.svg>}
      </motion.span>
    </motion.span>
    <AnimatePresence>
      {spinning && <motion.span key="label" className="wk-ptr__label" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>Обновление</motion.span>}
    </AnimatePresence>
  </div>;
}

/**
 * Pull-to-refresh scroll area. Only the content moves: whatever sits above this area (header, week) stays fixed,
 * the page background stays put and the indicator is revealed in the gap. Works with touch and with a mouse drag.
 */
export function PullToRefresh({ onRefresh, onScroll, scrollRef, className = '', children }) {
  const ownScroller = useRef(null);
  const scroller = scrollRef ?? ownScroller;
  const content = useRef(null);
  const y = useMotionValue(0);
  const progress = useTransform(y, [0, THRESHOLD], [0, 1], { clamp: true });
  const [phase, setPhase] = useState('idle');
  const state = useRef({ phase: 'idle' });
  const refresh = useRef(onRefresh);
  refresh.current = onRefresh;

  useEffect(() => {
    const el = scroller.current;
    const g = { active: false, pulling: false, x: 0, startY: 0, lastY: 0, position: 0, startedAtTop: false, moved: false };
    let mounted = true;
    const set = p => {
      if (state.current.phase === p) return;
      state.current.phase = p;
      setPhase(p);
    };

    const start = (cx, cy) => {
      g.moved = false;
      if (state.current.phase === 'refreshing') return;
      Object.assign(g, { active: true, pulling: false, x: cx, startY: cy, lastY: cy, startedAtTop: el.scrollTop <= 1 });
    };
    const move = (cx, cy, event) => {
      if (!g.active) return;
      const dx = cx - g.x;
      const dy = cy - g.startY;
      const delta = cy - g.lastY;
      g.lastY = cy;
      if (!g.pulling) {
        if (Math.abs(dx) > 5 && Math.abs(dx) > Math.abs(dy)) {
          g.active = false;
          return;
        }
        if (el.scrollTop > 1) {
          g.startedAtTop = false;
          return;
        }
        const offset = y.get();
        if (!event.cancelable || Math.abs(dy) < 4 || (offset <= 0.5 && (delta <= 0 || dy < 0))) return;
        // A new touch can catch the card in either direction while it is springing back.
        y.stop();
        g.position = -MAX * 1.15 * Math.log1p(-offset / MAX);
        g.pulling = true;
        if (g.startedAtTop) g.position += dy - delta;
      }
      if (event.cancelable) event.preventDefault();
      g.moved = true;

      // Keep the same drag when it crosses the top. Negative travel scrolls the list;
      // positive travel moves only the cards and reveals the refresh indicator.
      const height = Math.max(0, content.current.offsetHeight - el.clientHeight);
      g.position = Math.max(-height, g.position + delta);
      el.scrollTop = Math.max(0, -g.position);
      const value = rubber(Math.max(0, g.position));
      y.set(value);
      if (value >= THRESHOLD) {
        if (state.current.phase !== 'armed') haptic.press();
        set('armed');
      } else {
        set(value > 0 ? 'pulling' : 'idle');
      }
    };
    const end = async (cancelled = false) => {
      if (!g.active) return;
      g.active = false;
      if (!g.pulling) return;
      g.pulling = false;
      if (cancelled || state.current.phase !== 'armed') {
        set('idle');
        if (y.get() > 0) animate(y, 0, spring);
        return;
      }
      set('refreshing');
      animate(y, HOLD, spring);
      await Promise.allSettled([Promise.resolve().then(() => refresh.current?.()), new Promise(r => setTimeout(r, MIN_SPIN))]);
      if (!mounted) return;
      set('idle');
      animate(y, 0, { ...spring, delay: 0.05 });
    };

    const cancel = () => end(true);
    const onTouchEnd = () => end();
    const onTouchStart = e => {
      if (e.touches.length === 1) start(e.touches[0].clientX, e.touches[0].clientY);
      else cancel();
    };
    const onTouchMove = e => {
      if (e.touches.length === 1) move(e.touches[0].clientX, e.touches[0].clientY, e);
    };
    const onPointerDown = e => { if (e.pointerType === 'mouse' && e.button === 0) start(e.clientX, e.clientY); };
    const onPointerMove = e => { if (e.pointerType === 'mouse') move(e.clientX, e.clientY, e); };
    const onPointerUp = e => { if (e.pointerType === 'mouse') end(); };
    // A pull should never also count as a tap on the card under the finger.
    const onClick = e => { if (g.moved && e.detail !== 0) { e.stopPropagation(); e.preventDefault(); g.moved = false; } };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd);
    el.addEventListener('touchcancel', cancel);
    el.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('blur', cancel);
    window.addEventListener('pointercancel', cancel);
    el.addEventListener('click', onClick, true);
    return () => {
      mounted = false;
      y.stop();
      window.removeEventListener('blur', cancel);
      window.removeEventListener('pointercancel', cancel);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', cancel);
      el.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('click', onClick, true);
    };
  }, [scroller, y]);

  useElasticBottom(scroller, content);

  return <motion.div layoutScroll ref={scroller} className={'wk-ptr-scroll ' + className} data-phase={phase} onScroll={onScroll}>
    <RefreshIndicator progress={progress} phase={phase} />
    <motion.div ref={content} className="wk-ptr-content" style={{ y }}>{children}</motion.div>
  </motion.div>;
}
