import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { ClerkProvider } from '@clerk/react'
import { publishableKeyFromHost } from '@clerk/react/internal'
import { TRPCProvider } from '@/providers/trpc'
import { ClerkQueryClientCacheInvalidator } from '@/components/ClerkQueryClientCacheInvalidator'
import { initLang } from '@/i18n'
import './index.css'
import ClientApp from './ClientApp.tsx'

// Set language before hydration so server and client markup match (esp. /ar pages)
initLang()

const clerkPubKey = publishableKeyFromHost(
  window.location.hostname,
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY,
)
const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL
const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')

function stripBase(path: string) {
  return basePath && path.startsWith(basePath)
    ? path.slice(basePath.length) || '/'
    : path
}

const container = document.getElementById('root')!
const app = (
  <BrowserRouter>
    <ClerkProviderWithRouter>
      <TRPCProvider>
        <ClerkQueryClientCacheInvalidator />
        <ClientApp />
      </TRPCProvider>
    </ClerkProviderWithRouter>
  </BrowserRouter>
)

function ClerkProviderWithRouter({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider
      publishableKey={clerkPubKey}
      proxyUrl={clerkProxyUrl}
      appearance={{
        theme: 'simple',
        options: {
          logoPlacement: 'inside',
          logoLinkUrl: basePath || '/',
          logoImageUrl: `${window.location.origin}${basePath}/logo.svg`,
        },
        variables: {
          colorPrimary: '#2d5016',
          colorForeground: '#1a1a0f',
          colorMutedForeground: '#7a7060',
          colorDanger: '#b42318',
          colorBackground: '#faf7f0',
          colorInput: '#ffffff',
          colorInputForeground: '#1a1a0f',
          colorNeutral: '#c9b47a',
          fontFamily: 'Inter, Helvetica Neue, sans-serif',
          borderRadius: '0px',
        },
        elements: {
          rootBox: 'w-full flex justify-center',
          cardBox: 'bg-[#faf7f0] rounded-none w-[440px] max-w-full overflow-hidden',
          card: '!shadow-none !border-0 !bg-transparent',
          footer: '!shadow-none !border-0 !bg-transparent',
          headerTitle: 'text-[#1a1a0f]',
          headerSubtitle: 'text-[#7a7060]',
          socialButtonsBlockButtonText: 'text-[#1a1a0f]',
          formFieldLabel: 'text-[#1a1a0f]',
          footerActionLink: 'text-[#2d5016]',
          footerActionText: 'text-[#7a7060]',
          dividerText: 'text-[#7a7060]',
          formButtonPrimary: 'bg-[#2d5016] hover:bg-[#3d6b1f]',
          formFieldInput: 'border-[#c9b47a] text-[#1a1a0f]',
        },
      }}
      signInUrl={`${basePath}/sign-in`}
      signUpUrl={`${basePath}/sign-up`}
      localization={{
        signIn: {
          start: {
            title: 'Welcome back',
            subtitle: 'Sign in to access your account',
          },
        },
        signUp: {
          start: {
            title: 'Create your account',
            subtitle: 'Get started with Best Memories',
          },
        },
      }}
      routerPush={(to) => {
        window.history.pushState({}, '', stripBase(to))
        window.dispatchEvent(new PopStateEvent('popstate'))
      }}
      routerReplace={(to) => {
        window.history.replaceState({}, '', stripBase(to))
        window.dispatchEvent(new PopStateEvent('popstate'))
      }}
    >
      {children}
    </ClerkProvider>
  )
}

if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
