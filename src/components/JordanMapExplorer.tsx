import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  MapPin,
  Navigation,
  Route,
  Search,
  X,
} from 'lucide-react';
import { Link } from 'react-router';
import {
  getJordanRouteEstimate,
  jordanMapFaqs,
  jordanMapPlaces,
  type JordanMapPlace,
} from '@/data/jordan-map';
import { destinationPhotos } from '@/data/destination-photos';
import { galleryImages } from '@/data/gallery';
import { getDestinationDetailById } from '@/data/destination-details';
import { getLocalizedPath } from '@/i18n';
import { useTranslation } from '@/hooks/useTranslation';

type MapPhoto = {
  src: string;
  thumb: string;
  alt: string;
};

const galleryLocationAliases: Record<string, string> = {
  'queen-alia-airport': 'Queen Alia International Airport',
};

function getPlacePhotos(place: JordanMapPlace): MapPhoto[] {
  const destinationImages = destinationPhotos[place.id];
  if (destinationImages?.length) {
    return destinationImages.map((photo) => ({
      src: photo.src,
      thumb: photo.thumb,
      alt: photo.alt,
    }));
  }

  const galleryLocation = galleryLocationAliases[place.id] ?? place.name;
  return galleryImages
    .filter((photo) => photo.location === galleryLocation)
    .map((photo) => ({
      src: photo.src,
      thumb: photo.src,
      alt: photo.alt,
    }));
}

function PlaceButton({
  place,
  active,
  onSelect,
}: {
  place: JordanMapPlace;
  active: boolean;
  onSelect: (place: JordanMapPlace) => void;
}) {
  const isAirport = place.id === 'queen-alia-airport';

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
        className={`flex items-center justify-center rounded-full border shadow-md transition-all duration-200 ${
          isAirport
            ? 'h-7 w-7 text-lg sm:h-8 sm:w-8 sm:text-xl'
            : 'h-3 w-3 text-[7px] sm:h-3.5 sm:w-3.5 sm:text-[8px]'
        } ${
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
  const { lang } = useTranslation();
  const [activePlace, setActivePlace] = useState<JordanMapPlace>(jordanMapPlaces[0]);
  const [query, setQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState<{ top: number; left: number } | null>(null);
  const calibrationSteps = Array.from({ length: 11 }, (_, index) => index * 10);

  const filteredPlaces = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return jordanMapPlaces;
    return jordanMapPlaces.filter((place) =>
      `${place.name} ${place.region} ${place.summary}`.toLowerCase().includes(normalized),
    );
  }, [query]);

  const selectPlace = (place: JordanMapPlace) => {
    setActivePlace(place);
    setLightboxIndex(null);
  };

  const activePhotos = getPlacePhotos(activePlace);
  const activeDetail = getDestinationDetailById(activePlace.id);
  const activeGuidePath = activeDetail
    ? getLocalizedPath(`/destinations/${activeDetail.slug}`, lang)
    : getLocalizedPath('/destinations', lang);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxIndex(null);
      if (event.key === 'ArrowLeft') {
        setLightboxIndex((current) =>
          current === null ? current : (current - 1 + activePhotos.length) % activePhotos.length,
        );
      }
      if (event.key === 'ArrowRight') {
        setLightboxIndex((current) =>
          current === null ? current : (current + 1) % activePhotos.length,
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePhotos.length, lightboxIndex]);

  return (
    <div>
      <section className="relative overflow-hidden border-y border-[#d4bd87] bg-[#f2d196] shadow-2xl">
        <div
          className="relative aspect-square w-full overflow-hidden"
          onMouseMove={(event) => {
            const bounds = event.currentTarget.getBoundingClientRect();
            const left = Math.max(0, Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100));
            const top = Math.max(0, Math.min(100, ((event.clientY - bounds.top) / bounds.height) * 100));
            setMousePosition({ top: Math.round(top * 10) / 10, left: Math.round(left * 10) / 10 });
          }}
          onMouseLeave={() => setMousePosition(null)}
        >
          <img
            src="/images/maps/jordan-tourist-map.jpg"
            alt="Illustrated tourist map of Jordan showing Amman, Petra, Wadi Rum, Aqaba, the Dead Sea and other destinations"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a0f]/25 via-transparent to-transparent" />
          <div className="pointer-events-none absolute inset-0 z-[5]" aria-hidden="true">
            <div className="absolute right-3 top-3 rounded-md bg-[#1a1a0f]/75 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-white shadow-sm sm:right-5 sm:top-5">
              Position guide: top / left %
            </div>
            {calibrationSteps.map((step) => (
              <div
                key={`vertical-${step}`}
                className="absolute bottom-0 top-0 border-l border-white/35"
                style={{ left: `${step}%` }}
              >
                <span className="absolute left-1 top-1 rounded bg-[#1a1a0f]/70 px-1 py-0.5 text-[9px] font-bold text-white">
                  {step}%
                </span>
              </div>
            ))}
            {calibrationSteps.map((step) => (
              <div
                key={`horizontal-${step}`}
                className="absolute left-0 right-0 border-t border-white/35"
                style={{ top: `${step}%` }}
              >
                <span className="absolute left-1 top-1 rounded bg-[#1a1a0f]/70 px-1 py-0.5 text-[9px] font-bold text-white">
                  {step}%
                </span>
              </div>
            ))}
          </div>
          {jordanMapPlaces.map((place) => (
            <PlaceButton
              key={place.id}
              place={place}
              active={activePlace.id === place.id}
              onSelect={selectPlace}
            />
          ))}
          <aside className="absolute left-3 top-3 z-20 hidden w-[min(18rem,calc(100%-1.5rem))] max-h-[calc(100%-1.5rem)] flex-col rounded-2xl border border-white/45 bg-white/25 p-3 shadow-2xl backdrop-blur-md lg:flex sm:left-5 sm:top-5 sm:w-72 sm:p-4">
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
          {mousePosition && (
            <div
              className="pointer-events-none absolute z-30 rounded-md bg-[#1a1a0f]/90 px-2 py-1 text-[10px] font-bold tabular-nums text-white shadow-lg ring-1 ring-white/30"
              style={{
                top: `${mousePosition.top}%`,
                left: `${mousePosition.left}%`,
                transform: 'translate(10px, 10px)',
              }}
            >
              top: {mousePosition.top}% · left: {mousePosition.left}%
            </div>
          )}
        </div>
        <div className="border-t border-[#d4bd87] bg-[#f5edd8] p-4 lg:hidden">
          <div className="flex items-start justify-between gap-3 border-b border-[#d4bd87] pb-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#c0622a]">Explore Jordan</p>
              <h1 className="mt-1 text-xl font-bold text-[#1a1a0f]" style={{ fontFamily: "'Playfair Display', serif" }}>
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
              className="w-full rounded-lg border border-white/70 bg-white px-4 py-2.5 pl-9 text-sm text-[#1a1a0f] outline-none placeholder:text-[#6f6759] focus:border-[#c0622a]"
            />
          </label>
          <div className="mt-3 max-h-[148px] overflow-y-auto overscroll-contain pr-1">
            {filteredPlaces.length ? (
              <PlaceList places={filteredPlaces} activeId={activePlace.id} onSelect={selectPlace} compact />
            ) : (
              <p className="rounded-lg bg-white p-3 text-xs text-[#7a7060]">No location matched.</p>
            )}
          </div>
          <p className="mt-2 text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7a7060]">
            Scroll for more locations
          </p>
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
              <Link
                to={activeGuidePath}
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#2d5016] underline decoration-[#c0622a] decoration-2 underline-offset-4 hover:text-[#c0622a]"
              >
                {activeDetail ? `Read more about ${activePlace.name}` : `Explore ${activePlace.name} guides`}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {activePhotos.length > 0 && (
            <div className="mt-8 border-t border-[#eee5d3] pt-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#c0622a]">Selected location</p>
                  <h3 className="mt-1 text-xl font-bold text-[#1a1a0f]" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Photos from {activePlace.name}
                  </h3>
                </div>
                <p className="hidden text-xs text-[#7a7060] sm:block">Click any photo to expand</p>
              </div>
              <div className="mt-4 flex snap-x gap-3 overflow-x-auto pb-2">
                {activePhotos.map((photo, index) => (
                  <button
                    key={`${photo.src}-${index}`}
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="group relative h-36 w-48 shrink-0 snap-start overflow-hidden rounded-xl text-left ring-1 ring-[#e8d5a3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c0622a] sm:h-44 sm:w-60"
                    aria-label={`Expand photo ${index + 1} of ${activePhotos.length}: ${photo.alt}`}
                  >
                    <img
                      src={photo.thumb}
                      alt={photo.alt}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2 pt-8 text-xs font-semibold text-white">
                      {index + 1} / {activePhotos.length}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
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

      {lightboxIndex !== null && activePhotos[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activePlace.name} photo viewer`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          onClick={(event) => {
            if (event.target === event.currentTarget) setLightboxIndex(null);
          }}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close photo viewer"
            className="absolute right-4 top-4 z-20 rounded-full bg-black/60 p-3 text-white shadow-lg ring-1 ring-white/30 transition-colors hover:bg-[#c0622a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6 sm:top-6"
          >
            <X size={24} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            onClick={() =>
              setLightboxIndex((current) =>
                current === null ? current : (current - 1 + activePhotos.length) % activePhotos.length,
              )
            }
            aria-label={`Previous ${activePlace.name} photo`}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white transition-colors hover:bg-white/25 sm:left-8"
          >
            <ChevronLeft size={28} />
          </button>
          <button
            type="button"
            onClick={() =>
              setLightboxIndex((current) =>
                current === null ? current : (current + 1) % activePhotos.length,
              )
            }
            aria-label={`Next ${activePlace.name} photo`}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white transition-colors hover:bg-white/25 sm:right-8"
          >
            <ChevronRight size={28} />
          </button>
          <figure className="flex max-h-full max-w-6xl flex-col items-center gap-4">
            <img
              src={activePhotos[lightboxIndex].src}
              alt={activePhotos[lightboxIndex].alt}
              className="max-h-[calc(100vh-8rem)] max-w-[88vw] object-contain"
            />
            <figcaption className="text-center text-sm text-white/80">
              <strong className="text-white">{activePlace.name}</strong>
              <span className="ml-2">{lightboxIndex + 1} / {activePhotos.length}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}