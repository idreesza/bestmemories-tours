import { useState } from 'react';
import OptimizedImage from '@/components/OptimizedImage';
import { Link, useParams } from 'react-router';
import { tours, getWhatsAppLink } from '@/data/tours';
import { getTourDetailBySlug, tourDetails } from '@/data/tour-details';
import NotFound from '@/pages/NotFound';
import { Clock, Tag, ChevronDown, ChevronRight, Check, X, ArrowLeft } from 'lucide-react';
import DriverStatement from '@/components/DriverStatement';

export default function TourDetail() {
  const { slug } = useParams<{ slug: string }>();
  const detail = slug ? getTourDetailBySlug(slug) : undefined;
  const tour = detail ? tours.find((t) => t.id === detail.tourId) : undefined;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!detail || !tour) return <NotFound />;

  const related = detail.relatedTours
    .map((id) => {
      const relTour = tours.find((t) => t.id === id);
      const relDetail = tourDetails.find((d) => d.tourId === id);
      return relTour && relDetail ? { tour: relTour, detail: relDetail } : null;
    })
    .filter((r): r is NonNullable<typeof r> => r !== null);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[45vh] min-h-[320px] overflow-hidden">
        <OptimizedImage src={tour.image} alt={detail.h1} width={1600} height={900} sizes="100vw" loading="eager" fetchPriority="high" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-8">
          <nav aria-label="Breadcrumb" className="text-white/80 text-sm mb-3">
            <ol className="flex items-center gap-1.5 flex-wrap">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true"><ChevronRight size={14} /></li>
              <li><Link to="/tours" className="hover:text-white">Tours</Link></li>
              <li aria-hidden="true"><ChevronRight size={14} /></li>
              <li className="text-white font-medium" aria-current="page">{tour.title}</li>
            </ol>
          </nav>
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {detail.h1}
          </h1>
          <div className="flex flex-wrap items-center gap-4 mt-4 text-white/90 text-sm">
            <span className="flex items-center gap-1.5"><Clock size={16} /> {detail.durationLabel}</span>
            <span className="flex items-center gap-1.5"><Tag size={16} /> {detail.categoryLabel}</span>
            <span className="px-3 py-1 bg-[#2d5016] rounded-full text-xs font-semibold">{detail.tourType}</span>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#faf7f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-10">
          {/* Main content */}
          <div className="lg:col-span-2">
            <Link to="/tours" className="inline-flex items-center gap-1.5 text-[#2d5016] text-sm font-semibold hover:underline mb-6">
              <ArrowLeft size={16} /> Back to all tours
            </Link>

            <h2 className="text-2xl font-bold text-[#1a1a0f] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              About This Tour
            </h2>
            {detail.longDescription.map((p, i) => (
              <p key={i} className="text-[#4a4535] leading-relaxed mb-4">{p}</p>
            ))}
            <DriverStatement className="rounded-lg border-s-4 border-[#2d5016] bg-white px-4 py-3 text-sm font-medium text-[#1a1a0f] mb-6" />

            {/* Highlights / Itinerary */}
            <h2 className="text-2xl font-bold text-[#1a1a0f] mt-10 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Tour Highlights
            </h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {tour.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 bg-white rounded-xl p-3.5 shadow-sm">
                  <Check size={18} className="text-[#2d5016] mt-0.5 shrink-0" />
                  <span className="text-[#4a4535] text-sm">{h}</span>
                </li>
              ))}
            </ul>

            {/* Included / Not included */}
            <div className="grid sm:grid-cols-2 gap-6 mt-10">
              <div>
                <h3 className="text-lg font-bold text-[#1a1a0f] mb-3">What's Included</h3>
                <ul className="space-y-2">
                  {tour.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2 text-sm text-[#4a4535]">
                      <Check size={16} className="text-[#25d366] mt-0.5 shrink-0" /> {inc}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#1a1a0f] mb-3">Not Included</h3>
                <ul className="space-y-2">
                  {detail.notIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#4a4535]">
                      <X size={16} className="text-[#c0622a] mt-0.5 shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* FAQ */}
            <h2 className="text-2xl font-bold text-[#1a1a0f] mt-12 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {detail.faqs.map((faq, i) => (
                <div key={i} className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between gap-3 p-4 text-left"
                    aria-expanded={openFaq === i}
                  >
                    <span className="font-semibold text-[#1a1a0f] text-sm">{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className={`text-[#2d5016] shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openFaq === i && (
                    <p className="px-4 pb-4 text-sm text-[#4a4535] leading-relaxed">{faq.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-28 bg-white rounded-2xl shadow-md p-6">
              <div className="mb-4">
                <span className="text-xs text-[#7a7060]">From</span>
                <div>
                  <span className="text-4xl font-bold text-[#c0622a]">${tour.price}</span>
                  <span className="text-sm text-[#7a7060] ml-1.5">1st guest · 2nd guest 20% off</span>
                </div>
              </div>
              <dl className="text-sm space-y-2 border-t border-[#e8d5a3] pt-4 mb-5">
                <div className="flex justify-between">
                  <dt className="text-[#7a7060]">Duration</dt>
                  <dd className="font-semibold text-[#1a1a0f]">{detail.durationLabel}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#7a7060]">Tour type</dt>
                  <dd className="font-semibold text-[#1a1a0f]">{detail.tourType}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#7a7060]">Category</dt>
                  <dd className="font-semibold text-[#1a1a0f] text-right">{detail.categoryLabel}</dd>
                </div>
              </dl>
              <a
                href={getWhatsAppLink(tour.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 bg-[#25d366] text-[#0b3d2a] font-semibold rounded-full hover:bg-[#1da851] transition-colors text-center"
              >
                Book on WhatsApp
              </a>
              <p className="text-xs text-[#7a7060] text-center mt-3">
                Contact us during published contact hours
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Related tours */}
      {related.length > 0 && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#1a1a0f] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              You Might Also Like
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map(({ tour: rt, detail: rd }) => (
                <Link
                  key={rt.id}
                  to={`/tours/${rd.slug}`}
                  className="group bg-[#faf7f0] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
                >
                  <div className="h-44 overflow-hidden">
                    <OptimizedImage
                      src={rt.image}
                      alt={rt.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-[#1a1a0f] group-hover:text-[#c0622a] transition-colors">{rt.title}</h3>
                    <p className="text-sm text-[#7a7060] mt-1">
                      {rd.durationLabel} · From ${rt.price}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
