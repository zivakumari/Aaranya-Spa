import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';

const SCHEMA_SCRIPT_ID = 'aaranya-spa-jsonld';

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Updates per-page title, meta description, canonical URL, Open Graph tags,
 * and DaySpa / LocalBusiness JSON-LD using ONLY verified business information.
 */
export default function Seo({ title, description, path = '/', serviceName = null }) {
  useEffect(() => {
    const canonicalUrl = `${siteConfig.siteUrl}${path === '/' ? '' : path}` || siteConfig.siteUrl;
    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertLink('canonical', canonicalUrl);

    // Construct LocalBusiness/DaySpa schema strictly from verified details
    const address = {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.state,
      addressCountry: siteConfig.countryCode,
    };
    if (siteConfig.streetAddress) {
      address.streetAddress = siteConfig.streetAddress;
    }
    if (siteConfig.postalCode) {
      address.postalCode = siteConfig.postalCode;
    }

    const businessSchema = {
      '@context': 'https://schema.org',
      '@type': 'DaySpa',
      name: siteConfig.brandName,
      description:
        'A calm, nature-inspired wellness spa in Jaipur, Rajasthan offering massage therapies, aromatherapy, couple spa, and body spa treatments.',
      url: siteConfig.siteUrl,
      telephone: siteConfig.phoneRaw,
      email: siteConfig.email,
      address,
      areaServed: {
        '@type': 'City',
        name: siteConfig.city,
      },
    };

    if (siteConfig.openingHoursSchema && siteConfig.openingHoursSchema.length > 0) {
      businessSchema.openingHours = siteConfig.openingHoursSchema;
    }

    const payload = serviceName
      ? [
          businessSchema,
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: serviceName,
            provider: {
              '@type': 'DaySpa',
              name: siteConfig.brandName,
              telephone: siteConfig.phoneRaw,
            },
            areaServed: {
              '@type': 'City',
              name: siteConfig.city,
            },
            url: canonicalUrl,
          },
        ]
      : businessSchema;

    let script = document.getElementById(SCHEMA_SCRIPT_ID);
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = SCHEMA_SCRIPT_ID;
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(payload);
  }, [title, description, path, serviceName]);

  return null;
}
