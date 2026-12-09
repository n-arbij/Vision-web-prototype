import { AppLink } from '../components/AppLink';
import { ClosingCta } from '../components/ClosingCta';
import { HERO_MEDIA } from '../data/media';
import { usePageMeta } from '../router/useRouter';

const ACTIVITIES = [
  {
    id: 'cultural-days',
    title: 'Cultural Days & Music',
    meta: 'All stages',
    description:
      'Students celebrate Kenyan heritage through traditional dance, poetry, and choral performances shared with parents in the courtyard.',
  },
  {
    id: 'swimming',
    title: 'Swimming & Physical Education',
    meta: 'Co-curricular [CONFIRM]',
    description:
      'Supervised swimming sessions and outdoor games build water confidence, stamina, and teamwork.',
  },
  {
    id: 'computer-club',
    title: 'Computer Studies & Digital Skills',
    meta: 'Primary & Junior High',
    description:
      'Practical keyboarding, safe research, and project creation aligned with CBC digital literacy.',
  },
  {
    id: 'environmental',
    title: 'Environmental & Care Club',
    meta: 'Weekly school grounds care',
    description:
      'Pupils plant trees, tend garden beds, and learn practical stewardship of the Kandisi Road grounds.',
  },
];

export function StudentLifePage() {
  usePageMeta(
    'Student Life | Visioners School Kandisi',
    'Discover daily student life, cultural performances, swimming, computer studies, and Christian community at Visioners School Kandisi.',
  );

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1 className="page-banner__title">
            Joyful days beyond the textbook.
          </h1>
          <p className="page-banner__lead">
            Education at Visioners School Kandisi nurtures mind, body, and character through
            fellowship, sports, music, and practical clubs.
          </p>
        </div>
      </section>

      <section id="activities" className="page-section">
        <div className="container page-grid-2">
          <div>
            <h2 className="section-heading">Daily rhythm and belonging</h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-4)' }}>
              A child’s confidence grows in the spaces between lessons: morning assemblies, shared
              meals, courtyard games, and annual celebrations such as Pre-School graduation in navy
              gowns.
            </p>
            <AppLink to="/inquire?visit=1" className="btn btn--primary">
              Tour the school with your child
            </AppLink>
          </div>

          <figure style={{ margin: 0 }}>
            <img
              src={HERO_MEDIA.community.src}
              alt={HERO_MEDIA.community.alt}
              width={HERO_MEDIA.community.width}
              height={HERO_MEDIA.community.height}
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

      <section id="co-curricular" className="page-section page-section--border">
        <div className="container">
          <h2 className="section-heading" style={{ marginBottom: 'var(--space-5)' }}>
            Co-curricular programmes
          </h2>
          <div className="stage-list">
            {ACTIVITIES.map((act) => (
              <div key={act.id} className="stage-row">
                <div>
                  <h3 style={{ fontSize: 'var(--text-xl)' }}>{act.title}</h3>
                  <p className="stage-row__meta">{act.meta}</p>
                </div>
                <p style={{ color: 'var(--color-text-muted)' }}>{act.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="community" className="page-section page-section--black on-dark">
        <div className="container page-grid-2">
          <div>
            <h2 className="section-heading">Parents as true partners</h2>
            <p style={{ color: 'rgba(255,255,255,0.88)', marginBottom: 'var(--space-5)' }}>
              From academic clinics to cultural afternoons, families stay close to what their
              children are learning each term.
            </p>
            <AppLink to="/inquire" className="btn btn--primary">
              Send an admissions enquiry
            </AppLink>
          </div>
          <figure style={{ margin: 0 }}>
            <img
              src={HERO_MEDIA.christianValues.src}
              alt={HERO_MEDIA.christianValues.alt}
              width={HERO_MEDIA.christianValues.width}
              height={HERO_MEDIA.christianValues.height}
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
