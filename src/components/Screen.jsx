import { motion, useDragControls, useIsPresent } from 'motion/react';
import { haptic, pageSpring, pageVariants } from '../motion';
import { IconButton } from './Button';

/** Push screen: slides in from the right; a swipe from the left edge goes back. */
export function Screen({ app, className, onBack, animateEntry = true, children }) {
  const controls = useDragControls();
  const inert = !useIsPresent() || Boolean(app.sheet || app.expanded);
  const routeAnimation = app.inDeferredScreen ? { initial: false }
    : { custom: app.dir, variants: pageVariants, initial: animateEntry ? 'enter' : false, animate: 'center', exit: 'exit' };
  return <motion.main className={'wk-screen ' + className} inert={inert} aria-hidden={inert || undefined} {...routeAnimation}
    transition={pageSpring} drag={onBack ? 'x' : false} dragListener={false} dragControls={controls} dragConstraints={{ left: 0, right: 0 }}
    dragElastic={{ left: 0, right: 0.9 }} dragMomentum={false}
    onDragEnd={(_, info) => { if (info.offset.x > 100 || info.velocity.x > 600) { haptic.tap(); onBack(); } }}
    onPointerDown={event => { if (onBack && event.clientX - event.currentTarget.getBoundingClientRect().left < 28) controls.start(event); }}>
    {children}
  </motion.main>;
}


export function ScreenHeader({ title, onBack, action }) {
  return <header className="wk-navbar wk-account__header">
    <IconButton icon="profile-back" label="Назад" variant="plain" size={48} onClick={onBack} />
    {title ? <h1>{title}</h1> : <span />}
    {action ?? <span />}
  </header>;
}
