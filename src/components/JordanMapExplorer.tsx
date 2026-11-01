import { useEffect, useMemo, useState } from 'react';
import OptimizedImage from '@/components/OptimizedImage';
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
            : 'h-5 w-5 text-[10px] sm:h-3.5 sm:w-3.5 sm:text-[8px] lg:h-3 lg:w-3 lg:text-[7px]'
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

type TripSuggestion = {
  title: string;
  description: string;
  duration: string;
  path: string;
  action: string;
  isCustom?: boolean;
};

function getTripSuggestions(selectedPlaceIds: string[]): TripSuggestion[] {
  const selected = new Set(selectedPlaceIds);
  const suggestions: TripSuggestion[] = [];

  if (selected.has('jerash') && selected.has('ajloun') && selected.has('umm-qais')) {
    suggestions.push({
      title: 'Jerash + Ajloun + Umm Qais',
      description: 'The full northern Jordan day: Roman ruins, a hilltop castle and wide views across the Yarmouk Valley.',
      duration: '1 day · about 9 hours',
      path: '/tours/jerash-ajloun-umm-qais-tour',
      action: 'View northern itinerary',
    });
  } else if (selected.has('jerash') && selected.has('ajloun')) {
    suggestions.push({
      title: 'Jerash + Ajloun Castle',
      description: 'Pair Jordan’s best-preserved Roman city with the green hills and medieval fortress of Ajloun.',
      duration: '1 day · about 7 hours',
      path: '/tours/jerash-ajloun-castle-tour',
      action: 'View northern itinerary',
    });
  }

  if (selected.has('mount-nebo') && selected.has('baptism-site')) {
    suggestions.push({
      title: 'Madaba + Mount Nebo + Baptism Site',
      description: 'A biblical Jordan day connecting the mosaic map, Moses’ viewpoint and Bethany Beyond the Jordan.',
      duration: '1 day · about 8 hours',
      path: '/tours/madaba-mount-nebo-baptism-site-tour',
      action: 'View biblical itinerary',
    });
  } else if (selected.has('dead-sea') && selected.has('baptism-site')) {
    suggestions.push({
      title: 'Madaba + Dead Sea + Baptism Site',
      description: 'Combine Byzantine mosaics, a Jordan River pilgrimage and time to float at the lowest point on Earth.',
      duration: '1 day · about 9 hours',
      path: '/tours/madaba-dead-sea-baptism-site-tour',
      action: 'View biblical itinerary',
    });
  }

  if (selected.has('dead-sea') && selected.has('main-hot-springs')) {
    suggestions.push({
      title: "Dead Sea + Ma'in Hot Springs",
      description: 'A relaxed water-and-wellness day with thermal waterfalls, canyon scenery and a Dead Sea float.',
      duration: '1 day · about 8 hours',
      path: '/tours/dead-sea-main-hot-springs-tour',
      action: 'View wellness itinerary',
    });
  }

  if (selected.has('petra') && selected.has('wadi-rum') && selected.has('aqaba')) {
    suggestions.push({
      title: 'Petra + Wadi Rum + Aqaba',
      description: 'Jordan’s southern grand slam: Nabataean history, a desert camp and the Red Sea coast.',
      duration: '2 days · 1 night',
      path: '/tours/petra-wadi-rum-aqaba-2-day-tour',
      action: 'View southern itinerary',
    });
  } else if (selected.has('petra') && selected.has('wadi-rum')) {
    suggestions.push({
      title: 'Petra + Wadi Rum',
      description: 'Spend a full day in Petra, then continue to a Bedouin camp beneath the stars in Wadi Rum.',
      duration: '2 days · 1 night',
      path: '/tours/petra-wadi-rum-2-day-tour',
      action: 'View southern itinerary',
    });
  }

  if (suggestions.length === 0 || selectedPlaceIds.length > 3) {
    suggestions.push({
      title: 'Your private Jordan route',
      description: 'These locations need a route built around your timing, interests and hotel stops. Send the list to our team and we will shape the day or multi-day trip for you.',
      duration: 'Flexible · quoted to your needs',
      path: '/booking',
      action: 'Fill in the booking form',
      isCustom: true,
    });
  }

  return suggestions;
}

function DistanceCalculator() {
  const { lang } = useTranslation();
  const [originId, setOriginId] = useState('amman');
  const [destinationId, setDestinationId] = useState('petra');
  const [selectedPlaceIds, setSelectedPlaceIds] = useState(['amman', 'petra']);
  const [extraDestinationId, setExtraDestinationId] = useState('jerash');
  const [showExtraDestination, setShowExtraDestination] = useState(false);
  const [suggestionIndex, setSuggestionIndex] = useState(0);
  const estimate = getJordanRouteEstimate(originId, destinationId);
  const origin = jordanMapPlaces.find((place) => place.id === originId);
  const destination = jordanMapPlaces.find((place) => place.id === destinationId);
  const selectedPlaces = selectedPlaceIds
    .map((id) => jordanMapPlaces.find((place) => place.id === id))
    .filter((place): place is JordanMapPlace => Boolean(place));
  const selectedRoute = selectedPlaces.map((place) => place.name).join(' → ');
  const selectedDistanceKm = selectedPlaces.length > 1
    ? selectedPlaces.slice(0, -1).reduce(
        (total, place, index) => total + getJordanRouteEstimate(place.id, selectedPlaces[index + 1].id).distanceKm,
        0,
      )
    : 0;
  const selectedDriveHours = selectedDistanceKm ? selectedDistanceKm / 72 : 0;
  const selectedDriveTime = selectedDriveHours >= 1
    ? `about ${selectedDriveHours.toFixed(1)} hours on the road`
    : `about ${Math.max(20, Math.round(selectedDriveHours * 60))} minutes on the road`;
  const tripSuggestions = useMemo(() => getTripSuggestions(selectedPlaceIds), [selectedPlaceIds]);
  const activeSuggestion = tripSuggestions[suggestionIndex] ?? tripSuggestions[0];

  useEffect(() => {
    setSuggestionIndex(0);
  }, [selectedPlaceIds]);

  const setOrigin = (id: string) => {
    setOriginId(id);
    setSelectedPlaceIds((current) => {
      const remaining = current.filter((placeId) => placeId !== id && placeId !== destinationId);
      return id === destinationId ? [id] : [id, ...remaining, destinationId];
    });
  };

  const setDestination = (id: string) => {
    setDestinationId(id);
    setSelectedPlaceIds((current) => {
      const remaining = current.filter((placeId) => placeId !== originId && placeId !== id);
      return originId === id ? [id] : [originId, ...remaining, id];
    });
  };

  const addDestination = () => {
    if (!extraDestinationId || selectedPlaceIds.includes(extraDestinationId)) return;
    setSelectedPlaceIds((current) => [...current, extraDestinationId]);
    const nextOption = jordanMapPlaces.find(
      (place) => !selectedPlaceIds.includes(place.id) && place.id !== extraDestinationId,
    );
    if (nextOption) setExtraDestinationId(nextOption.id);
  };

  const removeExtraDestination = (id: string) => {
    if (id === originId || id === destinationId) return;
    setSelectedPlaceIds((current) => current.filter((placeId) => placeId !== id));
  };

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
               onChange={(event) => setOrigin(event.target.value)}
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
               onChange={(event) => setDestination(event.target.value)}
              className="w-full appearance-none rounded-xl border border-white/20 bg-white/10 px-4 py-3 pr-10 text-sm font-semibold text-white outline-none focus:border-[#e8d5a3]"
            >
              {jordanMapPlaces.map((place) => <option key={place.id} value={place.id} className="text-[#1a1a0f]">{place.name}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#e8d5a3]" size={17} />
          </span>
        </label>
      </div>
      <div className="mt-6 border-t border-white/15 pt-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-white/70">Want to add another destination?</span>
          <button
            type="button"
            onClick={() => setShowExtraDestination((current) => !current)}
            aria-expanded={showExtraDestination}
            className="rounded-xl border border-[#e8d5a3] px-4 py-2.5 text-sm font-bold text-[#e8d5a3] transition-colors hover:bg-[#e8d5a3] hover:text-[#2d5016]"
          >
            {showExtraDestination ? 'Hide add stop' : '+ Add stop'}
          </button>
        </div>
        {showExtraDestination && (
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end">
            <label className="block flex-1">
              <span className="mb-2 block text-xs font-semibold text-white/70">Choose another destination</span>
              <span className="relative block">
                <select
                  value={extraDestinationId}
                  onChange={(event) => setExtraDestinationId(event.target.value)}
                  className="w-full appearance-none rounded-xl border border-white/20 bg-white/10 px-4 py-3 pr-10 text-sm font-semibold text-white outline-none focus:border-[#e8d5a3]"
                >
                  {jordanMapPlaces
                    .filter((place) => !selectedPlaceIds.includes(place.id))
                    .map((place) => (
                      <option key={place.id} value={place.id} className="text-[#1a1a0f]">{place.name}</option>
                    ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#e8d5a3]" size={17} />
              </span>
            </label>
            <button
              type="button"
              onClick={addDestination}
              className="rounded-xl border border-[#e8d5a3] px-5 py-3 text-sm font-bold text-[#e8d5a3] transition-colors hover:bg-[#e8d5a3] hover:text-[#2d5016]"
            >
              Add selected stop
            </button>
          </div>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          {selectedPlaces.map((place, index) => (
            <span key={place.id} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90">
              <span className="text-[#e8d5a3]">{index + 1}.</span> {place.name}
              {place.id !== originId && place.id !== destinationId && (
                <button
                  type="button"
                  onClick={() => removeExtraDestination(place.id)}
                  aria-label={`Remove ${place.name} from route`}
                  className="text-white/60 hover:text-white"
                >
                  <X size={13} />
                </button>
              )}
            </span>
          ))}
        </div>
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
      {selectedPlaces.length > 1 && (
        <div className="mt-5 rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#e8d5a3]">Your selected route</p>
            <p className="text-xs font-semibold text-white/70">{selectedDistanceKm} km · {selectedDriveTime}</p>
          </div>
          <p className="mt-2 text-sm font-semibold text-white">{selectedRoute}</p>
        </div>
      )}
      {activeSuggestion && (
        <div className="mt-5 rounded-2xl bg-[#f5edd8] p-4 text-[#1a1a0f]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#c0622a]">Suggested trip {tripSuggestions.length > 1 ? `${suggestionIndex + 1} of ${tripSuggestions.length}` : ''}</p>
              <h4 className="mt-1 text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{activeSuggestion.title}</h4>
            </div>
            {tripSuggestions.length > 1 && (
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => setSuggestionIndex((current) => (current - 1 + tripSuggestions.length) % tripSuggestions.length)}
                  aria-label="Previous suggested trip"
                  className="rounded-full border border-[#c0622a]/30 p-2 text-[#2d5016] hover:bg-white"
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  type="button"
                  onClick={() => setSuggestionIndex((current) => (current + 1) % tripSuggestions.length)}
                  aria-label="Next suggested trip"
                  className="rounded-full border border-[#c0622a]/30 p-2 text-[#2d5016] hover:bg-white"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            )}
          </div>
          <p className="mt-1 text-xs font-semibold text-[#7a7060]">{activeSuggestion.duration}</p>
          <p className="mt-3 text-sm leading-6 text-[#4a4535]">{activeSuggestion.description}</p>
          <Link
            to={getLocalizedPath(activeSuggestion.path, lang)}
            className={`mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${
              activeSuggestion.isCustom
                ? 'bg-[#c0622a] text-white hover:bg-[#a04d1c]'
                : 'bg-[#2d5016] text-white hover:bg-[#3d6b1f]'
            }`}
          >
            {activeSuggestion.action} <ArrowRight size={16} />
          </Link>
        </div>
      )}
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
        <div className="relative h-[78svh] min-h-[28rem] max-h-[40rem] w-full overflow-x-auto overflow-y-hidden lg:aspect-square lg:h-auto lg:max-h-none lg:min-h-0 lg:overflow-hidden">
          <div className="relative h-full aspect-square shrink-0 lg:h-full lg:w-full lg:aspect-auto">
            <OptimizedImage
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
          </div>
        </div>
        <p className="border-t border-[#d4bd87] bg-[#f5edd8] px-4 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7a7060] lg:hidden">
          Swipe sideways to explore the full map
        </p>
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
                    <OptimizedImage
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
            <OptimizedImage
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