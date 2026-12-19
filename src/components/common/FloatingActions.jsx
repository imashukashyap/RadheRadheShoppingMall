import { useEffect, useState } from 'react';
import { siteConfig } from '../../config';
import { ArrowUpIcon, WhatsAppIcon } from './Icons';
import './FloatingActions.css';

/**
 * Floating bottom-right action stack:
 *  1. Tap to top (shown after scrolling down)
 *  2. WhatsApp quick chat button
 */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const { whatsapp } = siteConfig.contact;

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const next = window.scrollY > 200;
        setShowTop((prev) => (prev === next ? prev : next));
        ticking = false;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="floating-actions" aria-label="Quick actions">
      <button
        type="button"
        onClick={scrollToTop}
        className={
          showTop
            ? 'floating-actions__btn floating-actions__btn--top is-visible'
            : 'floating-actions__btn floating-actions__btn--top'
        }
        aria-label="Back to top"
        title="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUpIcon width={20} height={20} />
      </button>

      <a
        href={whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-actions__btn floating-actions__btn--whatsapp"
        aria-label={`Chat with ${siteConfig.brand.name} on WhatsApp (${whatsapp.display})`}
        title="Chat on WhatsApp"
      >
        <WhatsAppIcon width={26} height={26} />
      </a>
    </div>
  );
}
