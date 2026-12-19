import {
  CollectionsSection,
  ContactSection,
  HeroSection,
  LocationSection,
  TrendingStylesSection,
} from '../components/sections';

/**
 * Landing page section order:
 * Hero -> Explore Our Collections -> Trending Styles -> Location -> Contact
 */
export function HomePage() {
  return (
    <>
      <HeroSection />
      <CollectionsSection />
      <TrendingStylesSection />
      <LocationSection />
      <ContactSection />
    </>
  );
}
