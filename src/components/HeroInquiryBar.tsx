import { useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { trpc } from '@/providers/trpc';

type InquiryForm = {
  fullName: string;
  email: string;
  phone: string;
  arrivalDate: string;
  departureDate: string;
  places: string;
};

const emptyForm: InquiryForm = {
  fullName: '',
  email: '',
  phone: '',
  arrivalDate: '',
  departureDate: '',
  places: '',
};

const inputClass =
  'w-full rounded-lg border border-[#e0d5c5] bg-white px-3 py-2.5 text-sm text-[#24251c] outline-none transition focus:border-[#2d5016] focus:ring-2 focus:ring-[#2d5016]/15';

export default function HeroInquiryBar() {
  const { t } = useTranslation();
  const [form, setForm] = useState<InquiryForm>(emptyForm);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [emailFailed, setEmailFailed] = useState(false);

  const createInquiry = trpc.inquiry.createHero.useMutation({
    onSuccess: (result) => {
      setEmailFailed(!result.emailSent);
      setSubmitted(true);
      setError('');
    },
    onError: (mutationError) => {
      setError(mutationError.message || t('hero_inquiry_error'));
    },
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    if (form.departureDate <= form.arrivalDate) {
      setError(t('hero_inquiry_dates_error'));
      return;
    }

    createInquiry.mutate({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      whatsapp: form.phone.trim(),
      startDate: form.arrivalDate,
      endDate: form.departureDate,
      destinations: form.places.trim(),
    });
  };

  const updateField = (field: keyof InquiryForm) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((current) => ({ ...current, [field]: event.target.value }));
    };

  return (
    <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 lg:pb-8">
      <div className="rounded-2xl border border-[#e8d5a3] bg-[#faf7f0]/[0.97] p-5 shadow-2xl shadow-black/25 sm:p-6 lg:p-7">
        {submitted ? (
          <div
            className="rounded-xl border border-[#2d5016]/20 bg-white/70 px-5 py-6 text-[#24251c]"
            role="status"
            aria-live="polite"
          >
            <h2 className="text-xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
              {t('hero_inquiry_success_title')}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#625d50]">
              {emailFailed ? t('hero_inquiry_saved_email_error') : t('hero_inquiry_success')}
            </p>
          </div>
        ) : (
          <>
            <div className="mb-5 flex flex-col gap-1 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a04d1c]">
                  {t('hero_inquiry_eyebrow')}
                </p>
                <h2
                  className="mt-1 text-2xl font-semibold leading-tight text-[#24251c] sm:text-3xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {t('hero_inquiry_title')}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#625d50] sm:text-right">
                {t('hero_inquiry_subtitle')}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <p
                  className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
                  role="alert"
                >
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
                <div>
                  <label htmlFor="hero-inquiry-name" className="mb-1.5 block text-xs font-semibold text-[#4a4535]">
                    {t('hero_inquiry_name')}
                  </label>
                  <input
                    id="hero-inquiry-name"
                    name="fullName"
                    autoComplete="name"
                    required
                    maxLength={255}
                    value={form.fullName}
                    onChange={updateField('fullName')}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="hero-inquiry-email" className="mb-1.5 block text-xs font-semibold text-[#4a4535]">
                    {t('hero_inquiry_email')}
                  </label>
                  <input
                    id="hero-inquiry-email"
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
                  <label htmlFor="hero-inquiry-phone" className="mb-1.5 block text-xs font-semibold text-[#4a4535]">
                    {t('hero_inquiry_phone')}
                  </label>
                  <input
                    id="hero-inquiry-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    maxLength={64}
                    value={form.phone}
                    onChange={updateField('phone')}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="hero-inquiry-arrival" className="mb-1.5 block text-xs font-semibold text-[#4a4535]">
                    {t('hero_inquiry_arrival')}
                  </label>
                  <input
                    id="hero-inquiry-arrival"
                    name="arrivalDate"
                    type="date"
                    required
                    value={form.arrivalDate}
                    onChange={updateField('arrivalDate')}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="hero-inquiry-departure" className="mb-1.5 block text-xs font-semibold text-[#4a4535]">
                    {t('hero_inquiry_departure')}
                  </label>
                  <input
                    id="hero-inquiry-departure"
                    name="departureDate"
                    type="date"
                    min={form.arrivalDate || undefined}
                    required
                    value={form.departureDate}
                    onChange={updateField('departureDate')}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 items-end gap-3 lg:grid-cols-[minmax(0,1fr)_auto]">
                <div>
                  <label htmlFor="hero-inquiry-places" className="mb-1.5 block text-xs font-semibold text-[#4a4535]">
                    {t('hero_inquiry_places')}
                  </label>
                  <textarea
                    id="hero-inquiry-places"
                    name="destinations"
                    required
                    rows={2}
                    maxLength={3000}
                    placeholder={t('hero_inquiry_places_placeholder')}
                    value={form.places}
                    onChange={updateField('places')}
                    className={`${inputClass} min-h-11 resize-y`}
                  />
                </div>
                <button
                  type="submit"
                  disabled={createInquiry.isPending}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#2d5016] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#3d6b1f] focus:outline-none focus:ring-2 focus:ring-[#2d5016] focus:ring-offset-2 disabled:cursor-wait disabled:opacity-60 lg:mr-32"
                >
                  {createInquiry.isPending ? t('hero_inquiry_submitting') : t('hero_inquiry_submit')}
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
