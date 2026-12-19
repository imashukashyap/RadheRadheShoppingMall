import { siteConfig } from '../../config';
import {
  BrandLogo,
  Container,
  HeritageLeafIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
} from '../common';
import './Footer.css';

export function Footer() {
  const { brand, location, contact, footer } = siteConfig;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <BrandLogo variant="light" />
            <p className="site-footer__descriptor">{brand.descriptor}</p>
          </div>

          <div>
            <h2 className="site-footer__heading">Store Location</h2>
            <address className="site-footer__text">{location.concise}</address>
          </div>

          <div>
            <h2 className="site-footer__heading">Contact</h2>
            <div className="site-footer__links">
              <a href={contact.phone.href} className="site-footer__link">
                {contact.phone.display}
              </a>
              <a href={contact.email.href} className="site-footer__link">
                {contact.email.display}
              </a>
              <a
                href={contact.instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__link site-footer__link--social"
                aria-label={`Follow ${brand.name} on Instagram`}
              >
                <InstagramIcon width={15} height={15} />
                <span>{contact.instagram.display}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Heritage procession motif (left) + GET IN TOUCH (center) */}
        <div className="site-footer__heritage">
          <div className="site-footer__motif-wrap" aria-hidden="true">
            {footer?.processionImage && (
              <img
                src={footer.processionImage}
                alt=""
                className="site-footer__motif"
              />
            )}
          </div>

          <div className="site-footer__touch">
            <HeritageLeafIcon width={32} height={38} className="site-footer__leaf" />
            <div className="site-footer__touch-body">
              <h2 className="site-footer__touch-title">Get In Touch</h2>
              <div className="site-footer__social-row">
                <a
                  href={contact.phone.href}
                  className="site-footer__social-icon"
                  aria-label={`Call ${brand.name}`}
                  title={contact.phone.display}
                >
                  <PhoneIcon width={19} height={19} />
                </a>
                <a
                  href={contact.email.href}
                  className="site-footer__social-icon"
                  aria-label={`Email ${brand.name}`}
                  title={contact.email.display}
                >
                  <MailIcon width={19} height={19} />
                </a>
                <a
                  href={contact.instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__social-icon"
                  aria-label={`Follow ${brand.name} on Instagram`}
                  title={contact.instagram.display}
                >
                  <InstagramIcon width={19} height={19} />
                </a>
                <a
                  href={contact.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__social-icon"
                  aria-label={`Chat with ${brand.name} on WhatsApp`}
                  title={`WhatsApp: ${contact.whatsapp.display}`}
                >
                  <WhatsAppIcon width={19} height={19} />
                </a>
              </div>
            </div>
          </div>

          <div className="site-footer__spacer" aria-hidden="true" />
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            &copy; {currentYear} {brand.name}. All rights reserved.
          </p>
          <span className="site-footer__location-tag">
            {brand.locationSummary}
          </span>
        </div>
      </Container>
    </footer>
  );
}
