import { useEffect, useRef, useState } from 'react';
import { ClosingCta } from '../components/ClosingCta';
import { IconChevronLeft, IconChevronRight, IconClose } from '../components/Icons';
import { NewsSidebar } from '../components/NewsSidebar';
import { PhotoPageBanner } from '../components/PhotoPageBanner';
import {
  GALLERY_ITEMS,
  HERO_MEDIA,
  type GalleryCategory,
  type GalleryItem,
} from '../data/media';
import { usePageMeta } from '../router/useRouter';
import './GalleryPage.css';

const GALLERY_CATEGORIES: Array<'All' | GalleryCategory> = [
  'All',
  'School Grounds',
  'Learning',
  'Celebrations & Culture',
  'Sports & Clubs',
];

export function GalleryPage() {
  usePageMeta(
    'School Photo Gallery | Visioners School Kandisi',
    'Browse photographs from Visioners School Kandisi: graduation ceremonies, classrooms, cultural days, sports, and our Kandisi Road school grounds.',
  );

  const [category, setCategory] = useState<'All' | GalleryCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const visibleItems: GalleryItem[] =
    category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  const activePhoto = activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    const returnEl = triggerRef.current;
    document.body.style.overflow = 'hidden';

    const t = window.setTimeout(() => closeBtnRef.current?.focus(), 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setActiveIndex((idx) => (idx === null ? null : (idx + 1) % visibleItems.length));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setActiveIndex((idx) =>
          idx === null ? null : (idx - 1 + visibleItems.length) % visibleItems.length,
        );
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      returnEl?.focus();
    };
  }, [activeIndex, visibleItems.length]);

  return (
    <>
      <PhotoPageBanner
        title="Gallery"
        lead="Moments from classrooms, navy graduation gowns, cultural celebrations, and everyday play."
        media={HERO_MEDIA.goodInstruction}
      />

      <section className="page-section">
        <div className="container gallery-layout">
          <div>
            <div className="gallery-filters" role="group" aria-label="Filter gallery photos">
              {GALLERY_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    className={active ? 'btn btn--primary' : 'btn btn--outline-dark'}
                    aria-pressed={active}
                    onClick={() => {
                      setCategory(cat);
                      setActiveIndex(null);
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="gallery-grid">
              {visibleItems.map((photo, index) => (
                <figure key={photo.id} className="gallery-card">
                  <button
                    type="button"
                    className="gallery-card__trigger"
                    aria-label={`View larger photograph: ${photo.title}`}
                    onClick={(e) => {
                      triggerRef.current = e.currentTarget;
                      setActiveIndex(index);
                    }}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                      className="gallery-card__img"
                    />
                  </button>
                  <figcaption className="gallery-card__caption">
                    <span className="gallery-card__cat">{photo.category}</span>
                    <span className="gallery-card__title">{photo.title}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <NewsSidebar />
        </div>
      </section>

      {activePhoto && (
        <div
          className="gallery-lightbox on-dark"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <div className="gallery-lightbox__backdrop" onClick={() => setActiveIndex(null)} />
          <div className="gallery-lightbox__dialog">
            <div className="gallery-lightbox__bar">
              <p className="gallery-lightbox__counter">
                {(activeIndex ?? 0) + 1} / {visibleItems.length} · {activePhoto.category}
              </p>
              <button
                ref={closeBtnRef}
                type="button"
                className="gallery-lightbox__btn"
                aria-label="Close photo preview"
                onClick={() => setActiveIndex(null)}
              >
                <IconClose size={22} />
              </button>
            </div>

            <div className="gallery-lightbox__stage">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                width={activePhoto.width}
                height={activePhoto.height}
                className="gallery-lightbox__img"
              />
            </div>

            <div className="gallery-lightbox__footer">
              <div>
                <h2 className="gallery-lightbox__title">{activePhoto.title}</h2>
                <p className="gallery-lightbox__desc">{activePhoto.alt}</p>
              </div>
              <div className="gallery-lightbox__nav">
                <button
                  type="button"
                  className="gallery-lightbox__btn"
                  aria-label="Previous photograph"
                  onClick={() =>
                    setActiveIndex((idx) =>
                      idx === null
                        ? null
                        : (idx - 1 + visibleItems.length) % visibleItems.length,
                    )
                  }
                >
                  <IconChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="gallery-lightbox__btn"
                  aria-label="Next photograph"
                  onClick={() =>
                    setActiveIndex((idx) =>
                      idx === null ? null : (idx + 1) % visibleItems.length,
                    )
                  }
                >
                  <IconChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ClosingCta />
    </>
  );
}
