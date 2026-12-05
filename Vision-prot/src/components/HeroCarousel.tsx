import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import { HERO_SLIDES } from '../data/school';
import { AppLink } from './AppLink';
import { IconChevronLeft, IconChevronRight, IconPause, IconPlay } from './Icons';
import './HeroCarousel.css';

const AUTO_ADVANCE_MS = 6500;

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const touchStartX = useRef<number | null>(null);

  const totalSlides = HERO_SLIDES.length;

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex(((index % totalSlides) + totalSlides) % totalSlides);
    },
    [totalSlides],
  );

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides]);

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 42) return;
    if (deltaX < 0) goNext();
    else goPrev();
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      className="hero-carousel on-dark"
      aria-roledescription="carousel"
      aria-label="Visioners School Kandisi highlights"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          goNext();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goPrev();
        }
      }}
    >
      {/* Background slides */}
      <div className="hero-carousel__slides">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              className={`hero-carousel__slide ${isActive ? 'is-active' : ''}`}
              aria-hidden={!isActive}
            >
              <img
                src={slide.media.src}
                alt={slide.media.alt}
                width={slide.media.width}
                height={slide.media.height}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding={idx === 0 ? 'sync' : 'async'}
                className="hero-carousel__img"
              />
            </div>
          );
        })}
        <div className="hero-carousel__scrim" aria-hidden="true" />
      </div>

      {/* Foreground content */}
      <div className="container hero-carousel__foreground">
        {/* Left-rail numbered sequence (1 2 3 4) */}
        <div className="hero-carousel__rail" role="tablist" aria-label="Choose a hero slide">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Slide ${slide.number}: ${slide.valueName}`}
                className={`hero-carousel__num ${isActive ? 'is-active' : ''}`}
                onClick={() => goTo(idx)}
              >
                {slide.number}
              </button>
            );
          })}
        </div>

        {/* Slide copy */}
        <div className="hero-carousel__copy" aria-live={isPaused ? 'polite' : 'off'}>
          <p className="hero-carousel__value">{currentSlide.valueName}</p>
          <h1 className="hero-carousel__headline">{currentSlide.headline}</h1>
          <p className="hero-carousel__desc">{currentSlide.supportingCopy}</p>

          <div className="hero-carousel__actions">
            <AppLink to={currentSlide.ctaHref} className="btn btn--primary">
              {currentSlide.ctaLabel}
            </AppLink>

            <div className="hero-carousel__controls" aria-label="Carousel playback controls">
              <button
                type="button"
                className="hero-carousel__ctrl-btn"
                aria-label={isPaused ? 'Play slide auto-advance' : 'Pause slide auto-advance'}
                aria-pressed={isPaused}
                onClick={() => setIsPaused((p) => !p)}
              >
                {isPaused ? <IconPlay /> : <IconPause />}
                <span className="visually-hidden">
                  {isPaused ? 'Play' : 'Pause'}
                </span>
              </button>

              <button
                type="button"
                className="hero-carousel__ctrl-btn"
                aria-label="Previous slide"
                onClick={goPrev}
              >
                <IconChevronLeft size={16} />
              </button>

              <button
                type="button"
                className="hero-carousel__ctrl-btn"
                aria-label="Next slide"
                onClick={goNext}
              >
                <IconChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
