import '../workouts.css';
import './stories.css';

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
    <div className="wk-gallery__grid" style={columns ? { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` } : undefined}>{children}</div>
  </section>;
}

/** iPhone-sized frame for screen-level stories. */
export function Phone({ children }) {
  return <div className="wk-phone"><div className="wk-phone__screen">{children}</div></div>;
}
export const phoneDecorator = (Story, context) => context.parameters.phone === false ? <Story /> : <Phone><Story /></Phone>;
export const surfaceDecorator = Story => <div className="wk-root wk-story-surface"><Story /></div>;
