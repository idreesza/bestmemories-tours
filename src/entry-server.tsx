import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { TRPCProvider } from '@/providers/trpc';
import App from './App';

export { seoRoutes, notFoundRoute, buildSchema } from './seo/routes';
export { BUSINESS } from './data/business';

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <TRPCProvider>
        <App />
      </TRPCProvider>
    </StaticRouter>
  );
}
