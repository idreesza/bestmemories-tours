import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';

type Destination = {
  id: string;
  name: string;
  icon: string;
  top: number;
  left: number;
  images: string[];
};

const destinations: Destination[] = [
  {
    id: 'umm-qais',
    name: 'Umm Qais',
    icon: '🏛️',
    top: 13,
    left: 34,
    images: [
      '/images/destinations/umm-qais/umm-qais-basalt-theater-jordan-1.jpg',
      '/images/destinations/umm-qais/umm-qais-gadara-ruins-jordan-2.jpg',
      '/images/destinations/umm-qais/umm-qais-galilee-view-jordan-3.jpg',
    ],
  },
  {
    id: 'ajloun',
    name: 'Ajloun',
    icon: '🏰',
    top: 21,
    left: 41,
    images: [
      '/images/destinations/ajloun/ajloun-castle-towers-jordan-1.jpg',
      '/images/destinations/ajloun/ajloun-castle-interior-jordan-2.jpg',
      '/images/destinations/ajloun/ajloun-forest-hills-jordan-3.jpg',
    ],
  },
  {
    id: 'jerash',
    name: 'Jerash',
    icon: '🏛️',
    top: 26,
    left: 50,
    images: [
      '/images/destinations/jerash/jerash-arch-theater-jordan-1.jpg',
      '/images/destinations/jerash/jerash-colonnaded-street-jordan-2.jpg',
      '/images/destinations/jerash/jerash-oval-plaza-jordan-3.jpg',
    ],
  },
  {
    id: 'amman',
    name: 'Amman',
    icon: '🎭',
    top: 34,
    left: 54,
    images: [
      '/images/destinations/amman/amman-citadel-hercules-jordan-1.jpg',
      '/images/destinations/amman/amman-roman-theater-jordan-2.jpg',
      '/images/destinations/amman/amman-city-skyline-jordan-3.jpg',
    ],
  },
  {
    id: 'baptism-site',
    name: 'Baptism Site',
    icon: '🕊️',
    top: 39,
    left: 43,
    images: [
      '/images/destinations/baptism-site/baptism-site-jordan-river-jordan-1.jpg',
      '/images/destinations/baptism-site/baptism-site-pilgrimage-church-jordan-2.jpg',
      '/images/destinations/baptism-site/baptism-site-river-banks-jordan-3.jpg',
    ],
  },
  {
    id: 'madaba',
    name: 'Madaba',
    icon: '⛪',
    top: 45,
    left: 52,
    images: [
      '/images/destinations/madaba/madaba-mosaic-map-jordan-1.jpg',
      '/images/destinations/madaba/madaba-byzantine-mosaics-jordan-2.jpg',
      '/images/destinations/madaba/madaba-old-city-jordan-3.jpg',
    ],
  },
  {
    id: 'mount-nebo',
    name: 'Mount Nebo',
    icon: '🏔️',
    top: 49,
    left: 59,
    images: [
      '/images/destinations/mount-nebo/mount-nebo-promised-land-view-jordan-1.jpg',
      '/images/destinations/mount-nebo/mount-nebo-byzantine-church-jordan-2.jpg',
      '/images/destinations/mount-nebo/mount-nebo-serpentine-cross-jordan-3.jpg',
    ],
  },
  {
    id: 'dead-sea',
    name: 'Dead Sea',
    icon: '🌊',
    top: 52,
    left: 45,
    images: [
      '/images/destinations/dead-sea/dead-sea-floating-jordan-1.jpg',
      '/images/destinations/dead-sea/dead-sea-salt-formations-jordan-2.jpg',
      '/images/destinations/dead-sea/dead-sea-mud-sunset-jordan-3.jpg',
    ],
  },
  {
    id: 'main-hot-springs',
    name: "Ma'in Hot Springs",
    icon: '♨️',
    top: 57,
    left: 55,
    images: [
      '/images/destinations/main-hot-springs/main-hot-springs-thermal-waterfall-jordan-1.jpg',
      '/images/destinations/main-hot-springs/main-hot-springs-hot-pools-jordan-2.jpg',
      '/images/destinations/main-hot-springs/main-hot-springs-oasis-spa-jordan-3.jpg',
    ],
  },
  {
    id: 'kerak',
    name: 'Kerak',
    icon: '🏰',
    top: 67,
    left: 60,
    images: [
      '/images/destinations/kerak/kerak-crusader-castle-jordan-1.jpg',
      '/images/destinations/kerak/kerak-castle-walls-jordan-2.jpg',
      '/images/destinations/kerak/kerak-hilltop-fortress-jordan-3.jpg',
    ],
  },
  {
    id: 'al-shobak',
    name: 'Al-Shobak',
    icon: '🏰',
    top: 76,
    left: 64,
    images: [
      '/images/destinations/shobak/shobak-castle-jordan-1.jpg',
      '/images/destinations/shobak/shobak-castle-jordan-2.jpg',
      '/images/destinations/shobak/shobak-castle-jordan-3.jpg',
    ],
  },
  {
    id: 'petra',
    name: 'Petra',
    icon: '🏛️',
    top: 82,
    left: 56,
    images: [
      '/images/destinations/petra/petra-treasury-al-khazneh-jordan-1.jpg',
      '/images/destinations/petra/petra-siq-canyon-jordan-2.jpg',
      '/images/destinations/petra/petra-monastery-royal-tombs-jordan-3.jpg',
    ],
  },
  {
    id: 'wadi-rum',
    name: 'Wadi Rum',
    icon: '⛺',
    top: 91,
    left: 61,
    images: [
      '/images/destinations/wadi-rum/wadi-rum-jeep-camel-safari-jordan-1.jpg',
      '/images/destinations/wadi-rum/wadi-rum-red-dunes-jordan-2.jpg',
      '/images/destinations/wadi-rum/wadi-rum-sunset-camp-jordan-3.jpg',
    ],
  },
  {
    id: 'aqaba',
    name: 'Aqaba',
    icon: '🐬',
    top: 96,
    left: 54,
    images: [
      '/images/destinations/aqaba/aqaba-beach-marina-jordan-1.jpg',
      '/images/destinations/aqaba/aqaba-coral-reef-diving-jordan-2.jpg',
      '/images/destinations/aqaba/aqaba-fort-sunset-jordan-3.jpg',
    ],
  },
];

function DestinationPreview({
  destination,
  imageIndex,
  onClose,
  onPrevious,
  onNext,
}: {
  destination: Destination;
  imageIndex: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}) {
  return (
    <div className="absolute right-4 top-4 z-20 w-[calc(100%-2rem)] overflow-hidden rounded-2xl border border-white/30 bg-[#1a1a0f]/95 shadow-2xl backdrop-blur-sm sm:w-[280px]">
      <div className="relative h-36">
        <img
          src={destination.images[imageIndex]}
          alt={`${destination.name} in Jordan`}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${destination.name} preview`}
          className="absolute right-2 top-2 rounded-full bg-black/45 p-1.5 text-white hover:bg-black/70"
        >
          <X size={15} />
        </button>
        <p className="absolute bottom-3 left-3 right-3 text-sm font-bold text-white">
          {destination.icon} {destination.name}
        </p>
      </div>
      <div className="flex items-center justify-between gap-2 px-3 py-2">
        <span className="text-[11px] text-white/60">
          {imageIndex + 1} / {destination.images.length} · Auto-rotating
        </span>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={onPrevious}
            aria-label={`Previous ${destination.name} image`}
            className="rounded-full p-1 text-white/80 hover:bg-white/15 hover:text-white"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label={`Next ${destination.name} image`}
            className="rounded-full p-1 text-white/80 hover:bg-white/15 hover:text-white"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function JordanDestinationMap() {
  const [activeId, setActiveId] = useState<string | null>('petra');
  const [imageIndex, setImageIndex] = useState(0);
  const activeDestination = destinations.find((destination) => destination.id === activeId);

  useEffect(() => {
    if (!activeDestination) return;
    setImageIndex(0);
  }, [activeDestination, activeId]);

  useEffect(() => {
    if (!activeDestination) return;
    const timer = window.setInterval(() => {
      setImageIndex((current) => (current + 1) % activeDestination.images.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [activeDestination]);

  const showDestination = (id: string) => setActiveId(id);

  return (
    <div className="relative min-h-[430px] overflow-hidden rounded-[2rem] border border-[#e8d5a3]/35 bg-[#d8e7d4] shadow-2xl sm:min-h-[520px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,.8),transparent_30%),linear-gradient(145deg,#dcead8,#b8d0be)]" />
      <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(45,80,22,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(45,80,22,.08)_1px,transparent_1px)] [background-size:32px_32px]" />

      <svg
        viewBox="0 0 100 100"
        className="absolute inset-[6%_14%] h-[88%] w-[72%] overflow-visible drop-shadow-[0_12px_10px_rgba(26,45,24,.2)]"
        role="img"
        aria-label="Illustrated map of Jordan with tour destinations"
      >
        <path
          d="M42 2 61 5 72 13 69 23 76 31 71 39 76 48 69 59 72 68 66 78 64 89 54 98 45 90 38 76 32 64 28 52 29 39 34 28 37 17Z"
          fill="#f2e4bf"
          stroke="#8a4318"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
        <path
          d="M31 2 42 2 37 17 34 28 29 39 28 52 32 64 38 76 45 90 54 98 48 99 35 88 28 72 22 54 23 37 27 23Z"
          fill="#a9c7d1"
          opacity="0.75"
        />
        <path
          d="M40 4 C36 23 37 41 42 55 C46 67 50 83 55 96"
          fill="none"
          stroke="#7ca8ae"
          strokeWidth="0.45"
          strokeDasharray="1.5 1.5"
        />
        <path
          d="M30 52 C44 52 58 54 72 57 M35 75 C45 73 56 74 68 78"
          fill="none"
          stroke="#8a4318"
          strokeWidth="0.35"
          strokeDasharray="1 1"
          opacity="0.55"
        />
      </svg>

      <div className="absolute left-3 top-3 rounded-full bg-white/75 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#2d5016] backdrop-blur-sm">
        Explore Jordan
      </div>

      {destinations.map((destination) => {
        const isActive = destination.id === activeId;
        return (
          <button
            key={destination.id}
            type="button"
            onMouseEnter={() => showDestination(destination.id)}
            onFocus={() => showDestination(destination.id)}
            onClick={() => showDestination(destination.id)}
            aria-label={`Preview ${destination.name}`}
            className={`group absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ${
              isActive ? 'scale-125' : 'hover:scale-125'
            }`}
            style={{ top: `${destination.top}%`, left: `${destination.left}%` }}
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-lg shadow-lg transition-colors ${
                isActive
                  ? 'border-[#c0622a] bg-[#fff8f0] ring-4 ring-[#c0622a]/25'
                  : 'border-white bg-[#2d5016] group-hover:bg-[#c0622a]'
              }`}
            >
              {destination.icon}
            </span>
            <span
              className={`pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold shadow-sm ${
                isActive ? 'bg-[#2d5016] text-white' : 'bg-white/90 text-[#2d5016]'
              }`}
            >
              {destination.name}
            </span>
            <MapPin
              size={12}
              className={`absolute -bottom-2 left-1/2 -translate-x-1/2 ${
                isActive ? 'text-[#c0622a]' : 'text-[#2d5016]'
              }`}
              fill="currentColor"
            />
          </button>
        );
      })}

      {activeDestination && (
        <DestinationPreview
          destination={activeDestination}
          imageIndex={imageIndex}
          onClose={() => setActiveId(null)}
          onPrevious={() =>
            setImageIndex((current) => (current - 1 + activeDestination.images.length) % activeDestination.images.length)
          }
          onNext={() => setImageIndex((current) => (current + 1) % activeDestination.images.length)}
        />
      )}
    </div>
  );
}