import { useState } from 'react';
import { siteConfig } from '../../config';
import {
  ArrowUpRightIcon,
  Container,
  LotusOrnamentIcon,
  MapPinIcon,
  PhoneIcon,
} from '../common';
import './LocationSection.css';

export function LocationSection() {
  const { location, contact } = siteConfig;
  const [isMapActive, setIsMapActive] = useState(false);

  return (
    <section
      id="location"
      className="location-section"
      aria-labelledby="location-title"
    >
      <Container className="location-container">
        <div className="section-header-centered">
          <p className="section-eyebrow">Location</p>
          <h2 id="location-title" className="section-title">
            Visit Our Store
          </h2>
          <div className="ornament-divider" aria-hidden="true">
            <LotusOrnamentIcon width={28} height={18} />
          </div>
        </div>

        <div className="location-grid">
          <div
            className={
              isMapActive
                ? 'location-map-card is-interactive'
                : 'location-map-card'
            }
            onClick={() => setIsMapActive(true)}
            onMouseLeave={() => setIsMapActive(false)}
          >
            <iframe
              src={location.mapEmbedUrl}
              title={`Map location of ${location.name}`}
              className="location-map-card__frame"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="location-card">
            <div className="location-card__eyebrow-row">
              <span className="location-card__icon">
                <MapPinIcon width={19} height={19} />
              </span>
              <span className="location-card__label">Store Address</span>
            </div>

            <h3 className="location-card__name">{location.name}</h3>
            <div className="location-card__rule" aria-hidden="true" />

            <address className="location-card__address">
              {location.lines.map((line) => (
                <span key={line} className="location-card__line">
                  {line}
                </span>
              ))}
            </address>

            <div className="location-card__actions">
              <a
                href={location.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="location-card__cta"
              >
                <span>Get Directions</span>
                <ArrowUpRightIcon width={16} height={16} />
              </a>

              <a href={contact.phone.href} className="location-card__phone">
                <PhoneIcon width={15} height={15} />
                <span>{contact.phone.display}</span>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
