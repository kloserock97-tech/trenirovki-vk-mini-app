import bridge from '@vkontakte/vk-bridge';

/** Shared motion presets. Springs are tuned to feel like iOS: quick start, soft landing, no bounce on large surfaces. */
export const spring = { type: 'spring', stiffness: 520, damping: 40, mass: 0.8 };
export const pop = { type: 'spring', stiffness: 700, damping: 30 };
export const sheetSpring = { type: 'spring', stiffness: 420, damping: 40, mass: 0.9 };
export const pageSpring = { type: 'spring', stiffness: 380, damping: 40, mass: 1 };
export const fade = { duration: 0.18, ease: [0.2, 0.8, 0.2, 1] };

export const tap = { scale: 0.97 };
export const tapSmall = { scale: 0.92 };

/** Swipe thresholds: a gesture counts when it travels far enough or is flicked fast enough. */
export const swiped = (offset, velocity, distance = 80, speed = 500) => Math.abs(offset) > distance || Math.abs(velocity) > speed;

/** Push navigation: new screens slide in from the right, the previous one parallaxes left. */
export const pageVariants = {
  enter: dir => ({ x: dir > 0 ? '100%' : dir < 0 ? '-28%' : 0, opacity: dir === 0 ? 0 : 1, zIndex: dir > 0 ? 2 : 1 }),
  center: { x: 0, opacity: 1, zIndex: 1 },
  exit: dir => ({ x: dir > 0 ? '-28%' : dir < 0 ? '100%' : 0, opacity: dir === 0 ? 0 : 1, zIndex: dir > 0 ? 1 : 2 }),
};

/** Horizontal paging for weeks, months and player slides. */
export const slideVariants = {
  enter: dir => ({ x: dir > 0 ? 60 : dir < 0 ? -60 : 0, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: dir => ({ x: dir > 0 ? -60 : dir < 0 ? 60 : 0, opacity: 0 }),
};

const hapticListeners = new Set();

export function subscribeHaptics(listener) {
  hapticListeners.add(listener);
  return () => { hapticListeners.delete(listener); };
}

async function send(method, params, label) {
  if (label && hapticListeners.size) {
    const event = { label, method, params, time: performance.now() };
    for (const listener of hapticListeners) listener(event);
  }
  try {
    if (bridge.isWebView() && await bridge.supportsAsync(method)) {
      await bridge.send(method, params);
      return;
    }
  } catch { /* Use browser vibration if the native call fails. */ }
  if (method === 'VKWebAppTapticNotificationOccurred') navigator.vibrate?.(params.type === 'error' ? [20, 40, 20] : 18);
  else navigator.vibrate?.(8);
}

/** Taptic feedback inside the VK client, short vibration elsewhere. */
export const haptic = {
  tap: label => send('VKWebAppTapticImpactOccurred', { style: 'light' }, label),
  press: label => send('VKWebAppTapticImpactOccurred', { style: 'medium' }, label),
  select: label => send('VKWebAppTapticSelectionChanged', {}, label),
  success: label => send('VKWebAppTapticNotificationOccurred', { type: 'success' }, label),
  warning: () => send('VKWebAppTapticNotificationOccurred', { type: 'warning' }),
};
