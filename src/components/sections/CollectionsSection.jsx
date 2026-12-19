import { siteConfig } from '../../config';
import { Container, LotusOrnamentIcon } from '../common';
import './CollectionsSection.css';

/**
 * Category showcase section (Men's Wear, Women's Wear, Kids' Wear).
 * Arched-top, straight-bottom metallic gold-framed portrait cards.
 */
export function CollectionsSection() {
  const { collections } = siteConfig;

  return (
    <section
      id="collections"
      className="collections-section"
      aria-labelledby="collections-title"
    >
      <Container className="collections-container">
        <div className="section-header-centered">
          <p className="section-eyebrow">Collections</p>
          <h2 id="collections-title" className="section-title">
            Explore Our Collections
          </h2>
          <div className="ornament-divider" aria-hidden="true">
            <LotusOrnamentIcon width={28} height={18} />
          </div>
        </div>

        <div className="collections-grid">
          {collections.map((item, index) => (
            <article key={item.id} className="collection-card">
              <div className="collection-card__inner">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="collection-card__image"
                  loading="lazy"
                  decoding="async"
                />
                <div className="collection-card__scrim" aria-hidden="true" />
                <div className="collection-card__frame" aria-hidden="true" />

                <div className="collection-card__content">
                  <span className="collection-card__index" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3 className="collection-card__title">{item.title}</h3>
                  <span className="collection-card__rule" aria-hidden="true" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
