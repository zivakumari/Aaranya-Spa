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

function removeLink(rel) {
  const el = document.head.querySelector(`link[rel="${rel}"]`);
  if (el) el.remove();
}

/**
 * Updates per-page title, meta description, canonical URL, Open Graph tags,
 * robots directives, and DaySpa / LocalBusiness JSON-LD strictly from verified details.
 */
export default function Seo({
  title,
  description,
  path = '/',
  serviceName = null,
  noindex = false,
}) {
  useEffect(() => {
    const canonicalUrl = `${siteConfig.siteUrl}${path === '/' ? '' : path}` || siteConfig.siteUrl;
    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    if (noindex) {
      removeLink('canonical');
    } else {
      upsertMeta('property', 'og:url', canonicalUrl);
      upsertLink('canonical', canonicalUrl);
    }

    const address = {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.streetAddress,
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.state,
      postalCode: siteConfig.postalCode,
      addressCountry: siteConfig.countryCode,
    };

    const businessSchema = {
      '@context': 'https://schema.org',
      '@type': 'DaySpa',
      name: siteConfig.brandName,
      description:
        'A serene wellness spa in Nemi Nagar, Vaishali Nagar, Jaipur near Gandhi Path Rd offering Swedish massage, deep tissue massage, aromatherapy, couple spa, relaxation massage, and body spa treatments.',
      url: siteConfig.siteUrl,
      image: `${siteConfig.siteUrl}/images/og-cover.jpg`,
      telephone: siteConfig.phoneRaw,
      email: siteConfig.email,
      address,
      hasMap: siteConfig.googleMapsUrl,
      areaServed: [
        {
          '@type': 'Place',
          name: `${siteConfig.subLocality}, ${siteConfig.neighborhood}, ${siteConfig.city}`,
        },
        {
          '@type': 'Place',
          name: `${siteConfig.neighborhood}, ${siteConfig.city}`,
        },
        {
          '@type': 'City',
          name: siteConfig.city,
        },
      ],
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
              address,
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
  }, [title, description, path, serviceName, noindex]);

  return null;
}
