import { Link, useParams } from 'react-router';
import OptimizedImage from '@/components/OptimizedImage';
import { getBlogPostBySlug, blogPosts } from '@/data/blog';
import {
  getBlogPostPath,
  getLocalizedBlogPost,
  getLocalizedBlogCard,
  hasLocalizedBlogBody,
} from '@/data/blog-i18n';
import { getWhatsAppLink } from '@/data/tours';
import NotFound from '@/pages/NotFound';
import { Calendar, ChevronRight, ArrowLeft } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { getLocalizedPath, isLocalizedBasePath, type Language } from '@/i18n';

const dateLocales: Record<Language, string> = {
  en: 'en-US', ar: 'ar', fr: 'fr-FR', es: 'es-ES', zh: 'zh-CN', it: 'it-IT', pt: 'pt-PT',
};

function formatDate(iso: string, lang: Language): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(dateLocales[lang], {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useTranslation();
  const blogIndexPath = getLocalizedPath('/blog', lang);
  const sourcePost = slug ? getBlogPostBySlug(slug) : undefined;

  if (!sourcePost) return <NotFound />;
  if (lang !== 'en' && !hasLocalizedBlogBody(sourcePost.slug, lang)) {
    return <NotFound />;
  }

  const post = getLocalizedBlogPost(sourcePost, lang);

  const related = (post.related ?? [])
    .map((s) => blogPosts.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const others = related.length > 0
    ? related
    : blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[300px] overflow-hidden">
        <OptimizedImage src={post.image} alt={post.imageAlt ?? post.title} width={1600} height={900} sizes="100vw" loading="eager" fetchPriority="high" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/20" />
        <div className="relative z-10 h-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-8">
          <nav aria-label="Breadcrumb" className="text-white/80 text-sm mb-3">
            <ol className="flex items-center gap-1.5 flex-wrap">
              <li><Link to={getLocalizedPath('/', lang)} className="hover:text-white">{t('nav_home')}</Link></li>
              <li aria-hidden="true"><ChevronRight size={14} /></li>
              <li><Link to={blogIndexPath} className="hover:text-white">{t('nav_blog')}</Link></li>
              <li aria-hidden="true"><ChevronRight size={14} /></li>
              <li aria-current="page" className="text-white line-clamp-1">{post.title}</li>
            </ol>
          </nav>
          <h1
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {post.title}
          </h1>
          <div className="flex items-center flex-wrap gap-1.5 text-white/80 text-sm mt-3">
            <Calendar size={14} />
            <time dateTime={post.updated ?? post.date}>
              {t('blog_updated')} {formatDate(post.updated ?? post.date, lang)}
            </time>
            <span className="mx-1">·</span>
            <span>{post.author ?? t('blog_byline')}</span>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#faf7f0]">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to={blogIndexPath} className="inline-flex items-center gap-1.5 text-[#2d5016] text-sm font-semibold hover:underline mb-8">
            <ArrowLeft size={16} /> {t('blog_all_articles')}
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

          {/* FAQ block */}
          {post.faqs && post.faqs.length > 0 && (
            <div className="mt-10">
              <h2
                className="text-2xl font-bold text-[#1a1a0f] mb-5"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {t('section_faq_title')}
              </h2>
              <div className="space-y-4">
                {post.faqs.map((faq, i) => (
                  <div key={i} className="bg-white rounded-xl p-5 shadow-sm">
                    <h3 className="font-semibold text-[#1a1a0f] mb-2">{faq.q}</h3>
                    <p className="text-[#4a4535] leading-relaxed text-sm">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related service links */}
          {post.relatedLinks && post.relatedLinks.length > 0 && (
            <div className="mt-10 bg-[#f5edd8] border border-[#e8d5a3] rounded-2xl p-6">
              <h2 className="text-lg font-bold text-[#1a1a0f] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                {t('blog_plan_trip')}
              </h2>
              <ul className="space-y-2">
                {post.relatedLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={isLocalizedBasePath(link.path) ? getLocalizedPath(link.path, lang) : link.path}
                      className="text-[#c0622a] font-semibold text-sm underline underline-offset-2 hover:text-[#a04f1f]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* CTA */}
          <div className="mt-10 bg-[#2d5016] rounded-2xl p-6 sm:p-8 text-center">
            <h2 className="text-xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
              {t('blog_cta_title')}
            </h2>
            <p className="text-white/80 text-sm mt-2 mb-5">
              {t('blog_cta_sub')}
            </p>
            <a
              href={getWhatsAppLink('Hi! I read your blog and would like help planning a Jordan trip.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-[#25d366] text-[#0b3d2a] font-semibold rounded-full hover:bg-[#1da851] transition-colors"
            >
              {t('blog_cta_btn')}
            </a>
          </div>
        </article>
      </section>

      {/* More posts */}
      {others.length > 0 && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#1a1a0f] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              {t('blog_more')}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {others.map((p) => {
                const card = getLocalizedBlogCard(p, lang);
                return (
                <Link
                  key={p.slug}
                  to={getBlogPostPath(p.slug, lang)}
                  className="group bg-[#faf7f0] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
                >
                  <div className="h-40 overflow-hidden">
                    <OptimizedImage
                      src={p.image}
                      alt={card.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-[#1a1a0f] text-sm leading-snug group-hover:text-[#c0622a] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#7a7060] mt-1.5">{formatDate(p.date, lang)}</p>
                  </div>
                </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
