import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { SeoCollectorContext } from './components/Seo';

/**
 * Server-side render helper invoked solely during `scripts/prerender.mjs`
 * to emit static, fully crawlable HTML and per-route `<head>` metadata + JSON-LD.
 */
export function renderRoute(url) {
  const collector = { seo: null };
  const html = renderToString(
    <SeoCollectorContext.Provider value={collector}>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </SeoCollectorContext.Provider>
  );

  return {
    html,
    seo: collector.seo,
  };
}
