import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { trpc } from '@/providers/trpc';
import { bookingPaymentMessages } from '@/lib/booking-status-copy';

type Credentials = { bookingNumber: string; firstName: string; managementToken: string };

export default function ManageBooking() {
  const [params] = useSearchParams();
  const [credentials, setCredentials] = useState<Credentials>({
    bookingNumber: params.get('booking') ?? '',
    firstName: params.get('firstName') ?? '',
    managementToken: params.get('token') ?? '',
  });
  const [access, setAccess] = useState<Credentials | null>(null);
  const [form, setForm] = useState({ travelDates: '', exactTravelerCount: 1, guideSelected: false, purpleTentSelected: false, notes: '' });
  const [reason, setReason] = useState('');
  const manage = trpc.booking.manage.useQuery(access!, { enabled: Boolean(access) });
  const update = trpc.booking.updateManaged.useMutation();
  const quote = trpc.booking.cancellationQuote.useQuery(access!, { enabled: Boolean(access) && Boolean(manage.data) });
  const cancel = trpc.booking.requestCancellation.useMutation();
  useEffect(() => {
    if (!manage.data) return;
    setForm({
      travelDates: manage.data.travelDates ?? '',
      exactTravelerCount: manage.data.exactTravelerCount ?? 1,
      guideSelected: manage.data.guideSelected,
      purpleTentSelected: manage.data.purpleTentSelected,
      notes: manage.data.notes ?? '',
    });
  }, [manage.data]);

  const load = (event: React.FormEvent) => {
    event.preventDefault();
    setAccess({ ...credentials, bookingNumber: credentials.bookingNumber.trim(), firstName: credentials.firstName.trim(), managementToken: credentials.managementToken.trim() });
  };
  const booking = manage.data;
  const paymentMessages = booking
    ? bookingPaymentMessages(
        booking.status,
        booking.paymentStatus,
        booking.estimatedTotal,
        booking.depositAmountUsd,
      )
    : [];
  const field = (name: keyof typeof form, value: string | boolean | number) => setForm((current) => ({ ...current, [name]: value }));

  return (
    <main className="pt-24 pb-16 min-h-screen bg-[#faf7f0] px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="font-serif text-3xl font-bold text-[#1a1a0f]">Manage Booking</h1>
        <p className="mt-2 text-[#4a4535]">For your security, enter your booking number, first name, and secure management token.</p>
        {!booking && (
          <form onSubmit={load} className="mt-6 bg-white rounded-2xl p-6 shadow-sm space-y-4">
            <label className="block text-sm font-medium">Booking number<input required value={credentials.bookingNumber} onChange={(e) => setCredentials({ ...credentials, bookingNumber: e.target.value })} placeholder="BM-123456-1234" className="mt-1 w-full rounded border p-3" /></label>
            <label className="block text-sm font-medium">First name<input required value={credentials.firstName} onChange={(e) => setCredentials({ ...credentials, firstName: e.target.value })} className="mt-1 w-full rounded border p-3" /></label>
            <label className="block text-sm font-medium">Secure management token<input required value={credentials.managementToken} onChange={(e) => setCredentials({ ...credentials, managementToken: e.target.value })} className="mt-1 w-full rounded border p-3" /></label>
            {manage.error && <p className="text-red-700 text-sm">We could not verify those details.</p>}
            <button className="rounded-full bg-[#2d5016] text-white px-6 py-3 font-semibold">Open booking</button>
          </form>
        )}
        {booking && (
          <div className="mt-6 space-y-6">
            <section className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-serif text-xl font-bold">Booking {booking.bookingNumber}</h2>
              <p className="text-sm mt-2">Status: <strong>{booking.status}</strong> · Payment: <strong>{booking.paymentStatus}</strong></p>
              <p className="text-sm mt-1">Tours: {booking.tours || '—'}</p>
              <div className="mt-2 text-sm space-y-1">
                {paymentMessages.map((message) => <p key={message}>{message}</p>)}
              </div>
              {booking.guideSelected && <p className="text-sm mt-2">Separate guide charge: {booking.guideCostJd} JD. This is not part of the USD deposit; staff will confirm collection terms.</p>}
            </section>
            {booking.status !== 'cancelled' && booking.cancellationStatus !== 'cancellation_requested' && <section className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-serif text-xl font-bold">Update future booking details</h2>
              <p className="text-sm text-[#4a4535] mt-1">Prices are recalculated by our server. Paid or confirmed bookings are sent to staff for review without changing your confirmed terms.</p>
              <div className="grid sm:grid-cols-2 gap-4 mt-4">
                <label className="text-sm font-medium">Travel dates<input required value={form.travelDates} onChange={(e) => field('travelDates', e.target.value)} className="mt-1 w-full rounded border p-3" /></label>
                <label className="text-sm font-medium">Exact guest count<input required type="number" min="1" max="100" value={form.exactTravelerCount} onChange={(e) => field('exactTravelerCount', Number(e.target.value))} className="mt-1 w-full rounded border p-3" /></label>
              </div>
              <label className="mt-4 flex gap-2 text-sm"><input type="checkbox" checked={form.guideSelected} onChange={(e) => field('guideSelected', e.target.checked)} /> Licensed guide (required for 8+ guests)</label>
              <label className="mt-3 flex gap-2 text-sm"><input type="checkbox" checked={form.purpleTentSelected} onChange={(e) => field('purpleTentSelected', e.target.checked)} /> Purple Tent upgrade</label>
              <label className="block mt-4 text-sm font-medium">Special requests<textarea value={form.notes} onChange={(e) => field('notes', e.target.value)} className="mt-1 w-full rounded border p-3" rows={4} /></label>
              <button onClick={() => update.mutate({ ...access!, ...form, notes: form.notes || null })} disabled={update.isPending} className="mt-5 rounded-full bg-[#c0622a] text-white px-6 py-3 font-semibold">Save changes</button>
              {update.data && <p className="mt-3 text-sm text-[#2d5016]">{update.data.amendmentRequested
                ? update.data.message
                : <>Updated. Total change: {update.data.balanceChangeUsd == null ? 'will be quoted' : `$${update.data.balanceChangeUsd} USD`}. Deposit change: {update.data.depositChangeUsd == null ? 'not calculated until a deposit is set' : `$${update.data.depositChangeUsd} USD`}.</>
              }</p>}
              {update.data?.notification?.warning && (
                <p className="mt-3 rounded border border-amber-500 bg-amber-50 p-3 text-sm text-amber-900">
                  {update.data.notification.warning} Your request is saved; please contact us so staff can follow up.
                </p>
              )}
              {update.error && <p className="mt-3 text-sm text-red-700">{update.error.message}</p>}
            </section>}
            {booking.status !== 'cancelled' && booking.cancellationStatus !== 'cancellation_requested' && <section className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-serif text-xl font-bold">Request cancellation</h2>
              {quote.data && <p className="mt-2 text-sm">Policy result: {quote.data.refundPercent}% of the deposit (${quote.data.refundAmount} USD), equivalent to {quote.data.refundOfTourPercent}% of the full tour price. The deposit is 60% of the total. Cancellation remains pending staff/payment processing; this is not an automatic provider refund.</p>}
              <textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason for cancellation" className="mt-4 w-full rounded border p-3" rows={3} />
              <button disabled={!reason.trim() || cancel.isPending} onClick={() => cancel.mutate({ ...access!, reason })} className="mt-3 rounded-full border border-[#c0622a] text-[#a04d1c] px-6 py-3 font-semibold">Confirm cancellation request</button>
              {cancel.data && <p className="mt-3 text-sm text-[#2d5016]">Cancellation request recorded. No refund has been sent automatically.</p>}
              {cancel.data?.notification.warning && (
                <p className="mt-3 rounded border border-amber-500 bg-amber-50 p-3 text-sm text-amber-900">
                  {cancel.data.notification.warning} Your cancellation request is saved; please contact us so staff can follow up.
                </p>
              )}
            </section>}
            {booking.cancellationStatus === 'cancellation_requested' && (
              <p className="rounded-xl bg-[#f5edd8] p-4 text-sm text-[#4a4535]">Your cancellation request is awaiting staff review. No refund has been issued automatically.</p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}