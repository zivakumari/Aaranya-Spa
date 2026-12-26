/**
 * Central configuration for Aaranya Spa – Vaishali Nagar, Jaipur.
 * Contains only verified business details supplied by the owner.
 */
export const siteConfig = {
  brandName: 'Aaranya Spa',
  wordmark: 'AARANYA',
  subtitle: 'SPA · JAIPUR',
  tagline: 'Relax. Rejuvenate. Rediscover Yourself.',

  // Verified business location & full address
  neighborhood: 'Vaishali Nagar',
  subLocality: 'Nemi Nagar',
  road: 'Gandhi Path Rd',
  city: 'Jaipur',
  state: 'Rajasthan',
  country: 'India',
  countryCode: 'IN',
  postalCode: '302021',
  streetAddress: 'A/33, Gandhi Path Rd, Nemi Nagar, Vaishali Nagar',
  fullAddress:
    'A/33, Gandhi Path Rd, Nemi Nagar, Vaishali Nagar, Jaipur, Jaipur Nagar Nigam Area, Rajasthan 302021, India',
  locationSummary: 'Nemi Nagar, Vaishali Nagar, Jaipur, Rajasthan 302021, India',
  landmarkNote: 'Gandhi Path Rd · Nemi Nagar · Vaishali Nagar, Jaipur',

  // Operating hours — shared directly on enquiry until confirmed hours are supplied
  openingHoursDisplay: 'Shared upon enquiry',
  openingHoursSchema: null,

  // Verified Google Maps integration
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=A%2F33%2C+Gandhi+Path+Rd%2C+Nemi+Nagar%2C+Vaishali+Nagar%2C+Jaipur%2C+Rajasthan+302021',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=A%2F33%2C+Gandhi+Path+Rd%2C+Nemi+Nagar%2C+Vaishali+Nagar%2C+Jaipur%2C+Rajasthan+302021&t=&z=16&ie=UTF8&iwloc=&output=embed',

  // Verified contact channels
  email: 'Suraj776563@gmail.com',
  emailHref: 'mailto:Suraj776563@gmail.com',
  phoneRaw: '+919202821568',
  phoneDisplay: '+91 9202821568',
  phoneHref: 'tel:+919202821568',
  whatsappNumber: '919202821568',
  whatsappBaseUrl: 'https://wa.me/919202821568',
  defaultWhatsappMessage:
    'Hello Aaranya Spa, I would like to enquire about your spa services and appointment availability.',

  // Canonical website URL — update when custom domain is connected on Vercel
  siteUrl: 'https://aaranyaspa.vercel.app',

  // Optional social links — keep null until official profiles exist
  social: {
    instagram: null,
    facebook: null,
  },
};

export function getWhatsAppLink(message = siteConfig.defaultWhatsappMessage) {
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
