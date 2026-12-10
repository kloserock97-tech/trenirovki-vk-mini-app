import { useEffect, useLayoutEffect, useRef } from 'react';

const historyGuard = 'wkBack';

export function useBackNavigation(enabled, canGoBack, onBack) {
  const current = useRef({ canGoBack, onBack });
  const removing = useRef(false);

  useLayoutEffect(() => { current.current = { canGoBack, onBack }; }, [canGoBack, onBack]);

  useEffect(() => {
    if (!enabled) return undefined;
    const pushGuard = () => window.history.pushState({ ...window.history.state, [historyGuard]: true }, '');
    const pop = event => {
      if (removing.current) {
        removing.current = false;
        if (current.current.canGoBack && !event.state?.[historyGuard]) pushGuard();
        return;
      }
      if (event.state?.[historyGuard] || !current.current.canGoBack) return;
      pushGuard();
      current.current.onBack();
    };
    window.addEventListener('popstate', pop);
    return () => window.removeEventListener('popstate', pop);
  }, [enabled]);

  useEffect(() => {
    if (!enabled || removing.current) return;
    const guarded = Boolean(window.history.state?.[historyGuard]);
    if (canGoBack && !guarded) {
      window.history.pushState({ ...window.history.state, [historyGuard]: true }, '');
    } else if (!canGoBack && guarded) {
      removing.current = true;
      window.history.back();
    }
  }, [enabled, canGoBack]);
}

const focusable = 'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), summary, [tabindex]';

export function useModalFocus(ref, active, onClose) {
  const close = useRef(onClose);
  useLayoutEffect(() => { close.current = onClose; }, [onClose]);

  useLayoutEffect(() => {
    const modal = ref.current;
    if (!active || !modal) return undefined;
    const previous = document.activeElement;
    modal.focus({ preventScroll: true });
    const keepFocus = event => {
      if (!modal.contains(event.target)) modal.focus({ preventScroll: true });
    };
    const onKey = event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close.current?.();
        return;
      }
      if (event.key !== 'Tab') return;
      const controls = Array.from(modal.querySelectorAll(focusable)).filter(node =>
        node.tabIndex >= 0 && node.getClientRects().length && !node.closest('[inert]') &&
        (node.type !== 'radio' || node.checked || !modal.querySelector('input[type="radio"][name="' + CSS.escape(node.name) + '"]:checked')));
      const index = controls.indexOf(document.activeElement);
      if (!controls.length || index < 0 || (event.shiftKey ? index === 0 : index === controls.length - 1)) {
        event.preventDefault();
        (event.shiftKey ? controls.at(-1) : controls[0] ?? modal)?.focus({ preventScroll: true });
      }
    };

    document.addEventListener('focusin', keepFocus);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('focusin', keepFocus);
      document.removeEventListener('keydown', onKey);
      if (previous?.isConnected && !previous.closest('[inert]')) previous.focus({ preventScroll: true });
    };
  }, [active, ref]);
}
