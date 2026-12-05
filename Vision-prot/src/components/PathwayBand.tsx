import { HOME_PATHWAYS } from '../data/school';
import { AppLink } from './AppLink';
import { IconChevronRight } from './Icons';
import './PathwayBand.css';

export function PathwayBand() {
  return (
    <section className="pathway-band" aria-label="Explore key school areas">
      <div className="container">
        <div className="pathway-band__grid">
          {HOME_PATHWAYS.map((item) => (
            <AppLink
              key={item.id}
              to={item.href}
              className={`pathway-band__item ${item.featured ? 'pathway-band__item--featured' : ''}`}
            >
              <div className="pathway-band__head">
                <h2 className="pathway-band__title">{item.title}</h2>
                <span className="pathway-band__chevron" aria-hidden="true">
                  <IconChevronRight size={18} />
                </span>
              </div>
              <p className="pathway-band__desc">{item.description}</p>
              <span className="pathway-band__action">{item.actionLabel}</span>
            </AppLink>
          ))}
        </div>
      </div>
    </section>
  );
}
