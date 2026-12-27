import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';
import { services } from '../data/services';

const SCHEMA_SCRIPT_ID = 'aaranya-spa-jsonld';

const routeLabels = {
  '/about-us': 'About Us',
  '/services': 'Our Services',
  '/massage-therapy': 'Massage Therapy',
  '/swedish-massage-jaipur': 'Swedish Massage',
  '/deep-tissue-massage-jaipur': 'Deep Tissue Massage',
  '/couple-spa': 'Couple Spa',
  '/body-massage': 'Body Massage',
  '/aromatherapy': 'Aromatherapy',
  '/gallery': 'Gallery',
  '/faq': 'FAQs',
  '/contact-us': 'Contact Us',
  '/privacy-policy': 'Privacy Policy',
};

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
 * Twitter Card metadata, robots directives, and DaySpa / LocalBusiness / Service /
 * BreadcrumbList / FAQPage JSON-LD strictly from verified business details.
 */
export default function Seo({
  title,
  description,
  path = '/',
  serviceName = null,
  faqs = null,
  breadcrumbs = null,
  noindex = false,
}) {
  useEffect(() => {
    const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '');
    const canonicalUrl = `${siteConfig.siteUrl}${normalizedPath}`;
    const ogImageUrl = `${siteConfig.siteUrl}/images/og-cover.jpg`;
    const logoUrl = `${siteConfig.siteUrl}/apple-touch-icon.png`;

    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', siteConfig.brandName);
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:image', ogImageUrl);
    upsertMeta('property', 'og:image:width', '1344');
    upsertMeta('property', 'og:image:height', '756');
    upsertMeta(
      'property',
      'og:image:alt',
      'Serene sunlit massage room at Aaranya Spa in Vaishali Nagar, Jaipur'
    );
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImageUrl);
    upsertMeta(
      'name',
      'twitter:image:alt',
      'Serene sunlit massage room at Aaranya Spa in Vaishali Nagar, Jaipur'
    );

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

    const businessId = `${siteConfig.siteUrl}/#business`;
    const sameAs = [siteConfig.social?.instagram, siteConfig.social?.facebook].filter(Boolean);

    const businessSchema = {
      '@context': 'https://schema.org',
      '@type': ['DaySpa', 'LocalBusiness'],
      '@id': businessId,
      name: siteConfig.brandName,
      description:
        'A serene wellness spa in Nemi Nagar, Vaishali Nagar, Jaipur near Gandhi Path Rd offering Swedish massage, deep tissue massage, aromatherapy, couple spa, relaxation massage, and body spa treatments.',
      url: `${siteConfig.siteUrl}/`,
      logo: logoUrl,
      image: ogImageUrl,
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
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Spa & Wellness Services',
        itemListElement: services.map((service) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: service.title,
            description: service.shortDescription,
            url: `${siteConfig.siteUrl}${service.route.split('#')[0]}`,
          },
        })),
      },
    };

    if (sameAs.length > 0) {
      businessSchema.sameAs = sameAs;
    }

    if (siteConfig.openingHoursSchema && siteConfig.openingHoursSchema.length > 0) {
      businessSchema.openingHours = siteConfig.openingHoursSchema;
    }

    const schemas = [businessSchema];

    if (serviceName) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: serviceName,
        provider: {
          '@id': businessId,
        },
        areaServed: {
          '@type': 'City',
          name: siteConfig.city,
        },
        url: canonicalUrl,
      });
    }

    if (!noindex && normalizedPath !== '/') {
      const trail = breadcrumbs
        ? breadcrumbs.map((crumb, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: crumb.name,
            item: crumb.path === '/' ? `${siteConfig.siteUrl}/` : `${siteConfig.siteUrl}${crumb.path}`,
          }))
        : routeLabels[normalizedPath]
          ? [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: `${siteConfig.siteUrl}/`,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: routeLabels[normalizedPath],
                item: canonicalUrl,
              },
            ]
          : null;

      if (trail) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: trail,
        });
      }
    }

    if (!noindex && Array.isArray(faqs) && faqs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    }

    let script = document.getElementById(SCHEMA_SCRIPT_ID);
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = SCHEMA_SCRIPT_ID;
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schemas.length === 1 ? schemas[0] : schemas);
  }, [title, description, path, serviceName, faqs, breadcrumbs, noindex]);

  return null;
}
