import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { adventures, adventureCategories, type AdventureCategory } from '@/data/adventures';
import { getLocalizedAdventure } from '@/data/adventure-i18n';
import { AlertTriangle, ChevronRight, Clock, MapPin } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { getLocalizedPath, type TranslationKey } from '@/i18n';

const seasonalTag = (a: { bestTime: string }) => a.bestTime;

const isCategory = (v: string | null): v is AdventureCategory =>
  adventureCategories.some((c) => c.id === v);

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

export default function Adventures() {
  const { lang, t } = useTranslation();
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  const [active, setActive] = useState<AdventureCategory | 'all'>(
    isCategory(initialCategory) ? initialCategory : 'all'
  );

  const filtered = active === 'all'
    ? adventures
    : adventures.filter((a) => a.category === active);

  return (
    <div className="pt-20">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a2e0f] via-[#2d5016] to-[#3d3015]">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('/images/wadi-rum-branded/wadi-rum-desert-panorama.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <p className="text-[#e8d5a3] text-sm font-semibold tracking-widest uppercase mb-4">
            {t('nav_adventures')}
          </p>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            🏜️ {t('adv_hero_title')}
          </h1>
          <p className="text-white/80 text-lg sm:text-xl max-w-2xl mx-auto mb-8">
            {t('adv_hero_sub')}
          </p>
          {/* Seasonal warning */}
          <div className="inline-flex items-start gap-3 bg-amber-50/10 border border-amber-300/40 rounded-2xl px-5 py-4 text-left text-amber-100 text-sm max-w-xl mx-auto">
            <AlertTriangle size={18} className="shrink-0 mt-0.5 text-amber-300" />
            <span>
              <strong>{t('adv_seasonal_note')}</strong> {t('adv_seasonal_body')}
            </span>
          </div>
        </div>
      </section>

      {/* ── Category filter ── */}
      <section className="sticky top-16 lg:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-[#e8d5a3] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-3 scrollbar-hide">
            <button
              onClick={() => setActive('all')}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                active === 'all'
                  ? 'bg-[#2d5016] text-white'
                  : 'bg-[#f5edd8] text-[#4a4535] hover:bg-[#e8d5a3]'
              }`}
            >
              {t('adv_all_adventures')}
            </button>
            {adventureCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  active === cat.id
                    ? 'bg-[#2d5016] text-white'
                    : 'bg-[#f5edd8] text-[#4a4535] hover:bg-[#e8d5a3]'
                }`}
              >
                <span>{cat.emoji}</span>
                {localizedCatLabel(cat.id, t)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Category hero when filtered ── */}
      {active !== 'all' && (() => {
        const cat = adventureCategories.find((c) => c.id === active)!;
        return (
          <div className="bg-[#f5edd8] border-b border-[#e8d5a3]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <p className="text-4xl mb-2">{cat.emoji}</p>
              <h2 className="text-2xl font-bold text-[#1a1a0f]" style={{ fontFamily: "'Playfair Display', serif" }}>
                {localizedCatLabel(cat.id, t)}
              </h2>
              <p className="text-[#7a7060] mt-1">{t((`adv_cat_${cat.id.replace(/-/g, '_')}_desc`) as TranslationKey)}</p>
            </div>
            <p className="mt-4 text-sm font-semibold text-white">Activities booked upon arrival to ensure optimal weather and seasonal conditions</p>
          </div>
        );
      })()}

      {/* ── Adventure cards grid ── */}
      <section className="py-12 bg-[#faf7f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#7a7060] text-sm mb-8">
            {filtered.length} {t('adv_all_adventures').toLowerCase()}
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((adv) => {
              const locAdv = getLocalizedAdventure(adv, lang);
              const catInfo = adventureCategories.find((c) => c.id === adv.category)!;
              return (
                <Link
                  key={adv.id}
                  to={getLocalizedPath(`/adventures/${adv.slug}`, lang)}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-[#e8d5a3]/60 hover:border-[#c0622a]/30 flex flex-col"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={adv.image}
                      alt={locAdv.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    {/* Category pill */}
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 rounded-full text-xs font-semibold text-[#4a4535]">
                      {catInfo.emoji} {localizedCatLabel(catInfo.id, t)}
                    </span>
                    {/* Popular badge */}
                    {adv.popular && (
                      <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#c0622a] rounded-full text-xs font-semibold text-white">
                        {t('adv_popular')}
                      </span>
                    )}
                    {/* Title overlay */}
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-white font-bold text-lg leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {adv.emoji} {locAdv.title}
                      </h3>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="p-4 flex flex-col flex-1">
                    {/* Meta row */}
                    <div className="flex flex-wrap gap-3 text-xs text-[#7a7060] mb-3">
                      <span className="flex items-center gap-1"><MapPin size={11} /> {adv.location}</span>
                      <span className="flex items-center gap-1"><Clock size={11} /> {adv.duration}</span>
                    </div>

                    <p className="text-[#4a4535] text-sm leading-relaxed flex-1">{locAdv.shortDescription}</p>

                    {/* Season */}
                    <div className="mt-3 pt-3 border-t border-[#f0e8d8] flex items-center justify-between">
                      <span className="text-xs bg-[#f5edd8] text-[#7a7060] px-2.5 py-1 rounded-full">
                        📅 {seasonalTag(adv)}
                      </span>
                      <span className="text-[#c0622a] text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                        {t('adv_details')} <ChevronRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── WhatsApp CTA ── */}
      <section className="py-16 bg-[#2d5016]">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            {t('adv_help_title')}
          </h2>
          <p className="text-white/80 mb-8">
            {t('adv_help_body')}
          </p>
          <a
            href="https://wa.me/962796544443?text=Hi! I'm interested in adventures in Jordan and would love some recommendations."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#25d366] text-[#0b3d2a] font-bold rounded-full hover:bg-[#1da851] transition-colors text-lg"
          >
            💬 {t('adv_chat_whatsapp')}
          </a>
        </div>
      </section>
    </div>
  );
}
