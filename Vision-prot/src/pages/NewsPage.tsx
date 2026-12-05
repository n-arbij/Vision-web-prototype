import { useState } from 'react';
import { AppLink } from '../components/AppLink';
import { ClosingCta } from '../components/ClosingCta';
import { NEWS_ITEMS, type NewsItem } from '../data/school';
import { usePageMeta } from '../router/useRouter';

const CATEGORIES: Array<'All' | NewsItem['category']> = [
  'All',
  'Admissions',
  'Academics',
  'Campus Life',
];

export function NewsPage() {
  usePageMeta(
    'School News & Updates | Visioners School Kandisi',
    'Read term notices, admissions updates, and campus highlights from Visioners School Kandisi in Ongata Rongai.',
  );

  const [selectedCategory, setSelectedCategory] = useState<'All' | NewsItem['category']>('All');

  const filtered =
    selectedCategory === 'All'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1 className="page-banner__title">School news and term notices.</h1>
          <p className="page-banner__lead">
            Updates from classrooms, cultural days, and admissions along Kandisi Road.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div
            role="group"
            aria-label="Filter news by topic"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 'var(--space-2)',
              marginBottom: 'var(--space-6)',
            }}
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={active ? 'btn btn--primary' : 'btn btn--outline-dark'}
                  aria-pressed={active}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {filtered.length > 0 ? (
            <div className="stage-list">
              {filtered.map((item) => (
                <article key={item.id} className="stage-row">
                  <div>
                    <p
                      style={{
                        fontSize: 'var(--text-sm)',
                        fontWeight: 600,
                        color: 'var(--color-brand-blue)',
                      }}
                    >
                      {item.category}
                    </p>
                    <p className="stage-row__meta">{item.date}</p>
                  </div>
                  <div>
                    <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)' }}>
                      {item.title}
                    </h2>
                    <p style={{ color: 'var(--color-text-muted)' }}>
                      {item.summary}
                      {item.needsConfirmation && <span className="confirm-tag">[CONFIRM]</span>}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div
              style={{
                background: 'var(--color-mist-surface)',
                border: '1px solid var(--color-rule-hairline)',
                padding: 'var(--space-6)',
              }}
            >
              <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)' }}>
                No articles in this category yet
              </h2>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-4)' }}>
                View all school notices or contact our office directly for the latest term dates.
              </p>
              <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn--outline-dark"
                  onClick={() => setSelectedCategory('All')}
                >
                  Show all notices
                </button>
                <AppLink to="/inquire" className="btn btn--primary">
                  Send enquiry
                </AppLink>
              </div>
            </div>
          )}
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
