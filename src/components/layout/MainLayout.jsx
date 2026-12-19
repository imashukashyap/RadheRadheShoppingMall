import { FloatingActions } from '../common';
import { Footer } from './Footer';
import { Header } from './Header';

/**
 * Primary page shell.
 * Designed to accommodate future shared UI such as cart drawer, search overlay,
 * or announcement banner without restructuring individual pages.
 */
export function MainLayout({ children }) {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
      <FloatingActions />
    </>
  );
}
