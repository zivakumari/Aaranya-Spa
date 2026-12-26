# Aaranya Spa – Jaipur

*Relax. Rejuvenate. Rediscover Yourself.*

A responsive, SEO-ready React + Vite website for **Aaranya Spa** in Jaipur, Rajasthan, India.

## Tech Stack
- React 19 + Vite
- React Router v7 (clean SEO-friendly routes)
- Lucide React icons
- Custom CSS design system (Forest Green, Warm Beige, Ivory, Subtle Gold)
- Vercel SPA routing & caching via `vercel.json`

## Pages
- `/` — Home
- `/about-us` — About Us
- `/services` — Our Services (with category filters)
- `/massage-therapy` — Massage Therapy
- `/couple-spa` — Couple Spa
- `/body-massage` — Body Massage
- `/aromatherapy` — Aromatherapy
- `/contact-us` — Contact Us & Booking Enquiry
- `/privacy-policy` — Privacy Policy

## Running Locally
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Editable Business Details
All contact information, editable address/hours placeholders, and canonical URL settings live in a single file:
- `src/config/siteConfig.js`

Verified guest testimonials can be added (once collected) in:
- `src/data/testimonials.js`

## Deployment on Vercel & SEO Checklist
1. Push this repository to GitHub/GitLab/Bitbucket and import it into Vercel (`vercel.json` is preconfigured).
2. Once your live domain is connected, update `siteUrl` in `src/config/siteConfig.js`, plus the domain URLs in `public/sitemap.xml` and `public/robots.txt`.
3. Uncomment and replace the `google-site-verification` meta tag in `index.html` to verify the property in Google Search Console.
4. Submit `https://<your-domain>/sitemap.xml` in Google Search Console.
