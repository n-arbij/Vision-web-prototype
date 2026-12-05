import { OVERLAY_NAV_COLUMNS, SCHOOL_INFO } from '../data/school';
import { AppLink } from './AppLink';
import { IconSocial } from './Icons';
import { SchoolLogo } from './SchoolLogo';
import './SiteFooter.css';

export function SiteFooter() {
  return (
    <footer className="site-footer on-brand">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <AppLink to="/" className="site-footer__logo" aria-label="Visioners School Kandisi home">
              <SchoolLogo tone="light" />
            </AppLink>
            <p className="site-footer__desc">
              {SCHOOL_INFO.tagline}, serving families from {SCHOOL_INFO.ageRange}.
            </p>
            <address className="site-footer__address">
              <p>{SCHOOL_INFO.location}</p>
              <p className="site-footer__contacts">
                <a href={SCHOOL_INFO.phones[0].href}>{SCHOOL_INFO.phones[0].display}</a>
                <span aria-hidden="true"> · </span>
                <a href={SCHOOL_INFO.phones[1].href}>{SCHOOL_INFO.phones[1].display}</a>
              </p>
              <p>
                <a href={`mailto:${SCHOOL_INFO.email}`}>{SCHOOL_INFO.email}</a>
              </p>
            </address>

            <div className="site-footer__socials" aria-label="Social media links">
              {SCHOOL_INFO.socials.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.label}
                  className="site-footer__social-btn"
                >
                  <IconSocial name={soc.name} />
                </a>
              ))}
            </div>
          </div>

          <nav className="site-footer__nav" aria-label="Footer quick links">
            {OVERLAY_NAV_COLUMNS.map((col) => (
              <div key={col.id} className="site-footer__col">
                <h2 className="site-footer__col-heading">{col.heading}</h2>
                <ul className="site-footer__list">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <AppLink to={item.href} className="site-footer__link">
                        {item.label}
                      </AppLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="site-footer__bottom">
          <p>
            &copy; {new Date().getFullYear()} {SCHOOL_INFO.name}. All rights reserved.
          </p>
          <AppLink to="/inquire" className="site-footer__bottom-cta">
            Enquire or book a visit
          </AppLink>
        </div>
      </div>
    </footer>
  );
}
