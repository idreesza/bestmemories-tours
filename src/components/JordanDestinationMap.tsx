import { useEffect, useRef, useState } from 'react';
import OptimizedImage from '@/components/OptimizedImage';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, X } from 'lucide-react';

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
    top: 52,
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
    left: 28,
    images: [
      '/images/ajloun-branded/ajloun-castle-walls.jpg',
      '/images/ajloun-branded/ajloun-castle-corridor.jpg',
      '/images/ajloun-branded/ajloun-castle-aerial-valley.jpg',
    ],
  },
  {
    id: 'irbid',
    name: 'Irbid',
    icon: '🌿',
    top: 34,
    left: 43,
    images: [
      '/images/irbid-branded/irbid-northern-jordan-valley-view.jpg',
      '/images/irbid-branded/irbid-lake-hillside-landscape.jpg',
      '/images/irbid-branded/irbid-olive-groves-countryside-panorama.jpg',
    ],
  },
  {
    id: 'jerash',
    name: 'Jerash',
    icon: '🏛️',
    top: 43,
    left: 31,
    images: [
      '/images/jerash-branded/jerash-colonnaded-street.jpg',
      '/images/jerash-branded/jerash-archway-cardo.jpg',
      '/images/jerash-branded/jerash-oval-plaza.jpg',
    ],
  },
  {
    id: 'amman',
    name: 'Amman',
    icon: '🎭',
    top: 46,
    left: 34,
    images: [
      '/images/amman-branded/amman-citadel-dome-skyline.jpg',
      '/images/amman-branded/amman-roman-theater-overlook.jpg',
      '/images/amman-branded/amman-rainbow-street.jpg',
    ],
  },
  {
    id: 'baptism-site',
    name: 'Baptism Site',
    icon: '🕊️',
    top: 44,
    left: 22,
    images: [
      '/images/bethany-beyond-jordan-branded/bethany-beyond-the-jordan-baptism-site-aerial.jpg',
      '/images/bethany-beyond-jordan-branded/baptism-site-jordan-memorial-church.jpg',
      '/images/bethany-beyond-jordan-branded/bethany-beyond-the-jordan-jordan-river-path.jpg',
    ],
  },
  {
    id: 'madaba',
    name: 'Madaba',
    icon: '⛪',
    top: 51,
    left: 29,
    images: [
      '/images/madaba-branded/madaba-st-george-church-mosaic-map.jpg',
      '/images/madaba-branded/madaba-roman-mosaic-detail.jpg',
      '/images/madaba-branded/madaba-church-sunset.jpg',
    ],
  },
  {
    id: 'mount-nebo',
    name: 'Mount Nebo',
    icon: '🏔️',
    top: 50,
    left: 34,
    images: [
      '/images/mount-nebo-branded/mount-nebo-memorial-church-exterior.jpg',
      '/images/mount-nebo-branded/mount-nebo-basilica-mosaic-hunting-scene.jpg',
      '/images/mount-nebo-branded/mount-nebo-serpentine-cross-memorial.jpg',
    ],
  },
  {
    id: 'dead-sea',
    name: 'Dead Sea',
    icon: '🌊',
    top: 51,
    left: 25,
    images: [
      '/images/dead-sea-branded/dead-sea-salt-crystal-shore-jordan.jpg',
      '/images/dead-sea-branded/dead-sea-salt-pillars-sunset-jordan.jpg',
      '/images/dead-sea-branded/dead-sea-pink-pool-salt-formation-jordan.jpg',
    ],
  },
  {
    id: 'main-hot-springs',
    name: "Ma'in Hot Springs",
    icon: '♨️',
    top: 54,
    left: 28,
    images: [
      '/images/main-hot-springs-branded/main-hot-springs-waterfall-pool-overlook.jpg',
      '/images/main-hot-springs-branded/main-hot-springs-thermal-waterfall-pool.jpg',
      '/images/main-hot-springs-branded/main-hot-springs-resort-waterfall-aerial.jpg',
    ],
  },
  {
    id: 'kerak',
    name: 'Kerak',
    icon: '🏰',
    top: 59,
    left: 27,
    images: [
      '/images/al-karak-branded/al-karak-crusader-castle-tower-jordan.jpg',
      '/images/al-karak-branded/al-karak-castle-panorama-jordan.jpg',
      '/images/al-karak-branded/al-karak-castle-courtyard-jordan.jpg',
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
    top: 73,
    left: 20,
    images: [
      '/images/petra-by-night-branded/petra-by-night-treasury-al-khazneh-candlelight.jpg',
      '/images/petra-by-night-branded/petra-by-night-siq-treasury-jordan.jpg',
      '/images/petra-by-night-branded/petra-by-night-mountain-tombs-jordan.jpg',
    ],
  },
  {
    id: 'wadi-rum',
    name: 'Wadi Rum',
    icon: '⛺',
    top: 81,
    left: 26,
    images: [
      '/images/wadi-rum-branded/wadi-rum-desert-panorama.jpg',
      '/images/wadi-rum-branded/wadi-rum-camel-arch.jpg',
      '/images/wadi-rum-branded/wadi-rum-milky-way-desert.jpg',
    ],
  },
  {
    id: 'aqaba',
    name: 'Aqaba',
    icon: '🐬',
    top: 92,
    left: 11,
    images: [
      '/images/aqaba-branded/aqaba-ayla-marina-aerial-red-sea.jpg',
      '/images/aqaba-branded/aqaba-coral-reef-diving-red-sea.jpg',
      '/images/aqaba-branded/aqaba-port-cruise-ships-sunset.jpg',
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
          <OptimizedImage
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
        <OptimizedImage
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
          <OptimizedImage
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
                className="group absolute z-10 m-0 appearance-none border-0 bg-transparent p-0 leading-none"
                style={{
                  top: `${destination.top}%`,
                  left: `${destination.left}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full border text-[8px] leading-none shadow-lg transition-transform transition-colors ${
                    isActive
                      ? 'scale-110 border-[#c0622a] bg-[#fff8f0] ring-2 ring-[#c0622a]/25'
                      : 'border-white bg-[#2d5016] group-hover:scale-110 group-hover:bg-[#c0622a]'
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