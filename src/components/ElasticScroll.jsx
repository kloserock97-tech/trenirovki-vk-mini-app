import { useEffect, useRef } from 'react';
import { animate, useMotionValue, useReducedMotion } from 'motion/react';

const LIMIT = 44;
const RESISTANCE = 88;
const releaseSpring = { type: 'spring', stiffness: 320, damping: 30, mass: 0.85 };

export function useElasticBottom(scroller, content) {
  const offset = useMotionValue(0);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    const view = scroller.current;
    const body = content.current;
    if (!view || !body || reducedMotion) return undefined;

    let touch = null;
    let travel = 0;
    let wheelTimer;
    const render = offset.on('change', value => body.style.translate = value ? `0 ${-value}px` : '');
    const end = () => {
      travel = 0;
      if (offset.get()) animate(offset, 0, releaseSpring);
    };
    const cancelTouch = () => {
      touch = null;
      end();
    };
    const bounds = () => Math.max(0, view.scrollHeight - view.clientHeight);

    function stretch(delta, event, bottom, remaining) {
      if (bottom < 1 || (travel === 0 && (delta <= 0 || remaining > 1))) return;
      offset.stop();
      if (event.cancelable) event.preventDefault();
      travel = Math.min(travel + delta, RESISTANCE * 4);
      if (travel <= 0) {
        if (event.cancelable) view.scrollTop = bottom + travel;
        travel = 0;
      }
      offset.set(LIMIT * -Math.expm1(-travel / RESISTANCE));
    }

    const onTouchStart = event => {
      clearTimeout(wheelTimer);
      if (event.target.closest?.('[data-contained-scroll]')) { cancelTouch(); return; }
      if (event.touches.length !== 1) { cancelTouch(); return; }
      const { clientX: x, clientY: y } = event.touches[0];
      touch = { x, y, last: y, vertical: false };
      if (offset.get() > 0) {
        offset.stop();
        travel = -RESISTANCE * Math.log1p(-offset.get() / LIMIT);
      }
    };
    const onTouchMove = event => {
      if (!touch || event.touches.length !== 1) return;
      const { clientX: x, clientY: y } = event.touches[0];
      const delta = touch.last - y;
      touch.last = y;
      if (!touch.vertical) {
        const dx = Math.abs(x - touch.x), dy = Math.abs(y - touch.y);
        if (dx > 6 && dx > dy) { cancelTouch(); return; }
        if (dy < 4) return;
        touch.vertical = true;
      }
      if (view.dataset.phase && view.dataset.phase !== 'idle') return;
      const bottom = bounds();
      stretch(delta, event, bottom, bottom - view.scrollTop);
    };
    const onWheel = event => {
      if (event.ctrlKey || event.target.closest?.('[data-contained-scroll]') || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const bottom = bounds();
      if (bottom - view.scrollTop <= 1 && !travel && offset.get() > 0) {
        travel = -RESISTANCE * Math.log1p(-offset.get() / LIMIT);
      }
      const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? view.clientHeight : 1;
      stretch(event.deltaY * units, event, bottom, bottom - view.scrollTop);
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(end, 110);
    };

    view.addEventListener('touchstart', onTouchStart, { passive: true });
    view.addEventListener('touchmove', onTouchMove, { passive: false });
    view.addEventListener('touchend', cancelTouch, { passive: true });
    view.addEventListener('touchcancel', cancelTouch, { passive: true });
    view.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      clearTimeout(wheelTimer);
      offset.stop();
      render();
      offset.set(0);
      body.style.translate = '';
      view.removeEventListener('touchstart', onTouchStart);
      view.removeEventListener('touchmove', onTouchMove);
      view.removeEventListener('touchend', cancelTouch);
      view.removeEventListener('touchcancel', cancelTouch);
      view.removeEventListener('wheel', onWheel);
    };
  }, [scroller, content, offset, reducedMotion]);
}

export function ElasticScroll({ className, contentClassName, scrollRef, children, ...props }) {
  const ownScroller = useRef(null);
  const content = useRef(null);
  const scroller = scrollRef ?? ownScroller;
  useElasticBottom(scroller, content);
  return <div className={className} ref={scroller} {...props}>
    <div className={contentClassName} ref={content}>{children}</div>
  </div>;
}
