import { useState } from 'react';
import { tours, getWhatsAppLink } from '@/data/tours';
import { adventures, adventureCategories } from '@/data/adventures';
import { trpc } from '@/providers/trpc';
import { Check, MessageCircle, Send } from 'lucide-react';

export default function Booking() {
  const [selectedTours, setSelectedTours] = useState<string[]>([]);
  const [selectedAdventures, setSelectedAdventures] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [emailedCopy, setEmailedCopy] = useState(false);
  const createBooking = trpc.booking.create.useMutation();

  const toggle = (list: string[], set: (v: string[]) => void, value: string) => {
    set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    createBooking.mutate(
      {
        fullName: String(data.get('name') || ''),
        email: String(data.get('email') || ''),
        whatsapp: String(data.get('whatsapp') || '') || undefined,
        numTravelers: String(data.get('travelers') || '') || undefined,
        travelDates: String(data.get('dates') || '') || undefined,
        tours: selectedTours,
        adventures: selectedAdventures,
        notes: String(data.get('notes') || '') || undefined,
        website: String(data.get('website') || '') || undefined,
      },
      {
        onSuccess: (result) => {
          setEmailedCopy(result.customerEmailSent);
          setSubmitted(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
      }
    );
  };

  if (submitted) {
    return (
      <div className="pt-20 min-h-[70vh] bg-[#faf7f0] flex items-center justify-center px-4">
        <div className="max-w-lg bg-white rounded-2xl shadow-sm p-8 sm:p-10 text-center">
          <div className="w-16 h-16 rounded-full bg-[#2d5016] mx-auto flex items-center justify-center mb-6">
            <Check size={30} className="text-[#e8d5a3]" />
          </div>
          <h1
            className="text-2xl sm:text-3xl font-bold text-[#1a1a0f] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Request received!
          </h1>
          <p className="text-[#4a4535] mb-3">
            {emailedCopy
              ? 'Thank you — your booking request is on its way to us, and a copy has been emailed to you.'
              : 'Thank you — we have received your booking request.'}
          </p>
          <p className="text-[#7a7060] mb-8">
            We will get back to you shortly to discuss the options, answer all your questions and
            agree on the best setup for your trip.
          </p>
          <a
            href={getWhatsAppLink('Hi! I just sent a booking request through the website.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#25d366] text-[#0b3d2a] font-semibold rounded-full hover:bg-[#1da851] transition-colors"
          >
            <MessageCircle size={18} /> Chat with us on WhatsApp
          </a>
        </div>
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
            backgroundImage: 'url(/images/hero/wadi-rum-hero.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Book Your Jordan Trip
          </h1>
          <p className="text-white/80 mt-4 max-w-2xl mx-auto">
            Pick the tours and adventures you're interested in, tell us about yourself, and we'll
            email you back to plan the perfect setup — no commitment, just a conversation.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#faf7f0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Honeypot field — hidden from real users, bots tend to fill it */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
            />
            {/* Your info */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#1a1a0f] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                1. Your Information
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-1">Full Name *</label>
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-1">Email *</label>
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-1">WhatsApp / Phone</label>
                  <input
                    name="whatsapp"
                    type="tel"
                    placeholder="+1 555 000 0000"
                    className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-1">Number of Travelers</label>
                  <select
                    name="travelers"
                    className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                  >
                    <option value="">Select…</option>
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4</option>
                    <option>5+</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-[#4a4535] mb-1">Travel Dates (approximate is fine)</label>
                  <input
                    name="dates"
                    type="text"
                    placeholder="e.g. March 10–17, or 'sometime in spring'"
                    className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                  />
                </div>
              </div>
            </div>

            {/* Tours */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#1a1a0f] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                2. Tours You're Interested In
              </h2>
              <p className="text-sm text-[#7a7060] mb-6">
                Choose as many as you like — we'll help you combine them into the best itinerary.
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {tours.map((tour) => {
                  const active = selectedTours.includes(tour.title);
                  return (
                    <label
                      key={tour.id}
                      className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                        active
                          ? 'border-[#2d5016] bg-[#2d5016]/5'
                          : 'border-[#e0d5c5] hover:border-[#c0622a]/50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={active}
                        onChange={() => toggle(selectedTours, setSelectedTours, tour.title)}
                        className="mt-1 accent-[#2d5016]"
                      />
                      <span>
                        <span className="block text-sm font-semibold text-[#1a1a0f]">{tour.title}</span>
                        <span className="block text-xs text-[#7a7060]">
                          {tour.duration} · from ${tour.price}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Adventures */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#1a1a0f] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                3. Adventures You Want to Try
              </h2>
              <p className="text-sm text-[#7a7060] mb-6">
                Optional — add any experiences you'd like us to arrange alongside your tours.
              </p>
              {adventureCategories.map((cat) => {
                const list = adventures.filter((a) => a.category === cat.id);
                if (!list.length) return null;
                return (
                  <div key={cat.id} className="mb-6 last:mb-0">
                    <h3 className="text-sm font-bold text-[#4a4535] uppercase tracking-wide mb-2.5">
                      {cat.emoji} {cat.label}
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {list.map((adv) => {
                        const label = `${adv.title} (${adv.location})`;
                        const active = selectedAdventures.includes(label);
                        return (
                          <label
                            key={adv.id}
                            className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                              active
                                ? 'border-[#2d5016] bg-[#2d5016]/5'
                                : 'border-[#e0d5c5] hover:border-[#c0622a]/50'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={active}
                              onChange={() => toggle(selectedAdventures, setSelectedAdventures, label)}
                              className="mt-1 accent-[#2d5016]"
                            />
                            <span>
                              <span className="block text-sm font-semibold text-[#1a1a0f]">
                                {adv.emoji} {adv.title}
                              </span>
                              <span className="block text-xs text-[#7a7060]">{adv.location} · {adv.duration}</span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Notes */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#1a1a0f] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                4. Notes & Questions
              </h2>
              <p className="text-sm text-[#7a7060] mb-4">
                Anything else we should know? Dietary needs, mobility considerations, budget, special
                occasions, or any questions on your mind — ask away.
              </p>
              <textarea
                name="notes"
                rows={5}
                placeholder="Tell us anything that will help us plan your perfect trip…"
                className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0] resize-none"
              />
            </div>

            {/* Submit */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm text-center">
              <button
                type="submit"
                disabled={createBooking.isPending}
                className="inline-flex items-center gap-2 px-10 py-3.5 bg-[#a04d1c] text-white font-semibold rounded-full hover:bg-[#8a4118] transition-colors disabled:opacity-60"
              >
                <Send size={18} />
                {createBooking.isPending ? 'Sending…' : 'Send Booking Request'}
              </button>
              {createBooking.isError && (
                <p className="text-sm text-red-700 mt-3">
                  Something went wrong sending your request. Please try again, or message us on{' '}
                  <a className="underline" href={getWhatsAppLink('Hi! I tried to send a booking request but got an error.')} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>.
                </p>
              )}
              <p className="text-xs text-[#7a7060] mt-4">
                No payment now — we'll email you back to discuss the options and agree on the best
                setup together. A copy of your request is sent to your email.
              </p>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
