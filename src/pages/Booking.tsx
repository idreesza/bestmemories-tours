import { useState } from 'react';
import { tours, getWhatsAppLink } from '@/data/tours';
import { adventures, adventureCategories, type AdventureCategory } from '@/data/adventures';
import { getLocalizedAdventure } from '@/data/adventure-i18n';
import { trpc } from '@/providers/trpc';
import { Check, MessageCircle, Send } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import type { TranslationKey } from '@/i18n';

type TFunc = (key: TranslationKey) => string;

function localizedCatLabel(id: AdventureCategory, t: TFunc): string {
  const map: Record<AdventureCategory, string> = {
    'water-sports':    t('adv_cat_water_sports'),
    'desert-aerial':   t('adv_cat_desert_aerial'),
    'climbing-hiking': t('adv_cat_climbing_hiking'),
    'canyoning':       t('adv_cat_canyoning'),
    'other':           t('adv_cat_other'),
  };
  return map[id] ?? id;
}

export default function Booking() {
  const { t, lang } = useTranslation();
  const [selectedTours, setSelectedTours] = useState<string[]>([]);
  const [selectedAdventures, setSelectedAdventures] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [emailedCopy, setEmailedCopy] = useState(false);
  const createBooking = trpc.booking.create.useMutation();

  const toggle = (list: string[], set: (v: string[]) => void, value: string) => {
    set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    createBooking.mutate(
      {
        fullName: String(data.get('name') || ''),
        email: String(data.get('email') || ''),
        whatsapp: String(data.get('whatsapp') || '') || undefined,
        numTravelers: String(data.get('travelers') || '') || undefined,
        travelDates: String(data.get('dates') || '') || undefined,
        tours: selectedTours,
        adventures: selectedAdventures,
        notes: String(data.get('notes') || '') || undefined,
        website: String(data.get('website') || '') || undefined,
      },
      {
        onSuccess: (result) => {
          setEmailedCopy(result.customerEmailSent);
          setSubmitted(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
      }
    );
  };

  if (submitted) {
    return (
      <div className="pt-20 min-h-[70vh] bg-[#faf7f0] flex items-center justify-center px-4">
        <div className="max-w-lg bg-white rounded-2xl shadow-sm p-8 sm:p-10 text-center">
          <div className="w-16 h-16 rounded-full bg-[#2d5016] mx-auto flex items-center justify-center mb-6">
            <Check size={30} className="text-[#e8d5a3]" />
          </div>
          <h1
            className="text-2xl sm:text-3xl font-bold text-[#1a1a0f] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('booking_success_title')}
          </h1>
          <p className="text-[#4a4535] mb-3">
            {emailedCopy
              ? t('booking_success_body_email')
              : t('booking_success_body')}
          </p>
          <p className="text-[#7a7060] mb-8">
            {t('booking_success_detail')}
          </p>
          <a
            href={getWhatsAppLink(t('booking_whatsapp_msg_sent'))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#25d366] text-[#0b3d2a] font-semibold rounded-full hover:bg-[#1da851] transition-colors"
          >
            <MessageCircle size={18} /> {t('booking_success_whatsapp')}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 bg-[#2d5016] overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(/images/hero/wadi-rum-hero.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('booking_hero_title')}
          </h1>
          <p className="text-white/80 mt-4 max-w-2xl mx-auto">
            {t('booking_hero_sub')}
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#faf7f0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Honeypot field — hidden from real users, bots tend to fill it */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
            />
            {/* Your info */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#1a1a0f] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                {t('booking_section1_title')}
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-1">{t('booking_name_label')} *</label>
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder={t('booking_name_placeholder')}
                    className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-1">{t('booking_email_label')} *</label>
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-1">{t('booking_whatsapp_label')}</label>
                  <input
                    name="whatsapp"
                    type="tel"
                    placeholder={t('booking_whatsapp_placeholder')}
                    className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-1">{t('booking_travelers_label')}</label>
                  <select
                    name="travelers"
                    className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                  >
                    <option value="">{t('booking_travelers_select')}</option>
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4</option>
                    <option>5+</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-[#4a4535] mb-1">{t('booking_dates_label')}</label>
                  <input
                    name="dates"
                    type="text"
                    placeholder={t('booking_dates_placeholder')}
                    className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                  />
                </div>
              </div>
            </div>

            {/* Tours */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#1a1a0f] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                {t('booking_section2_title')}
              </h2>
              <p className="text-sm text-[#7a7060] mb-6">
                {t('booking_section2_sub')}
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {tours.map((tour) => {
                  const active = selectedTours.includes(tour.title);
                  return (
                    <label
                      key={tour.id}
                      className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                        active
                          ? 'border-[#2d5016] bg-[#2d5016]/5'
                          : 'border-[#e0d5c5] hover:border-[#c0622a]/50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={active}
                        onChange={() => toggle(selectedTours, setSelectedTours, tour.title)}
                        className="mt-1 accent-[#2d5016]"
                      />
                      <span>
                        <span className="block text-sm font-semibold text-[#1a1a0f]">{tour.title}</span>
                        <span className="block text-xs text-[#7a7060]">
                          {tour.duration} · {t('tour_from')} ${tour.price}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Adventures */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#1a1a0f] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                {t('booking_section3_title')}
              </h2>
              <p className="text-sm text-[#7a7060] mb-6">
                {t('booking_section3_sub')}
              </p>
              {adventureCategories.map((cat) => {
                const list = adventures.filter((a) => a.category === cat.id);
                if (!list.length) return null;
                return (
                  <div key={cat.id} className="mb-6 last:mb-0">
                    <h3 className="text-sm font-bold text-[#4a4535] uppercase tracking-wide mb-2.5">
                      {cat.emoji} {localizedCatLabel(cat.id, t)}
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {list.map((adv) => {
                        const locAdv = getLocalizedAdventure(adv, lang);
                        const label = `${adv.title} (${adv.location})`;
                        const active = selectedAdventures.includes(label);
                        return (
                          <label
                            key={adv.id}
                            className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                              active
                                ? 'border-[#2d5016] bg-[#2d5016]/5'
                                : 'border-[#e0d5c5] hover:border-[#c0622a]/50'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={active}
                              onChange={() => toggle(selectedAdventures, setSelectedAdventures, label)}
                              className="mt-1 accent-[#2d5016]"
                            />
                            <span>
                              <span className="block text-sm font-semibold text-[#1a1a0f]">
                                {adv.emoji} {locAdv.title}
                              </span>
                              <span className="block text-xs text-[#7a7060]">{adv.location} · {adv.duration}</span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Notes */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#1a1a0f] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                {t('booking_section4_title')}
              </h2>
              <p className="text-sm text-[#7a7060] mb-4">
                {t('booking_section4_sub')}
              </p>
              <textarea
                name="notes"
                rows={5}
                placeholder={t('booking_notes_placeholder')}
                className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0] resize-none"
              />
            </div>

            {/* Submit */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm text-center">
              <button
                type="submit"
                disabled={createBooking.isPending}
                className="inline-flex items-center gap-2 px-10 py-3.5 bg-[#a04d1c] text-white font-semibold rounded-full hover:bg-[#8a4118] transition-colors disabled:opacity-60"
              >
                <Send size={18} />
                {createBooking.isPending ? t('booking_submit_pending') : t('booking_submit')}
              </button>
              {createBooking.isError && (
                <p className="text-sm text-red-700 mt-3">
                  {t('booking_error')}{' '}
                  <a className="underline" href={getWhatsAppLink(t('booking_whatsapp_msg_error'))} target="_blank" rel="noopener noreferrer">
                    {t('booking_error_whatsapp')}
                  </a>.
                </p>
              )}
              <p className="text-xs text-[#7a7060] mt-4">
                {t('booking_footer_note')}
              </p>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
