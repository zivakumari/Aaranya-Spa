import React, { createContext, useContext, useEffect } from 'react';
import { buildSeoPayload } from '../lib/seoBuilder';

const SCHEMA_SCRIPT_ID = 'aaranya-spa-jsonld';

/**
 * Optional context used strictly during build-time prerendering (`src/entry-server.jsx`)
 * so `scripts/prerender.mjs` collects the exact per-route `<head>` metadata and JSON-LD.
 */
export const SeoCollectorContext = createContext(null);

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
 * Twitter Card metadata, robots directives, and Schema.org @graph JSON-LD.
 */
export default function Seo(props) {
  const collector = useContext(SeoCollectorContext);
  const payload = buildSeoPayload(props);

  // Capture synchronously during SSR / prerendering
  if (collector) {
    collector.seo = payload;
  }

  useEffect(() => {
    document.title = payload.title;

    upsertMeta('name', 'description', payload.description);
    upsertMeta('name', 'robots', payload.robots);
    upsertMeta('property', 'og:type', payload.ogType);
    upsertMeta('property', 'og:site_name', payload.siteName);
    upsertMeta('property', 'og:locale', payload.locale);
    upsertMeta('property', 'og:title', payload.title);
    upsertMeta('property', 'og:description', payload.description);
    upsertMeta('property', 'og:image', payload.ogImageUrl);
    upsertMeta('property', 'og:image:width', '1344');
    upsertMeta('property', 'og:image:height', '756');
    upsertMeta('property', 'og:image:alt', payload.ogImageAlt);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', payload.title);
    upsertMeta('name', 'twitter:description', payload.description);
    upsertMeta('name', 'twitter:image', payload.ogImageUrl);
    upsertMeta('name', 'twitter:image:alt', payload.ogImageAlt);

    if (payload.noindex || !payload.canonicalUrl) {
      removeLink('canonical');
      const ogUrl = document.head.querySelector('meta[property="og:url"]');
      if (ogUrl) ogUrl.remove();
    } else {
      upsertMeta('property', 'og:url', payload.canonicalUrl);
      upsertLink('canonical', payload.canonicalUrl);
    }

    let script = document.getElementById(SCHEMA_SCRIPT_ID);
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = SCHEMA_SCRIPT_ID;
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(payload.jsonLd);
  }, [
    props.title,
    props.description,
    props.path,
    props.serviceName,
    props.faqs,
    props.breadcrumbs,
    props.article,
    props.ogType,
    props.noindex,
  ]);

  return null;
}
