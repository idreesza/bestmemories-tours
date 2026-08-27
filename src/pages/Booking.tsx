import { useMemo, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Mail, MapPin, MessageCircle, Send, Sparkles, Users } from 'lucide-react';
import { tours, tourCategories, getWhatsAppLink, groupTotal } from '@/data/tours';
import { adventures, adventureCategories, type AdventureCategory } from '@/data/adventures';
import { getLocalizedAdventure } from '@/data/adventure-i18n';
import { trpc } from '@/providers/trpc';
import DateRangePicker from '@/components/DateRangePicker';
import { useTranslation } from '@/hooks/useTranslation';
import type { TranslationKey } from '@/i18n';

type TFunc = (key: TranslationKey) => string;
type Step = 1 | 2 | 3 | 4;
type TravelerCount = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '10+';

interface CustomerInfo {
  fullName: string;
  email: string;
  travelDates: string;
  numTravelers: TravelerCount | '';
}

interface Combo {
  id: string;
  titleKey: TranslationKey;
  subtitleKey: TranslationKey;
  duration: string;
  basePrice: number;
  image: string;
}

const combos: Combo[] = [
  {
    id: 'combo-best-jordan',
    titleKey: 'booking_combo_best',
    subtitleKey: 'booking_combo_best_sub',
    duration: '3 Days',
    basePrice: 550,
    image: '/images/tours/classical-jordan.jpg',
  },
  {
    id: 'combo-adventure',
    titleKey: 'booking_combo_adventure',
    subtitleKey: 'booking_combo_adventure_sub',
    duration: '2 Days',
    basePrice: 300,
    image: '/images/adventures/4wd-jeep-safari.jpg',
  },
  {
    id: 'combo-complete',
    titleKey: 'booking_combo_complete',
    subtitleKey: 'booking_combo_complete_sub',
    duration: '4 Days',
    basePrice: 600,
    image: '/images/tours/petra-full-day.jpg',
  },
];

const comboEquivalentTour: Record<string, string> = {
  'combo-best-jordan': 'classical-jordan-3day',
  'combo-adventure': 'petra-wadi-rum-2day',
  'combo-complete': 'complete-jordan-4day',
};

function localizedCatLabel(id: AdventureCategory, t: TFunc): string {
  const map: Record<AdventureCategory, TranslationKey> = {
    'water-sports': 'adv_cat_water_sports',
    'desert-aerial': 'adv_cat_desert_aerial',
    'climbing-hiking': 'adv_cat_climbing_hiking',
    canyoning: 'adv_cat_canyoning',
    other: 'adv_cat_other',
  };
  return t(map[id]);
}

function priceForGroup(basePrice: number, count: number): number {
  if (count <= 4) return Math.ceil(groupTotal(basePrice, count as 1 | 2 | 3 | 4));
  return Math.ceil(groupTotal(basePrice, 4) + (count - 4) * basePrice * 0.6);
}

function getDraftToken(): string {
  if (typeof window === 'undefined') return '00000000-0000-4000-8000-000000000000';
  const existing = sessionStorage.getItem('booking_draft_token');
  if (existing) return existing;
  const token = crypto.randomUUID();
  sessionStorage.setItem('booking_draft_token', token);
  return token;
}

export default function Booking() {
  const { t, lang } = useTranslation();
  const [step, setStep] = useState<Step>(1);
  const [customer, setCustomer] = useState<CustomerInfo>({
    fullName: '',
    email: '',
    travelDates: '',
    numTravelers: '',
  });
  const [selectedTrips, setSelectedTrips] = useState<string[]>([]);
  const [selectedAdventures, setSelectedAdventures] = useState<string[]>([]);
  const [expandedTourCategories, setExpandedTourCategories] = useState<string[]>([]);
  const [expandedAdventureCategories, setExpandedAdventureCategories] = useState<AdventureCategory[]>([]);
  const [notes, setNotes] = useState('');
  const [website, setWebsite] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [emailedCopy, setEmailedCopy] = useState(false);
  const [stepError, setStepError] = useState('');
  const [draftToken] = useState(getDraftToken);

  const saveDraft = trpc.booking.saveDraft.useMutation();
  const createBooking = trpc.booking.create.useMutation();

  const travelerCount = customer.numTravelers === '10+'
    ? 10
    : Math.max(1, Number(customer.numTravelers) || 1);

  const estimateRequiresQuote = selectedTrips.some((id) => {
    if (id.startsWith('combo-') && travelerCount >= 3) return true;
    const tour = tours.find((item) => item.id === id);
    return Boolean(tour?.groupPricingOnRequest && travelerCount >= 3);
  });

  const estimatedTotal = useMemo(
    () => {
      if (estimateRequiresQuote) return null;
      return selectedTrips.reduce((sum, id) => {
        const combo = combos.find((item) => item.id === id);
        const tour = tours.find((item) => item.id === id);
        return sum + priceForGroup(combo?.basePrice ?? tour?.price ?? 0, travelerCount);
      }, 0);
    },
    [selectedTrips, travelerCount, estimateRequiresQuote],
  );

  const selectedTripLabels = selectedTrips.map((id) => {
    const combo = combos.find((item) => item.id === id);
    if (combo) return t(combo.titleKey);
    return tours.find((item) => item.id === id)?.title ?? id;
  });

  const selectedAdventureLabels = selectedAdventures.map((id) => {
    const adventure = adventures.find((item) => item.id === id);
    if (!adventure) return id;
    const localized = getLocalizedAdventure(adventure, lang);
    return `${localized.title} (${adventure.location})`;
  });

  const updateCustomer = (field: keyof CustomerInfo, value: string) => {
    setCustomer((current) => ({ ...current, [field]: value }));
    setStepError('');
  };

  const persistDraft = (override?: Partial<CustomerInfo>) => {
    const next = { ...customer, ...override };
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email);
    saveDraft.mutate({
      draftToken,
      fullName: next.fullName.trim() || undefined,
      email: validEmail ? next.email.trim() : undefined,
      travelDates: next.travelDates || undefined,
      numTravelers: next.numTravelers || undefined,
      website: website || undefined,
    });
  };

  const goToTrips = () => {
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email);
    if (
      !customer.fullName.trim() ||
      !validEmail ||
      !customer.travelDates.includes('→') ||
      !customer.numTravelers
    ) {
      setStepError(t('booking_required_error'));
      return;
    }
    persistDraft();
    setStep(2);
    window.scrollTo({ top: 250, behavior: 'smooth' });
  };

  const toggle = (items: string[], setter: (items: string[]) => void, id: string) => {
    setter(items.includes(id) ? items.filter((item) => item !== id) : [...items, id]);
  };

  const toggleTrip = (id: string) => {
    setSelectedTrips((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      if (comboEquivalentTour[id]) {
        const equivalent = comboEquivalentTour[id];
        return [...current.filter((item) => !item.startsWith('combo-') && item !== equivalent), id];
      }
      const equivalentCombo = Object.entries(comboEquivalentTour)
        .find(([, tourId]) => tourId === id)?.[0];
      return [...current.filter((item) => item !== equivalentCombo), id];
    });
  };

  const toggleTourCategory = (id: string) => {
    setExpandedTourCategories((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  const toggleAdventureCategory = (id: AdventureCategory) => {
    setExpandedAdventureCategories((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!selectedTrips.length) {
      setStep(2);
      setStepError(t('booking_trip_required'));
      return;
    }
    createBooking.mutate(
      {
        draftToken,
        fullName: customer.fullName.trim(),
        email: customer.email.trim(),
        numTravelers: customer.numTravelers as TravelerCount,
        travelDates: customer.travelDates,
        tours: selectedTrips,
        adventures: selectedAdventures,
        notes: notes.trim() || undefined,
        website: website || undefined,
      },
      {
        onSuccess: (result) => {
          setEmailedCopy(result.customerEmailSent);
          setSubmitted(true);
          sessionStorage.removeItem('booking_draft_token');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
      },
    );
  };

  if (submitted) {
    return (
      <div className="pt-20 min-h-[75vh] bg-[#faf7f0] flex items-center justify-center px-4">
        <div className="max-w-lg bg-white rounded-2xl shadow-sm p-8 sm:p-10 text-center">
          <div className="w-16 h-16 rounded-full bg-[#2d5016] mx-auto flex items-center justify-center mb-6">
            <Check size={30} className="text-[#e8d5a3]" />
          </div>
          <h1 className="text-3xl font-bold text-[#1a1a0f] mb-4 font-serif">
            {t('booking_success_title')}
          </h1>
          <p className="text-[#4a4535] mb-3">
            {emailedCopy ? t('booking_success_body_email') : t('booking_success_body')}
          </p>
          <p className="text-[#7a7060] mb-8">{t('booking_success_detail')}</p>
          <a
            href={getWhatsAppLink(t('booking_whatsapp_msg_sent'))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#25d366] text-[#0b3d2a] font-semibold rounded-full"
          >
            <MessageCircle size={18} /> {t('booking_success_whatsapp')}
          </a>
        </div>
      </div>
    );
  }

  const stepNames = [
    t('booking_step_info'),
    t('booking_step_trips'),
    t('booking_step_experiences'),
    t('booking_step_review'),
  ];

  return (
    <div className="pt-16 lg:pt-20 bg-[#faf7f0] min-h-screen">
      <section className="relative py-12 sm:py-16 bg-[#2d5016] overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/hero/wadi-rum-hero.jpg)' }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <p className="text-[#e8d5a3] font-semibold tracking-[.18em] text-xs uppercase mb-3">
            {t('booking_step_of').replace('{step}', String(step))}
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-white font-serif">
            {t('booking_hero_title')}
          </h1>
          <p className="text-white/80 mt-3">{t('booking_hero_sub')}</p>
        </div>
      </section>

      <section className="py-8 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-8" aria-label="Booking progress">
            <div className="flex items-center">
              {stepNames.map((name, index) => {
                const number = (index + 1) as Step;
                const complete = number < step;
                const active = number === step;
                return (
                  <div key={name} className="contents">
                    <div className="flex flex-col items-center min-w-0">
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm ${
                          complete || active
                            ? 'bg-[#2d5016] text-white'
                            : 'bg-[#e8d5a3]/55 text-[#7a7060]'
                        }`}
                      >
                        {complete ? <Check size={16} /> : number}
                      </span>
                      <span className={`mt-1.5 text-[10px] sm:text-xs truncate max-w-16 sm:max-w-28 ${
                        active ? 'font-bold text-[#2d5016]' : 'text-[#7a7060]'
                      }`}>
                        {name}
                      </span>
                    </div>
                    {index < 3 && (
                      <div className={`h-0.5 flex-1 mx-2 -mt-5 ${
                        number < step ? 'bg-[#2d5016]' : 'bg-[#e8d5a3]'
                      }`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <input
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute h-px w-px opacity-0 pointer-events-none -z-10"
            />

            {step === 1 && (
              <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-8">
                <h2 className="text-2xl font-bold text-[#1a1a0f] font-serif mb-1">
                  {t('booking_section1_title')}
                </h2>
                <p className="text-sm text-[#7a7060] mb-6">{t('booking_draft_note')}</p>
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="block text-sm font-medium text-[#4a4535] mb-1">
                      {t('booking_name_label')} *
                    </span>
                    <input
                      value={customer.fullName}
                      onChange={(event) => updateCustomer('fullName', event.target.value)}
                      onBlur={() => persistDraft()}
                      type="text"
                      autoComplete="name"
                      className="w-full px-4 py-3 border border-[#e0d5c5] rounded-lg bg-[#faf7f0] focus:outline-none focus:border-[#2d5016]"
                      placeholder={t('booking_name_placeholder')}
                    />
                  </label>
                  <label className="block">
                    <span className="block text-sm font-medium text-[#4a4535] mb-1">
                      {t('booking_email_label')} *
                    </span>
                    <input
                      value={customer.email}
                      onChange={(event) => updateCustomer('email', event.target.value)}
                      onBlur={() => persistDraft()}
                      type="email"
                      autoComplete="email"
                      className="w-full px-4 py-3 border border-[#e0d5c5] rounded-lg bg-[#faf7f0] focus:outline-none focus:border-[#2d5016]"
                      placeholder="you@example.com"
                    />
                  </label>
                  <div>
                    <span className="block text-sm font-medium text-[#4a4535] mb-1">
                      {t('booking_dates_label')} *
                    </span>
                    <DateRangePicker
                      name="dates"
                      placeholder={t('booking_dates_placeholder')}
                      onChange={(value) => {
                        updateCustomer('travelDates', value);
                        if (value.includes('→')) persistDraft({ travelDates: value });
                      }}
                    />
                  </div>
                  <label className="block">
                    <span className="block text-sm font-medium text-[#4a4535] mb-1">
                      {t('booking_travelers_label')} *
                    </span>
                    <select
                      value={customer.numTravelers}
                      onChange={(event) => updateCustomer('numTravelers', event.target.value as TravelerCount)}
                      onBlur={() => persistDraft()}
                      className="w-full px-4 py-3 border border-[#e0d5c5] rounded-lg bg-[#faf7f0] focus:outline-none focus:border-[#2d5016]"
                    >
                      <option value="">{t('booking_travelers_select')}</option>
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((count) => (
                        <option key={count} value={String(count)}>{count}</option>
                      ))}
                      <option value="10+">10+</option>
                    </select>
                  </label>
                </div>
                {saveDraft.isSuccess && (
                  <p className="text-xs text-[#2d5016] mt-4 flex items-center gap-1">
                    <Check size={13} /> {t('booking_draft_saved')}
                  </p>
                )}
                {stepError && <p className="text-sm text-red-700 mt-4">{stepError}</p>}
                <div className="mt-7 flex justify-end">
                  <button
                    type="button"
                    onClick={goToTrips}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#c0622a] text-white font-semibold rounded-full hover:bg-[#a04d1c]"
                  >
                    {t('booking_continue_trips')} <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-8">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="text-[#c0622a]" size={22} />
                    <h2 className="text-2xl font-bold text-[#1a1a0f] font-serif">
                      {t('booking_recommended')}
                    </h2>
                  </div>
                  <div className="grid md:grid-cols-3 gap-3">
                    {combos.map((combo) => {
                      const active = selectedTrips.includes(combo.id);
                      return (
                        <button
                          key={combo.id}
                          type="button"
                          onClick={() => toggleTrip(combo.id)}
                          className={`text-left rounded-xl overflow-hidden border-2 transition-colors ${
                            active ? 'border-[#2d5016] bg-[#f5edd8]' : 'border-[#e8d5a3] hover:border-[#c0622a]'
                          }`}
                        >
                          <img src={combo.image} alt="" className="w-full h-24 object-cover" />
                          <span className="block p-3">
                            <span className="flex justify-between gap-2">
                              <strong className="text-sm text-[#1a1a0f]">{t(combo.titleKey)}</strong>
                              {active && <Check size={17} className="text-[#2d5016] shrink-0" />}
                            </span>
                            <span className="block text-xs text-[#7a7060] mt-1">{t(combo.subtitleKey)}</span>
                            <span className="block text-xs font-bold text-[#c0622a] mt-2">
                              {combo.duration} · {t('tour_from')} ${combo.basePrice}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-8">
                  <h2 className="text-xl font-bold text-[#1a1a0f] font-serif mb-1">
                    {t('booking_section2_title')}
                  </h2>
                  <p className="text-sm text-[#7a7060] mb-4">{t('booking_section2_sub')}</p>
                  <div className="space-y-2">
                    {tourCategories.filter((category) => category.id !== 'all').map((category) => {
                      const categoryTours = tours.filter((tour) => tour.category[0] === category.id);
                      if (!categoryTours.length) return null;
                      const expanded = expandedTourCategories.includes(category.id);
                      const selectedCount = categoryTours.filter((tour) => selectedTrips.includes(tour.id)).length;
                      return (
                        <div key={category.id} className="border border-[#e0d5c5] rounded-xl overflow-hidden">
                          <button
                            type="button"
                            onClick={() => toggleTourCategory(category.id)}
                            aria-expanded={expanded}
                            className="w-full min-h-14 flex items-center gap-3 px-4 py-3 bg-[#faf7f0] text-start hover:bg-[#f5edd8] transition-colors"
                          >
                            <span className="w-8 h-8 rounded-full bg-[#2d5016] text-white text-xl leading-none flex items-center justify-center shrink-0">
                              {expanded ? '−' : '+'}
                            </span>
                            <strong className="flex-1 text-[#1a1a0f]">{t(category.labelKey)}</strong>
                            {selectedCount > 0 && (
                              <span className="min-w-7 h-7 px-2 rounded-full bg-[#c0622a] text-white text-xs font-bold flex items-center justify-center">
                                {selectedCount}
                              </span>
                            )}
                            <span className="text-xs text-[#7a7060]">{categoryTours.length}</span>
                          </button>
                          {expanded && (
                            <div className="p-2 space-y-2 border-t border-[#e0d5c5]">
                              {categoryTours.map((tour) => {
                                const active = selectedTrips.includes(tour.id);
                                return (
                                  <label
                                    key={tour.id}
                                    className={`min-h-14 flex items-center gap-3 px-3 py-2 rounded-lg border cursor-pointer ${
                                      active ? 'border-[#2d5016] bg-[#2d5016]/5' : 'border-[#e0d5c5] hover:border-[#c0622a]/60'
                                    }`}
                                  >
                                    <input
                                      type="checkbox"
                                      checked={active}
                                      onChange={() => toggleTrip(tour.id)}
                                      className="accent-[#2d5016] w-4 h-4"
                                    />
                                    <span className="min-w-0 flex-1">
                                      <strong className="block text-sm text-[#1a1a0f] truncate">{tour.title}</strong>
                                      <span className="block text-xs text-[#7a7060]">{tour.duration}</span>
                                    </span>
                                    <strong className="text-sm text-[#c0622a] shrink-0">
                                      {t('tour_from')} ${tour.price}
                                    </strong>
                                  </label>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  {stepError && <p className="text-sm text-red-700 mt-4">{stepError}</p>}
                  <div className="mt-6 flex justify-between gap-3">
                    <button type="button" onClick={() => setStep(1)} className="inline-flex items-center gap-1 px-4 py-3 text-[#4a4535] font-semibold">
                      <ChevronLeft size={18} /> {t('booking_back')}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!selectedTrips.length) {
                          setStepError(t('booking_trip_required'));
                          return;
                        }
                        setStepError('');
                        setStep(3);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#c0622a] text-white font-semibold rounded-full"
                    >
                      {t('booking_next_experiences')} <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-8">
                <h2 className="text-2xl font-bold text-[#1a1a0f] font-serif mb-1">
                  {t('booking_section3_title')}
                </h2>
                <p className="text-sm text-[#7a7060] mb-6">{t('booking_section3_sub')}</p>
                <div className="space-y-2">
                  {adventureCategories.map((category) => {
                    const categoryAdventures = adventures.filter((item) => item.category === category.id);
                    const expanded = expandedAdventureCategories.includes(category.id);
                    const selectedCount = categoryAdventures.filter((item) => selectedAdventures.includes(item.id)).length;
                    return (
                      <div key={category.id} className="border border-[#e0d5c5] rounded-xl overflow-hidden">
                        <button
                          type="button"
                          onClick={() => toggleAdventureCategory(category.id)}
                          aria-expanded={expanded}
                          className="w-full min-h-14 flex items-center gap-3 px-4 py-3 bg-[#faf7f0] text-start hover:bg-[#f5edd8] transition-colors"
                        >
                          <span className="text-xl" aria-hidden="true">{category.emoji}</span>
                          <strong className="flex-1 text-[#1a1a0f]">{localizedCatLabel(category.id, t)}</strong>
                          {selectedCount > 0 && (
                            <span className="min-w-7 h-7 px-2 rounded-full bg-[#c0622a] text-white text-xs font-bold flex items-center justify-center">
                              {selectedCount}
                            </span>
                          )}
                          <span className="text-xs text-[#7a7060]">{categoryAdventures.length}</span>
                          <span className="w-8 h-8 rounded-full bg-[#2d5016] text-white text-xl leading-none flex items-center justify-center shrink-0">
                            {expanded ? '−' : '+'}
                          </span>
                        </button>
                        {expanded && (
                          <div className="grid sm:grid-cols-2 gap-2 p-2 border-t border-[#e0d5c5]">
                            {categoryAdventures.map((adventure) => {
                        const localized = getLocalizedAdventure(adventure, lang);
                        const active = selectedAdventures.includes(adventure.id);
                        return (
                          <label
                            key={adventure.id}
                            className={`min-h-14 flex items-center gap-3 px-3 py-2 rounded-lg border cursor-pointer ${
                              active ? 'border-[#2d5016] bg-[#2d5016]/5' : 'border-[#e0d5c5]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={active}
                              onChange={() => toggle(selectedAdventures, setSelectedAdventures, adventure.id)}
                              className="accent-[#2d5016]"
                            />
                            <span className="text-xl" aria-hidden="true">{adventure.emoji}</span>
                            <span className="min-w-0">
                              <strong className="block text-sm text-[#1a1a0f] truncate">{localized.title}</strong>
                              <span className="flex items-center gap-1 text-[11px] text-[#7a7060] truncate">
                                <MapPin size={10} /> {adventure.location} · {adventure.duration}
                              </span>
                            </span>
                          </label>
                        );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="mt-7 flex justify-between gap-3">
                  <button type="button" onClick={() => setStep(2)} className="inline-flex items-center gap-1 px-4 py-3 text-[#4a4535] font-semibold">
                    <ChevronLeft size={18} /> {t('booking_back')}
                  </button>
                  <button type="button" onClick={() => setStep(4)} className="inline-flex items-center gap-2 px-5 py-3 bg-[#c0622a] text-white font-semibold rounded-full">
                    {t('booking_review_booking')} <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-5">
                <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-8">
                  <h2 className="text-2xl font-bold text-[#1a1a0f] font-serif mb-6">
                    {t('booking_review_title')}
                  </h2>
                  <div className="grid md:grid-cols-2 gap-5">
                    <section className="rounded-xl bg-[#faf7f0] p-4">
                      <h3 className="font-bold text-[#2d5016] mb-3 flex items-center gap-2">
                        <Users size={17} /> {t('booking_review_customer')}
                      </h3>
                      <dl className="text-sm space-y-2 text-[#4a4535]">
                        <div><dt className="font-semibold inline">{t('booking_name_label')}: </dt><dd className="inline">{customer.fullName}</dd></div>
                        <div><dt className="font-semibold inline">{t('booking_email_label')}: </dt><dd className="inline">{customer.email}</dd></div>
                        <div><dt className="font-semibold inline">{t('booking_dates_label')}: </dt><dd className="inline">{customer.travelDates}</dd></div>
                        <div><dt className="font-semibold inline">{t('booking_travelers_label')}: </dt><dd className="inline">{customer.numTravelers}</dd></div>
                      </dl>
                    </section>
                    <section className="rounded-xl bg-[#faf7f0] p-4">
                      <h3 className="font-bold text-[#2d5016] mb-3">{t('booking_review_trips')}</h3>
                      <ul className="text-sm text-[#4a4535] space-y-1 list-disc ps-5">
                        {selectedTripLabels.map((label) => <li key={label}>{label}</li>)}
                      </ul>
                    </section>
                    <section className="rounded-xl bg-[#faf7f0] p-4">
                      <h3 className="font-bold text-[#2d5016] mb-3">{t('booking_review_experiences')}</h3>
                      {selectedAdventureLabels.length ? (
                        <ul className="text-sm text-[#4a4535] space-y-1 list-disc ps-5">
                          {selectedAdventureLabels.map((label) => <li key={label}>{label}</li>)}
                        </ul>
                      ) : <p className="text-sm text-[#7a7060]">{t('booking_no_selection')}</p>}
                    </section>
                    <section className="rounded-xl bg-[#2d5016] p-4 text-white">
                      <h3 className="font-semibold text-white/80 mb-1">{t('booking_estimated_total')}</h3>
                      <p className="text-3xl font-bold">
                        {estimatedTotal == null
                          ? t('booking_quote_required')
                          : `${customer.numTravelers === '10+' ? `${t('tour_from')} ` : ''}$${estimatedTotal} USD`}
                      </p>
                      <p className="text-xs text-white/70 mt-2">{t('booking_estimate_note')}</p>
                    </section>
                  </div>
                  <label className="block mt-5">
                    <span className="block text-sm font-medium text-[#4a4535] mb-1">{t('booking_section4_title')}</span>
                    <textarea
                      value={notes}
                      onChange={(event) => setNotes(event.target.value)}
                      rows={3}
                      placeholder={t('booking_notes_placeholder')}
                      className="w-full px-4 py-3 border border-[#e0d5c5] rounded-lg bg-[#faf7f0] resize-none focus:outline-none focus:border-[#2d5016]"
                    />
                  </label>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-7">
                  <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <button type="button" onClick={() => setStep(3)} className="inline-flex items-center gap-1 px-4 py-3 text-[#4a4535] font-semibold">
                      <ChevronLeft size={18} /> {t('booking_back')}
                    </button>
                    <button
                      type="submit"
                      disabled={createBooking.isPending}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#c0622a] text-white font-bold rounded-full hover:bg-[#a04d1c] disabled:opacity-60"
                    >
                      {createBooking.isPending ? <Mail size={18} /> : <Send size={18} />}
                      {createBooking.isPending ? t('booking_submit_pending') : t('booking_confirm_send')}
                    </button>
                  </div>
                  {createBooking.isError && (
                    <p className="text-sm text-red-700 text-center mt-4">
                      {t('booking_error')}{' '}
                      <a className="underline" href={getWhatsAppLink(t('booking_whatsapp_msg_error'))}>
                        {t('booking_error_whatsapp')}
                      </a>
                    </p>
                  )}
                  <p className="text-xs text-[#7a7060] text-center mt-4">{t('booking_footer_note')}</p>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}