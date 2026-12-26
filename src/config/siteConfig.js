/**
 * Central editable configuration for Aaranya Spa – Jaipur.
 * Only verified business details are populated. Unknown fields remain null
 * so they are never fabricated in the UI or LocalBusiness structured data.
 */
export const siteConfig = {
  brandName: 'Aaranya Spa',
  wordmark: 'AARANYA',
  subtitle: 'SPA · JAIPUR',
  tagline: 'Relax. Rejuvenate. Rediscover Yourself.',

  // Verified location (city/region/country only until exact street address is supplied)
  city: 'Jaipur',
  state: 'Rajasthan',
  country: 'India',
  countryCode: 'IN',
  locationSummary: 'Jaipur, Rajasthan, India',

  // Editable details — set once verified
  streetAddress: null, // e.g., '123 Example Road, C-Scheme'
  postalCode: null, // e.g., '302001'
  openingHoursDisplay: 'Shared upon enquiry', // e.g., 'Daily, 10:00 AM – 8:00 PM'
  openingHoursSchema: null, // e.g., ['Mo-Su 10:00-20:00']
  mapEmbedUrl: null, // Optional verified Google Maps embed URL

  // Verified contact channels
  email: 'Suraj776563@gmail.com',
  emailHref: 'mailto:Suraj776563@gmail.com',
  phoneRaw: '+919202821568',
  phoneDisplay: '+91 9202821568',
  phoneHref: 'tel:+919202821568',
  whatsappNumber: '919202821568',
  whatsappBaseUrl: 'https://wa.me/919202821568',

  // Canonical website URL — update when custom domain is connected on Vercel
  siteUrl: 'https://aaranyaspa.vercel.app',

  // Optional social links — keep null until official profiles exist
  social: {
    instagram: null,
    facebook: null,
  },
};

export function getWhatsAppLink(message = '') {
  if (!message) return siteConfig.whatsappBaseUrl;
  return `${siteConfig.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function getMailtoLink(subject = '', body = '') {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return query ? `${siteConfig.emailHref}?${query}` : siteConfig.emailHref;
}
