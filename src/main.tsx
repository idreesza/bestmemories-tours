import { createRoot, hydrateRoot, type Root } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { TRPCProvider } from '@/providers/trpc'
import { initLang } from '@/i18n'
import './index.css'
import ClientApp from './ClientApp.tsx'

declare global {
  interface Window {
    __bestMemoriesRoot?: Root;
  }
}

async function startApp() {
  // Load only the URL's language before hydration, keeping localized SSR HTML
  // and client markup in sync without downloading every dictionary up front.
  await initLang();

  const container = document.getElementById('root')!;
  const app = (
    <BrowserRouter>
      <TRPCProvider>
        <ClientApp />
      </TRPCProvider>
    </BrowserRouter>
  );

  if (window.__bestMemoriesRoot) {
    window.__bestMemoriesRoot.render(app);
  } else if (container.hasChildNodes()) {
    window.__bestMemoriesRoot = hydrateRoot(container, app);
  } else {
    window.__bestMemoriesRoot = createRoot(container);
    window.__bestMemoriesRoot.render(app);
  }
}

void startApp();
