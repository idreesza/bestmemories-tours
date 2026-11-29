import { useState } from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import { tours, getWhatsAppLink } from '@/data/tours';
import { MessageCircle, Phone, Mail, MapPin, Send } from 'lucide-react';
import ContactHoursWithIcon from '@/components/ContactHours';
import DriverStatement from '@/components/DriverStatement';
import { trackGoogleAdsConversion } from '@/lib/google-ads';

export default function Contact() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setSubmitting(true);
    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'contact', fields: Object.fromEntries(data.entries()) }),
      });
      if (!response.ok) throw new Error('We could not send your message. Please try again or contact us on WhatsApp.');
      const result = await response.json();
      trackGoogleAdsConversion('contact', String(result.id));
      setSubmitted(true);
      form.reset();
    } catch (error) {
      window.alert(error instanceof Error ? error.message : 'Message could not be sent.');
    } finally {
      setSubmitting(false);
    }
    const msg = `Hi! I would like to inquire about a tour.\n\nName: ${data.get('name')}\nContact: ${data.get('contact')}\nPhone: ${data.get('phone')}\nTour: ${data.get('tour')}\nDate: ${data.get('date')}\nGroup: ${data.get('group')}\nMessage: ${data.get('message')}`;
    window.open(getWhatsAppLink(msg), '_blank');
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 bg-[#2d5016] overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(/images/amman-branded/amman-citadel-dome-skyline.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('page_contact_title')}
          </h1>
          <p className="text-white/80 mt-4 max-w-2xl mx-auto">
            {t('page_contact_sub')}
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 bg-[#faf7f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: Contact Info */}
            <div>
              <h2
                className="text-2xl font-bold text-[#1a1a0f] mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Get in Touch
              </h2>
              <p className="text-[#7a7060] mb-8">
                We are always here to help you plan your perfect Jordan adventure. Reach out to us
                through any of the channels below — we typically respond within minutes on WhatsApp.
              </p>

              <div className="space-y-5">
                <a
                  href="https://wa.me/962796544443"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-full bg-[#25d366] flex items-center justify-center shrink-0">
                    <MessageCircle size={22} className="text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-[#1a1a0f]">{t('contact_whatsapp_label')}</p>
                    <p className="text-[#c0622a] font-medium">+962 79 654 4443</p>
                    <p className="text-[#7a7060] text-sm">{t('contact_whatsapp_note')}</p>
                  </div>
                </a>

                <a
                  href="tel:+962796544443"
                  className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-full bg-[#a04d1c] flex items-center justify-center shrink-0">
                    <Phone size={22} className="text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-[#1a1a0f]">{t('contact_phone_label')}</p>
                    <p className="text-[#c0622a] font-medium">+962 79 654 4443</p>
                    <p className="text-[#7a7060] text-sm">{t('contact_phone_note')}</p>
                  </div>
                </a>

                <a
                  href="mailto:info@bestmemories.tours"
                  className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-full bg-[#a04d1c] flex items-center justify-center shrink-0">
                    <Mail size={22} className="text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-[#1a1a0f]">{t('contact_email_label')}</p>
                    <p className="text-[#c0622a] font-medium">info@bestmemories.tours</p>
                    <p className="text-[#7a7060] text-sm">{t('contact_email_note')}</p>
                  </div>
                </a>

                <a
                  href="https://maps.app.goo.gl/VDPpFqqrAf89xNEe8"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Find Best Memories in Amman on Google Maps"
                  className="group flex items-start gap-4 p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d5016] focus-visible:ring-offset-2"
                >
                  <div className="w-12 h-12 rounded-full bg-[#2d5016] flex items-center justify-center shrink-0">
                    <MapPin size={22} className="text-[#e8d5a3]" />
                  </div>
                  <div>
                    <p className="font-bold text-[#1a1a0f]">{t('contact_location_label')}</p>
                    <p className="text-[#4a4535] group-hover:text-[#c0622a] transition-colors">Amman, Jordan</p>
                    <p className="text-[#7a7060] text-sm">{t('contact_location_note')}</p>
                  </div>
                </a>

                <div className="p-5 bg-white rounded-xl shadow-sm text-[#4a4535]">
                  <ContactHoursWithIcon />
                </div>
                <DriverStatement className="text-sm text-[#4a4535] px-1" />
              </div>
            </div>

            {/* Right: Form */}
            <div>
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm">
                <h3 className="text-xl font-bold text-[#1a1a0f] mb-6">{t('form_title')}</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute h-px w-px overflow-hidden opacity-0" />
                  <div>
                    <label className="block text-sm font-medium text-[#4a4535] mb-1">{t('form_name')}</label>
                    <input
                      name="name"
                      type="text"
                      placeholder={t('form_name_placeholder')}
                      required
                      className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#4a4535] mb-1">{t('form_contact')}</label>
                    <input
                      name="contact"
                      type="text"
                      placeholder={t('form_contact_placeholder')}
                      required
                      className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#4a4535] mb-1">{t('form_phone')}</label>
                    <input
                      name="phone"
                      type="tel"
                      placeholder={t('form_phone_placeholder')}
                      className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#4a4535] mb-1">{t('form_tour')}</label>
                      <select
                        name="tour"
                        className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                      >
                        <option>{t('form_tour_select')}</option>
                        {tours.map((tour) => (
                          <option key={tour.id} value={tour.title}>{tour.title}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#4a4535] mb-1">{t('form_date')}</label>
                      <input
                        name="date"
                        type="date"
                        className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#4a4535] mb-1">{t('form_group_size')}</label>
                    <select
                      name="group"
                      className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                    >
                      <option>{t('form_group_1_2')}</option>
                      <option>{t('form_group_3_5')}</option>
                      <option>{t('form_group_6_10')}</option>
                      <option>{t('form_group_10plus')}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#4a4535] mb-1">{t('form_message')}</label>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder={t('form_message_placeholder')}
                      className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0] resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#a04d1c] text-white font-semibold rounded-full hover:bg-[#8a4118] transition-colors flex items-center justify-center gap-2"
                  >
                    <Send size={18} />
                    {submitting ? 'Sending…' : t('form_submit')}
                  </button>
                  {submitted && (
                    <p className="text-center text-[#2d5016] text-sm font-medium">
                      {t('form_success')}
                    </p>
                  )}
                  <p className="text-center text-[#7a7060] text-xs">
                    {t('form_or_whatsapp')}
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
