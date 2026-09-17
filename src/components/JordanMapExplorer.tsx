import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  CircleHelp,
  MapPin,
  Navigation,
  Route,
  Search,
} from 'lucide-react';
import {
  getJordanRouteEstimate,
  jordanMapFaqs,
  jordanMapPlaces,
  type JordanMapPlace,
} from '@/data/jordan-map';

function PlaceButton({
  place,
  active,
  onSelect,
}: {
  place: JordanMapPlace;
  active: boolean;
  onSelect: (place: JordanMapPlace) => void;
}) {
  return (
    <button
      type="button"
      aria-label={`Show ${place.name} on the Jordan map`}
      aria-pressed={active}
      onClick={() => onSelect(place)}
      className="group absolute z-10 m-0 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center appearance-none border-0 bg-transparent p-0 leading-none"
      style={{ top: `${place.top}%`, left: `${place.left}%` }}
    >
      <span
        className={`flex h-3 w-3 items-center justify-center rounded-full border text-[7px] shadow-md transition-all duration-200 sm:h-3.5 sm:w-3.5 sm:text-[8px] ${
          active
            ? 'scale-[2.8] border-[#c0622a] bg-white text-base brightness-125 ring-2 ring-[#c0622a]/40 sm:text-lg'
            : 'border-white/90 bg-[#2d5016] group-hover:scale-[1.8] group-hover:bg-[#c0622a]'
        }`}
      >
        {place.emoji}
      </span>
      <span
        className={`pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-1 text-[10px] font-bold shadow-md transition-opacity ${
          active
            ? 'bg-[#2d5016] text-white opacity-100'
            : 'bg-white text-[#2d5016] opacity-0 group-hover:opacity-100'
        }`}
      >
        {place.name}
      </span>
    </button>
  );
}

function PlaceList({
  places,
  activeId,
  onSelect,
  compact = false,
}: {
  places: JordanMapPlace[];
  activeId: string;
  onSelect: (place: JordanMapPlace) => void;
  compact?: boolean;
}) {
  return (
    <div className={`grid gap-2 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
      {places.map((place) => (
        <button
          key={place.id}
          type="button"
          onClick={() => onSelect(place)}
          className={`flex items-center gap-3 rounded-xl border text-left transition-colors ${
            compact ? 'px-2.5 py-2' : 'px-3 py-3'
          } ${
            activeId === place.id
              ? 'border-[#c0622a] bg-[#fff5e8]/75 text-[#2d5016]'
              : 'border-white/70 bg-white/40 hover:border-[#c0622a]/60 hover:bg-white/65'
          }`}
        >
          <span className={compact ? 'text-sm' : 'text-lg'} aria-hidden="true">{place.emoji}</span>
          <span className="min-w-0">
            <span className={`block truncate font-bold ${compact ? 'text-xs' : 'text-sm'}`}>{place.name}</span>
            <span className={`block truncate text-[#7a7060] ${compact ? 'text-[10px]' : 'text-xs'}`}>{place.region}</span>
          </span>
        </button>
      ))}
    </div>
  );
}

function DistanceCalculator() {
  const [originId, setOriginId] = useState('amman');
  const [destinationId, setDestinationId] = useState('petra');
  const estimate = getJordanRouteEstimate(originId, destinationId);
  const origin = jordanMapPlaces.find((place) => place.id === originId);
  const destination = jordanMapPlaces.find((place) => place.id === destinationId);

  return (
    <div className="rounded-[1.75rem] bg-[#2d5016] p-5 text-white shadow-xl sm:p-7">
      <div className="flex items-start gap-3">
        <span className="rounded-full bg-[#e8d5a3] p-2 text-[#2d5016]">
          <Route size={20} />
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e8d5a3]">Driving distance</p>
          <h3 className="mt-1 text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
            How far is A from B?
          </h3>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
        <label className="block">
          <span className="mb-2 block text-xs font-semibold text-white/70">From</span>
          <span className="relative block">
            <select
              value={originId}
              onChange={(event) => setOriginId(event.target.value)}
              className="w-full appearance-none rounded-xl border border-white/20 bg-white/10 px-4 py-3 pr-10 text-sm font-semibold text-white outline-none focus:border-[#e8d5a3]"
            >
              {jordanMapPlaces.map((place) => <option key={place.id} value={place.id} className="text-[#1a1a0f]">{place.name}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#e8d5a3]" size={17} />
          </span>
        </label>
        <ArrowRight className="hidden text-[#e8d5a3] sm:mb-3 sm:block" size={22} />
        <label className="block">
          <span className="mb-2 block text-xs font-semibold text-white/70">To</span>
          <span className="relative block">
            <select
              value={destinationId}
              onChange={(event) => setDestinationId(event.target.value)}
              className="w-full appearance-none rounded-xl border border-white/20 bg-white/10 px-4 py-3 pr-10 text-sm font-semibold text-white outline-none focus:border-[#e8d5a3]"
            >
              {jordanMapPlaces.map((place) => <option key={place.id} value={place.id} className="text-[#1a1a0f]">{place.name}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#e8d5a3]" size={17} />
          </span>
        </label>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/15 pt-5 sm:grid-cols-3">
        <div>
          <p className="text-xs text-white/60">Road distance</p>
          <p className="mt-1 text-2xl font-bold">{estimate.distanceKm ? `${estimate.distanceKm} km` : '—'}</p>
        </div>
        <div>
          <p className="text-xs text-white/60">Typical drive</p>
          <p className="mt-1 text-lg font-bold">{estimate.driveTime}</p>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <p className="text-xs text-white/60">Common route</p>
          <p className="mt-1 text-sm font-semibold">{estimate.route}</p>
        </div>
      </div>
      <p className="mt-5 text-xs leading-relaxed text-white/55">
        Estimates are for normal road conditions and can change with your exact hotel, route, traffic and border controls.
        {origin && destination && origin.id === destination.id ? ' Choose two different places for a route estimate.' : ''}
      </p>
    </div>
  );
}

export default function JordanMapExplorer() {
  const [activePlace, setActivePlace] = useState<JordanMapPlace>(jordanMapPlaces[0]);
  const [query, setQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const filteredPlaces = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return jordanMapPlaces;
    return jordanMapPlaces.filter((place) =>
      `${place.name} ${place.region} ${place.summary}`.toLowerCase().includes(normalized),
    );
  }, [query]);

  const selectPlace = (place: JordanMapPlace) => {
    setActivePlace(place);
    document.getElementById('map-place-details')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div>
      <section className="relative overflow-hidden border-y border-[#d4bd87] bg-[#f2d196] shadow-2xl">
        <div className="relative aspect-square w-full overflow-hidden">
          <img
            src="/images/maps/jordan-tourist-map.jpg"
            alt="Illustrated tourist map of Jordan showing Amman, Petra, Wadi Rum, Aqaba, the Dead Sea and other destinations"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a0f]/25 via-transparent to-transparent" />
          {jordanMapPlaces.map((place) => (
            <PlaceButton
              key={place.id}
              place={place}
              active={activePlace.id === place.id}
              onSelect={selectPlace}
            />
          ))}
          <aside className="absolute left-3 top-3 z-20 flex w-[min(18rem,calc(100%-1.5rem))] max-h-[calc(100%-1.5rem)] flex-col rounded-2xl border border-white/45 bg-white/25 p-3 shadow-2xl backdrop-blur-md sm:left-5 sm:top-5 sm:w-72 sm:p-4">
            <div className="flex items-start justify-between gap-2 border-b border-[#e8d5a3] pb-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c0622a]">Explore Jordan</p>
                <h1 className="mt-1 text-lg font-bold text-[#1a1a0f]" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Places on the map
                </h1>
              </div>
              <MapPin size={18} className="mt-1 shrink-0 text-[#2d5016]" />
            </div>
            <label className="relative mt-3 block">
              <span className="sr-only">Search Jordan destinations</span>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7a7060]" size={15} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search locations..."
                className="w-full rounded-lg border border-white/70 bg-white/45 py-2 pl-9 pr-2 text-xs text-[#1a1a0f] outline-none placeholder:text-[#6f6759] focus:border-[#c0622a]"
              />
            </label>
            <div className="mt-3 min-h-0 overflow-y-auto pr-1">
              {filteredPlaces.length ? (
                <PlaceList places={filteredPlaces} activeId={activePlace.id} onSelect={selectPlace} compact />
              ) : (
                <p className="rounded-lg bg-[#faf7f0] p-3 text-xs text-[#7a7060]">No location matched.</p>
              )}
            </div>
          </aside>
          <div className="absolute bottom-3 right-3 z-10 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#2d5016] shadow-lg sm:bottom-5 sm:right-5">
            Click a pin or place
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <section id="map-place-details" className="rounded-[2rem] bg-white p-6 shadow-xl ring-1 ring-[#e8d5a3] sm:p-8 lg:p-10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c0622a]">
            <Navigation size={16} />
            Selected location
          </div>
          <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-center">
            <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-[#f5edd8] text-5xl shadow-inner">
              {activePlace.emoji}
            </span>
            <div className="max-w-3xl">
              <h2 className="text-3xl font-bold text-[#1a1a0f]" style={{ fontFamily: "'Playfair Display', serif" }}>
                {activePlace.name}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#7a7060]">{activePlace.region}</p>
              <p className="mt-3 text-base leading-7 text-[#4a4535]">{activePlace.summary}</p>
            </div>
          </div>
        </section>

        <section>
          <DistanceCalculator />
        </section>

        <section id="jordan-map-faqs" className="rounded-[2rem] bg-white p-5 shadow-xl ring-1 ring-[#e8d5a3] sm:p-8 lg:p-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-[#c0622a]">
              <CircleHelp size={22} />
              <p className="text-xs font-bold uppercase tracking-[0.18em]">Jordan travel questions</p>
            </div>
            <h2 className="mt-3 text-3xl font-bold text-[#1a1a0f] sm:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              The practical answers travelers search for most
            </h2>
            <p className="mt-4 text-base leading-7 text-[#5e5548]">
              Use the map for locations and driving routes, then browse the answers below for the planning details that shape a Jordan itinerary.
            </p>
          </div>
          <div className="mt-8 divide-y divide-[#eee5d3] border-y border-[#eee5d3]">
            {jordanMapFaqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 py-5 text-left"
                  >
                    <span className="font-bold text-[#1a1a0f]">{faq.q}</span>
                    <ChevronDown className={`shrink-0 text-[#c0622a] transition-transform ${isOpen ? 'rotate-180' : ''}`} size={20} />
                  </button>
                  {isOpen && <p className="max-w-4xl pb-5 pr-8 text-sm leading-7 text-[#5e5548]">{faq.a}</p>}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}