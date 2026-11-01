import { Link, useParams } from 'react-router';
import OptimizedImage from '@/components/OptimizedImage';
import { getAdventureBySlug, adventures, adventureCategories, type AdventureCategory } from '@/data/adventures';
import { getLocalizedAdventure } from '@/data/adventure-i18n';
import NotFound from '@/pages/NotFound';
import { AlertTriangle, Calendar, ChevronRight, Clock, MapPin, Shield, Check, ArrowLeft } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { getLocalizedPath, type TranslationKey } from '@/i18n';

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

export default function AdventureDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useTranslation();
  const sourceAdv = slug ? getAdventureBySlug(slug) : undefined;
  const adv = sourceAdv ? getLocalizedAdventure(sourceAdv, lang) : undefined;

  if (!adv) return <NotFound />;

  const catInfo = adventureCategories.find((c) => c.id === adv.category)!;
  const localizedCatName = localizedCatLabel(adv.category, t);

  const severityLabel =
    adv.weatherSeverity === 'critical' ? t('adv_severity_critical')
    : adv.weatherSeverity === 'high'   ? t('adv_severity_high')
    : t('adv_severity_moderate');

  const severityStyles = {
    moderate: { box: 'bg-amber-50 border-amber-200', icon: 'text-amber-600', heading: 'text-amber-800', body: 'text-amber-700', badge: 'bg-amber-100 text-amber-800' },
    high:     { box: 'bg-orange-50 border-orange-300', icon: 'text-orange-600', heading: 'text-orange-800', body: 'text-orange-700', badge: 'bg-orange-100 text-orange-800' },
    critical: { box: 'bg-red-50 border-red-300', icon: 'text-red-600', heading: 'text-red-800', body: 'text-red-700', badge: 'bg-red-100 text-red-800' },
  };
  const sev = severityStyles[adv.weatherSeverity];

  // Related: same category, exclude self, up to 3
  const related = adventures
    .filter((a) => a.category === adv.category && a.slug !== adv.slug)
    .slice(0, 3);

  const adventuresPath = getLocalizedPath('/adventures', lang);

  return (
    <div className="pt-20">
      {/* ── Hero ── */}
      <section className="relative h-[50vh] min-h-[340px] overflow-hidden">
        <OptimizedImage
          src={adv.image}
          alt={adv.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/20" />
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-white/75 text-sm mb-3">
            <ol className="flex items-center gap-1.5 flex-wrap">
              <li><Link to={getLocalizedPath('/', lang)} className="hover:text-white">{t('nav_home')}</Link></li>
              <li aria-hidden="true"><ChevronRight size={13} /></li>
              <li><Link to={adventuresPath} className="hover:text-white">{t('nav_adventures')}</Link></li>
              <li aria-hidden="true"><ChevronRight size={13} /></li>
              <li><Link to={`${adventuresPath}?category=${adv.category}`} className="hover:text-white">{localizedCatName}</Link></li>
              <li aria-hidden="true"><ChevronRight size={13} /></li>
              <li className="text-white font-medium" aria-current="page">{adv.title}</li>
            </ol>
          </nav>

          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {adv.emoji}{' '}
            {lang === 'en' && adv.slug === 'rock-climbing-jordan'
              ? 'Rock Climbing in Wadi Rum, Jordan'
              : adv.title}
          </h1>

          {/* Info pills */}
          <div className="flex flex-wrap gap-3 text-sm text-white/90">
            <span className="flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-full">
              <MapPin size={14} /> {adv.location}
            </span>
            <span className="flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-full">
              <Shield size={14} /> {adv.experienceLevel}
            </span>
            <span className="flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-full">
              <Clock size={14} /> {adv.duration}
            </span>
            <span className="flex items-center gap-1.5 bg-[#2d5016]/80 px-3 py-1.5 rounded-full">
              {catInfo.emoji} {localizedCatName}
            </span>
          </div>
        </div>
      </section>

      {/* ── Main content ── */}
      <section className="py-12 bg-[#faf7f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-10">

          {/* ── Left: editorial ── */}
          <div className="lg:col-span-2">
            <Link
              to={adventuresPath}
              className="inline-flex items-center gap-1.5 text-[#2d5016] text-sm font-semibold hover:underline mb-8"
            >
              <ArrowLeft size={15} /> {t('adv_all_adventures')}
            </Link>

            {/* Description */}
            <h2 className="text-2xl font-bold text-[#1a1a0f] mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>
              {t('adv_about')}
            </h2>
            {adv.description.map((para, i) => (
              <p key={i} className="text-[#4a4535] leading-relaxed mb-4">{para}</p>
            ))}

            {adv.secondaryImage && (
              <figure className="my-8">
                <OptimizedImage
                  src={adv.secondaryImage.src}
                  alt={adv.secondaryImage.alt}
                  loading="lazy"
                  className="w-full max-w-md mx-auto rounded-2xl border border-[#e8d5a3] shadow-md"
                />
                {adv.secondaryImage.caption && (
                  <figcaption className="text-sm text-[#7a7060] text-center mt-3 italic">
                    {adv.secondaryImage.caption}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Info grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-10">
              {[
                { icon: <MapPin size={18} />, label: t('adv_location'), value: adv.location },
                { icon: <Shield size={18} />, label: t('adv_experience'), value: adv.experienceLevel },
                { icon: <Clock size={18} />, label: t('adv_duration'), value: adv.duration },
                { icon: <Calendar size={18} />, label: t('adv_best_season'), value: adv.bestTime },
              ].map(({ icon, label, value }) => (
                <div key={label} className="bg-white rounded-xl p-4 border border-[#e8d5a3] shadow-sm text-center">
                  <div className="text-[#2d5016] flex justify-center mb-1">{icon}</div>
                  <p className="text-xs text-[#7a7060] uppercase tracking-wide font-semibold mb-1">{label}</p>
                  <p className="text-sm font-semibold text-[#1a1a0f] leading-tight">{value}</p>
                </div>
              ))}
            </div>

            {/* What's included */}
            <h2 className="text-2xl font-bold text-[#1a1a0f] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              {t('adv_included')}
            </h2>
            <ul className="grid sm:grid-cols-2 gap-3 mb-10">
              {adv.includes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 bg-white rounded-xl p-3.5 border border-[#e8d5a3] shadow-sm">
                  <Check size={16} className="text-[#2d5016] mt-0.5 shrink-0" />
                  <span className="text-[#4a4535] text-sm">{item}</span>
                </li>
              ))}
            </ul>

            {/* Optional extra sections */}
            {adv.extras?.map((extra) => (
              <div key={extra.heading} className="mb-10">
                <h2 className="text-2xl font-bold text-[#1a1a0f] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {extra.heading}
                </h2>
                <ul className="space-y-2">
                  {extra.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[#4a4535] text-sm">
                      <span className="text-[#c0622a] mt-1 shrink-0">▸</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Best time box */}
            <div className="bg-[#f5edd8] border border-[#e8d5a3] rounded-2xl p-6 mb-6">
              <h3 className="text-lg font-bold text-[#1a1a0f] mb-2 flex items-center gap-2">
                📅 {t('adv_best_time')}
              </h3>
              <p className="text-[#4a4535] font-semibold mb-1">{adv.bestTime}</p>
              <p className="text-[#7a7060] text-sm">{adv.bestTimeTemps}</p>
              <p className="text-[#7a7060] text-sm mt-1">
                <strong>{t('adv_prime_months')}</strong> {adv.bestTimeMonths}
              </p>
            </div>

            {/* Weather warning box */}
            <div className={`border rounded-2xl p-6 ${sev.box}`}>
              <h3 className={`text-lg font-bold mb-2 flex items-center gap-2 ${sev.heading}`}>
                <AlertTriangle size={20} className={sev.icon} />
                {severityLabel}
              </h3>
              <p className={`text-sm leading-relaxed ${sev.body}`}>{adv.weatherWarning}</p>
            </div>
          </div>

          {/* ── Sidebar ── */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-5">
              {/* Quick facts card */}
              <div className="bg-white rounded-2xl border border-[#e8d5a3] shadow-sm overflow-hidden">
                <div className="bg-[#2d5016] px-5 py-4">
                  <h3 className="text-white font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {t('adv_quick_facts')}
                  </h3>
                </div>
                <div className="divide-y divide-[#f0e8d8]">
                  {[
                    [t('adv_location'), adv.location],
                    [t('adv_experience'), adv.experienceLevel],
                    [t('adv_duration'), adv.duration],
                    [t('adv_best_season'), adv.bestTime],
                    [t('adv_category_label'), `${catInfo.emoji} ${localizedCatName}`],
                  ].map(([k, v]) => (
                    <div key={k} className="px-5 py-3.5 flex justify-between gap-3 text-sm">
                      <span className="text-[#7a7060] shrink-0">{k}</span>
                      <span className="text-[#1a1a0f] font-semibold text-right">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Severity badge */}
              <div className={`rounded-2xl border px-5 py-4 ${sev.box}`}>
                <p className={`text-xs font-semibold uppercase tracking-wide mb-1 ${sev.heading}`}>{t('adv_weather_sensitivity')}</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${sev.badge}`}>
                  {adv.weatherSeverity === 'critical' ? '⚠️ ' : adv.weatherSeverity === 'high' ? '🔶 ' : '🟡 '}
                  {severityLabel}
                </span>
              </div>

              {/* WhatsApp CTA */}
              <div className="bg-white rounded-2xl border border-[#e8d5a3] shadow-sm p-5">
                <h3 className="font-bold text-[#1a1a0f] mb-2">{t('adv_interested_title')}</h3>
                <p className="text-[#7a7060] text-sm mb-4">
                  {t('adv_interested_body')}
                </p>
                <p className="text-[#7a7060] text-xs mb-4">
                  Activities booked upon arrival to ensure optimal weather and seasonal conditions
                </p>
                <a
                  href={`https://wa.me/962796544443?text=Hi! I'm interested in ${encodeURIComponent(adv.title)} in Jordan. Can you recommend a good operator?`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-[#25d366] text-[#0b3d2a] font-bold rounded-xl hover:bg-[#1da851] transition-colors text-sm"
                >
                  💬 {t('adv_ask_whatsapp')}
                </a>
                <p className="text-center text-xs text-[#7a7060] mt-3">{t('adv_whatsapp_reply')}</p>
              </div>

              {/* Back to hub */}
              <Link
                to={adventuresPath}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-[#f5edd8] text-[#2d5016] font-semibold rounded-xl hover:bg-[#e8d5a3] transition-colors text-sm"
              >
                <ArrowLeft size={15} /> {t('adv_all_adventures')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Related adventures ── */}
      {related.length > 0 && (
        <section className="py-12 bg-white border-t border-[#e8d5a3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#1a1a0f] mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
              {t('adv_more_category').replace('{category}', localizedCatName)}
            </h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {related.map((rel) => {
                const locRel = getLocalizedAdventure(rel, lang);
                return (
                  <Link
                    key={rel.id}
                    to={getLocalizedPath(`/adventures/${rel.slug}`, lang)}
                    className="group bg-[#faf7f0] rounded-2xl overflow-hidden border border-[#e8d5a3] hover:border-[#c0622a]/30 hover:shadow-md transition-all"
                  >
                    <div className="h-36 overflow-hidden">
                      <OptimizedImage
                        src={rel.image}
                        alt={locRel.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-[#1a1a0f] mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {rel.emoji} {locRel.title}
                      </h3>
                      <p className="text-[#7a7060] text-xs">{rel.location}</p>
                      <p className="text-[#4a4535] text-sm mt-2 line-clamp-2">{locRel.shortDescription}</p>
                      <p className="text-[#c0622a] text-sm font-semibold mt-3 flex items-center gap-1">
                        {t('adv_learn_more')} <ChevronRight size={13} />
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
