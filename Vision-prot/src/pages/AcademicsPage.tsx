import { AppLink } from '../components/AppLink';
import { ClosingCta } from '../components/ClosingCta';
import { HERO_MEDIA } from '../data/media';
import { LEARNING_STAGES } from '../data/school';
import { usePageMeta } from '../router/useRouter';

export function AcademicsPage() {
  usePageMeta(
    'Academics | Pre-School to Junior High | Visioners School Kandisi',
    'Explore Kenyan Competency-Based Curriculum (CBC) learning across Pre-School, Primary, and Junior High at Visioners School Kandisi.',
  );

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1 className="page-banner__title">
            Good instruction from Playgroup through Grade 9.
          </h1>
          <p className="page-banner__lead">
            Every stage follows the Kenyan Competency-Based Curriculum (CBC) with steady pacing,
            hands-on projects, and attentive teacher feedback.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="stage-list">
            {LEARNING_STAGES.map((stage) => (
              <article key={stage.id} id={stage.id} className="stage-row">
                <div>
                  <h2 style={{ fontSize: 'var(--text-2xl)' }}>{stage.title}</h2>
                  <p className="stage-row__meta">
                    {stage.grades} · {stage.ages}
                  </p>
                </div>

                <div>
                  <p style={{ marginBottom: 'var(--space-4)' }}>{stage.summary}</p>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: '1.2rem',
                      color: 'var(--color-text-muted)',
                      display: 'grid',
                      gap: 'var(--space-2)',
                    }}
                  >
                    {stage.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <AppLink
                    to={`/inquire?level=${encodeURIComponent(stage.inquiryValue)}`}
                    className="btn btn--primary"
                  >
                    Enquire for {stage.title}
                  </AppLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="curriculum" className="page-section page-section--border">
        <div className="container page-grid-2">
          <div>
            <h2 className="section-heading">How we teach the CBC curriculum</h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-4)' }}>
              Our teachers combine structured foundational literacy and mathematics with practical
              science, computer studies, and creative projects so learners understand what they
              study rather than memorising for exams alone.
            </p>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-5)' }}>
              Parents receive regular progress feedback across every term and can meet subject
              teachers whenever support is needed. <span className="confirm-tag">[CONFIRM]</span>
            </p>
            <AppLink to="/inquire" className="btn btn--outline-dark">
              Ask about placement or fees
            </AppLink>
          </div>

          <figure style={{ margin: 0 }}>
            <img
              src={HERO_MEDIA.goodInstruction.src}
              alt={HERO_MEDIA.goodInstruction.alt}
              width={HERO_MEDIA.goodInstruction.width}
              height={HERO_MEDIA.goodInstruction.height}
              loading="lazy"
              style={{
                borderRadius: 'var(--radius-photo)',
                width: '100%',
                height: 'auto',
                objectFit: 'cover',
              }}
            />
          </figure>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
