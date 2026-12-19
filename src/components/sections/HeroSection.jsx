import { siteConfig } from '../../config';
import { Container, LotusOrnamentIcon } from '../common';
import './HeroSection.css';

/**
 * Heritage-inspired editorial hero section.
 * Backdrop and content are driven entirely from `src/config/site.js`.
 */
export function HeroSection() {
  const { brand, hero } = siteConfig;
  const hasMedia = Boolean(hero.media?.src);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      {hasMedia && (
        <div className="hero__media" aria-hidden="true">
          <img
            src={hero.media.src}
            alt={hero.media.alt}
            className="hero__media-image"
            decoding="async"
            fetchPriority="high"
          />
          <div className="hero__media-scrim" />
        </div>
      )}

      <Container className="hero__container">
        <div className="hero__content">
          <div className="ornament-divider hero__ornament" aria-hidden="true">
            <LotusOrnamentIcon width={36} height={22} />
          </div>

          <p className="hero__eyebrow">{brand.locationSummary}</p>

          <h1 id="hero-title" className="hero__title">
            {brand.titleLineOne}
            <span className="hero__title-accent">{brand.titleLineTwo}</span>
          </h1>

          <div className="ornament-divider hero__divider" aria-hidden="true">
            <LotusOrnamentIcon width={28} height={18} />
          </div>

          <ul className="hero__highlights" aria-label="Store highlights">
            {brand.highlights.map((item) => (
              <li key={item} className="hero__highlight-item">
                {item}
              </li>
            ))}
          </ul>

          <div className="hero__actions">
            <a href="#collections" className="hero__cta">
              Shop Now
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
