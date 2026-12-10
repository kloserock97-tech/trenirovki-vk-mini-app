import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Button } from './Button';
import { Icon } from './Icon';

const progressSpring = { type: 'spring', stiffness: 300, damping: 23, mass: 0.8 };
const actionSpring = { type: 'spring', stiffness: 400, damping: 28, mass: 0.8 };

export function OnboardingProgress({ step, label, onBack, onNext, disabled }) {
  const reduced = useReducedMotion();
  const transition = reduced ? { duration: 0 } : actionSpring;
  const lastStep = step === 3;

  return <div className="wk-ob-wizard">
    <div className="wk-ob-wizard__progress" role="progressbar" aria-label="Составление расписания"
      aria-valuemin={1} aria-valuemax={3} aria-valuenow={step} aria-valuetext={`Шаг ${step} из 3`}>
      <motion.span className="wk-ob-wizard__fill" aria-hidden="true" initial={false}
        animate={{ width: 24 + (step - 1) * 36 }} transition={reduced ? { duration: 0 } : progressSpring} />
      {[1, 2, 3].map(dot => <span key={dot} className="wk-ob-wizard__dot"
        data-filled={dot <= step || undefined} aria-hidden="true" />)}
    </div>
    <div className="wk-ob-wizard__bar">
      <motion.div className="wk-ob-wizard__back" initial={false} animate={{ width: step === 1 ? 52 : 96 }} transition={transition}>
        <Button variant="secondary" block aria-label="Назад" onClick={onBack}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={step === 1 ? 'arrow' : 'text'} className="wk-ob-wizard__label"
              initial={reduced ? false : { opacity: 0, scale: 0.86 }} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.86 }} transition={transition}>
              {step === 1 ? <Icon name="arrow-left" size={21} /> : 'Назад'}
            </motion.span>
          </AnimatePresence>
        </Button>
      </motion.div>
      <Button className="wk-ob-wizard__next" aria-label={label} disabled={disabled} onClick={onNext}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={label} className="wk-ob-wizard__label"
            initial={reduced ? false : { y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }} transition={transition}>
            {lastStep && <motion.span className="wk-ob-wizard__check" initial={reduced ? false : { scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }} transition={reduced ? transition : progressSpring} aria-hidden="true">
              <Icon name="check-circle" size={20} />
            </motion.span>}
            {label}
          </motion.span>
        </AnimatePresence>
      </Button>
    </div>
  </div>;
}
