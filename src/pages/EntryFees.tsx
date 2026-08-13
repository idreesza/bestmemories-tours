import { Link } from 'react-router';
import { MessageCircle, Ticket } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { entranceFees, guideFees } from '@/data/entry-fees';
import { getLocalizedPath } from '@/i18n';
import { UserRound } from 'lucide-react';

export default function EntryFees() {
  const { t, lang } = useTranslation();
  const whatsappUrl = 'https://wa.me/962796544443?text=' + encodeURIComponent(t('ef_whatsapp_msg'));

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#1a1a0f] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#e8d5a3] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            {t('plan_trip_kicker')}
          </p>
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('ef_page_title')}
          </h1>
          <p className="text-[#a89f8d] mt-4 max-w-2xl mx-auto">{t('ef_page_sub')}</p>
        </div>
      </section>

      {/* Table */}
      <section className="py-14 bg-[#faf7f0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#f5edd8] border border-[#e8d5a3] rounded-xl p-5 mb-8 flex items-start gap-3">
            <Ticket size={20} className="shrink-0 text-[#2d5016] mt-0.5" />
            <p className="text-sm text-[#4a4535] leading-relaxed">
              {t('ef_jp_note_1')}{' '}
              <a
                href="https://www.jordanpass.jo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#c0622a] font-semibold underline underline-offset-2"
              >
                Jordan Pass
              </a>
              {t('ef_jp_note_2')}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm sm:text-base bg-white rounded-xl overflow-hidden shadow-sm">
              <thead>
                <tr className="bg-[#2d5016] text-white">
                  <th className="text-start px-4 py-3 font-semibold">{t('jp_col_location')}</th>
                  <th className="text-start px-4 py-3 font-semibold">{t('ef_col_ticket_fee')}</th>
                </tr>
              </thead>
              <tbody>
                {entranceFees.map(([loc, fee], i) => (
                  <tr key={loc} className={i % 2 === 1 ? 'bg-[#f5edd8]/60' : ''}>
                    <td className="px-4 py-3 border-b border-[#e8e0d0] text-[#1a1a0f]">{t(loc)}</td>
                    <td className="px-4 py-3 border-b border-[#e8e0d0] text-[#1a1a0f] font-medium">
                      {fee}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Private Guide Prices */}
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#1a1a0f] mt-14 mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('ef_guide_title')}
          </h2>

          <div className="bg-[#f5edd8] border border-[#e8d5a3] rounded-xl p-5 mb-8 flex items-start gap-3">
            <UserRound size={20} className="shrink-0 text-[#2d5016] mt-0.5" />
            <p className="text-sm text-[#4a4535] leading-relaxed">{t('ef_guide_note')}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm sm:text-base bg-white rounded-xl overflow-hidden shadow-sm">
              <thead>
                <tr className="bg-[#2d5016] text-white">
                  <th className="text-start px-4 py-3 font-semibold">{t('jp_col_location')}</th>
                  <th className="text-start px-4 py-3 font-semibold">{t('jp_col_guide')}</th>
                </tr>
              </thead>
              <tbody>
                {guideFees.map(([loc, fee], i) => (
                  <tr key={loc} className={i % 2 === 1 ? 'bg-[#f5edd8]/60' : ''}>
                    <td className="px-4 py-3 border-b border-[#e8e0d0] text-[#1a1a0f]">{t(loc)}</td>
                    <td className="px-4 py-3 border-b border-[#e8e0d0] text-[#1a1a0f] font-medium">
                      {fee === 'included' ? t('ef_included') : fee}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-[#7a7060] mt-4">{t('ef_currency_note')}</p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1a1a0f] py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-2xl sm:text-3xl font-bold text-white mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('ef_cta_title')}
          </h2>
          <p className="text-[#a89f8d] mb-6">{t('ef_cta_sub')}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25d366] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#1fb857] transition-colors"
            >
              <MessageCircle size={18} />
              {t('whatsapp_float')}
            </a>
            <Link
              to={getLocalizedPath('/tours', lang)}
              className="inline-flex items-center gap-2 bg-white/10 text-white font-semibold px-6 py-3 rounded-full hover:bg-white/20 transition-colors"
            >
              {t('browse_tours')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
