import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { CheckCircle2, CircleAlert, LoaderCircle, MessageCircle } from 'lucide-react';
import { getLocalizedPath } from '@/i18n';
import { useTranslation } from '@/hooks/useTranslation';
import { trackGoogleAdsConversion } from '@/lib/google-ads';

type PaymentResult = {
  orderId: string;
  bookingReference: string;
  totalCents: number;
  amountPaidCents: number;
  remainingBalanceCents: number;
  currency: string;
  status: 'PENDING' | 'PAID' | 'FAILED';
};

const money = (cents: number, lang: string, currency: string) =>
  new Intl.NumberFormat(lang, {
    style: 'currency',
    currency,
  }).format(cents / 100);

export default function PayResult() {
  const { t, lang } = useTranslation();
  const location = useLocation();
  const [result, setResult] = useState<PaymentResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);
  const params = useMemo(
    () => new URLSearchParams(location.search),
    [location.search],
  );
  const orderId = params.get('orderId') ?? '';
  const resultIndicator = params.get('resultIndicator') ?? '';

  useEffect(() => {
    let active = true;
    if (!orderId) return () => {
      active = false;
    };
    const query = new URLSearchParams({ orderId });
    if (resultIndicator) query.set('resultIndicator', resultIndicator);
    fetch(`/api/payments/verify?${query.toString()}`, {
      headers: { Accept: 'application/json' },
    })
      .then(async (response) => {
        const payload = (await response.json().catch(() => ({}))) as
          | PaymentResult
          | { error?: string };
        if (!response.ok || !('status' in payload)) {
          throw new Error('payment verification pending');
        }
        return payload;
      })
      .then((payload) => {
        if (active) setResult(payload);
      })
      .catch(() => {
        if (active) setResult(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [orderId, resultIndicator, retryCount]);

  useEffect(() => {
    if (result?.status !== 'PAID') return;
    trackGoogleAdsConversion('purchase', result.orderId, {
      transactionId: result.orderId,
      value: result.amountPaidCents / 100,
      currency: result.currency,
    });
  }, [result]);

  const isPaid = result?.status === 'PAID';
  const isPending =
    Boolean(orderId) &&
    (loading || result === null || result.status === 'PENDING');
  const retryPath = getLocalizedPath(
    '/pay',
    lang,
  ) + (result
    ? `?${new URLSearchParams({
        ref: result.bookingReference,
        total: (result.totalCents / 100).toFixed(2),
      }).toString()}`
    : '');
  const whatsappText = result
    ? `Hello Best Memories, I paid ${money(result.amountPaidCents, lang, result.currency)} for ${result.bookingReference} (order ${result.orderId}).`
    : 'Hello Best Memories, I need help confirming my trip payment.';
  const whatsappUrl = `https://wa.me/962796544443?text=${encodeURIComponent(whatsappText)}`;

  return (
    <main className="min-h-[70vh] bg-[#f8f5ed] px-4 pb-16 pt-28 text-[#24251c] sm:pt-36">
      <section className="mx-auto max-w-2xl rounded-3xl border border-[#e8d5a3] bg-white/95 p-6 text-center shadow-xl sm:p-10">
        {isPending ? (
          <>
            <LoaderCircle
              className="mx-auto animate-spin text-[#a04d1c]"
              size={42}
              aria-hidden="true"
            />
            <h1 className="mt-5 text-2xl font-semibold text-[#1a1a0f]">
              {t('pay_verifying_title')}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#625d50]">
              {t('pay_verifying_text')}
            </p>
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                setResult(null);
                setRetryCount((count) => count + 1);
              }}
              className="mt-6 rounded-full border border-[#2d5016] px-5 py-2.5 text-sm font-semibold text-[#2d5016] hover:bg-[#f5edd8]"
            >
              {t('pay_check_again')}
            </button>
          </>
        ) : isPaid && result ? (
          <>
            <CheckCircle2
              className="mx-auto text-[#2d5016]"
              size={48}
              aria-hidden="true"
            />
            <h1 className="mt-5 text-3xl font-semibold text-[#1a1a0f]">
              {t('pay_success_title')}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#625d50]">
              {t('pay_success_text')}
            </p>
            <dl className="mt-7 grid gap-3 rounded-2xl bg-[#f5edd8]/75 p-5 text-start sm:grid-cols-2">
              <div>
                <dt className="text-xs uppercase tracking-wide text-[#766f60]">
                  {t('pay_booking_reference')}
                </dt>
                <dd className="mt-1 font-semibold">{result.bookingReference}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-[#766f60]">
                  {t('pay_paid_amount')}
                </dt>
                <dd className="mt-1 font-semibold">
                  {money(result.amountPaidCents, lang, result.currency)}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-[#766f60]">
                  {t('pay_total_quote')}
                </dt>
                <dd className="mt-1 font-semibold">
                  {money(result.totalCents, lang, result.currency)}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-[#766f60]">
                  {t('pay_remaining_balance')}
                </dt>
                <dd className="mt-1 font-semibold">
                  {money(result.remainingBalanceCents, lang, result.currency)}
                </dd>
              </div>
            </dl>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25d366] px-6 py-3 font-semibold text-[#0b3d2a] hover:brightness-95"
            >
              <MessageCircle size={19} aria-hidden="true" />
              {t('pay_whatsapp_confirm')}
            </a>
          </>
        ) : (
          <>
            <CircleAlert
              className="mx-auto text-[#a04d1c]"
              size={46}
              aria-hidden="true"
            />
            <h1 className="mt-5 text-3xl font-semibold text-[#1a1a0f]">
              {t('pay_failure_title')}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#625d50]">
              {t('pay_failure_text')}
            </p>
            {result && (
              <p className="mt-3 text-sm font-medium text-[#625d50]">
                {t('pay_booking_reference')}: {result.bookingReference}
              </p>
            )}
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to={retryPath}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-r from-[#38b6ff] to-[#a34af0] px-6 py-3 font-semibold text-white hover:opacity-90"
              >
                {t('pay_retry')}
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#2d5016] px-6 py-3 font-semibold text-[#2d5016] hover:bg-[#f5edd8]"
              >
                <MessageCircle size={18} aria-hidden="true" />
                {t('pay_contact_us')}
              </a>
            </div>
          </>
        )}
      </section>
    </main>
  );
}
