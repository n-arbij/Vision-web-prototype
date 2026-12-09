import { SCHOOL_INFO } from '../data/school';
import { AppLink } from './AppLink';
import './ClosingCta.css';

export function ClosingCta() {
  return (
    <section className="closing-cta" aria-labelledby="closing-cta-heading">
      <div className="container closing-cta__inner">
        <div className="closing-cta__copy">
          <h2 id="closing-cta-heading" className="section-heading">
            Come visit our Kandisi Road school with your child
          </h2>
          <p className="closing-cta__text">
            See our classrooms, meet our teachers, and ask anything about admissions for
            Pre-School, Primary, or Junior High.
          </p>
        </div>

        <div className="closing-cta__actions">
          <AppLink to="/inquire" className="btn btn--primary">
            Send enquiry
          </AppLink>
          <a href={SCHOOL_INFO.phones[0].href} className="btn btn--outline-dark">
            Call {SCHOOL_INFO.phones[0].display}
          </a>
        </div>
      </div>
    </section>
  );
}
