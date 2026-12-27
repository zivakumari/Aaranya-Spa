import React from 'react';
import { siteConfig } from '../config/siteConfig';
import logoDark from '../assets/images/aaranya-logo-dark.png';
import logoLight from '../assets/images/aaranya-logo-light.png';
import emblemDark from '../assets/images/aaranya-emblem-dark.png';
import emblemLight from '../assets/images/aaranya-emblem-light.png';
import wordmarkDark from '../assets/images/aaranya-wordmark-dark.png';
import wordmarkLight from '../assets/images/aaranya-wordmark-light.png';
import './BrandLogo.css';

/**
 * Single reusable Aaranya Spa logo component powered directly by the
 * original brand logo assets (transparent PNGs preserving exact artwork,
 * proportions, and colors).
 *
 * - layout="horizontal": emblem + original wordmark lockup (used in Header)
 * - layout="stacked": full stacked original logo (used in Footer & brand moments)
 */
export default function BrandLogo({
  variant = 'dark',
  layout = 'horizontal',
  size = 'md',
  showTagline = false,
}) {
  const isLight = variant === 'light';
  const fullSrc = isLight ? logoLight : logoDark;
  const emblemSrc = isLight ? emblemLight : emblemDark;
  const wordmarkSrc = isLight ? wordmarkLight : wordmarkDark;

  if (layout === 'stacked') {
    return (
      <span
        className={`brand-logo brand-logo--stacked brand-logo--${variant} brand-logo--${size}`}
      >
        <img
          src={fullSrc}
          alt={`${siteConfig.brandName} – Jaipur`}
          className="brand-logo__full"
          width="440"
          height="472"
          decoding="async"
        />
        {showTagline && (
          <span className="brand-logo__tagline">{siteConfig.tagline}</span>
        )}
      </span>
    );
  }

  return (
    <span
      className={`brand-logo brand-logo--horizontal brand-logo--${variant} brand-logo--${size}`}
    >
      <img
        src={emblemSrc}
        alt=""
        aria-hidden="true"
        className="brand-logo__emblem"
        width="192"
        height="192"
        decoding="async"
      />
      <img
        src={wordmarkSrc}
        alt={`${siteConfig.brandName} – Jaipur`}
        className="brand-logo__wordmark"
        width="420"
        height="152"
        decoding="async"
      />
    </span>
  );
}
