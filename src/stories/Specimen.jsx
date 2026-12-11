import '../workouts.css';
import './stories.css';
import statusLevels from '../assets/storybook/status-levels.svg';

/** Storybook helpers: a labelled cell for one variant, and a grid of cells. */
export function Specimen({ label, note, children, surface = 'screen', width }) {
  return <figure className="wk-specimen" data-surface={surface} style={width ? { width } : undefined}>
    <div className="wk-specimen__stage">{children}</div>
    <figcaption><strong>{label}</strong>{note && <span>{note}</span>}</figcaption>
  </figure>;
}

export function Gallery({ title, description, children, columns }) {
  return <section className="wk-root wk-gallery">
    {title && <header><h2>{title}</h2>{description && <p>{description}</p>}</header>}
    <div className="wk-gallery__grid" style={columns ? { '--wk-gallery-columns': `repeat(${columns}, minmax(0, 1fr))` } : undefined}>{children}</div>
  </section>;
}

/** iPhone-sized frame for screen-level stories. */
export function Phone({ children, insets, hideStatus, fitViewport, time = '09:41' }) {
  return <div className="wk-phone" data-fit-viewport={fitViewport || undefined}>
    <div className="wk-phone__screen">
      {children}
      {!!insets?.top && !hideStatus && <div className="wk-phone__status" style={{ height: insets.top }} aria-hidden="true"><span>{time}</span><img src={statusLevels} alt="" /></div>}
      {!!insets?.bottom && <div className="wk-phone__indicator" aria-hidden="true" />}
    </div>
  </div>;
}
export const phoneDecorator = (Story, context) => context.parameters.phone === false ? <Story />
  : <Phone insets={context.args.insets} hideStatus={context.parameters.hideStatus} fitViewport={context.parameters.fitPhone}
    time={context.args.today instanceof Date ? context.args.today.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) : undefined}><Story /></Phone>;
export const surfaceDecorator = Story => <div className="wk-root wk-story-surface"><Story /></div>;
