import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AppContent } from './App';
import { HOME_SEO, PRIVACY_SEO, HOME_JSON_LD } from './data/seo';

export function render(url: string) {
  const helmetContext = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <AppContent />
      </StaticRouter>
    </HelmetProvider>
  );

  const isPrivacy = url === '/privacidade';
  return {
    html,
    seo: isPrivacy ? PRIVACY_SEO : HOME_SEO,
    jsonLd: isPrivacy ? null : HOME_JSON_LD,
    isHome: !isPrivacy,
  };
}
