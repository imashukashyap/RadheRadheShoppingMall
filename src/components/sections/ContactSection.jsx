import { siteConfig } from '../../config';
import {
  ArrowUpRightIcon,
  Container,
  InstagramIcon,
  LotusOrnamentIcon,
  MailIcon,
  PhoneIcon,
} from '../common';
import './ContactSection.css';

export function ContactSection() {
  const { phone, email, instagram } = siteConfig.contact;

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <Container className="contact-container">
        <div className="section-header-centered">
          <p className="section-eyebrow">Contact</p>
          <h2 id="contact-title" className="section-title">
            Get in Touch
          </h2>
          <div className="ornament-divider" aria-hidden="true">
            <LotusOrnamentIcon width={28} height={18} />
          </div>
        </div>

        <div className="contact-grid">
          <a
            href={phone.href}
            className="contact-card"
            aria-label={`Call ${siteConfig.brand.name} at ${phone.display}`}
          >
            <div className="contact-card__main">
              <span className="contact-card__icon">
                <PhoneIcon width={20} height={20} />
              </span>
              <div className="contact-card__body">
                <span className="contact-card__label">{phone.label}</span>
                <span className="contact-card__value contact-card__value--phone">
                  {phone.display}
                </span>
                <span className="contact-card__action-text">Tap to Call</span>
              </div>
            </div>
            <span className="contact-card__arrow" aria-hidden="true">
              <ArrowUpRightIcon width={22} height={22} />
            </span>
          </a>

          <a
            href={email.href}
            className="contact-card"
            aria-label={`Email ${siteConfig.brand.name} at ${email.display}`}
          >
            <div className="contact-card__main">
              <span className="contact-card__icon">
                <MailIcon width={20} height={20} />
              </span>
              <div className="contact-card__body">
                <span className="contact-card__label">{email.label}</span>
                <span className="contact-card__value">{email.display}</span>
                <span className="contact-card__action-text">Send Email</span>
              </div>
            </div>
            <span className="contact-card__arrow" aria-hidden="true">
              <ArrowUpRightIcon width={22} height={22} />
            </span>
          </a>

          <a
            href={instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
            aria-label={`Follow ${siteConfig.brand.name} on Instagram (${instagram.display})`}
          >
            <div className="contact-card__main">
              <span className="contact-card__icon">
                <InstagramIcon width={20} height={20} />
              </span>
              <div className="contact-card__body">
                <span className="contact-card__label">{instagram.label}</span>
                <span className="contact-card__value">{instagram.display}</span>
                <span className="contact-card__action-text">
                  Follow on Instagram
                </span>
              </div>
            </div>
            <span className="contact-card__arrow" aria-hidden="true">
              <ArrowUpRightIcon width={22} height={22} />
            </span>
          </a>
        </div>
      </Container>
    </section>
  );
}
