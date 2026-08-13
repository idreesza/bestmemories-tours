import { useState } from 'react';
import { Link } from 'react-router';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { faqCategories } from '@/data/faqs';

const WHATSAPP_URL =
  'https://wa.me/962796544443?text=' +
  encodeURIComponent("Hello! I have a question about visiting Jordan that isn't covered in your FAQ.");

export default function Faq() {
  const [open, setOpen] = useState<string | null>(null);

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
            Frequently Asked Questions
          </h1>
          <p className="text-[#a89f8d] mt-4 max-w-2xl mx-auto">
            Everything travelers ask us about Amman, Petra, Jerash, Aqaba and the Dead Sea —
            answered by our local team in Jordan.
          </p>
        </div>
      </section>

      {/* Category quick nav */}
      <nav
        aria-label="FAQ categories"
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
                        className="w-full flex items-center justify-between p-5 text-left"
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
            Still have a question?
          </h2>
          <p className="text-[#a89f8d] mb-6">
            Ask us directly on WhatsApp — we answer within minutes — or browse our private tours.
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
