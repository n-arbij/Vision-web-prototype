import { MARQUEE_ROWS, type MarqueeRow } from '../data/media';
import { CORE_VALUES } from '../data/school';
import { AppLink } from './AppLink';
import './WelcomeMarquee.css';

function MarqueeRowSet({
  row,
  hiddenFromAssistive = false,
}: {
  row: MarqueeRow;
  hiddenFromAssistive?: boolean;
}) {
  return (
    <div
      className={`marquee__row-set ${hiddenFromAssistive ? 'marquee__row-set--duplicate' : ''}`}
      aria-hidden={hiddenFromAssistive || undefined}
    >
      {row.items.map((photo) => (
        <figure key={photo.id} className={`marquee__tile marquee__tile--${photo.tileShape}`}>
          <img
            src={photo.src}
            alt={hiddenFromAssistive ? '' : photo.alt}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            decoding="async"
            className="marquee__tile-img"
          />
        </figure>
      ))}
    </div>
  );
}

export function WelcomeMarquee() {
  return (
    <section id="welcome-marquee" className="welcome-marquee" aria-labelledby="welcome-heading">
      <div className="container welcome-marquee__intro">
        <div className="welcome-marquee__lead">
          <h2 id="welcome-heading" className="section-heading">
            Welcome to Visioners School Kandisi
          </h2>
          <p className="welcome-marquee__text">
            Along Kandisi Road in Ongata Rongai, we partner with parents to nurture learners from
            Playgroup to Junior High in a school built on warmth, order, and clear purpose.
          </p>
          <AppLink to="/about" className="btn btn--outline-dark">
            Find out more
          </AppLink>
        </div>

        <dl className="welcome-marquee__values">
          {CORE_VALUES.map((val) => (
            <div key={val.title} className="welcome-marquee__value-row">
              <dt>{val.title}</dt>
              <dd>{val.summary}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Horizontal multi-row staggered marquee (Walker School-inspired, horizontal orientation) */}
      <div
        className="marquee__rows"
        role="region"
        aria-label="School life photo gallery. Hover or focus any row to pause it."
      >
        {MARQUEE_ROWS.map((row) => (
          <div
            key={row.id}
            className="marquee__row"
            tabIndex={0}
            aria-label={`Photo strip ${row.id.replace('row-', '')}. Hover or focus to pause scrolling.`}
          >
            <div
              className={`marquee__row-track marquee__row-track--${row.direction}`}
              style={{ animationDuration: `${row.durationSeconds}s` }}
            >
              <MarqueeRowSet row={row} />
              <MarqueeRowSet row={row} hiddenFromAssistive />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
