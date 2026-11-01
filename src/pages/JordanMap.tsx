import { Link } from 'react-router';
import { ArrowRight, Route } from 'lucide-react';
import JordanMapExplorer from '@/components/JordanMapExplorer';

export default function JordanMap() {
  return (
    <div className="bg-[#faf7f0] pt-20">
      <main id="jordan-map-explorer" className="px-0 py-0">
        <h1 className="mx-auto max-w-7xl px-4 pt-6 text-3xl font-bold text-[#1a1a0f] sm:px-6 lg:px-8" style={{ fontFamily: "'Playfair Display', serif" }}>
          Interactive Jordan Map &amp; Travel Planner
        </h1>
        <JordanMapExplorer />

        <section className="mx-auto mt-12 grid max-w-7xl gap-6 rounded-[2rem] bg-[#f5edd8] p-6 sm:mx-6 sm:p-8 lg:mx-auto lg:grid-cols-[1fr_auto] lg:items-center lg:p-10">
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