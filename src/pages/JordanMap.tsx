import { Link } from 'react-router';
import { ArrowRight, Compass, Route, Search } from 'lucide-react';
import JordanMapExplorer from '@/components/JordanMapExplorer';

export default function JordanMap() {
  return (
    <div className="bg-[#faf7f0] pt-20">
      <section className="relative overflow-hidden bg-[#2d5016]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(232,213,163,0.22),transparent_36%),linear-gradient(115deg,#182e10,#2d5016_58%,#8a4318)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8 lg:py-24">
          <div className="max-w-xl text-white">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e8d5a3]">
              <Compass size={16} />
              Jordan trip planner
            </div>
            <h1 className="mt-5 text-5xl font-bold leading-[1.05] sm:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              Jordan on one interactive map
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-white/80">
              Find every essential destination, see how far the roads really are, and get quick answers to the questions travelers ask before visiting Jordan.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#jordan-map-explorer"
                className="inline-flex items-center gap-2 rounded-full bg-[#c0622a] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#a94e20]"
              >
                Explore the map <ArrowRight size={17} />
              </a>
              <Link
                to="/tours"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/20"
              >
                Browse private tours
              </Link>
            </div>
            <div className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-white/15 pt-5">
              <div>
                <p className="text-2xl font-bold">14</p>
                <p className="mt-1 text-xs text-white/65">places pinned</p>
              </div>
              <div>
                <p className="text-2xl font-bold">20+</p>
                <p className="mt-1 text-xs text-white/65">travel answers</p>
              </div>
              <div>
                <p className="text-2xl font-bold">1</p>
                <p className="mt-1 text-xs text-white/65">easy route tool</p>
              </div>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[620px] overflow-hidden rounded-[2rem] border border-[#e8d5a3]/50 bg-[#f2d196] p-2 shadow-2xl sm:p-3">
            <img
              src="/images/maps/jordan-tourist-map.jpg"
              alt="Jordan illustrated tourist map preview"
              className="aspect-square w-full rounded-[1.5rem] object-cover"
            />
            <div className="absolute bottom-6 left-6 flex items-center gap-2 rounded-full bg-[#1a1a0f]/80 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm">
              <Search size={14} className="text-[#e8d5a3]" />
              Search, compare, plan
            </div>
          </div>
        </div>
      </section>

      <main id="jordan-map-explorer" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <JordanMapExplorer />

        <section className="mt-12 grid gap-6 rounded-[2rem] bg-[#f5edd8] p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:p-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c0622a]">
              <Route size={16} />
              Ready to turn the map into a route?
            </div>
            <h2 className="mt-3 text-3xl font-bold text-[#1a1a0f]" style={{ fontFamily: "'Playfair Display', serif" }}>
              Travel Jordan with a local driver and guide
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-[#5e5548]">
              Tell us which pins you want to connect. We can shape the order around your arrival, interests, pace and hotel locations.
            </p>
          </div>
          <Link
            to="/custom-tour"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2d5016] px-6 py-3 font-bold text-white transition-colors hover:bg-[#3d6b1f]"
          >
            Plan my route <ArrowRight size={17} />
          </Link>
        </section>
      </main>
    </div>
  );
}