import { useState, useMemo } from 'react';
import { Link } from 'react-router';
import OptimizedImage from '@/components/OptimizedImage';
import { useTranslation } from '@/hooks/useTranslation';
import {
  tours,
  tourCategories,
  getWhatsAppLink,
  groupTotal,
  formatPrice,
  getLocalizedTourTitle,
  type Tour,
} from '@/data/tours';
import { getTourDetailByTourId } from '@/data/tour-details';
import { MessageCircle } from 'lucide-react';
import { t as translate } from '@/i18n';
import JordanDestinationMap from '@/components/JordanDestinationMap';

import { entranceFees, guideFees } from '@/data/entry-fees';

function PricingTable({ tour }: { tour: Tour }) {
  const [guests, setGuests] = useState<number | '20+'>(4);
  const pricedGuests = guests === '20+' ? 20 : guests;
  const fourGuestRate = groupTotal(tour.price, 4) / 4;
  const selectedRate =
    pricedGuests >= 4
      ? fourGuestRate
      : groupTotal(tour.price, pricedGuests as 1 | 2 | 3) / pricedGuests;
  const perPerson = Math.round(selectedRate * 100) / 100;

  return (
    <div className="border border-[#e8e0d0] rounded-xl overflow-hidden mb-4">
      <div className="px-3.5 py-3 bg-[#2d5016] text-white">
        <div className="flex justify-between items-end gap-3 mb-3">
          <label htmlFor={`guests-${tour.id}`} className="text-sm text-white/85">
            Guests
          </label>
          <span className="text-right">
            <strong className="text-2xl">{formatPrice(perPerson)}</strong>
            <span className="block text-[11px] text-white/80">{translate('tour_per_person')}</span>
          </span>
        </div>
        <select
          id={`guests-${tour.id}`}
          value={guests}
          onChange={(event) =>
            setGuests(event.target.value === '20+' ? '20+' : Number(event.target.value))
          }
          aria-label="Number of guests"
          className="w-full rounded-lg border border-white/25 bg-white/15 px-3 py-2 text-sm font-semibold text-white outline-none focus:border-[#e8d5a3] [&>option]:text-[#1a1a0f]"
        >
          {Array.from({ length: 19 }, (_, index) => index + 1).map((count) => (
            <option key={count} value={count}>
              {count} {count === 1 ? 'guest' : 'guests'}
            </option>
          ))}
          <option value="20+">20+ guests</option>
        </select>
      </div>
    </div>
  );
}

export default function Tours() {
  const { t, lang } = useTranslation();
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = useMemo(() => {
    if (activeFilter === 'all') return tours;
    return tours.filter((tour) => tour.category.includes(activeFilter));
  }, [activeFilter]);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#182e10] via-[#2d5016] to-[#8a4318] py-0">
        <div className="relative z-10 mx-auto max-w-7xl px-0 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <div className="relative z-20 px-4 py-12 text-center sm:py-16 lg:px-0 lg:py-20 lg:text-left">
              <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#e8d5a3] sm:text-sm">
                {t('tours_hero_eyebrow')}
              </p>
              <h1
                className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {t('page_tours_title')}
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/85 lg:mx-0">
                {t('tours_hero_sub')}
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start">
                {tourCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveFilter(cat.id)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      activeFilter === cat.id
                        ? 'border-[#c0622a] bg-[#c0622a] text-white'
                        : 'border-white/35 bg-white/15 text-white hover:border-[#c0622a] hover:bg-[#c0622a]'
                    }`}
                  >
                    {t(cat.labelKey)}
                  </button>
                ))}
              </div>
              <p className="mt-5 text-sm text-white/60">
                Hover or tap a destination to preview the places your private tour can reach.
              </p>
            </div>

            <JordanDestinationMap className="lg:aspect-auto lg:h-[720px] lg:min-h-0 lg:w-[440px] lg:justify-self-end" />
          </div>
        </div>
      </section>

      {/* Tour Grid */}
      <section className="py-12 bg-[#faf7f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#7a7060] text-sm mb-6">
            {t('tours_showing').replace('{count}', String(filtered.length))}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((tour) => {
              const detail = getTourDetailByTourId(tour.id);
              const localizedTitle = getLocalizedTourTitle(tour, lang);
              return (
                <div
                  key={tour.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-52 overflow-hidden shrink-0">
                    <OptimizedImage
                      src={tour.image}
                      alt={`${localizedTitle} — Best Memories Jordan`}
                      width={960}
                      height={640}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 bg-[#2d5016] text-white text-xs font-semibold rounded-full">
                      {tour.duration}
                    </span>
                    <span className="absolute top-3 right-3 px-3 py-1 bg-[#c0622a] text-white text-xs font-semibold rounded-full">
                      {t('tour_private')}
                    </span>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-bold text-[#1a1a0f] text-lg mb-1.5 leading-snug" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {localizedTitle}
                    </h3>

                    {tour.stops && (
                      <p className="text-xs text-[#7a7060] mb-3 leading-relaxed">
                        {tour.stops.join(' · ')}
                      </p>
                    )}

                    <div className="text-xs text-[#4a4535] mb-4 px-3 py-2 bg-[#f5edd8] rounded-lg border-l-[3px] border-[#2d5016]">
                      <span className="font-semibold text-[#2d5016] mr-1">{t('tour_included_label')}</span>
                      {tour.includes.join(' + ')}
                    </div>

                    <PricingTable tour={tour} />

                    {tour.optionals && (
                      <div className="mb-4 px-3 py-2.5 bg-[#fff8f0] border border-[#f0d5b0] rounded-lg">
                        <p className="text-[11px] font-semibold text-[#8a4318] mb-1">{t('tour_optionals_label')}</p>
                        <ul className="list-disc pl-4 space-y-0.5">
                          {tour.optionals.map((opt) => (
                            <li key={opt} className="text-xs text-[#4a4535]">{opt}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="mt-auto flex flex-col gap-2">
                      <a
                        href={getWhatsAppLink(tour.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 py-3 bg-[#25d366] text-[#0b3d2a] text-sm font-semibold rounded-full hover:bg-[#1da851] transition-colors"
                      >
                        <MessageCircle size={18} />
                        {t('tour_book_whatsapp')}
                      </a>
                      {detail && (
                        <Link
                          to={`/tours/${detail.slug}`}
                          className="py-2.5 border border-[#2d5016] text-[#2d5016] text-sm font-semibold rounded-full hover:bg-[#2d5016] hover:text-white transition-colors text-center"
                        >
                          {t('tour_details')}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-[#7a7060] text-lg">{t('tours_no_match')}</p>
              <button
                onClick={() => setActiveFilter('all')}
                className="mt-4 px-6 py-2 bg-[#2d5016] text-white rounded-full hover:bg-[#3d6b1f] transition-colors"
              >
                {t('tours_show_all')}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Jordan Pass section */}
      <section id="jordan-pass" className="py-16 bg-[#f5edd8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 max-w-3xl mx-auto">
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#1a1a0f] mb-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {t('jp_title')}
            </h2>
            <p className="text-[#4a4535]">
              {t('jp_intro')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold text-[#2d5016] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                {t('jp_entrance_title')}
              </h3>
              <table className="w-full text-sm bg-white rounded-xl overflow-hidden shadow-sm">
                <thead>
                  <tr className="bg-[#2d5016] text-white">
                    <th className="text-left px-4 py-3 font-semibold">{t('jp_col_location')}</th>
                    <th className="text-left px-4 py-3 font-semibold">{t('jp_col_ticket')}</th>
                  </tr>
                </thead>
                <tbody>
                  {entranceFees.map(([loc, fee], i) => (
                    <tr key={loc} className={i % 2 === 1 ? 'bg-[#f5edd8]/60' : ''}>
                      <td className="px-4 py-2.5 border-b border-[#e8e0d0] text-[#1a1a0f]">{t(loc)}</td>
                      <td className="px-4 py-2.5 border-b border-[#e8e0d0] text-[#1a1a0f]">{fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#2d5016] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                {t('jp_guide_title')}
              </h3>
              <table className="w-full text-sm bg-white rounded-xl overflow-hidden shadow-sm">
                <thead>
                  <tr className="bg-[#2d5016] text-white">
                    <th className="text-left px-4 py-3 font-semibold">{t('jp_col_location')}</th>
                    <th className="text-left px-4 py-3 font-semibold">{t('jp_col_guide')}</th>
                  </tr>
                </thead>
                <tbody>
                  {guideFees.map(([loc, fee], i) => (
                    <tr key={loc} className={i % 2 === 1 ? 'bg-[#f5edd8]/60' : ''}>
                      <td className="px-4 py-2.5 border-b border-[#e8e0d0] text-[#1a1a0f]">{t(loc)}</td>
                      <td className="px-4 py-2.5 border-b border-[#e8e0d0] text-[#1a1a0f]">{fee === 'included' ? t('jp_included_ticket') : fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-xs text-[#7a7060] mt-3 px-3 py-2.5 bg-[#fff8f0] rounded-lg border-l-[3px] border-[#c0622a]">
                {t('jp_guide_note')}
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start bg-white rounded-xl px-6 py-5 shadow-sm border-l-4 border-[#2d5016] max-w-3xl mx-auto">
            <span className="text-2xl shrink-0" aria-hidden="true">💳</span>
            <p className="text-sm text-[#4a4535] leading-relaxed">
              <strong>{t('jp_tip_bold')}</strong> {t('jp_tip')}{' '}
              <a
                href="https://www.jordanpass.jo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2d5016] underline underline-offset-2 font-medium"
              >
                {t('jp_tip_link')}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-[#2d5016] text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="text-2xl sm:text-3xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('tours_cta_title')}
          </h2>
          <p className="text-white/85 mb-8 max-w-md mx-auto">
            {t('tours_cta_sub')}
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            <a
              href={getWhatsAppLink("Hi! I'd like a custom Jordan tour quote")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#25d366] text-[#0b3d2a] font-semibold rounded-full hover:bg-[#1da851] transition-colors"
            >
              <MessageCircle size={20} />
              {t('tours_cta_whatsapp')}
            </a>
            <Link
              to="/custom-tour"
              className="inline-flex items-center px-7 py-3.5 border border-white/60 text-white font-semibold rounded-full hover:bg-white hover:text-[#2d5016] transition-colors"
            >
              {t('tours_cta_build')}
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/75">
            <span>{t('tours_cta_b1')}</span>
            <span>{t('tours_cta_b2')}</span>
            <span>{t('tours_cta_b3')}</span>
            <span>{t('tours_cta_b4')}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
