import { siteConfig } from '../config/siteConfig';
import { services } from '../data/services';
import { routeLabels } from '../data/seoRoutes';

/**
 * Nearby Jaipur localities within roughly a 10 KM travel radius of
 * A/33, Gandhi Path Rd, Nemi Nagar, Vaishali Nagar, Jaipur 302021.
 * Used factually in structured data `areaServed` and helpful directions context.
 */
export const nearbyServiceLocalities = [
  'Nemi Nagar, Vaishali Nagar',
  'Vaishali Nagar',
  'Chitrakoot',
  'Nirman Nagar',
  'Queen’s Road',
  'Sirsi Road',
  'Ajmer Road',
  'Mansarovar',
  'Bani Park',
  'Civil Lines',
];

/**
 * Pure SEO metadata + JSON-LD builder shared between:
 * - Client-side runtime (`src/components/Seo.jsx`)
 * - Build-time static HTML prerendering (`scripts/prerender.mjs` via `src/entry-server.jsx`)
 *
 * Strictly uses verified Aaranya Spa business information—no fabricated ratings,
 * reviews, opening hours, coordinates, or medical claims.
 */
export function buildSeoPayload({
  title,
  description,
  path = '/',
  serviceName = null,
  faqs = null,
  breadcrumbs = null,
  article = null,
  ogType = null,
  noindex = false,
}) {
  const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '');
  const canonicalUrl = `${siteConfig.siteUrl}${normalizedPath}`;
  const ogImageUrl = `${siteConfig.siteUrl}/images/og-cover.jpg`;
  const logoUrl = `${siteConfig.siteUrl}/apple-touch-icon.png`;
  const resolvedOgType = ogType || (article ? 'article' : 'website');

  const businessId = `${siteConfig.siteUrl}/#business`;
  const organizationId = `${siteConfig.siteUrl}/#organization`;
  const websiteId = `${siteConfig.siteUrl}/#website`;

  const address = {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.streetAddress,
    addressLocality: siteConfig.city,
    addressRegion: siteConfig.state,
    postalCode: siteConfig.postalCode,
    addressCountry: siteConfig.countryCode,
  };

  const sameAs = [siteConfig.social?.instagram, siteConfig.social?.facebook].filter(Boolean);

  const businessSchema = {
    '@type': ['DaySpa', 'HealthAndBeautyBusiness', 'LocalBusiness'],
    '@id': businessId,
    name: siteConfig.brandName,
    description:
      'A serene wellness spa in Nemi Nagar, Vaishali Nagar, Jaipur near Gandhi Path Rd offering Swedish massage, deep tissue massage, relaxation massage, aromatherapy, couple spa, and body spa treatments.',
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
        '@type': 'Place',
        name: `Chitrakoot, ${siteConfig.city}`,
      },
      {
        '@type': 'Place',
        name: `Nirman Nagar, ${siteConfig.city}`,
      },
      {
        '@type': 'Place',
        name: `Mansarovar, ${siteConfig.city}`,
      },
      {
        '@type': 'Place',
        name: `Bani Park, ${siteConfig.city}`,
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

  const organizationSchema = {
    '@type': 'Organization',
    '@id': organizationId,
    name: siteConfig.brandName,
    url: `${siteConfig.siteUrl}/`,
    logo: {
      '@type': 'ImageObject',
      url: logoUrl,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.phoneRaw,
      email: siteConfig.email,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
  };

  if (sameAs.length > 0) {
    organizationSchema.sameAs = sameAs;
  }

  const websiteSchema = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: `${siteConfig.siteUrl}/`,
    name: siteConfig.brandName,
    description: `${siteConfig.tagline} Wellness spa in Vaishali Nagar, Jaipur, Rajasthan.`,
    publisher: {
      '@id': organizationId,
    },
    inLanguage: 'en-IN',
  };

  const graph = [businessSchema, organizationSchema, websiteSchema];

  if (serviceName && !noindex) {
    graph.push({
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
          item:
            crumb.path === '/'
              ? `${siteConfig.siteUrl}/`
              : `${siteConfig.siteUrl}${crumb.path}`,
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
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: trail,
      });
    }
  }

  if (!noindex && Array.isArray(faqs) && faqs.length > 0) {
    graph.push({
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

  if (!noindex && article) {
    graph.push({
      '@type': 'Article',
      headline: article.headline,
      description: article.description,
      datePublished: article.datePublished,
      dateModified: article.dateModified || article.datePublished,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
      author: {
        '@type': 'Organization',
        '@id': organizationId,
        name: siteConfig.brandName,
      },
      publisher: {
        '@id': businessId,
      },
      image: ogImageUrl,
    });
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };

  return {
    title,
    description,
    canonicalUrl: noindex ? null : canonicalUrl,
    robots: noindex ? 'noindex, nofollow' : 'index, follow',
    ogType: resolvedOgType,
    ogImageUrl,
    ogImageAlt: 'Serene sunlit massage room at Aaranya Spa in Vaishali Nagar, Jaipur',
    siteName: siteConfig.brandName,
    locale: 'en_IN',
    jsonLd,
    noindex,
  };
}
