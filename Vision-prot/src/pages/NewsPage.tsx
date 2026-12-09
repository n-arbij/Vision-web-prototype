import { useState } from 'react';
import { AppLink } from '../components/AppLink';
import { ClosingCta } from '../components/ClosingCta';
import { NewsSidebar } from '../components/NewsSidebar';
import { PhotoPageBanner } from '../components/PhotoPageBanner';
import { HERO_MEDIA } from '../data/media';
import { NEWS_ITEMS, type NewsItem } from '../data/school';
import { usePageMeta } from '../router/useRouter';
import './NewsPage.css';

const CATEGORIES: Array<'All' | NewsItem['category']> = [
  'All',
  'Sports',
  'Admissions',
  'Academics',
  'School Life',
];

export function NewsPage() {
  usePageMeta(
    'News & Term Notices | Visioners School Kandisi',
    'Read sports highlights, term notices, admissions updates, and school news from Visioners School Kandisi in Ongata Rongai.',
  );

  const [selectedCategory, setSelectedCategory] = useState<'All' | NewsItem['category']>('All');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const filtered =
    selectedCategory === 'All'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((item) => item.category === selectedCategory);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <PhotoPageBanner
        title="News"
        lead="Updates from classrooms, sports fields, cultural days, and admissions along Kandisi Road."
        media={HERO_MEDIA.goodInstruction}
      />

      <section className="page-section">
        <div className="container news-layout">
          <div className="news-main">
            <div className="news-filters" role="group" aria-label="Filter news by topic">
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
              <div className="news-feed">
                {filtered.map((item) => {
                  const isExpanded = Boolean(expandedIds[item.id]);
                  return (
                    <article key={item.id} id={item.id} className="news-article">
                      {item.image && (
                        <figure className="news-article__media">
                          <img
                            src={item.image.src}
                            alt={item.image.alt}
                            width={item.image.width}
                            height={item.image.height}
                            loading="lazy"
                            decoding="async"
                          />
                        </figure>
                      )}

                      <div className="news-article__meta">
                        <span className="news-article__category">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.date}</span>
                      </div>

                      <h2 className="news-article__title">{item.title}</h2>
                      <p className="news-article__summary">
                        {item.summary}
                        {item.needsConfirmation && <span className="confirm-tag">[CONFIRM]</span>}
                      </p>

                      {isExpanded && (
                        <p className="news-article__detail">{item.detail}</p>
                      )}

                      <button
                        type="button"
                        className="news-article__toggle"
                        aria-expanded={isExpanded}
                        onClick={() => toggleExpand(item.id)}
                      >
                        {isExpanded ? 'Show less' : 'Read full update'}
                      </button>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="news-empty">
                <h2>No articles in this category yet</h2>
                <p>
                  View all school notices or contact our office directly for the latest term dates.
                </p>
                <div className="news-empty__actions">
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

          <NewsSidebar
            onSelectPost={(id) => {
              setSelectedCategory('All');
              setExpandedIds((prev) => ({ ...prev, [id]: true }));
            }}
          />
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
