import { useState } from 'react';
import { Link } from 'react-router';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { getFaqCategories } from '@/data/faqs';
import { useTranslation } from '@/hooks/useTranslation';
import { getLocalizedPath } from '@/i18n';
import ContactHours from '@/components/ContactHours';

export default function Faq() {
  const { t, lang } = useTranslation();
  const [open, setOpen] = useState<string | null>(null);
  const faqCategories = getFaqCategories(lang);
  const whatsappUrl = 'https://wa.me/962796544443?text=' + encodeURIComponent(t('faq_whatsapp_msg'));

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
            {t('faq_page_title')}
          </h1>
          <p className="text-[#a89f8d] mt-4 max-w-2xl mx-auto">{t('faq_page_sub')}</p>
        </div>
      </section>

      {/* Category quick nav */}
      <nav
        aria-label={t('faq_nav_aria')}
        className="sticky top-20 z-20 bg-[#faf7f0]/95 backdrop-blur border-b border-[#e8d5a3]"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-2 py-3 justify-center">
          {faqCategories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="px-4 py-1.5 rounded-full text-sm font-medium bg-white text-[#4a4535] border border-[#e8d5a3] hover:bg-[#c0622a] hover:text-white hover:border-[#c0622a] transition-colors"
            >
              {cat.title}
            </a>
          ))}
        </div>
      </nav>

      {/* FAQ sections */}
      <div className="bg-[#faf7f0] py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <section className="rounded-xl border border-[#e8d5a3] bg-white p-5 sm:p-6">
            <h2 className="text-2xl font-bold text-[#1a1a0f] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              Contact hours
            </h2>
            <ContactHours className="text-[#4a4535]" />
          </section>
          {faqCategories.map((cat) => (
            <section key={cat.id} id={cat.id} className="scroll-mt-36">
              <h2
                className="text-2xl sm:text-3xl font-bold text-[#1a1a0f] mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {cat.title}
              </h2>
              <div className="space-y-3">
                {cat.items.map((faq, i) => {
                  const key = `${cat.id}-${i}`;
                  const isOpen = open === key;
                  return (
                    <div key={key} className="bg-white rounded-xl overflow-hidden shadow-sm">
                      <button
                        id={`faq-q-${key}`}
                        onClick={() => setOpen(isOpen ? null : key)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-a-${key}`}
                        className="w-full flex items-center justify-between p-5 text-start"
                      >
                        <span className="font-semibold text-[#1a1a0f] pr-4">{faq.q}</span>
                        <ChevronDown
                          size={20}
                          className={`shrink-0 text-[#7a7060] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                      <div
                        id={`faq-a-${key}`}
                        role="region"
                        aria-labelledby={`faq-q-${key}`}
                        aria-hidden={!isOpen}
                        className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0 invisible'}`}
                      >
                        <p className="px-5 pb-5 text-[#7a7060] leading-relaxed">{faq.a}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* CTA */}
      <section className="bg-[#1a1a0f] py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-2xl sm:text-3xl font-bold text-white mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('faq_cta_title')}
          </h2>
          <p className="text-[#a89f8d] mb-6">{t('faq_cta_sub')}</p>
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
