import { Icon } from './Icon';

/**
 * VK button logic: primary = blue fill, secondary = grey fill + blue label,
 * tertiary = blue text, dark = black fill, glass = translucent on photos.
 */
export function Button({ variant = 'primary', size = 'large', icon, iconAfter, loading = false, block = false,
  className, children, disabled, type = 'button', ...rest }) {
  const cls = ['wk-button', 'wk-button--' + variant, 'wk-button--' + size, block && 'wk-button--block',
    loading && 'wk-button--loading', className].filter(Boolean).join(' ');
  return <button type={type} className={cls} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
    {loading ? <span className="wk-spinner" aria-hidden="true" /> : icon && <Icon name={icon} size={20} />}
    {children && <span className="wk-button__label">{children}</span>}
    {!loading && iconAfter && <Icon name={iconAfter} size={20} />}
  </button>;
}

export function IconButton({ icon, label, variant = 'secondary', size = 44, className, ...rest }) {
  return <button type="button" className={['wk-icon-button', 'wk-icon-button--' + variant, className].filter(Boolean).join(' ')}
    style={{ '--size': size + 'px' }} aria-label={label} title={label} {...rest}>
    <Icon name={icon} size={Math.round(size * 0.5)} />
  </button>;
}

/** Pill-shaped action used on photo cards: white label + blue round arrow. */
export function PillAction({ children, onClick, ...rest }) {
  return <button type="button" className="wk-pill-action" onClick={onClick} {...rest}>
    <span>{children}</span>
    <span className="wk-pill-action__arrow" aria-hidden="true"><Icon name="arrow-right" size={20} stroke={2.2} /></span>
  </button>;
}
