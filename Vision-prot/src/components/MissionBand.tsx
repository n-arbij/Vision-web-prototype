import { LEARNING_STAGES, SCHOOL_INFO } from '../data/school';
import { AppLink } from './AppLink';
import { IconChevronRight } from './Icons';
import './MissionBand.css';

export function MissionBand() {
  return (
    <section className="mission-band on-dark" aria-labelledby="mission-heading">
      <div className="container mission-band__grid">
        <div className="mission-band__lead">
          <h2 id="mission-heading" className="mission-band__title">
            Why choose our school
          </h2>
          <p className="mission-band__ages">{SCHOOL_INFO.ageRange}</p>
          <p className="mission-band__statement">{SCHOOL_INFO.mission}</p>
          <div className="mission-band__cta">
            <AppLink to="/inquire" className="btn btn--primary">
              Book a school visit
            </AppLink>
            <AppLink to="/academics" className="btn btn--outline-light">
              View curriculum
            </AppLink>
          </div>
        </div>

        <div className="mission-band__stages">
          {LEARNING_STAGES.map((stage) => (
            <AppLink
              key={stage.id}
              to={`/academics#${stage.id}`}
              className="mission-band__stage"
            >
              <div>
                <h3 className="mission-band__stage-title">{stage.title}</h3>
                <p className="mission-band__stage-grades">
                  {stage.grades} · {stage.ages}
                </p>
                <p className="mission-band__stage-desc">{stage.summary}</p>
              </div>
              <span className="mission-band__stage-arrow" aria-hidden="true">
                <IconChevronRight size={20} />
              </span>
            </AppLink>
          ))}
        </div>
      </div>
    </section>
  );
}
