type ConversionAction = 'purchase' | 'quoteRequest' | 'contact';

type ConversionDetails = {
  transactionId?: string;
  value?: number;
  currency?: string;
};

const conversionDestinations: Record<ConversionAction, string> = {
  purchase: 'AW-10966794559/W7cWCM3y_5UdEL-CsO0o',
  quoteRequest: 'AW-10966794559/FdsjCKL9h5YdEL-CsO0o',
  contact: 'AW-10966794559/nhKuCKX9h5YdEL-CsO0o',
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackGoogleAdsConversion(
  action: ConversionAction,
  dedupeId: string,
  details: ConversionDetails = {},
) {
  if (typeof window === 'undefined' || !dedupeId || typeof window.gtag !== 'function') {
    return;
  }

  const storageKey = `google-ads-conversion:${action}:${dedupeId}`;
  try {
    if (window.sessionStorage.getItem(storageKey) === '1') return;
  } catch {
    // Tracking should still work when browser storage is unavailable.
  }

  const parameters: Record<string, string | number> = {
    send_to: conversionDestinations[action],
  };
  if (details.transactionId) parameters.transaction_id = details.transactionId;
  if (typeof details.value === 'number' && Number.isFinite(details.value)) {
    parameters.value = details.value;
  }
  if (details.currency) parameters.currency = details.currency;

  window.gtag('event', 'conversion', parameters);

  try {
    window.sessionStorage.setItem(storageKey, '1');
  } catch {
    // Google Ads also deduplicates purchases by transaction ID.
  }
}
