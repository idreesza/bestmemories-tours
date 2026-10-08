import { Link } from 'react-router';
import { useTranslation } from '@/hooks/useTranslation';
import { trpc } from '@/providers/trpc';

const amount = (value: string, currency: string, lang: string) =>
  new Intl.NumberFormat(lang, { style: 'currency', currency }).format(
    Number(value),
  );

export default function AdminPayments() {
  const { t, lang } = useTranslation();
  const payments = trpc.payments.adminList.useQuery(undefined, {
    retry: false,
  });

  if (payments.isLoading) {
    return (
      <main className="min-h-[60vh] bg-[#f8f5ed] px-4 py-32 text-center text-[#625d50]">
        {t('pay_admin_loading')}
      </main>
    );
  }

  if (payments.error) {
    const needsSignIn = payments.error.data?.code === 'UNAUTHORIZED';
    return (
      <main className="min-h-[60vh] bg-[#f8f5ed] px-4 py-32">
        <section className="mx-auto max-w-xl rounded-3xl border border-[#e8d5a3] bg-white p-8 text-center shadow-lg">
          <h1 className="text-2xl font-semibold text-[#1a1a0f]">
            {needsSignIn ? t('pay_admin_sign_in') : t('pay_admin_denied')}
          </h1>
          {needsSignIn && (
            <Link
              to="/sign-in"
              className="mt-5 inline-flex rounded-full bg-[#2d5016] px-6 py-3 font-semibold text-white hover:bg-[#3d6b1f]"
            >
              {t('pay_admin_sign_in')}
            </Link>
          )}
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f5ed] px-4 pb-16 pt-24 text-[#24251c] sm:pt-32">
      <section className="mx-auto max-w-7xl">
        <header className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a04d1c]">
            Best Memories
          </p>
          <h1
            className="mt-2 text-3xl font-semibold text-[#1a1a0f]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('pay_admin_title')}
          </h1>
        </header>
        {payments.data?.length ? (
          <div className="overflow-x-auto rounded-2xl border border-[#e8d5a3] bg-white shadow-lg">
            <table className="min-w-full divide-y divide-[#e8d5a3] text-sm">
              <thead className="bg-[#f5edd8] text-start text-xs uppercase tracking-wide text-[#625d50]">
                <tr>
                  <th className="px-4 py-3">{t('pay_admin_created')}</th>
                  <th className="px-4 py-3">{t('pay_name')}</th>
                  <th className="px-4 py-3">{t('pay_email')}</th>
                  <th className="px-4 py-3">{t('pay_phone')}</th>
                  <th className="px-4 py-3">{t('pay_booking_reference')}</th>
                  <th className="px-4 py-3">{t('pay_total_quote')}</th>
                  <th className="px-4 py-3">{t('pay_amount_now')}</th>
                  <th className="px-4 py-3">{t('pay_admin_status')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eee6d4]">
                {payments.data.map((payment) => (
                  <tr key={payment.orderId} className="align-top">
                    <td className="whitespace-nowrap px-4 py-3 text-[#625d50]">
                      {new Intl.DateTimeFormat(lang, {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      }).format(new Date(payment.createdAt))}
                    </td>
                    <td className="px-4 py-3 font-medium">{payment.fullName}</td>
                    <td className="px-4 py-3">
                      <a
                        href={`mailto:${payment.email}`}
                        className="text-[#2d5016] underline underline-offset-2"
                      >
                        {payment.email}
                      </a>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <a
                        href={`https://wa.me/${payment.whatsapp.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2d5016] underline underline-offset-2"
                      >
                        {payment.whatsapp}
                      </a>
                    </td>
                    <td className="px-4 py-3">
                      <div>{payment.bookingReference}</div>
                      <div className="mt-1 text-xs text-[#827b6e]">{payment.orderId}</div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      {amount(payment.total, payment.currency, lang)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      {amount(payment.amountPaid, payment.currency, lang)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                          payment.status === 'PAID'
                            ? 'bg-[#e7f3e2] text-[#2d5016]'
                            : payment.status === 'FAILED'
                              ? 'bg-[#fbebe7] text-[#a04d1c]'
                              : 'bg-[#f5edd8] text-[#6b5528]'
                        }`}
                      >
                        {payment.status === 'PAID'
                          ? t('pay_status_paid')
                          : payment.status === 'FAILED'
                            ? t('pay_status_failed')
                            : t('pay_status_pending')}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="rounded-2xl border border-[#e8d5a3] bg-white p-8 text-center text-[#625d50]">
            {t('pay_admin_empty')}
          </p>
        )}
      </section>
    </main>
  );
}
