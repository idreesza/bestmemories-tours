import { useState, useMemo } from 'react';
import { Link } from 'react-router';
import { useTranslation } from '@/hooks/useTranslation';
import { tours, tourCategories, getWhatsAppLink, tierPrice, formatPrice, type Tour } from '@/data/tours';
import { getTourDetailByTourId } from '@/data/tour-details';
import { MessageCircle, Users, Baby, BadgePercent } from 'lucide-react';
import { t as translate, type TranslationKey } from '@/i18n';

const entranceFees: [TranslationKey, string][] = [
  ['loc_mount_nebo', '3 JD'],
  ['loc_madaba_churches', '11 JD'],
  ['loc_baptism_site', '12 JD'],
  ['loc_petra', '50 JD'],
  ['loc_wadi_rum', '7 JD'],
  ['loc_ajloun_castle', '3 JD'],
  ['loc_jerash', '10 JD'],
  ['loc_umm_qais', '5 JD'],
  ['loc_blue_mosque', '1 JD'],
  ['loc_roman_theater', '2 JD'],
  ['loc_citadel', '3 JD'],
];

const guideFees: [TranslationKey, string][] = [
  ['loc_petra', '50 JD'],
  ['loc_citadel', '30 JD'],
  ['loc_jerash', '30 JD'],
  ['loc_ajloun_castle', '15 JD'],
  ['loc_umm_qais', '15 JD'],
  ['loc_baptism_site', 'included'],
  ['loc_roman_theater', '20 JD'],
];

function PricingTable({ tour }: { tour: Tour }) {
  return (
    <div className="border border-[#e8e0d0] rounded-xl overflow-hidden mb-4">
      <div className="flex justify-between items-center px-3.5 py-2.5 bg-[#2d5016] text-white">
        <span className="text-sm text-white/85">{translate('pt_1_guest')}</span>
        <span className="text-lg font-bold">{formatPrice(tour.price)}</span>
      </div>
      <div className="flex justify-between items-center px-3.5 py-2 border-b border-[#e8e0d0] text-sm">
        <span className="text-[#4a4535]">{translate('pt_2_guests')}</span>
        <span className="font-semibold text-[#1a1a0f]">
          {formatPrice(tierPrice(tour.price, 2))}
          <span className="text-[11px] text-[#7a7060] font-normal ml-1">{translate('pt_off_20')}</span>
        </span>
      </div>
      {tour.groupPricingOnRequest ? (
        <div className="flex justify-between items-center px-3.5 py-2 text-sm">
          <span className="text-[#4a4535]">{translate('pt_3_4_guests')}</span>
          <span className="font-semibold text-[#1a1a0f]">
            {translate('pt_ask_whatsapp')}
            <span className="text-[11px] text-[#7a7060] font-normal ml-1">{translate('pt_group_rates')}</span>
          </span>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center px-3.5 py-2 border-b border-[#e8e0d0] text-sm">
            <span className="text-[#4a4535]">{translate('pt_3_guests')}</span>
            <span className="font-semibold text-[#1a1a0f]">
              {formatPrice(tierPrice(tour.price, 3))}
              <span className="text-[11px] text-[#7a7060] font-normal ml-1">{translate('pt_off_30')}</span>
            </span>
          </div>
          <div className="flex justify-between items-center px-3.5 py-2 text-sm">
            <span className="text-[#4a4535]">{translate('pt_4_guests')}</span>
            <span className="font-semibold text-[#1a1a0f]">
              {formatPrice(tierPrice(tour.price, 4))}
              <span className="text-[11px] text-[#7a7060] font-normal ml-1">{translate('pt_off_40')}</span>
            </span>
          </div>
        </>
      )}
    </div>
  );
}

export default function Tours() {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = useMemo(() => {
    if (activeFilter === 'all') return tours;
    return tours.filter((tour) => tour.category.includes(activeFilter));
  }, [activeFilter]);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-16 lg:py-20 bg-gradient-to-br from-[#2d5016] via-[#3d6b1f] to-[#8a4318] overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#e8d5a3] text-xs sm:text-sm font-semibold tracking-[0.2em] mb-3">
            {t('tours_hero_eyebrow')}
          </p>
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('page_tours_title')}
          </h1>
          <p className="text-white/85 mt-4 max-w-xl mx-auto text-lg">
            {t('tours_hero_sub')}
          </p>

          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {tourCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-4 py-2 text-sm font-medium rounded-full border transition-colors ${
                  activeFilter === cat.id
                    ? 'bg-[#c0622a] border-[#c0622a] text-white'
                    : 'bg-white/15 border-white/35 text-white hover:bg-[#c0622a] hover:border-[#c0622a]'
                }`}
              >
                {t(cat.labelKey)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing explanation bar */}
      <section className="bg-[#2d5016] border-t border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center sm:items-stretch divide-y sm:divide-y-0 sm:divide-x divide-white/20">
            {[
              { icon: <Users size={22} />, label: t('pricing_guest_1'), desc: t('pricing_guest_1_desc') },
              { icon: <BadgePercent size={22} />, label: t('pricing_guest_2'), desc: t('pricing_guest_2_desc') },
              { icon: <BadgePercent size={22} />, label: t('pricing_guest_3'), desc: t('pricing_guest_3_desc') },
              { icon: <BadgePercent size={22} />, label: t('pricing_guest_4'), desc: t('pricing_guest_4_desc') },
              { icon: <Baby size={22} />, label: t('pricing_children'), desc: t('pricing_children_desc') },
            ].map((rule) => (
              <div key={rule.label} className="flex items-center gap-3 px-6 py-3 text-white w-full sm:w-auto justify-center">
                <span className="text-[#e8d5a3]">{rule.icon}</span>
                <div>
                  <p className="font-semibold text-sm leading-tight">{rule.label}</p>
                  <p className="text-xs text-white/75">{rule.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-white/85 text-sm mt-4">
            <strong>{t('pricing_jp_bold')}</strong> {t('pricing_jp_text')}{' '}
            <a href="#jordan-pass" className="text-[#e8d5a3] underline underline-offset-2">
              {t('pricing_jp_link')}
            </a>.
          </p>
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
              return (
                <div
                  key={tour.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-52 overflow-hidden shrink-0">
                    <img
                      src={tour.image}
                      alt={`${tour.title} — Best Memories Jordan`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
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
                      {tour.title}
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
