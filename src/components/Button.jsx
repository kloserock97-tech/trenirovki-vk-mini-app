import { motion } from 'motion/react';
import { Icon } from './Icon';
import { haptic, spring, tap, tapSmall } from '../motion';

/**
 * VK button logic: primary = blue fill, secondary = grey fill + blue label,
 * tertiary = blue text, dark = black fill, glass = translucent on photos.
 */
export function Button({ variant = 'primary', size = 'large', corner = 'pill', icon, iconAfter, loading = false, block = false,
  className, children, disabled, type = 'button', onClick, ...rest }) {
  const cls = ['wk-button', 'wk-button--' + variant, 'wk-button--' + size, block && 'wk-button--block',
    corner === 'rounded' && 'wk-button--rounded', loading && 'wk-button--loading', className].filter(Boolean).join(' ');
  const off = disabled || loading;
  return <motion.button type={type} className={cls} disabled={off} aria-busy={loading || undefined}
    whileTap={off ? undefined : tap} transition={spring}
    onClick={event => { if (!off) haptic.tap(); onClick?.(event); }} {...rest}>
    {loading ? <span className="wk-spinner" aria-hidden="true" /> : icon && <Icon name={icon} size={20} />}
    {children && <span className="wk-button__label">{children}</span>}
    {!loading && iconAfter && <Icon name={iconAfter} size={20} />}
  </motion.button>;
}

export function IconButton({ icon, label, variant = 'secondary', size = 44, corner = 'pill', className, onClick, disabled, ...rest }) {
  return <motion.button type="button" className={['wk-icon-button', 'wk-icon-button--' + variant, className].filter(Boolean).join(' ')}
    style={{ '--size': size + 'px' }} data-corner={corner === 'rounded' ? corner : undefined} data-size={size}
    aria-label={label} title={label} disabled={disabled}
    whileTap={disabled ? undefined : tapSmall} transition={spring}
    onClick={event => { haptic.tap(); onClick?.(event); }} {...rest}>
    <Icon name={icon} size={Math.round(size * 0.5)} />
  </motion.button>;
}

/** Pill-shaped action used on photo cards: white label + blue round arrow that nudges on press. */
export function PillAction({ children, onClick, ...rest }) {
  return <motion.button type="button" className="wk-pill-action" whileTap="pressed" initial="rest" animate="rest"
    onClick={event => { haptic.tap(); onClick?.(event); }} {...rest}>
    <motion.span variants={{ rest: { x: 0 }, pressed: { x: 2 } }}>{children}</motion.span>
    <motion.span className="wk-pill-action__arrow" aria-hidden="true" variants={{ rest: { x: 0, scale: 1 }, pressed: { x: 4, scale: 0.94 } }} transition={spring}>
      <Icon name="arrow-right" size={20} stroke={2.2} />
    </motion.span>
  </motion.button>;
}
