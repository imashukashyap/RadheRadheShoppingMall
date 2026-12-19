import { siteConfig } from '../../config';
import './BrandLogo.css';

/**
 * Reusable brand logo component.
 * Displays the official Radhe Radhe Shopping Mall logo framed in a deep
 * espresso plaque on light headers, and floating cleanly on dark surfaces.
 */
export function BrandLogo({
  variant = 'default',
  href = '#home',
  showName = true,
  showSubtitle = false,
}) {
  const { brand, logo } = siteConfig;
  const isLight = variant === 'light';
  const imageSrc = isLight ? logo.lightSrc || logo.src : logo.src;

  const content = (
    <>
      {imageSrc ? (
        <span className="brand-logo__badge">
          <img src={imageSrc} alt={logo.alt} className="brand-logo__image" />
        </span>
      ) : (
        <span className="brand-logo__mark" aria-hidden="true">
          {brand.monogram}
        </span>
      )}
      {showName && (
        <span className="brand-logo__text">
          <span className="brand-logo__name">{brand.name}</span>
          {showSubtitle && (
            <span className="brand-logo__sub">{brand.locationSummary}</span>
          )}
        </span>
      )}
    </>
  );

  const className = isLight ? 'brand-logo brand-logo--light' : 'brand-logo';

  if (href) {
    return (
      <a href={href} className={className} aria-label={`${brand.name} — Home`}>
        {content}
      </a>
    );
  }

  return <div className={className}>{content}</div>;
}
