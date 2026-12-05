import { SCHOOL_INFO, UPCOMING_EVENTS } from '../data/school';
import { AppLink } from './AppLink';
import { IconSocial } from './Icons';
import './EventsSection.css';

export function EventsSection() {
  return (
    <section id="events" className="events-section" aria-labelledby="events-heading">
      <div className="container">
        <div className="events-section__header">
          <div>
            <h2 id="events-heading" className="section-heading">
              Upcoming events
            </h2>
            <p className="events-section__sub">
              Open days, cultural celebrations, and term dates at Kandisi Road.
            </p>
          </div>
          <AppLink to="/news" className="events-section__all-link">
            Read school news
          </AppLink>
        </div>

        {UPCOMING_EVENTS.length > 0 ? (
          <ul className="events-section__list">
            {UPCOMING_EVENTS.map((ev) => (
              <li key={ev.id} className="events-section__item">
                <p className="events-section__date">{ev.dateDisplay}</p>
                <div>
                  <h3 className="events-section__item-title">{ev.title}</h3>
                  <p className="events-section__item-loc">{ev.location}</p>
                  <p className="events-section__item-desc">{ev.summary}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="events-empty">
            <div className="events-empty__copy">
              <h3 className="events-empty__title">No public events on the calendar right now</h3>
              <p className="events-empty__body">
                You do not need to wait for an open day to see Visioners School Kandisi. Book a
                personal morning tour along Kandisi Road, or follow our term highlights on
                Facebook, Instagram, and YouTube.
              </p>
            </div>

            <div className="events-empty__actions">
              <AppLink to="/inquire?visit=1" className="btn btn--primary">
                Book a school visit
              </AppLink>

              <div className="events-empty__socials" aria-label="School social channels">
                {SCHOOL_INFO.socials.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.label}
                    className="events-empty__social-link"
                  >
                    <IconSocial name={soc.name} />
                    <span>{soc.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
