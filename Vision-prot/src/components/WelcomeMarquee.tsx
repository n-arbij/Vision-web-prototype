import { useState } from 'react';
import { MARQUEE_COLUMNS } from '../data/media';
import { CORE_VALUES } from '../data/school';
import { AppLink } from './AppLink';
import { IconPause, IconPlay } from './Icons';
import './WelcomeMarquee.css';

function MarqueeColumnSet({ hiddenFromAssistive = false }: { hiddenFromAssistive?: boolean }) {
  return (
    <div
      className={`marquee__set ${hiddenFromAssistive ? 'marquee__set--duplicate' : ''}`}
      aria-hidden={hiddenFromAssistive || undefined}
    >
      {MARQUEE_COLUMNS.map((col) => (
        <div key={col.id} className={`marquee__col marquee__col--offset-${col.offsetTop}`}>
          {col.items.map((photo) => (
            <figure key={photo.id} className="marquee__frame">
              <img
                src={photo.src}
                alt={hiddenFromAssistive ? '' : photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
                className={`marquee__img marquee__img--${photo.aspect.replace(':', '-')}`}
              />
            </figure>
          ))}
        </div>
      ))}
    </div>
  );
}

export function WelcomeMarquee() {
  const [pausedByUser, setPausedByUser] = useState(false);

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

      {/* Staggered photo marquee */}
      <div className="marquee__wrapper">
        <div className="container marquee__toolbar">
          <p className="marquee__caption">
            Life around campus — from navy graduation gowns to cultural days and daily learning.
          </p>
          <button
            type="button"
            className="marquee__pause-btn"
            aria-pressed={pausedByUser}
            onClick={() => setPausedByUser((p) => !p)}
          >
            {pausedByUser ? <IconPlay /> : <IconPause />}
            <span>{pausedByUser ? 'Resume gallery' : 'Pause gallery'}</span>
          </button>
        </div>

        <div
          className={`marquee__viewport ${pausedByUser ? 'is-paused' : ''}`}
          tabIndex={0}
          aria-label="Campus life photo gallery. Hover, focus, or activate the pause button to stop motion."
        >
          <div className="marquee__track">
            <MarqueeColumnSet />
            <MarqueeColumnSet hiddenFromAssistive />
          </div>
        </div>
      </div>
    </section>
  );
}
