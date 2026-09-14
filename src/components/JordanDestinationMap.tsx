import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Maximize2, Minimize2, X } from 'lucide-react';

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
    top: 50,
    left: 52,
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
    top: 40,
    left: 25,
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
    top: 43,
    left: 31,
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
    top: 47,
    left: 32,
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
    top: 44,
    left: 20,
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
    top: 51,
    left: 29,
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
    top: 50,
    left: 34,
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
    top: 51,
    left: 25,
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
    top: 54,
    left: 28,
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
    top: 59,
    left: 27,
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
    top: 67,
    left: 25,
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
    top: 71,
    left: 20,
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
    top: 81,
    left: 26,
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
    top: 92,
    left: 11,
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
  onOpenLightbox,
  onPrevious,
  onNext,
}: {
  destination: Destination;
  imageIndex: number;
  onClose: () => void;
  onOpenLightbox: () => void;
  onPrevious: () => void;
  onNext: () => void;
}) {
  return (
    <div className="absolute right-4 top-4 z-20 w-[calc(100%-2rem)] overflow-hidden rounded-2xl border border-white/30 bg-[#1a1a0f]/95 shadow-2xl backdrop-blur-sm sm:w-[280px]">
      <div className="relative h-36">
        <button
          type="button"
          onClick={onOpenLightbox}
          className="group block h-full w-full text-left"
          aria-label={`Open full-size ${destination.name} photo`}
        >
          <img
            src={destination.images[imageIndex]}
            alt={`${destination.name} in Jordan`}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          <span className="absolute bottom-2 right-2 rounded-full bg-black/45 px-2 py-1 text-[10px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
            View full size
          </span>
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${destination.name} preview`}
          className="absolute right-2 top-2 rounded-full bg-black/45 p-1.5 text-white hover:bg-black/70"
        >
          <X size={15} />
        </button>
        <p className="pointer-events-none absolute bottom-3 left-3 right-3 text-sm font-bold text-white">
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

function DestinationLightbox({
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
  const lightboxRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const closeViewer = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => undefined);
    }
    onClose();
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeViewer();
      if (event.key === 'ArrowLeft') onPrevious();
      if (event.key === 'ArrowRight') onNext();
    };
    const handleFullscreenChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.body.style.overflow = '';
    };
  }, [closeViewer, onNext, onPrevious]);

  const toggleFullscreen = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    if (lightboxRef.current?.requestFullscreen) {
      await lightboxRef.current.requestFullscreen();
    }
  };

  return (
    <div
      ref={lightboxRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${destination.name} photo gallery`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8"
      onClick={(event) => {
        if (event.target === event.currentTarget) closeViewer();
      }}
    >
      <div className="absolute right-4 top-4 z-20 flex items-center gap-2 sm:right-6 sm:top-6">
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? 'Minimize photo viewer' : 'Expand photo viewer'}
          className="rounded-full bg-white/15 p-2.5 text-white transition-colors hover:bg-white/25"
        >
          {isFullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
        </button>
        <button
          type="button"
          onClick={closeViewer}
          aria-label="Close photo viewer"
          className="rounded-full bg-black/60 p-3 text-white shadow-lg ring-1 ring-white/30 transition-colors hover:bg-[#c0622a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X size={24} strokeWidth={2.5} />
        </button>
      </div>

      <button
        type="button"
        onClick={onPrevious}
        aria-label={`Previous ${destination.name} image`}
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white transition-colors hover:bg-white/25 sm:left-8"
      >
        <ChevronLeft size={28} />
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label={`Next ${destination.name} image`}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white transition-colors hover:bg-white/25 sm:right-8"
      >
        <ChevronRight size={28} />
      </button>

      <figure className="flex max-h-full max-w-6xl flex-col items-center gap-4">
        <img
          src={destination.images[imageIndex]}
          alt={`${destination.name} in Jordan`}
          className="max-h-[calc(100vh-8rem)] max-w-[88vw] object-contain"
        />
        <figcaption className="text-center text-sm text-white/80">
          <strong className="text-white">{destination.icon} {destination.name}</strong>
          <span className="ml-2">{imageIndex + 1} / {destination.images.length}</span>
        </figcaption>
      </figure>
    </div>
  );
}

export default function JordanDestinationMap({ className = '' }: { className?: string }) {
  const [activeId, setActiveId] = useState<string | null>('petra');
  const [imageIndex, setImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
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
    <div className={`relative aspect-[9/16] w-full overflow-hidden rounded-[2rem] border border-[#e8d5a3]/45 bg-[#f3d39a] shadow-2xl ${className}`}>
      <div className="absolute inset-0">
        <div className="relative h-full w-full lg:ml-auto lg:aspect-[9/16] lg:h-full lg:w-auto">
          <img
            src="/images/maps/jordan-illustrated-map-mobile.jpg"
            alt="Illustrated map of Jordan with tour destinations"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute left-3 top-3 rounded-full bg-white/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#2d5016] shadow-sm backdrop-blur-sm">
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
                  isActive ? 'scale-110' : 'hover:scale-110'
                }`}
                style={{ top: `${destination.top}%`, left: `${destination.left}%` }}
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full border text-[8px] leading-none shadow-lg transition-colors ${
                    isActive
                      ? 'border-[#c0622a] bg-[#fff8f0] ring-2 ring-[#c0622a]/25'
                      : 'border-white bg-[#2d5016] group-hover:bg-[#c0622a]'
                  }`}
                >
                  {destination.icon}
                </span>
                <span
                  className={`pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold shadow-sm transition-opacity ${
                    isActive
                      ? 'bg-[#2d5016] text-white opacity-100'
                      : 'bg-white/90 text-[#2d5016] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                  }`}
                >
                  {destination.name}
                </span>
                <MapPin
                  size={7}
                  className={`absolute -bottom-1 left-1/2 -translate-x-1/2 ${
                    isActive ? 'text-[#c0622a]' : 'text-[#2d5016]'
                  }`}
                  fill="currentColor"
                />
              </button>
            );
          })}
        </div>
      </div>

      {activeDestination && (
        <DestinationPreview
          destination={activeDestination}
          imageIndex={imageIndex}
          onClose={() => setActiveId(null)}
          onOpenLightbox={() => setLightboxOpen(true)}
          onPrevious={() =>
            setImageIndex((current) => (current - 1 + activeDestination.images.length) % activeDestination.images.length)
          }
          onNext={() => setImageIndex((current) => (current + 1) % activeDestination.images.length)}
        />
      )}

      {activeDestination && lightboxOpen && (
        <DestinationLightbox
          destination={activeDestination}
          imageIndex={imageIndex}
          onClose={() => setLightboxOpen(false)}
          onPrevious={() =>
            setImageIndex((current) => (current - 1 + activeDestination.images.length) % activeDestination.images.length)
          }
          onNext={() => setImageIndex((current) => (current + 1) % activeDestination.images.length)}
        />
      )}
    </div>
  );
}