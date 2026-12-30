/**
 * Single source of truth for all canonical, indexable routes on Aaranya Spa.
 * Consumed by:
 * - scripts/generate-sitemap.mjs (auto-generates public/sitemap.xml on build)
 * - src/components/Seo.jsx (BreadcrumbList labels)
 *
 * Only add genuine, existing, indexable pages that return HTTP 200.
 * Never add noindex pages, redirects, hashes, or duplicate URLs.
 */
export const SITE_URL = 'https://www.aaranyaspa.store';
export const DEFAULT_LASTMOD = '2026-12-30';

export const seoRoutes = [
  // Core pages
  { path: '/', label: 'Home', changefreq: 'weekly', priority: '1.0', lastmod: DEFAULT_LASTMOD },
  { path: '/about-us', label: 'About Us', changefreq: 'monthly', priority: '0.8', lastmod: DEFAULT_LASTMOD },
  { path: '/services', label: 'Our Services', changefreq: 'weekly', priority: '0.9', lastmod: DEFAULT_LASTMOD },
  { path: '/gallery', label: 'Gallery', changefreq: 'monthly', priority: '0.7', lastmod: DEFAULT_LASTMOD },
  { path: '/faq', label: 'FAQs', changefreq: 'monthly', priority: '0.7', lastmod: DEFAULT_LASTMOD },
  { path: '/customer-reviews', label: 'Customer Reviews', changefreq: 'weekly', priority: '0.7', lastmod: DEFAULT_LASTMOD },
  { path: '/book-appointment', label: 'Book Appointment', changefreq: 'monthly', priority: '0.9', lastmod: DEFAULT_LASTMOD },
  { path: '/contact-us', label: 'Contact Us', changefreq: 'monthly', priority: '0.8', lastmod: DEFAULT_LASTMOD },

  // Local overview pages
  { path: '/spa-in-vaishali-nagar-jaipur', label: 'Spa in Vaishali Nagar Jaipur', changefreq: 'monthly', priority: '0.9', lastmod: DEFAULT_LASTMOD },
  { path: '/best-spa-in-jaipur', label: 'Spa Experience in Jaipur', changefreq: 'monthly', priority: '0.8', lastmod: DEFAULT_LASTMOD },

  // Service & therapy pages
  { path: '/massage-therapy', label: 'Massage Therapy', changefreq: 'monthly', priority: '0.9', lastmod: DEFAULT_LASTMOD },
  { path: '/swedish-massage-jaipur', label: 'Swedish Massage', changefreq: 'monthly', priority: '0.8', lastmod: DEFAULT_LASTMOD },
  { path: '/deep-tissue-massage-jaipur', label: 'Deep Tissue Massage', changefreq: 'monthly', priority: '0.8', lastmod: DEFAULT_LASTMOD },
  { path: '/couple-spa', label: 'Couple Spa', changefreq: 'monthly', priority: '0.9', lastmod: DEFAULT_LASTMOD },
  { path: '/body-massage', label: 'Body Massage', changefreq: 'monthly', priority: '0.9', lastmod: DEFAULT_LASTMOD },
  { path: '/aromatherapy', label: 'Aromatherapy', changefreq: 'monthly', priority: '0.8', lastmod: DEFAULT_LASTMOD },
  { path: '/relaxation-massage-jaipur', label: 'Relaxation Massage', changefreq: 'monthly', priority: '0.8', lastmod: DEFAULT_LASTMOD },
  { path: '/thai-massage-jaipur', label: 'Thai Massage Guide', changefreq: 'monthly', priority: '0.7', lastmod: DEFAULT_LASTMOD },
  { path: '/head-and-shoulder-massage-jaipur', label: 'Head & Shoulder Massage', changefreq: 'monthly', priority: '0.8', lastmod: DEFAULT_LASTMOD },
  { path: '/foot-reflexology-jaipur', label: 'Foot Reflexology Guide', changefreq: 'monthly', priority: '0.7', lastmod: DEFAULT_LASTMOD },
  { path: '/stress-relief-massage-jaipur', label: 'Stress Relief Massage', changefreq: 'monthly', priority: '0.8', lastmod: DEFAULT_LASTMOD },
  { path: '/back-massage-jaipur', label: 'Back Massage', changefreq: 'monthly', priority: '0.8', lastmod: DEFAULT_LASTMOD },

  // Planning, pricing & packages
  { path: '/spa-packages-jaipur', label: 'Spa Packages', changefreq: 'monthly', priority: '0.8', lastmod: DEFAULT_LASTMOD },
  { path: '/spa-price-jaipur', label: 'Spa Pricing Guide', changefreq: 'monthly', priority: '0.8', lastmod: DEFAULT_LASTMOD },

  // Educational wellness guides
  { path: '/spa-etiquette-guide', label: 'Spa Etiquette Guide', changefreq: 'yearly', priority: '0.7', lastmod: DEFAULT_LASTMOD },
  { path: '/benefits-of-massage-therapy', label: 'Benefits of Massage Therapy', changefreq: 'yearly', priority: '0.7', lastmod: DEFAULT_LASTMOD },
  { path: '/how-to-choose-a-spa', label: 'How to Choose a Spa', changefreq: 'yearly', priority: '0.7', lastmod: DEFAULT_LASTMOD },

  // Blog & articles
  { path: '/blog', label: 'Wellness Blog', changefreq: 'weekly', priority: '0.8', lastmod: DEFAULT_LASTMOD },
  { path: '/blog/first-time-spa-visit-guide-jaipur', label: 'First-Time Spa Visit Guide', changefreq: 'yearly', priority: '0.7', lastmod: DEFAULT_LASTMOD },
  { path: '/blog/swedish-vs-deep-tissue-massage', label: 'Swedish vs Deep Tissue Massage', changefreq: 'yearly', priority: '0.7', lastmod: DEFAULT_LASTMOD },
  { path: '/blog/evening-relaxation-routine-jaipur', label: 'Evening Relaxation Rituals', changefreq: 'yearly', priority: '0.7', lastmod: DEFAULT_LASTMOD },
  { path: '/blog/different-types-of-massage-therapy-jaipur', label: 'Types of Massage Therapy', changefreq: 'yearly', priority: '0.7', lastmod: DEFAULT_LASTMOD },
  { path: '/blog/benefits-of-professional-body-massage', label: 'Benefits of Body Massage', changefreq: 'yearly', priority: '0.7', lastmod: DEFAULT_LASTMOD },

  // Legal pages
  { path: '/privacy-policy', label: 'Privacy Policy', changefreq: 'yearly', priority: '0.3', lastmod: DEFAULT_LASTMOD },
  { path: '/terms-and-conditions', label: 'Terms and Conditions', changefreq: 'yearly', priority: '0.3', lastmod: DEFAULT_LASTMOD },
];

export const routeLabels = Object.fromEntries(
  seoRoutes.filter((r) => r.path !== '/').map((r) => [r.path, r.label])
);
