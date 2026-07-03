import { Link } from 'react-router';
import { ChevronRight } from 'lucide-react';
import type { LegalPageData } from '@/data/legal';

export default function LegalPage({ page }: { page: LegalPageData }) {
  return (
    <div className="pt-20">
      <section className="relative py-16 bg-[#2d5016]">
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1 text-white/70 text-sm mb-4" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white">{page.h1}</span>
          </nav>
          <h1
            className="text-3xl sm:text-4xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {page.h1}
          </h1>
          <p className="text-white/70 mt-3 text-sm">Last updated: {page.lastUpdated}</p>
        </div>
      </section>

      <section className="py-16 bg-[#faf7f0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#4a4438] leading-relaxed mb-10">{page.intro}</p>

          {page.sections.map((section) => (
            <div key={section.heading} className="mb-10">
              <h2
                className="text-xl sm:text-2xl font-bold text-[#1a1a0f] mb-3"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {section.heading}
              </h2>
              {section.paragraphs?.map((p, i) => (
                <p key={i} className="text-[#4a4438] leading-relaxed mb-3">{p}</p>
              ))}
              {section.bullets && (
                <ul className="list-disc pl-6 space-y-2 text-[#4a4438] leading-relaxed">
                  {section.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <div className="mt-12 pt-8 border-t border-[#e8d5a3]">
            <Link
              to="/contact"
              className="inline-block px-6 py-3 bg-[#2d5016] text-white rounded-full font-medium hover:bg-[#3d6b1f] transition-colors"
            >
              Questions? Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
