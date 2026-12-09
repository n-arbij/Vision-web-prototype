import { NEWS_ITEMS, SCHOOL_INFO, UPCOMING_EVENTS } from '../data/school';
import { AppLink } from './AppLink';
import { IconSocial } from './Icons';
import './NewsSidebar.css';

interface NewsSidebarProps {
  /** Optional click handler when selecting a post on the News page */
  onSelectPost?: (postId: string) => void;
}

export function NewsSidebar({ onSelectPost }: NewsSidebarProps) {
  return (
    <aside className="news-sidebar" aria-label="Upcoming events and latest posts">
      <div className="news-sidebar__block">
        <h2 className="news-sidebar__heading">Upcoming Events</h2>

        {UPCOMING_EVENTS.length > 0 ? (
          <ul className="news-sidebar__events">
            {UPCOMING_EVENTS.map((ev) => (
              <li key={ev.id} className="news-sidebar__event-item">
                <p className="news-sidebar__event-date">{ev.dateDisplay}</p>
                <p className="news-sidebar__event-title">{ev.title}</p>
                <p className="news-sidebar__event-loc">{ev.location}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="news-sidebar__empty">
            <p className="news-sidebar__empty-text">
              There are no upcoming public events scheduled right now. You can book a personal
              morning visit any weekday or follow our updates online.
            </p>
            <AppLink to="/inquire?visit=1" className="btn btn--primary news-sidebar__visit-btn">
              Book a school visit
            </AppLink>
            <div className="news-sidebar__socials" aria-label="School social channels">
              {SCHOOL_INFO.socials.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.label}
                  className="news-sidebar__social-link"
                >
                  <IconSocial name={soc.name} />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="news-sidebar__block">
        <h2 className="news-sidebar__heading">Latest Posts</h2>
        <ul className="news-sidebar__posts">
          {NEWS_ITEMS.map((item) => (
            <li key={item.id} className="news-sidebar__post-item">
              {onSelectPost ? (
                <a
                  href={`#${item.id}`}
                  className="news-sidebar__post-link"
                  onClick={() => onSelectPost(item.id)}
                >
                  <span className="news-sidebar__post-cat">{item.category}</span>
                  <span className="news-sidebar__post-title">{item.title}</span>
                </a>
              ) : (
                <AppLink to={`/news#${item.id}`} className="news-sidebar__post-link">
                  <span className="news-sidebar__post-cat">{item.category}</span>
                  <span className="news-sidebar__post-title">{item.title}</span>
                </AppLink>
              )}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
