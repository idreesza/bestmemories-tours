import { useState, type FormEvent } from 'react';
import { ArrowRight, CreditCard } from 'lucide-react';
import { Link } from 'react-router';
import DateRangePicker from '@/components/DateRangePicker';
import { useTranslation } from '@/hooks/useTranslation';
import { getLocalizedPath } from '@/i18n';
import { trackGoogleAdsConversion } from '@/lib/google-ads';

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
  'w-full min-h-12 rounded-full border border-[#e8d5a3] bg-[#f5edd8] px-5 py-3 text-sm text-[#24251c] shadow-sm outline-none transition placeholder:text-[#827b6e] focus:border-[#2d5016] focus:ring-2 focus:ring-[#2d5016]/25';

const labelClass = 'mb-1.5 block text-xs font-semibold text-white drop-shadow-sm';

export default function HeroInquiryBar() {
  const { t, lang } = useTranslation();
  const [form, setForm] = useState<InquiryForm>(emptyForm);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [emailFailed, setEmailFailed] = useState(false);
  const [placesFocused, setPlacesFocused] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [website, setWebsite] = useState('');
  const placesExpanded = placesFocused || Boolean(form.places.trim());

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    if (!form.arrivalDate || !form.departureDate) {
      setError(t('hero_inquiry_dates_required'));
      return;
    }
    if (form.departureDate <= form.arrivalDate) {
      setError(t('hero_inquiry_dates_error'));
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'quote', fields: {
          fullName: form.fullName.trim(), email: form.email.trim(), whatsapp: form.phone.trim(),
          arrivalDate: form.arrivalDate, departureDate: form.departureDate, destinations: form.places.trim(),
          website,
        } }),
      });
      if (!response.ok) throw new Error(t('hero_inquiry_error'));
      const result = await response.json();
      trackGoogleAdsConversion('quoteRequest', String(result.id));
      setEmailFailed(false);
      setSubmitted(true);
      setError('');
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : t('hero_inquiry_error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = (field: keyof InquiryForm) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((current) => ({ ...current, [field]: event.target.value }));
    };

  return (
    <div
      className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-2 sm:pb-6 lg:pb-8"
    >
      <div className="rounded-2xl border border-transparent bg-transparent p-0">
        {submitted ? (
          <div
            className="rounded-2xl border border-white/50 bg-white/95 px-5 py-6 text-[#24251c] shadow-xl"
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
            <div className="mb-2 flex flex-col gap-0.5 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex min-w-0 items-center justify-between gap-1.5">
                <h2
                  className="min-w-0 text-base font-semibold leading-tight text-white drop-shadow sm:text-3xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {t('hero_inquiry_title')}
                </h2>
                <Link
                  to={getLocalizedPath('/pay', lang)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/60 bg-white/10 px-2 py-1 text-[10px] font-semibold text-white shadow-sm transition-colors hover:bg-white/20 sm:px-3 sm:text-xs"
                >
                  <CreditCard size={13} aria-hidden="true" />
                  {t('nav_pay_deposit')}
                </Link>
              </div>
              <p className="max-w-md text-xs leading-snug text-white/90 drop-shadow-sm sm:text-sm sm:leading-relaxed sm:text-right">
                {t('hero_inquiry_subtitle')}
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-2 items-start gap-2 sm:gap-3 lg:grid-cols-3"
            >
              <input type="text" name="website" value={website} onChange={(event) => setWebsite(event.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute h-px w-px overflow-hidden opacity-0" />
              {error && (
                <p
                  className="col-span-2 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 sm:col-span-2 lg:col-span-3"
                  role="alert"
                >
                  {error}
                </p>
              )}

              <div>
                <label htmlFor="hero-inquiry-name" className={labelClass}>
                  {t('hero_inquiry_name')}
                </label>
                <input
                  id="hero-inquiry-name"
                  name="fullName"
                  autoComplete="name"
                  required
                  maxLength={255}
                  placeholder="Popeye McSpinach"
                  value={form.fullName}
                  onChange={updateField('fullName')}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="hero-inquiry-email" className={labelClass}>
                  {t('hero_inquiry_email')}
                </label>
                <input
                  id="hero-inquiry-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={320}
                  placeholder="tom_jarry@hollywood.com"
                  value={form.email}
                  onChange={updateField('email')}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="hero-inquiry-phone" className={labelClass}>
                  {t('hero_inquiry_phone')}
                </label>
                <input
                  id="hero-inquiry-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  maxLength={64}
                  placeholder="+1 (202) 555-0107"
                  value={form.phone}
                  onChange={updateField('phone')}
                  className={inputClass}
                />
              </div>

              <div className="lg:order-2">
                <DateRangePicker
                  variant="hero"
                  label={t('hero_inquiry_date_range')}
                  placeholder={t('hero_inquiry_date_placeholder')}
                  dateRange={{ arrivalDate: form.arrivalDate, departureDate: form.departureDate }}
                  onDateRangeChange={({ arrivalDate, departureDate }) => {
                    setForm((current) => ({ ...current, arrivalDate, departureDate }));
                  }}
                />
              </div>

              <div className="col-span-2 sm:col-span-2 lg:order-1 lg:col-span-2 lg:mt-[1.375rem]">
                <div
                  className={`border border-[#e8d5a3] bg-[#f5edd8] shadow-sm transition-all duration-200 focus-within:border-[#2d5016] focus-within:ring-2 focus-within:ring-[#2d5016]/25 ${
                    placesExpanded ? 'rounded-3xl px-5 py-3' : 'h-12 rounded-full px-5 py-0'
                  }`}
                >
                  {placesExpanded && (
                    <>
                      <label htmlFor="hero-inquiry-places" className="block text-sm font-semibold text-[#24251c]">
                        {t('hero_inquiry_places')}
                      </label>
                      <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#a04d1c]">
                        {t('hero_inquiry_eyebrow')}
                      </p>
                    </>
                  )}
                  <textarea
                    id="hero-inquiry-places"
                    name="destinations"
                    aria-label={t('hero_inquiry_places')}
                    required
                    rows={placesExpanded ? 3 : 1}
                    maxLength={3000}
                    placeholder={
                      placesExpanded
                        ? t('hero_inquiry_places_placeholder')
                        : t('hero_inquiry_places')
                    }
                    value={form.places}
                    onChange={updateField('places')}
                    onFocus={() => setPlacesFocused(true)}
                    onBlur={() => setPlacesFocused(false)}
                    className={`w-full bg-transparent text-sm text-[#24251c] outline-none placeholder:text-[#827b6e] focus-visible:ring-0 ${
                      placesExpanded
                        ? 'h-24 min-h-24 resize-y py-2 leading-relaxed transition-[height] duration-200'
                        : 'h-[46px] min-h-0 resize-none py-3 leading-5'
                    }`}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="order-6 col-span-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#38b6ff] to-[#a34af0] px-7 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#38b6ff] focus:ring-offset-2 disabled:cursor-wait disabled:opacity-60 sm:order-none sm:col-span-1 sm:col-start-2 lg:order-3 lg:col-start-3"
              >
                {isSubmitting ? t('hero_inquiry_submitting') : t('hero_inquiry_submit')}
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
