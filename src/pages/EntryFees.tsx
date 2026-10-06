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
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center justify-center gap-2 text-sm text-[#a89f8d]">
              <li>
                <Link className="hover:text-white transition-colors" to={getLocalizedPath('/', lang)}>
                  {t('nav_home')}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#e8d5a3]">
                {t('nav_entry_fees')}
              </li>
            </ol>
          </nav>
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

          {lang === 'en' && (
            <article className="mt-16 text-[#4a4535] text-base leading-7">
              <section aria-labelledby="petra-price">
                <h2
                  id="petra-price"
                  className="text-2xl sm:text-3xl font-bold text-[#1a1a0f] mb-5"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Petra ticket price in 2026
                </h2>
                <p className="mb-4">
                  The current Petra entrance fee shown in our project pricing is <strong>50 JD per
                  person</strong> for a standalone ticket bought without a Jordan Pass. This is the
                  figure most independent international visitors should place in a basic Petra
                  budget. It covers admission to the archaeological park; it is not a private tour,
                  transfer from your hotel, meal, gratuity, or optional local guide.
                </p>
                <p className="mb-4">
                  Prices are set by the relevant Jordanian authorities and can change. Treat every
                  amount on this page as planning information rather than a guarantee for a future
                  travel date. Check the official Petra visitor information shortly before travel,
                  and ask at the ticket office what the selected ticket covers before paying. Our
                  team will also reconfirm fees when arranging a trip.
                </p>
                <p className="mb-4">
                  The table above places the Petra cost beside other popular Jordan attractions.
                  That makes it easier to estimate whether separate tickets suit your route. All
                  figures are in Jordanian dinars (JD), not US dollars, and are listed for gate
                  admission without the Jordan Pass. Keep transport, food, accommodation, and
                  optional experiences as separate lines in your travel budget.
                </p>
              </section>

              <section aria-labelledby="what-included" className="mt-12">
                <h2
                  id="what-included"
                  className="text-2xl sm:text-3xl font-bold text-[#1a1a0f] mb-5"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  What the Petra entrance ticket includes
                </h2>
                <p className="mb-4">
                  A standard admission ticket lets you enter Petra and walk the main visitor route.
                  The classic approach passes through the Siq to the Treasury, then continues toward
                  the Street of Facades, Royal Tombs, theatre area, and other monuments. How far you
                  go depends on your available time, fitness, weather, and the routes open that day.
                </p>
                <p className="mb-4">
                  Do not assume every service offered inside or near Petra is included. A licensed
                  site guide, transport to Petra, animal rides, refreshments, souvenirs, and
                  gratuities may involve separate payment. Optional experiences and routes can also
                  have their own conditions. Confirm the price before accepting any extra service,
                  and retain your admission ticket during the visit.
                </p>
                <ul className="list-disc ps-6 space-y-2 mb-4">
                  <li>Included: entry to the archaeological site under your ticket conditions.</li>
                  <li>Not automatically included: a private licensed guide or private driver.</li>
                  <li>Not automatically included: meals, drinks, hotel stays, and transfers.</li>
                  <li>Check locally: special activities, route access, and any on-site transport.</li>
                </ul>
                <p>
                  Petra is much larger than the Treasury viewpoint. Comfortable walking shoes,
                  sun protection, and water are practical essentials. If mobility or heat is a
                  concern, discuss the route before entering rather than discovering midway that
                  the distances and steps are more demanding than expected.
                </p>
              </section>

              <section aria-labelledby="jordan-pass" className="mt-12">
                <h2
                  id="jordan-pass"
                  className="text-2xl sm:text-3xl font-bold text-[#1a1a0f] mb-5"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Petra admission fee or Jordan Pass price?
                </h2>
                <p className="mb-4">
                  The Jordan Pass can include Petra admission along with entry to many other
                  attractions. Whether it offers value depends on your eligibility, length of stay,
                  planned sites, and the pass package you select. Compare your itinerary rather than
                  buying solely because Petra is on it. The official{' '}
                  <a
                    href="https://www.jordanpass.jo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#c0622a] font-semibold underline underline-offset-2"
                  >
                    Jordan Pass website
                  </a>{' '}
                  is the place to verify current packages, terms, visa-related conditions, and
                  included attractions. Compare the current Jordan Pass price for your chosen
                  package with the individual tickets on your itinerary to see whether it could save
                  money. Many travelers buy online before arrival, but check the official terms and
                  eligibility before purchase.
                </p>
                <p className="mb-4">
                  A pass is not the same as a guided tour, and it does not automatically cover your
                  driver, hotel, meals, or optional site guide. Bring the required pass confirmation
                  and identification in the form requested by the issuer. If you already purchased
                  a pass, check its validity and Petra entitlement before also buying a gate ticket.
                </p>
                <p>
                  Travelers visiting only Petra may find a standalone ticket simpler. Travelers
                  combining Petra with Jerash, Wadi Rum, Amman sites, or other included attractions
                  should total the individual fees and compare them with the current pass price and
                  conditions. Our <Link className="text-[#c0622a] font-semibold underline underline-offset-2" to={getLocalizedPath('/destinations', lang)}>Jordan destinations guide</Link> can
                  help you identify which stops belong in that calculation.
                </p>
              </section>

              <section aria-labelledby="guide-cost" className="mt-12">
                <h2
                  id="guide-cost"
                  className="text-2xl sm:text-3xl font-bold text-[#1a1a0f] mb-5"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Optional Petra guide cost
                </h2>
                <p className="mb-4">
                  Our current on-site guide table lists <strong>50 JD</strong> for Petra. This is
                  separate from the Petra entrance fee and should be confirmed for your date, route,
                  group size, language, and intended duration. Guide availability and charges can
                  change, so arrange expectations before the walk begins and ask exactly where the
                  guided service ends.
                </p>
                <p className="mb-4">
                  A knowledgeable licensed guide can add archaeological context, explain Nabataean
                  engineering, and help a first-time visitor understand what lies beyond the
                  Treasury photograph. Independent visitors can still explore, but should arrive
                  with a realistic route and enough time. A driver and a site guide also perform
                  different roles: transportation does not by itself include guided interpretation.
                </p>
                <p>
                  If you prefer transport and planning arranged together, browse our{' '}
                  <Link className="text-[#c0622a] font-semibold underline underline-offset-2" to={getLocalizedPath('/tours', lang)}>
                    private Jordan tours
                  </Link>
                  . Read each tour’s inclusion list carefully because package inclusions vary; never
                  assume admission or a site guide is covered unless the selected tour says so.
                </p>
              </section>

              <section aria-labelledby="hours-planning" className="mt-12">
                <h2
                  id="hours-planning"
                  className="text-2xl sm:text-3xl font-bold text-[#1a1a0f] mb-5"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Petra opening hours and the best arrival time
                </h2>
                <p className="mb-4">
                  Petra opening hours can vary by season, daylight, holidays, operational decisions,
                  and special events. Because hours are time-sensitive, we do not present one fixed
                  schedule as valid for every 2026 date. Verify the opening and last-entry times
                  through official Petra channels or the visitor centre immediately before your
                  visit. If you plan to attend Petra by Night, confirm its dates and ticket terms
                  separately; do not assume it is included with daytime admission or a pass.
                </p>
                <p className="mb-4">
                  Arriving near opening generally gives you more usable walking time and may mean
                  cooler conditions. Allow time to collect or validate your ticket, use facilities,
                  and walk from the visitor centre. A rushed half-day can reach the Treasury, but it
                  does not represent the scale of Petra. A full day gives most first-time visitors
                  more flexibility for viewpoints, rest stops, and the return walk.
                </p>
                <p>
                  Weather matters as much as the clock. Summer heat can slow the route, while winter
                  rain may affect trails and safety decisions. Follow local closures and staff
                  instructions. Never enter a closed trail, and keep enough daylight and energy for
                  the walk back to the visitor centre.
                </p>
              </section>

              <section aria-labelledby="buy-tickets" className="mt-12">
                <h2
                  id="buy-tickets"
                  className="text-2xl sm:text-3xl font-bold text-[#1a1a0f] mb-5"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Where to buy tickets and how to budget
                </h2>
                <p className="mb-4">
                  Visitors without a valid Jordan Pass can purchase the applicable admission at the
                  official Petra visitor centre. Use official sales channels and avoid treating an
                  unsolicited offer as an entrance ticket. Payment methods and system availability
                  can change, so carry a practical backup and verify accepted cards or cash before
                  arrival. Ask for a receipt and keep the ticket accessible.
                </p>
                <p className="mb-4">
                  Build your Petra visit cost in layers: admission first, then transport, optional
                  guide, food and water, accommodation, and personal extras. For a couple paying
                  standalone admission, calculate two current tickets rather than assuming a couple
                  or group discount. This page does not claim child, student, family, resident, or
                  group discounts; eligibility rules should be checked directly with the official
                  ticket authority.
                </p>
                <ul className="list-disc ps-6 space-y-2">
                  <li>Confirm the ticket price and opening hours close to your travel date.</li>
                  <li>Compare a Jordan Pass only against sites you genuinely plan to visit.</li>
                  <li>Separate admission from optional guide and transportation costs.</li>
                  <li>Carry identification and any pass documents required for validation.</li>
                  <li>Leave contingency money for food, water, and itinerary changes.</li>
                </ul>
              </section>

              <section aria-labelledby="petra-faq" className="mt-12">
                <h2
                  id="petra-faq"
                  className="text-2xl sm:text-3xl font-bold text-[#1a1a0f] mb-6"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Petra entrance fee FAQ
                </h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-lg text-[#1a1a0f]">How much is the Petra entrance fee?</h3>
                    <p>The current standalone price in our fee table is 50 JD per person without a Jordan Pass. Confirm the official rate for your visit date because fees can change.</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-[#1a1a0f]">Does the Jordan Pass include Petra?</h3>
                    <p>Eligible Jordan Pass packages can include Petra, but package terms and visit entitlements differ. Verify your exact package and current conditions on the official Jordan Pass website.</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-[#1a1a0f]">Is a Petra guide included in the ticket?</h3>
                    <p>No. Our table lists an optional Petra site guide separately at 50 JD. Confirm the current fee, route, duration, language, and group arrangements before hiring.</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-[#1a1a0f]">What time does Petra open?</h3>
                    <p>Hours vary with season and operating conditions. Check official visitor information shortly before arrival rather than relying on a fixed year-round schedule.</p>
                  </div>
                </div>
              </section>
            </article>
          )}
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
