import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { TRPCProvider } from '@/providers/trpc';
import { preloadAllTranslations, setLang, getLangFromPath } from '@/i18n';
import App from './App';

await preloadAllTranslations();

export { seoRoutes, notFoundRoute, buildSchema } from './seo/routes';
export { BUSINESS } from './data/business';

export function render(url: string): string {
  setLang(getLangFromPath(url));
  return renderToString(
    <StaticRouter location={url}>
      <TRPCProvider>
        <App />
      </TRPCProvider>
    </StaticRouter>
  );
}
