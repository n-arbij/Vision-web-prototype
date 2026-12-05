import { AppLink } from '../components/AppLink';
import { IconSocial } from '../components/Icons';
import { SCHOOL_INFO } from '../data/school';
import { usePageMeta } from '../router/useRouter';

export function ContactPage() {
  usePageMeta(
    'Contact Us | Visioners School Kandisi',
    'Reach Visioners School Kandisi along Kandisi Road, Ongata Rongai by phone on 0723 424 102 or 0729 544 586, or email info@visioners-school.co.ke.',
  );

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1 className="page-banner__title">Speak directly with our school office.</h1>
          <p className="page-banner__lead">
            Whether you want to confirm term availability, ask about school transport, or arrange a
            morning tour, we welcome your call or visit.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container page-grid-2">
          <div>
            <h2 className="section-heading">Direct contacts</h2>
            <div className="stage-list" style={{ marginBottom: 'var(--space-6)' }}>
              <div className="stage-row">
                <p style={{ fontWeight: 700 }}>Phone</p>
                <div style={{ display: 'grid', gap: '0.25rem' }}>
                  <a
                    href={SCHOOL_INFO.phones[0].href}
                    style={{ fontWeight: 600, color: 'var(--color-brand-blue)' }}
                  >
                    {SCHOOL_INFO.phones[0].display}
                  </a>
                  <a
                    href={SCHOOL_INFO.phones[1].href}
                    style={{ fontWeight: 600, color: 'var(--color-brand-blue)' }}
                  >
                    {SCHOOL_INFO.phones[1].display}
                  </a>
                </div>
              </div>

              <div className="stage-row">
                <p style={{ fontWeight: 700 }}>Email</p>
                <a
                  href={`mailto:${SCHOOL_INFO.email}`}
                  style={{ fontWeight: 600, color: 'var(--color-brand-blue)' }}
                >
                  {SCHOOL_INFO.email}
                </a>
              </div>

              <div className="stage-row">
                <p style={{ fontWeight: 700 }}>Campus address</p>
                <div>
                  <p>{SCHOOL_INFO.location}</p>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
                    Visiting hours: {SCHOOL_INFO.visitingHours}
                  </p>
                </div>
              </div>

              <div className="stage-row">
                <p style={{ fontWeight: 700 }}>Social channels</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                  {SCHOOL_INFO.socials.map((soc) => (
                    <a
                      key={soc.name}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--outline-dark"
                      style={{ minHeight: '2.5rem', padding: '0.4rem 0.85rem' }}
                    >
                      <IconSocial name={soc.name} />
                      <span>{soc.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <AppLink to="/inquire" className="btn btn--primary">
              Go to admissions enquiry form
            </AppLink>
          </div>

          <aside
            aria-label="Campus location map placeholder"
            style={{
              backgroundColor: 'var(--color-mist-surface)',
              border: '1px solid var(--color-rule-hairline)',
              padding: 'var(--space-6)',
            }}
          >
            <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-3)' }}>
              Finding Kandisi Road
            </h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-5)' }}>
              Situated along Kandisi Road in Ongata Rongai, easily accessible for families around
              Kandisi, Rimpa, and Ongata Rongai town.
            </p>
            <div
              style={{
                aspectRatio: '4 / 3',
                backgroundColor: 'var(--color-paper-white)',
                border: '1px dashed var(--color-brand-blue)',
                display: 'grid',
                placeItems: 'center',
                padding: 'var(--space-5)',
                textAlign: 'center',
              }}
            >
              <div>
                <p style={{ fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                  [PLACEHOLDER] Interactive Campus Map
                </p>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
                  Embed verified Google Maps pin for Visioners School Kandisi, Kandisi Road, Ongata
                  Rongai before launch.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
