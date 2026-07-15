import { Link, useParams } from 'react-router';
import { getBlogPostBySlug, blogPosts } from '@/data/blog';
import { getWhatsAppLink } from '@/data/tours';
import NotFound from '@/pages/NotFound';
import { Calendar, ChevronRight, ArrowLeft } from 'lucide-react';

function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  if (!post) return <NotFound />;

  const others = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[300px] overflow-hidden">
        <img src={post.image} alt={post.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/20" />
        <div className="relative z-10 h-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-8">
          <nav aria-label="Breadcrumb" className="text-white/80 text-sm mb-3">
            <ol className="flex items-center gap-1.5 flex-wrap">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true"><ChevronRight size={14} /></li>
              <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
            </ol>
          </nav>
          <h1
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {post.title}
          </h1>
          <div className="flex items-center gap-1.5 text-white/80 text-sm mt-3">
            <Calendar size={14} />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span className="mx-1">·</span>
            <span>Best Memories local guides</span>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#faf7f0]">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-[#2d5016] text-sm font-semibold hover:underline mb-8">
            <ArrowLeft size={16} /> All articles
          </Link>

          {post.sections.map((section, i) => (
            <div key={i}>
              {section.heading && (
                <h2
                  className="text-2xl font-bold text-[#1a1a0f] mt-8 mb-3"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((p, j) => (
                <p key={j} className="text-[#4a4535] leading-relaxed mb-4">{p}</p>
              ))}
            </div>
          ))}

          {/* CTA */}
          <div className="mt-10 bg-[#2d5016] rounded-2xl p-6 sm:p-8 text-center">
            <h2 className="text-xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
              Ready to experience Jordan with a local guide?
            </h2>
            <p className="text-white/80 text-sm mt-2 mb-5">
              We plan and run private tours across all of Jordan — one message and your trip is in local hands.
            </p>
            <a
              href={getWhatsAppLink('Hi! I read your blog and would like help planning a Jordan trip.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-[#25d366] text-[#0b3d2a] font-semibold rounded-full hover:bg-[#1da851] transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>
        </article>
      </section>

      {/* More posts */}
      {others.length > 0 && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#1a1a0f] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              More From the Blog
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {others.map((p) => (
                <Link
                  key={p.slug}
                  to={`/blog/${p.slug}`}
                  className="group bg-[#faf7f0] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
                >
                  <div className="h-40 overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-[#1a1a0f] text-sm leading-snug group-hover:text-[#c0622a] transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-xs text-[#7a7060] mt-1.5">{formatDate(p.date)}</p>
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
