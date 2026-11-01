import { Link } from 'react-router';
import { useTranslation } from '@/hooks/useTranslation';
import { blogPosts } from '@/data/blog';
import {
  getBlogPostPath,
  getLocalizedBlogCard,
  getLocalizedBlogHubPosts,
} from '@/data/blog-i18n';
import { Calendar } from 'lucide-react';
import type { Language } from '@/i18n';

import OptimizedImage from '@/components/OptimizedImage';

const localeDateLocale: Record<Language, string> = {
  en: 'en-US',
  ar: 'ar',
  fr: 'fr-FR',
  es: 'es-ES',
  zh: 'zh-CN',
  it: 'it-IT',
  pt: 'pt-BR',
};

function formatDate(iso: string, lang: Language): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(localeDateLocale[lang], {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function Blog() {
  const { t, lang } = useTranslation();
  const posts = [...getLocalizedBlogHubPosts(blogPosts, lang)].sort((a, b) =>
    (b.updated ?? b.date).localeCompare(a.updated ?? a.date),
  );

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 bg-[#2d5016] overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(/images/hero/petra-hero.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('page_blog_title')}
          </h1>
          <p className="text-white/80 mt-4 max-w-2xl mx-auto">
            {t('page_blog_sub')}
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#faf7f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => {
              const card = getLocalizedBlogCard(post, lang);
              return (
              <Link
                key={post.slug}
                to={getBlogPostPath(post.slug, lang)}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="h-52 overflow-hidden">
                  <OptimizedImage
                    src={post.image}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-1.5 text-[#7a7060] text-xs mb-2">
                    <Calendar size={13} />
                    <time dateTime={post.updated ?? post.date}>
                      {t('blog_updated')} {formatDate(post.updated ?? post.date, lang)}
                    </time>
                  </div>
                  <h2 className="font-bold text-[#1a1a0f] text-lg leading-snug group-hover:text-[#c0622a] transition-colors">
                    {card.title}
                  </h2>
                  <p className="text-[#7a7060] text-sm mt-2 line-clamp-3 flex-1">{card.excerpt}</p>
                  <span className="mt-4 text-[#2d5016] text-sm font-semibold">{t('blog_read_more')}</span>
                </div>
              </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
