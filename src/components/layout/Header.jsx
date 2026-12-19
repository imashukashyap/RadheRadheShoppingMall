import { useEffect, useState } from 'react';
import { siteConfig } from '../../config';
import {
  BrandLogo,
  CloseIcon,
  Container,
  InstagramIcon,
  MailIcon,
  MenuIcon,
  PhoneIcon,
  SearchIcon,
} from '../common';
import { SearchOverlay } from './SearchOverlay';
import './Header.css';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { brand, contact, navigation } = siteConfig;

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const next = window.scrollY > 12;
        setIsScrolled((prev) => (prev === next ? prev : next));
        ticking = false;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);
  const closeSearch = () => setIsSearchOpen(false);

  const toggleSearch = () => {
    setIsMenuOpen(false);
    setIsSearchOpen((prev) => !prev);
  };

  const toggleMenu = () => {
    setIsSearchOpen(false);
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <>
      <div className="header-topbar" aria-label="Store contact bar">
        <Container className="header-topbar__inner">
          <a
            href={contact.email.href}
            className="header-topbar__link header-topbar__email"
          >
            <MailIcon width={13} height={13} />
            <span>{contact.email.display}</span>
          </a>

          <span className="header-topbar__center">{brand.locationSummary}</span>

          <div className="header-topbar__right">
            <a href={contact.phone.href} className="header-topbar__link">
              <PhoneIcon width={13} height={13} />
              <span>{contact.phone.display}</span>
            </a>
            <span className="header-topbar__sep" aria-hidden="true">
              |
            </span>
            <a
              href={contact.instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="header-topbar__link header-topbar__social"
              aria-label={`Follow ${brand.name} on Instagram`}
            >
              <InstagramIcon width={13} height={13} />
              <span>{contact.instagram.label}</span>
            </a>
          </div>
        </Container>
      </div>

      <header
        className={isScrolled ? 'site-header site-header--scrolled' : 'site-header'}
      >
        <Container className="site-header__inner">
          <BrandLogo showSubtitle />

          <div className="site-header__actions">
            <nav className="site-nav" aria-label="Primary navigation">
              <ul className="site-nav__list">
                {navigation.map((item) => (
                  <li key={item.id}>
                    <a href={item.href} className="site-nav__link">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              className={
                isSearchOpen
                  ? 'site-header__search is-active'
                  : 'site-header__search'
              }
              aria-expanded={isSearchOpen}
              aria-controls="site-search-panel"
              aria-label={isSearchOpen ? 'Close search' : 'Open search'}
              title="Search"
              onClick={toggleSearch}
            >
              {isSearchOpen ? (
                <CloseIcon width={19} height={19} />
              ) : (
                <SearchIcon width={19} height={19} />
              )}
            </button>

            <button
              type="button"
              className="site-header__toggle"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={toggleMenu}
            >
              {isMenuOpen ? (
                <CloseIcon width={22} height={22} />
              ) : (
                <MenuIcon width={22} height={22} />
              )}
            </button>
          </div>
        </Container>

        <SearchOverlay isOpen={isSearchOpen} onClose={closeSearch} />

        {isMenuOpen && (
          <nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
          >
            <ul className="mobile-nav__list">
              {navigation.map((item) => (
                <li key={item.id} className="mobile-nav__item">
                  <a
                    href={item.href}
                    className="mobile-nav__link"
                    onClick={closeMenu}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
