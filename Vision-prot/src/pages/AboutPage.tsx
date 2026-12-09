import { AppLink } from '../components/AppLink';
import { ClosingCta } from '../components/ClosingCta';
import { HERO_MEDIA } from '../data/media';
import { CORE_VALUES, SCHOOL_INFO } from '../data/school';
import { usePageMeta } from '../router/useRouter';

export function AboutPage() {
  usePageMeta(
    'About Us | Visioners School Kandisi',
    'Learn about Visioners School Kandisi along Kandisi Road, Ongata Rongai: our Christian values, mission, leadership, and serene school grounds.',
  );

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1 className="page-banner__title">
            A Christian school where children are known, steady, and eager to learn.
          </h1>
          <p className="page-banner__lead">
            Located {SCHOOL_INFO.location.toLowerCase()}, Visioners School Kandisi serves families
            from {SCHOOL_INFO.ageRange}.
          </p>
        </div>
      </section>

      <section id="mission" className="page-section">
        <div className="container page-grid-2">
          <div>
            <h2 className="section-heading">Our mission</h2>
            <p style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-4)' }}>
              {SCHOOL_INFO.mission}
            </p>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-5)' }}>
              From the first morning in Playgroup to the final projects of Grade 9, we keep class
              relationships personal so no child slips through unnoticed.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
              <AppLink to="/inquire?visit=1" className="btn btn--primary">
                Book a school visit
              </AppLink>
              <AppLink to="/values" className="btn btn--outline-dark">
                Read mission &amp; values in full
              </AppLink>
            </div>
          </div>

          <figure style={{ margin: 0 }}>
            <img
              src={HERO_MEDIA.sereneEnvironment.src}
              alt={HERO_MEDIA.sereneEnvironment.alt}
              width={HERO_MEDIA.sereneEnvironment.width}
              height={HERO_MEDIA.sereneEnvironment.height}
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

      <section id="values" className="page-section page-section--black on-dark">
        <div className="container">
          <h2 className="section-heading" style={{ marginBottom: 'var(--space-6)' }}>
            Three values that guide every school day
          </h2>
          <div className="stage-list" style={{ borderTopColor: 'rgba(255,255,255,0.24)' }}>
            {CORE_VALUES.map((val) => (
              <div
                key={val.title}
                className="stage-row"
                style={{ borderBottomColor: 'rgba(255,255,255,0.24)' }}
              >
                <h3 style={{ fontSize: 'var(--text-xl)' }}>{val.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.88)' }}>{val.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="leadership" className="page-section">
        <div className="container">
          <h2 className="section-heading">Leadership and school office</h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-6)' }}>
            Our leadership and admissions office stay directly reachable for parents.
          </p>

          <div className="stage-list">
            <div className="stage-row">
              <div>
                <h3 style={{ fontSize: 'var(--text-xl)' }}>Ann Mugambi</h3>
                <p className="stage-row__meta">Director</p>
              </div>
              <p style={{ color: 'var(--color-text-muted)' }}>
                Oversees school vision, Christian ethos, and academic standards across Pre-School,
                Primary, and Junior High.{' '}
                <span className="confirm-tag">[CONFIRM]</span>
              </p>
            </div>

            <div className="stage-row">
              <div>
                <h3 style={{ fontSize: 'var(--text-xl)' }}>Janerose Nyaga</h3>
                <p className="stage-row__meta">School Secretary</p>
              </div>
              <p style={{ color: 'var(--color-text-muted)' }}>
                First point of contact for parent enquiries, school visit bookings, and admissions
                paperwork along Kandisi Road. <span className="confirm-tag">[CONFIRM]</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
