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
      className="group absolute z-10 m-0 -translate-x-1/2 -translate-y-1/2 appearance-none border-0 bg-transparent p-0 leading-none"
      style={{ top: `${place.top}%`, left: `${place.left}%` }}
    >
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-base shadow-lg transition-all duration-200 sm:h-9 sm:w-9 ${
          active
            ? 'scale-125 border-[#c0622a] bg-white ring-4 ring-[#c0622a]/30'
            : 'border-white/90 bg-[#2d5016] group-hover:scale-125 group-hover:bg-[#c0622a]'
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
}: {
  places: JordanMapPlace[];
  activeId: string;
  onSelect: (place: JordanMapPlace) => void;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {places.map((place) => (
        <button
          key={place.id}
          type="button"
          onClick={() => onSelect(place)}
          className={`flex items-center gap-3 rounded-xl border px-3 py-3 text-left transition-colors ${
            activeId === place.id
              ? 'border-[#c0622a] bg-[#fff5e8] text-[#2d5016]'
              : 'border-[#e8d5a3] bg-white hover:border-[#c0622a]/60 hover:bg-[#fffaf1]'
          }`}
        >
          <span className="text-lg" aria-hidden="true">{place.emoji}</span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold">{place.name}</span>
            <span className="block truncate text-xs text-[#7a7060]">{place.region}</span>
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
    <div className="space-y-10">
      <section className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#d4bd87] bg-[#f2d196] p-2 shadow-2xl sm:p-3">
          <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
            <img
              src="/images/maps/jordan-tourist-map.jpg"
              alt="Illustrated tourist map of Jordan showing Amman, Petra, Wadi Rum, Aqaba, the Dead Sea and other destinations"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a0f]/15 via-transparent to-white/10" />
            {jordanMapPlaces.map((place) => (
              <PlaceButton
                key={place.id}
                place={place}
                active={activePlace.id === place.id}
                onSelect={selectPlace}
              />
            ))}
            <div className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#2d5016] shadow-lg sm:bottom-5 sm:left-5">
              Click a pin to explore
            </div>
          </div>
        </div>

        <div id="map-place-details" className="flex flex-col rounded-[2rem] bg-white p-6 shadow-xl ring-1 ring-[#e8d5a3] sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c0622a]">
            <Navigation size={16} />
            Where is it?
          </div>
          <div className="mt-6 flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#f5edd8] text-3xl">
              {activePlace.emoji}
            </span>
            <div>
              <h2 className="text-3xl font-bold text-[#1a1a0f]" style={{ fontFamily: "'Playfair Display', serif" }}>
                {activePlace.name}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#7a7060]">{activePlace.region}</p>
            </div>
          </div>
          <p className="mt-6 text-base leading-7 text-[#4a4535]">{activePlace.summary}</p>
          <div className="mt-auto grid grid-cols-2 gap-3 border-t border-[#eee5d3] pt-6">
            <div className="rounded-xl bg-[#faf7f0] p-3">
              <p className="text-xs text-[#7a7060]">Map position</p>
              <p className="mt-1 text-sm font-bold text-[#2d5016]">Interactive pin</p>
            </div>
            <div className="rounded-xl bg-[#faf7f0] p-3">
              <p className="text-xs text-[#7a7060]">Best for</p>
              <p className="mt-1 text-sm font-bold text-[#2d5016]">{activePlace.region}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
        <DistanceCalculator />
        <div className="rounded-[1.75rem] bg-[#fffaf1] p-5 ring-1 ring-[#e8d5a3] sm:p-7">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#e8d5a3] p-2 text-[#2d5016]"><MapPin size={19} /></span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#c0622a]">Find a destination</p>
              <h3 className="mt-1 text-2xl font-bold text-[#1a1a0f]" style={{ fontFamily: "'Playfair Display', serif" }}>
                Where is that place in Jordan?
              </h3>
            </div>
          </div>
          <label className="relative mt-5 block">
            <span className="sr-only">Search Jordan destinations</span>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7a7060]" size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search Amman, Petra, Aqaba..."
              className="w-full rounded-xl border border-[#e8d5a3] bg-white py-3 pl-11 pr-4 text-sm text-[#1a1a0f] outline-none placeholder:text-[#9d927e] focus:border-[#c0622a]"
            />
          </label>
          <div className="mt-4 max-h-[310px] overflow-y-auto pr-1">
            {filteredPlaces.length ? (
              <PlaceList places={filteredPlaces} activeId={activePlace.id} onSelect={selectPlace} />
            ) : (
              <p className="rounded-xl bg-white p-5 text-sm text-[#7a7060]">No destination matched that search.</p>
            )}
          </div>
        </div>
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
  );
}