import { useState } from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import { destinations } from '@/data/destinations';
import { getWhatsAppLink } from '@/data/tours';
import { pageIntroductions } from '@/data/page-introductions';
import { Check, Send, MessageCircle, MapPin, Users, Calendar, DollarSign, Compass } from 'lucide-react';
import { trackGoogleAdsConversion } from '@/lib/google-ads';

const tourStyles = [
  { id: 'adventure', label: 'Adventure & Outdoor' },
  { id: 'cultural', label: 'Cultural & Historical' },
  { id: 'religious', label: 'Religious & Biblical' },
  { id: 'nature', label: 'Nature & Wildlife' },
  { id: 'mixed', label: 'Mixed Experience' },
];

const budgetRanges = [
  { id: 'economy', label: 'Economy — Budget-friendly' },
  { id: 'mid', label: 'Mid-range — Comfortable' },
  { id: 'luxury', label: 'Luxury — Premium' },
];

export default function CustomTour() {
  const { t, lang } = useTranslation();
  const [selectedDests, setSelectedDests] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [website, setWebsite] = useState('');

  const toggleDest = (id: string) => {
    setSelectedDests((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const destNames = selectedDests
      .map((id) => destinations.find((d) => d.id === id)?.name)
      .filter(Boolean)
      .join(', ');

    const msg = `Hi! I would like to create a custom tour.\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nWhatsApp: ${data.get('whatsapp')}\nTravelers: ${data.get('travelers')}\nDates: ${data.get('startDate')} to ${data.get('endDate')}\nDuration: ${data.get('duration')}\nDestinations: ${destNames}\nStyle: ${data.get('style')}\nBudget: ${data.get('budget')}\nAccommodation: ${data.get('accommodation')}\nNotes: ${data.get('notes')}`;

    const response = await fetch('/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'custom-tour',
        fields: { ...Object.fromEntries(data.entries()), destinations: destNames },
      }),
    });
    if (!response.ok) {
      window.alert('We could not send your request. Please contact us on WhatsApp.');
      return;
    }
    const whatsappWindow = window.open(getWhatsAppLink(msg), '_blank');
    if (whatsappWindow) {
      trackGoogleAdsConversion('quoteRequest', `custom-tour-${crypto.randomUUID()}`);
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-20">
        <section className="py-32 bg-[#faf7f0] text-center">
          <div className="max-w-lg mx-auto px-4">
            <div className="w-20 h-20 mx-auto rounded-full bg-[#25d366] flex items-center justify-center mb-6">
              <Check size={40} className="text-white" />
            </div>
            <h2
              className="text-3xl font-bold text-[#1a1a0f] mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Request Sent!
            </h2>
            <p className="text-[#7a7060] mb-8">
              We have opened WhatsApp with your tour details. Send the message and we will get back to you
              within minutes with a personalized itinerary and quote.
            </p>
            <p className="text-[#7a7060] text-sm">
              If WhatsApp did not open, you can also message us directly at{' '}
              <span className="text-[#c0622a] font-medium">+962 79 654 4443</span>
            </p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 bg-[#2d5016] overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(/images/hero/petra-hero.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('page_custom_title')}
          </h1>
          <p className="text-white/80 mt-4 max-w-2xl mx-auto">
            {t('page_custom_sub')}
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 bg-[#faf7f0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="mb-10 rounded-2xl border border-[#e8d5a3] bg-white p-5 sm:p-6 text-[#4a4535] leading-7">
            {pageIntroductions[lang].custom}
          </p>
          <form onSubmit={handleSubmit} className="space-y-10">
            <input type="text" name="website" value={website} onChange={(event) => setWebsite(event.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute h-px w-px overflow-hidden opacity-0" />
            {/* Personal Info */}
            <div className="bg-white rounded-2xl p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#1a1a0f] mb-5 flex items-center gap-2">
                <Users size={20} className="text-[#c0622a]" />
                Your Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-1">Full Name *</label>
                  <input
                    name="name"
                    type="text"
                    required
                    className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-1">Email Address *</label>
                  <input
                    name="email"
                    type="email"
                    required
                    className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-1">WhatsApp Number *</label>
                  <input
                    name="whatsapp"
                    type="tel"
                    required
                    className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                    placeholder="+1 234 567 8900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-1">Number of Travelers *</label>
                  <select
                    name="travelers"
                    required
                    className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                  >
                    <option>1 person</option>
                    <option>2 people</option>
                    <option>3–5 people</option>
                    <option>6–10 people</option>
                    <option>10+ people</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Dates & Duration */}
            <div className="bg-white rounded-2xl p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#1a1a0f] mb-5 flex items-center gap-2">
                <Calendar size={20} className="text-[#c0622a]" />
                Travel Dates & Duration
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-1">Start Date</label>
                  <input
                    name="startDate"
                    type="date"
                    className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-1">End Date</label>
                  <input
                    name="endDate"
                    type="date"
                    className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-1">Preferred Duration</label>
                  <select
                    name="duration"
                    className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                  >
                    <option>1 day</option>
                    <option>2–3 days</option>
                    <option>4–7 days</option>
                    <option>1 week+</option>
                    <option>Flexible</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Destinations */}
            <div className="bg-white rounded-2xl p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#1a1a0f] mb-5 flex items-center gap-2">
                <MapPin size={20} className="text-[#c0622a]" />
                Destinations Interested In
                <span className="text-sm font-normal text-[#7a7060]">
                  ({selectedDests.length} selected)
                </span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {destinations.map((dest) => (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => toggleDest(dest.id)}
                    className={`relative p-3 rounded-xl border-2 text-left transition-all ${
                      selectedDests.includes(dest.id)
                        ? 'border-[#2d5016] bg-[#2d5016]/5'
                        : 'border-[#e0d5c5] hover:border-[#c0622a]'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <div
                        className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                          selectedDests.includes(dest.id)
                            ? 'bg-[#2d5016] border-[#2d5016]'
                            : 'border-[#c9b47a]'
                        }`}
                      >
                        {selectedDests.includes(dest.id) && <Check size={12} className="text-white" />}
                      </div>
                      <div>
                        <p className="font-medium text-sm text-[#1a1a0f]">{dest.name}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Style & Budget */}
            <div className="bg-white rounded-2xl p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#1a1a0f] mb-5 flex items-center gap-2">
                <Compass size={20} className="text-[#c0622a]" />
                Tour Style & Budget
              </h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-2">Tour Style</label>
                  <div className="flex flex-wrap gap-2">
                    {tourStyles.map((style) => (
                      <label
                        key={style.id}
                        className="flex items-center gap-2 px-4 py-2 bg-[#faf7f0] rounded-full cursor-pointer hover:bg-[#e8d5a3] transition-colors"
                      >
                        <input type="radio" name="style" value={style.id} className="accent-[#2d5016]" />
                        <span className="text-sm">{style.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-2">Budget Range</label>
                  <div className="flex flex-wrap gap-2">
                    {budgetRanges.map((budget) => (
                      <label
                        key={budget.id}
                        className="flex items-center gap-2 px-4 py-2 bg-[#faf7f0] rounded-full cursor-pointer hover:bg-[#e8d5a3] transition-colors"
                      >
                        <input type="radio" name="budget" value={budget.id} className="accent-[#2d5016]" />
                        <span className="text-sm">{budget.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-2">Accommodation Needed?</label>
                  <select
                    name="accommodation"
                    className="w-full sm:w-auto px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                  >
                    <option>Yes — please arrange for me</option>
                    <option>No — I will book my own</option>
                    <option>Not sure yet — need advice</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Special Requests */}
            <div className="bg-white rounded-2xl p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#1a1a0f] mb-5 flex items-center gap-2">
                <DollarSign size={20} className="text-[#c0622a]" />
                Special Requests
              </h3>
              <textarea
                name="notes"
                rows={4}
                className="w-full px-4 py-3 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0] resize-none"
                placeholder="Tell us about any dietary requirements, accessibility needs, special interests (photography, archaeology, etc.), or anything else that would make your tour perfect..."
              />
            </div>

            {/* Submit */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="flex-1 py-4 bg-[#a04d1c] text-white font-bold rounded-full hover:bg-[#8a4118] transition-colors flex items-center justify-center gap-2 text-lg"
              >
                <Send size={20} />
                Request Custom Tour Quote
              </button>
              <a
                href={getWhatsAppLink('Hi! I want to create a custom Jordan tour. Can you help me plan?')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-4 bg-[#25d366] text-[#0b3d2a] font-bold rounded-full hover:bg-[#1da851] transition-colors flex items-center justify-center gap-2 text-lg"
              >
                <MessageCircle size={20} />
                Chat on WhatsApp Instead
              </a>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
