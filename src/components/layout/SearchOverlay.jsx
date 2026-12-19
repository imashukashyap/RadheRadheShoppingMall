import { useEffect, useMemo, useRef, useState } from 'react';
import { siteConfig } from '../../config';
import { CloseIcon, Container, SearchIcon } from '../common';
import './SearchOverlay.css';

/**
 * Header search overlay panel.
 * Currently searches verified store sections and contact details from `siteConfig`.
 * Future product catalog search results can be plugged into `searchEntries` or an API call.
 */
export function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const searchEntries = useMemo(() => {
    const { brand, location, contact } = siteConfig;
    return [
      {
        id: 'home',
        title: brand.name,
        meta: `${brand.descriptor} · ${brand.locationSummary}`,
        category: 'Home',
        href: '#home',
        external: false,
        keywords: 'home mall store shop family apparel readymade garments wholesale retail radhe radhe',
      },
      {
        id: 'collections',
        title: 'Explore Our Collections',
        meta: "Men's Wear · Women's Wear · Kids' Wear",
        category: 'Collections',
        href: '#collections',
        external: false,
        keywords: "collections category men mens women womens kids kid wear apparel clothes clothing",
      },
      {
        id: 'trending-styles',
        title: 'Trending Styles',
        meta: 'Featured looks & ethnic wear showcase',
        category: 'Featured',
        href: '#trending-styles',
        external: false,
        keywords: 'trending styles saree kurta jacket lehenga ethnic featured looks',
      },
      {
        id: 'location',
        title: 'Store Location',
        meta: location.concise,
        category: 'Address',
        href: '#location',
        external: false,
        keywords: 'location address store complex khushkibagh purnea bihar 854305 om shiv shakti floor visit',
      },
      {
        id: 'phone',
        title: 'Phone',
        meta: contact.phone.display,
        category: 'Contact',
        href: contact.phone.href,
        external: false,
        keywords: 'phone call number contact mobile telephone 94716 55936',
      },
      {
        id: 'email',
        title: 'Email',
        meta: contact.email.display,
        category: 'Contact',
        href: contact.email.href,
        external: false,
        keywords: 'email mail contact address radheradhefashion gmail',
      },
      {
        id: 'instagram',
        title: 'Instagram',
        meta: contact.instagram.display,
        category: 'Social',
        href: contact.instagram.href,
        external: true,
        keywords: 'instagram social follow page radheradheshopping_mall',
      },
      {
        id: 'whatsapp',
        title: 'WhatsApp',
        meta: contact.whatsapp.display,
        category: 'Chat',
        href: contact.whatsapp.href,
        external: true,
        keywords: 'whatsapp chat message contact number 94716 55936',
      },
    ];
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return undefined;
    }

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? searchEntries.filter(
        (entry) =>
          entry.title.toLowerCase().includes(trimmed) ||
          entry.meta.toLowerCase().includes(trimmed) ||
          entry.category.toLowerCase().includes(trimmed) ||
          entry.keywords.includes(trimmed)
      )
    : searchEntries.slice(0, 4);

  return (
    <div
      id="site-search-panel"
      className="search-overlay"
      role="dialog"
      aria-label="Search store information"
    >
      <Container>
        <form
          className="search-overlay__form"
          role="search"
          onSubmit={(event) => event.preventDefault()}
        >
          <span className="search-overlay__icon">
            <SearchIcon width={19} height={19} />
          </span>
          <label htmlFor="site-search-input" className="sr-only">
            Search store details, location, or contact information
          </label>
          <input
            ref={inputRef}
            id="site-search-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search location, phone, email, Instagram, WhatsApp..."
            className="search-overlay__input"
            autoComplete="off"
          />
          <button
            type="button"
            className="search-overlay__close"
            onClick={onClose}
            aria-label="Close search"
          >
            <CloseIcon width={20} height={20} />
          </button>
        </form>

        {matches.length > 0 ? (
          <ul className="search-overlay__results" aria-label="Search results">
            {matches.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="search-overlay__result"
                  onClick={onClose}
                  {...(item.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  <div className="search-overlay__result-text">
                    <span className="search-overlay__result-title">
                      {item.title}
                    </span>
                    <span className="search-overlay__result-meta">
                      {item.meta}
                    </span>
                  </div>
                  <span className="search-overlay__result-badge">
                    {item.category}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="search-overlay__empty">
            No matching results for &ldquo;{query.trim()}&rdquo;.
          </p>
        )}
      </Container>
    </div>
  );
}
