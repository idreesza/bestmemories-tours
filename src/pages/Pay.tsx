import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router';
import { ArrowRight, CreditCard, LockKeyhole } from 'lucide-react';
import { getLocalizedPath } from '@/i18n';
import { useTranslation } from '@/hooks/useTranslation';
import {
  centsToMoney,
  isValidDepositAmount,
  minimumDepositCents,
  moneyToCents,
} from '@/lib/payment-money';

type PaymentConfig = {
  configured: boolean;
  gatewayUrl: string | null;
};

type PayForm = {
  fullName: string;
  email: string;
  whatsapp: string;
  bookingReference: string;
  total: string;
  amountPaid: string;
};

declare global {
  interface Window {
    Checkout?: {
      configure: (options: { session: { id: string } }) => void;
      showPaymentPage: () => void;
    };
  }
}

const inputClass =
  'w-full min-h-12 rounded-full border border-[#e8d5a3] bg-[#f5edd8] px-5 py-3 text-sm text-[#24251c] outline-none transition placeholder:text-[#827b6e] focus:border-[#2d5016] focus:ring-2 focus:ring-[#2d5016]/25 disabled:opacity-60';
const labelClass = 'mb-1.5 block text-sm font-semibold text-[#343326]';

function initialForm(search: string): PayForm {
  const params = new URLSearchParams(search);
  const rawTotal = params.get('total') ?? '';
  const totalCents = moneyToCents(rawTotal);
  return {
    fullName: (params.get('name') ?? '').slice(0, 255),
    email: '',
    whatsapp: '',
    bookingReference: (params.get('ref') ?? '').slice(0, 128),
    total: totalCents && totalCents > 0 ? centsToMoney(totalCents) : '',
    amountPaid:
      totalCents && totalCents > 0
        ? centsToMoney(minimumDepositCents(totalCents))
        : '',
  };
}

export default function Pay() {
  const { t, lang } = useTranslation();
  const location = useLocation();
  const prefilled = useMemo(() => initialForm(location.search), [location.search]);
  const [form, setForm] = useState<PayForm>(prefilled);
  const [amountManuallyEdited, setAmountManuallyEdited] = useState(false);
  const [config, setConfig] = useState<PaymentConfig | null>(null);
  const [configLoadFailed, setConfigLoadFailed] = useState(false);
  const [checkoutReady, setCheckoutReady] = useState(false);
  const [checkoutScriptFailed, setCheckoutScriptFailed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/payments/config', { headers: { Accept: 'application/json' } })
      .then(async (response) => {
        if (!response.ok) throw new Error('configuration unavailable');
        return (await response.json()) as PaymentConfig;
      })
      .then((value) => {
        if (active) setConfig(value);
      })
      .catch(() => {
        if (active) {
          setConfigLoadFailed(true);
          setConfig({ configured: false, gatewayUrl: null });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!config?.configured || !config.gatewayUrl) return;
    if (window.Checkout) {
      setCheckoutReady(true);
      return;
    }

    let active = true;
    let script = document.querySelector<HTMLScriptElement>(
      'script[data-mpgs-hosted-checkout]',
    );
    const onLoad = () => {
      if (!active) return;
      setCheckoutReady(Boolean(window.Checkout));
      setCheckoutScriptFailed(!window.Checkout);
    };
    const onError = () => {
      if (!active) return;
      setCheckoutReady(false);
      setCheckoutScriptFailed(true);
    };

    if (!script) {
      script = document.createElement('script');
      script.dataset.mpgsHostedCheckout = 'true';
      script.async = true;
      script.src = new URL(
        '/static/checkout/checkout.min.js',
        config.gatewayUrl,
      ).toString();
      document.head.appendChild(script);
    }
    script.addEventListener('load', onLoad);
    script.addEventListener('error', onError);
    return () => {
      active = false;
      script?.removeEventListener('load', onLoad);
      script?.removeEventListener('error', onError);
    };
  }, [config]);

  const totalCents = moneyToCents(form.total);
  const amountPaidCents = moneyToCents(form.amountPaid);
  const validAmounts =
    totalCents !== null &&
    amountPaidCents !== null &&
    isValidDepositAmount(totalCents, amountPaidCents);
  const remainingCents =
    totalCents !== null &&
    amountPaidCents !== null &&
    amountPaidCents <= totalCents
      ? totalCents - amountPaidCents
      : null;
  const formatUsd = (cents: number) =>
    new Intl.NumberFormat(lang, {
      style: 'currency',
      currency: 'USD',
    }).format(cents / 100);

  const updateField =
    (field: keyof PayForm) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value;
      if (field === 'total' && !amountManuallyEdited) {
        const parsedTotal = moneyToCents(value);
        setForm((current) => ({
          ...current,
          total: value,
          amountPaid:
            parsedTotal !== null && parsedTotal > 0
              ? centsToMoney(minimumDepositCents(parsedTotal))
              : '',
        }));
        return;
      }
      setForm((current) => ({ ...current, [field]: value }));
      if (field === 'amountPaid') setAmountManuallyEdited(true);
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (
      totalCents === null ||
      amountPaidCents === null ||
      !isValidDepositAmount(totalCents, amountPaidCents)
    ) {
      setError(t('pay_amount_invalid'));
      return;
    }
    if (!config?.configured) {
      setError(t(configLoadFailed ? 'pay_config_load_error' : 'pay_not_configured'));
      return;
    }
    if (!checkoutReady || !window.Checkout) {
      setError(
        t(checkoutScriptFailed ? 'pay_checkout_error' : 'pay_checkout_loading'),
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/payments/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          whatsapp: form.whatsapp.trim(),
          bookingReference: form.bookingReference.trim(),
          total: centsToMoney(totalCents),
          amountPaid: centsToMoney(amountPaidCents),
          locale: lang,
        }),
      });
      const result = (await response.json().catch(() => ({}))) as {
        sessionId?: string;
        error?: string;
      };
      if (!response.ok || !result.sessionId) {
        setError(
          result.error === 'PAYMENTS_NOT_CONFIGURED'
            ? t('pay_not_configured')
            : result.error === 'INVALID_AMOUNT'
              ? t('pay_amount_invalid')
              : result.error === 'TOO_MANY_REQUESTS'
                ? t('pay_rate_limited')
                : t('pay_submit_error'),
        );
        return;
      }
      window.Checkout.configure({ session: { id: result.sessionId } });
      window.Checkout.showPaymentPage();
    } catch {
      setError(t('pay_submit_error'));
    } finally {
      setSubmitting(false);
    }
  };

  const cancelled = new URLSearchParams(location.search).get('cancelled') === '1';

  return (
    <main className="min-h-screen bg-[#f8f5ed] px-4 pb-16 pt-24 text-[#24251c] sm:pt-32">
      <div className="mx-auto max-w-5xl">
        <header className="mb-7 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a04d1c]">
            Best Memories Tour Guides &amp; Drivers
          </p>
          <h1
            className="mt-2 text-3xl font-semibold text-[#1a1a0f] sm:text-4xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('pay_page_title')}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#625d50] sm:text-base">
            {t('pay_page_subtitle')}
          </p>
        </header>

        <section className="overflow-hidden rounded-3xl border border-[#e8d5a3] bg-white/95 shadow-xl">
          <div className="border-b border-[#e8d5a3] bg-[#f5edd8]/70 px-5 py-4 sm:px-8">
            <p className="flex items-center gap-2 text-sm font-medium text-[#4f4a3d]">
              <LockKeyhole size={17} className="text-[#2d5016]" aria-hidden="true" />
              {t('pay_secure_checkout')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-8">
            {cancelled && (
              <p
                className="rounded-xl border border-[#e8d5a3] bg-[#fbf5e7] px-4 py-3 text-sm text-[#5c4b2a]"
                role="status"
              >
                {t('pay_cancel_notice')}
              </p>
            )}
            {configLoadFailed && (
              <p
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                role="alert"
              >
                {t('pay_config_load_error')}
              </p>
            )}
            {config && !config.configured && !configLoadFailed && (
              <p
                className="rounded-xl border border-[#e8d5a3] bg-[#fbf5e7] px-4 py-3 text-sm text-[#5c4b2a]"
                role="status"
              >
                {t('pay_not_configured')}
              </p>
            )}
            {config?.configured && !checkoutReady && (
              <p
                className="rounded-xl border border-[#e8d5a3] bg-[#fbf5e7] px-4 py-3 text-sm text-[#5c4b2a]"
                role="status"
              >
                {t(checkoutScriptFailed ? 'pay_checkout_error' : 'pay_checkout_loading')}
              </p>
            )}
            {error && (
              <p
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                role="alert"
              >
                {error}
              </p>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="pay-full-name" className={labelClass}>
                  {t('pay_name')}
                </label>
                <input
                  id="pay-full-name"
                  name="fullName"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={255}
                  value={form.fullName}
                  onChange={updateField('fullName')}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="pay-email" className={labelClass}>
                  {t('pay_email')}
                </label>
                <input
                  id="pay-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={320}
                  value={form.email}
                  onChange={updateField('email')}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="pay-whatsapp" className={labelClass}>
                  {t('pay_phone')}
                </label>
                <input
                  id="pay-whatsapp"
                  name="whatsapp"
                  type="tel"
                  autoComplete="tel"
                  required
                  pattern="[+()\\-\\s.\\d]{5,64}"
                  minLength={5}
                  maxLength={64}
                  value={form.whatsapp}
                  onChange={updateField('whatsapp')}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="pay-reference" className={labelClass}>
                  {t('pay_booking_reference')}
                </label>
                <input
                  id="pay-reference"
                  name="bookingReference"
                  required
                  maxLength={128}
                  value={form.bookingReference}
                  onChange={updateField('bookingReference')}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="pay-total" className={labelClass}>
                  {t('pay_total_quote')}
                </label>
                <input
                  id="pay-total"
                  name="total"
                  type="number"
                  inputMode="decimal"
                  min="0.01"
                  step="0.01"
                  required
                  value={form.total}
                  onChange={updateField('total')}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="pay-amount" className={labelClass}>
                  {t('pay_amount_now')}
                </label>
                <input
                  id="pay-amount"
                  name="amountPaid"
                  type="number"
                  inputMode="decimal"
                  min="0.01"
                  step="0.01"
                  required
                  value={form.amountPaid}
                  onChange={updateField('amountPaid')}
                  className={inputClass}
                  aria-describedby="pay-minimum-note"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-2xl border border-[#e8d5a3] bg-[#f5edd8]/70 px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <p id="pay-minimum-note" className="text-[#625d50]">
                {t('pay_minimum_note')}
              </p>
              <p className="shrink-0 font-semibold text-[#2d5016]" aria-live="polite">
                {t('pay_remaining_balance')}:{' '}
                {remainingCents === null ? '—' : formatUsd(remainingCents)}
              </p>
            </div>
            {!validAmounts && form.total && form.amountPaid && (
              <p className="-mt-3 text-sm text-red-700" role="alert">
                {t('pay_amount_invalid')}
              </p>
            )}

            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-[#766f60]">
                {t('pay_card_details_note')}
              </p>
              <button
                type="submit"
                disabled={
                  submitting ||
                  !validAmounts ||
                  !config?.configured ||
                  !checkoutReady
                }
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#38b6ff] to-[#a34af0] px-7 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#38b6ff] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <CreditCard size={18} aria-hidden="true" />
                {submitting ? t('pay_processing') : t('pay_submit')}
                {!submitting && <ArrowRight size={17} aria-hidden="true" />}
              </button>
            </div>
          </form>
        </section>

        <p className="mt-5 text-center text-xs text-[#766f60]">
          {t('pay_contact_help')}{' '}
          <Link
            to={getLocalizedPath('/contact', lang)}
            className="font-semibold text-[#2d5016] underline underline-offset-2"
          >
            {t('nav_contact')}
          </Link>
        </p>
      </div>
    </main>
  );
}
