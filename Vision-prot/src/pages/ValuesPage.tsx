import { AppLink } from '../components/AppLink';
import { ClosingCta } from '../components/ClosingCta';
import { HERO_MEDIA } from '../data/media';
import { CORE_VALUES, SCHOOL_INFO } from '../data/school';
import { usePageMeta } from '../router/useRouter';
import './ValuesPage.css';

const MISSION_PILLARS = [
  {
    id: 'academically',
    title: 'Academically',
    summary:
      'Steady mastery of literacy, numeracy, science, and digital skills through the Kenyan Competency-Based Curriculum (CBC), taught by teachers who check understanding one learner at a time.',
    inPractice:
      'Clear term feedback, small guided reading and maths work, and practical Junior High projects.',
  },
  {
    id: 'socially',
    title: 'Socially',
    summary:
      'Learning kindness, honesty, teamwork, and confidence in how children speak with peers, teachers, and parents across Playgroup through Grade 9.',
    inPractice:
      'Mixed-age respect in the courtyard, collaborative group projects, and cultural day celebrations.',
  },
  {
    id: 'physically',
    title: 'Physically',
    summary:
      'Developing healthy bodies, coordination, and sportsmanship alongside classroom study so children stay alert, joyful, and resilient.',
    inPractice:
      'Regular outdoor play, supervised swimming lessons, sports days, and environmental stewardship. [CONFIRM]',
  },
  {
    id: 'christian-principles',
    title: 'Rooted in Christian principles',
    summary:
      'Everything we teach rests on Christian faith—helping children grow in reverence for God, service to others, and moral steadiness so they positively impact their generations.',
    inPractice:
      'Morning assemblies, scripture-anchored character guidance, and partnership with Christian families.',
  },
];

const VALUE_DETAILS = [
  {
    title: CORE_VALUES[0].title,
    summary: CORE_VALUES[0].summary,
    dailyLook:
      'Children start the week in prayer and assembly, practise forgiveness and honesty during play, and see Christian care modelled by staff from gate arrival to pick-up.',
    parentOutcome:
      'Parents have peace of mind knowing academic ambition never overrides character, humility, and respect at home.',
  },
  {
    title: CORE_VALUES[1].title,
    summary: CORE_VALUES[1].summary,
    dailyLook:
      'Our Kandisi Road grounds keep classrooms tidy, well-lit, and calm—away from main-road noise, with clear routines around our pink courtyard block.',
    parentOutcome:
      'Even shy three-year-olds settle quickly, and older Primary and Junior High learners have quiet focus to read and think.',
  },
  {
    title: CORE_VALUES[2].title,
    summary: CORE_VALUES[2].summary,
    dailyLook:
      'Teachers plan structured lessons, check workbooks consistently, and bring science, agriculture, and computer studies alive with practical demonstrations.',
    parentOutcome:
      'You know early where your child is thriving and where extra encouragement helps—without guesswork.',
  },
];

export function ValuesPage() {
  usePageMeta(
    'Values & Mission | Visioners School Kandisi',
    'Explore the Christian values and mission of Visioners School Kandisi along Kandisi Road, Ongata Rongai: developing learners academically, socially, and physically.',
  );

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1 className="page-banner__title">
            Our mission and the three values shaping every school day.
          </h1>
          <p className="page-banner__lead">
            {SCHOOL_INFO.tagline} along Kandisi Road, Ongata Rongai—serving children from{' '}
            {SCHOOL_INFO.ageRange}.
          </p>
        </div>
      </section>

      {/* Detailed Mission Section */}
      <section id="mission" className="values-mission on-dark" aria-labelledby="mission-detail-heading">
        <div className="container">
          <div className="values-mission__top">
            <div>
              <h2 id="mission-detail-heading" className="values-mission__heading">
                Our mission in full
              </h2>
              <blockquote className="values-mission__quote">
                &ldquo;{SCHOOL_INFO.mission}&rdquo;
              </blockquote>
            </div>

            <div className="values-mission__aside">
              <p>
                A mission statement only matters when a parent can see it inside a Tuesday morning
                classroom. Across Playgroup, Primary, and Junior High, our mission guides four
                practical commitments:
              </p>
              <div className="values-mission__actions">
                <AppLink to="/inquire?visit=1" className="btn btn--primary">
                  Book a school visit
                </AppLink>
                <AppLink to="/academics" className="btn btn--outline-light">
                  Explore academics
                </AppLink>
              </div>
            </div>
          </div>

          <div className="values-mission__pillars">
            {MISSION_PILLARS.map((pillar) => (
              <article key={pillar.id} className="values-pillar">
                <h3 className="values-pillar__title">{pillar.title}</h3>
                <p className="values-pillar__summary">{pillar.summary}</p>
                <p className="values-pillar__practice">
                  <strong>What parents notice:</strong> {pillar.inPractice}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Three Core Values in Practice */}
      <section id="values" className="page-section" aria-labelledby="values-detail-heading">
        <div className="container">
          <div className="values-header page-grid-2">
            <div>
              <h2 id="values-detail-heading" className="section-heading">
                Our three core values
              </h2>
              <p className="values-header__lead">
                Christian Values, Serene Environment, and Good Instruction work together—never one
                at the expense of the others.
              </p>
            </div>
            <figure className="values-header__media">
              <img
                src={HERO_MEDIA.christianValues.src}
                alt={HERO_MEDIA.christianValues.alt}
                width={HERO_MEDIA.christianValues.width}
                height={HERO_MEDIA.christianValues.height}
                loading="lazy"
              />
            </figure>
          </div>

          <div className="values-list">
            {VALUE_DETAILS.map((val) => (
              <article key={val.title} className="values-row">
                <div>
                  <h3 className="values-row__title">{val.title}</h3>
                  <p className="values-row__summary">{val.summary}</p>
                </div>

                <div className="values-row__details">
                  <div>
                    <h4>In daily school life</h4>
                    <p>{val.dailyLook}</p>
                  </div>
                  <div>
                    <h4>Why it matters for your child</h4>
                    <p>{val.parentOutcome}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
