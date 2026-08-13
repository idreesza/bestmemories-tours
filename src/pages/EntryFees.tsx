import { Link } from 'react-router';
import { MessageCircle, Ticket } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { entranceFees, guideFees } from '@/data/entry-fees';
import { UserRound } from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/962796544443?text=' +
  encodeURIComponent('Hello! I have a question about entry ticket prices and the Jordan Pass.');

export default function EntryFees() {
  const { t } = useTranslation();

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#1a1a0f] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#e8d5a3] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Plan Your Trip
          </p>
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Entry Ticket Prices
          </h1>
          <p className="text-[#a89f8d] mt-4 max-w-2xl mx-auto">
            Official entrance fees for Jordan's most visited sites, for travelers paying at the
            gate without a Jordan Pass.
          </p>
        </div>
      </section>

      {/* Table */}
      <section className="py-14 bg-[#faf7f0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#f5edd8] border border-[#e8d5a3] rounded-xl p-5 mb-8 flex items-start gap-3">
            <Ticket size={20} className="shrink-0 text-[#2d5016] mt-0.5" />
            <p className="text-sm text-[#4a4535] leading-relaxed">
              These are standalone entry fees paid at each site. If you hold a{' '}
              <a
                href="https://www.jordanpass.jo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#c0622a] font-semibold underline underline-offset-2"
              >
                Jordan Pass
              </a>
              , many of these sites — including Petra, Wadi Rum, Jerash and more — are already
              covered, and the pass also waives your tourist visa fee.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm sm:text-base bg-white rounded-xl overflow-hidden shadow-sm">
              <thead>
                <tr className="bg-[#2d5016] text-white">
                  <th className="text-left px-4 py-3 font-semibold">{t('jp_col_location')}</th>
                  <th className="text-left px-4 py-3 font-semibold">
                    Ticket Fee (without Jordan Pass)
                  </th>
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
            Private Guide Prices
          </h2>

          <div className="bg-[#f5edd8] border border-[#e8d5a3] rounded-xl p-5 mb-8 flex items-start gap-3">
            <UserRound size={20} className="shrink-0 text-[#2d5016] mt-0.5" />
            <p className="text-sm text-[#4a4535] leading-relaxed">
              These are optional local guide fees paid directly on-site if you'd like a licensed
              site guide at a specific attraction. They are separate from our private tour
              packages, which always include your own professional driver.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm sm:text-base bg-white rounded-xl overflow-hidden shadow-sm">
              <thead>
                <tr className="bg-[#2d5016] text-white">
                  <th className="text-left px-4 py-3 font-semibold">{t('jp_col_location')}</th>
                  <th className="text-left px-4 py-3 font-semibold">Guide Price</th>
                </tr>
              </thead>
              <tbody>
                {guideFees.map(([loc, fee], i) => (
                  <tr key={loc} className={i % 2 === 1 ? 'bg-[#f5edd8]/60' : ''}>
                    <td className="px-4 py-3 border-b border-[#e8e0d0] text-[#1a1a0f]">{t(loc)}</td>
                    <td className="px-4 py-3 border-b border-[#e8e0d0] text-[#1a1a0f] font-medium">
                      {fee === 'included' ? 'Included With Ticket Price' : fee}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-[#7a7060] mt-4">
            Prices are in Jordanian Dinars (JD) and may change — we'll always confirm current fees
            when you book with us.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1a1a0f] py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-2xl sm:text-3xl font-bold text-white mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Not sure if the Jordan Pass is worth it for your trip?
          </h2>
          <p className="text-[#a89f8d] mb-6">
            Tell us your itinerary on WhatsApp and we'll do the math for you — or browse our
            private tours with transparent pricing.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25d366] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#1fb857] transition-colors"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </a>
            <Link
              to="/tours"
              className="inline-flex items-center gap-2 bg-white/10 text-white font-semibold px-6 py-3 rounded-full hover:bg-white/20 transition-colors"
            >
              Browse Tours
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
