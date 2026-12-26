import React from 'react';
import { siteConfig } from '../config/siteConfig';
import './BrandLogo.css';

/**
 * Single consistent Aaranya Spa logo used across the Header, Footer,
 * and dedicated brand moments. Combines a subtle arched Jaipur silhouette
 * with a botanical leaf emblem and restrained antique-gold vein accent.
 */
export default function BrandLogo({ variant = 'dark', size = 'md', showTagline = false }) {
  const isLight = variant === 'light';
  const strokePrimary = isLight ? '#f8f5ef' : '#182c1f';
  const strokeGold = isLight ? '#c4ad7e' : '#a5874f';

  return (
    <span className={`brand-logo brand-logo--${variant} brand-logo--${size}`}>
      <svg
        className="brand-logo__mark"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M11 40V23.5C11 15 18 9 24 6C30 9 37 15 37 23.5V40"
          stroke={strokePrimary}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M24 38.5C24 38.5 15.5 32.5 15.5 23.5C15.5 18.8 19.6 15.6 24 12.6C28.4 15.6 32.5 18.8 32.5 23.5C32.5 32.5 24 38.5 24 38.5Z"
          stroke={strokeGold}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M24 19V35.5"
          stroke={strokePrimary}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M24 25L19.8 22M24 25L28.2 22M24 30L19.4 27M24 30L28.6 27"
          stroke={strokeGold}
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <line
          x1="8.5"
          y1="40"
          x2="39.5"
          y2="40"
          stroke={strokePrimary}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>

      <span className="brand-logo__text">
        <span className="brand-logo__wordmark">{siteConfig.wordmark}</span>
        <span className="brand-logo__subtitle">{siteConfig.subtitle}</span>
        {showTagline && <span className="brand-logo__tagline">{siteConfig.tagline}</span>}
      </span>
    </span>
  );
}
