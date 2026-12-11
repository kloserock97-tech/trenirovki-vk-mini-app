import { motion } from 'motion/react';
import { Icon } from './Icon';
import { haptic, spring, tap, tapSmall } from '../motion';

function ButtonLoading({ compact }) {
  return <span className="wk-button-dots" data-compact={compact || undefined} aria-hidden="true"><i /><i /><i /></span>;
}

/**
 * VK button logic: primary = blue fill, secondary = grey fill + blue label,
 * tertiary = blue text, dark = black fill, glass = translucent on photos.
 */
export function Button({ variant = 'primary', size = 'large', corner = 'pill', icon, iconAfter, loading = false, block = false,
  className, children, disabled, type = 'button', onClick, ...rest }) {
  loading = loading && variant !== 'tertiary';
  const cls = ['wk-button', 'wk-button--' + variant, 'wk-button--' + size, block && 'wk-button--block',
    corner === 'rounded' && 'wk-button--rounded', className].filter(Boolean).join(' ');
  const off = disabled || loading;
  const iconSize = size === 'small' || size === 'compact' ? 16 : 20;
  return <motion.button type={type} className={cls} disabled={off} aria-busy={loading || undefined}
    whileTap={off ? undefined : tap} transition={spring}
    onClick={event => { if (!off) haptic.tap(); onClick?.(event); }} {...rest}>
    {icon && <Icon className="wk-control-glyph" name={icon} size={iconSize} />}
    {children && <span className="wk-button__label">{children}</span>}
    {iconAfter && <Icon className="wk-control-glyph" name={iconAfter} size={iconSize} />}
    {loading && <ButtonLoading compact={iconSize === 16} />}
  </motion.button>;
}

export function IconButton({ icon, label, variant = 'secondary', size = 44, corner = 'pill', className, onClick, disabled, loading = false, children, iconSize, feedback = haptic.tap, ...rest }) {
  return <motion.button type="button" className={['wk-icon-button', 'wk-icon-button--' + variant, className].filter(Boolean).join(' ')}
    style={{ '--size': size + 'px' }} data-corner={corner === 'rounded' ? corner : undefined} data-size={size}
    aria-label={label} title={label} disabled={disabled || loading} aria-busy={loading || undefined}
    whileTap={disabled || loading ? undefined : tapSmall} transition={spring}
    onClick={event => { feedback(); onClick?.(event); }} {...rest}>
    {loading ? <ButtonLoading compact={size <= 40} /> : children ?? <Icon name={icon} size={iconSize ?? (corner === 'rounded' && size === 44 ? 24 : Math.round(size * 0.5))} />}
  </motion.button>;
}

export function Link({ href, children, size = 'medium', tone = 'accent', underlined = false, icon, iconAfter, className, ...rest }) {
  const iconSize = size === 'large' ? 20 : 16;
  return <a href={href} className={['wk-text-link', className].filter(Boolean).join(' ')}
    data-size={size} data-tone={tone} data-underlined={underlined || undefined} {...rest}>
    {icon && <Icon className="wk-control-glyph" name={icon} size={iconSize} />}
    <span>{children}</span>
    {iconAfter && <Icon className="wk-control-glyph" name={iconAfter} size={iconSize} />}
  </a>;
}

/** Pill-shaped action used on photo cards: white label + blue round arrow that nudges on press. */
export function PillAction({ children, onClick, ...rest }) {
  return <motion.button type="button" className="wk-pill-action" whileTap="pressed" initial="rest" animate="rest"
    onClick={event => { haptic.tap(); onClick?.(event); }} {...rest}>
    <motion.span variants={{ rest: { x: 0 }, pressed: { x: 2 } }}>{children}</motion.span>
    <motion.span className="wk-pill-action__arrow" aria-hidden="true" variants={{ rest: { x: 0, scale: 1 }, pressed: { x: 4, scale: 0.94 } }} transition={spring}>
      <Icon name="arrow-right" size={20} />
    </motion.span>
  </motion.button>;
}
