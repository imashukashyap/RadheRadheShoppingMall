import { useCallback, useEffect, useRef, useState } from 'react';
import { siteConfig } from '../../config';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  Container,
  LotusOrnamentIcon,
  PhoneIcon,
  WhatsAppIcon,
} from '../common';
import './TrendingStylesSection.css';

function getCircularOffset(index, activeIndex, total) {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

/**
 * Interactive 5-card stacked coverflow carousel ("Trending Styles").
 * Supports arrows, side-card clicks, dots, keyboard navigation, touch swipe,
 * gentle auto-advance (paused on hover/focus/modal), and quick-view lightbox.
 */
export function TrendingStylesSection() {
  const { trendingStyles, contact, brand } = siteConfig;
  const total = trendingStyles.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState(null);
  const sectionRef = useRef(null);
  const touchStartX = useRef(null);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused || !isInView || selectedStyle) return undefined;
    const timer = window.setInterval(goNext, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, isInView, selectedStyle, goNext]);

  useEffect(() => {
    if (!selectedStyle) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') setSelectedStyle(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedStyle]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') goNext();
    if (event.key === 'ArrowLeft') goPrev();
  };

  return (
    <section
      ref={sectionRef}
      id="trending-styles"
      className="trending-section"
      aria-labelledby="trending-title"
    >
      <Container className="trending-container">
        <div className="section-header-centered">
          <p className="section-eyebrow">Featured</p>
          <h2 id="trending-title" className="section-title">
            Trending Styles
          </h2>
          <div className="ornament-divider" aria-hidden="true">
            <LotusOrnamentIcon width={28} height={18} />
          </div>
        </div>

        <div
          className="trending-carousel"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          aria-roledescription="carousel"
          aria-label="Trending styles showcase"
        >
          <button
            type="button"
            className="trending-arrow trending-arrow--prev"
            onClick={goPrev}
            aria-label="Previous style"
          >
            <ChevronLeftIcon width={22} height={22} />
          </button>

          <div
            className="trending-stage"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {trendingStyles.map((style, index) => {
              const offset = getCircularOffset(index, activeIndex, total);
              const isActive = offset === 0;

              return (
                <article
                  key={style.id}
                  className="trending-card"
                  data-offset={offset}
                  aria-hidden={Math.abs(offset) > 2}
                  onClick={() => {
                    if (!isActive) setActiveIndex(index);
                  }}
                >
                  <img
                    src={style.image}
                    alt={style.alt}
                    className="trending-card__image"
                    style={
                      style.objectPosition
                        ? { objectPosition: style.objectPosition }
                        : undefined
                    }
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                  />
                  <div className="trending-card__veil" aria-hidden="true" />
                  <div className="trending-card__scrim" aria-hidden="true" />

                  <div className="trending-card__overlay">
                    <h3 className="trending-card__title">{style.title}</h3>
                    <button
                      type="button"
                      className="trending-card__view-btn"
                      tabIndex={isActive ? 0 : -1}
                      onClick={(event) => {
                        event.stopPropagation();
                        setSelectedStyle(style);
                      }}
                    >
                      View
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="trending-arrow trending-arrow--next"
            onClick={goNext}
            aria-label="Next style"
          >
            <ChevronRightIcon width={22} height={22} />
          </button>
        </div>

        <div className="trending-dots" role="tablist" aria-label="Select style">
          {trendingStyles.map((style, index) => (
            <button
              key={style.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Show ${style.title}`}
              className={
                index === activeIndex
                  ? 'trending-dot is-active'
                  : 'trending-dot'
              }
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </Container>

      {selectedStyle && (
        <div
          className="style-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="style-modal-title"
          onClick={() => setSelectedStyle(null)}
        >
          <div
            className="style-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="style-modal__close"
              onClick={() => setSelectedStyle(null)}
              aria-label="Close style preview"
            >
              <CloseIcon width={18} height={18} />
            </button>

            <div className="style-modal__media">
              <img
                src={selectedStyle.image}
                alt={selectedStyle.alt}
                className="style-modal__image"
              />
            </div>

            <div className="style-modal__body">
              <span className="style-modal__category">
                {selectedStyle.category}
              </span>
              <h3 id="style-modal-title" className="style-modal__title">
                {selectedStyle.title}
              </h3>
              <div className="style-modal__rule" aria-hidden="true" />
              <p className="style-modal__note">
                Preview image shown for demonstration. Contact {brand.name} for
                in-store availability and current collection details.
              </p>

              <div className="style-modal__actions">
                <a
                  href={contact.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="style-modal__btn style-modal__btn--primary"
                >
                  <WhatsAppIcon width={18} height={18} />
                  <span>Enquire on WhatsApp</span>
                </a>
                <a
                  href={contact.phone.href}
                  className="style-modal__btn style-modal__btn--secondary"
                >
                  <PhoneIcon width={16} height={16} />
                  <span>Call {contact.phone.display}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
