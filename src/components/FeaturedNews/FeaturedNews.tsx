import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import type { Article } from '../../types/news';
import { useNewsStore } from '../../store/newsStore';
import { formatTeluguDate } from '../../utils/date';
import { NewsImage } from '../NewsImage';

interface FeaturedNewsProps {
  articles: Article[];
}

export function FeaturedNews({ articles }: FeaturedNewsProps) {
  const categories = useNewsStore((s) => s.categories);
  const getCategoryName = (slug: string) =>
    categories.find((c) => c.slug === slug)?.nameTe ?? slug;

  const featuredPool = articles.filter((a) => a.featured);
  const fallbackPool = articles;
  const combined = [
    ...featuredPool,
    ...fallbackPool.filter((a) => !featuredPool.some((f) => f.id === a.id)),
  ].slice(0, 5);

  if (combined.length === 0) return null;

  const lead = combined[0];
  const mediumCards = combined.slice(1, 3);
  const smallCards = combined.slice(3, 5);

  return (
    <section aria-label="ప్రధాన వార్తలు" className="mb-8">
      <div className="flex items-center justify-between border-b-2 border-red-700 pb-2 mb-4">
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
          <span className="w-2 h-6 bg-red-700 inline-block rounded-xs" />
          <span>ప్రధాన వార్తలు (Top Stories)</span>
        </h2>
        <span className="text-xs font-semibold text-red-700 uppercase tracking-wider">
          ఎడిటర్స్ పిక్
        </span>
      </div>

      {/* 1 Large + 2 Medium + 2 Small Newspaper Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* 1 Large Featured Card */}
        {lead && (
          <article className="lg:col-span-6 group bg-white border border-slate-200 rounded-md overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-shadow">
            <Link
              to={`/news/${lead.slug}`}
              className="relative aspect-[16/10] overflow-hidden bg-slate-100 block"
            >
              <NewsImage
                src={lead.imageUrl}
                alt={lead.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-3 left-3 bg-red-700 text-white text-xs font-bold px-3 py-1 rounded shadow">
                {getCategoryName(lead.categorySlug)}
              </span>
            </Link>
            <div className="p-4 sm:p-5 flex flex-col flex-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
                <Calendar className="w-3.5 h-3.5 text-red-700" />
                <span>{formatTeluguDate(lead.publishedAt)}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug group-hover:text-red-700 transition-colors mb-2.5">
                <Link to={`/news/${lead.slug}`}>{lead.title}</Link>
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                {lead.shortDescription}
              </p>
            </div>
          </article>
        )}

        {/* 2 Medium Cards */}
        <div className="lg:col-span-3 flex flex-col gap-5">
          {mediumCards.map((item) => (
            <article
              key={item.id}
              className="group bg-white border border-slate-200 rounded-md overflow-hidden flex flex-col flex-1 hover:shadow-md transition-shadow"
            >
              <Link
                to={`/news/${item.slug}`}
                className="relative aspect-video overflow-hidden bg-slate-100 block"
              >
                <NewsImage
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-2 left-2 bg-red-700 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                  {getCategoryName(item.categorySlug)}
                </span>
              </Link>
              <div className="p-3.5 flex flex-col flex-1">
                <div className="flex items-center gap-1 text-[11px] text-slate-500 mb-1">
                  <Calendar className="w-3 h-3 text-red-700" />
                  <span>{formatTeluguDate(item.publishedAt)}</span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-red-700 mb-1.5">
                  <Link to={`/news/${item.slug}`}>{item.title}</Link>
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2">
                  {item.shortDescription}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* 2 Smaller Cards */}
        <div className="lg:col-span-3 flex flex-col gap-5">
          {smallCards.map((item) => (
            <article
              key={item.id}
              className="group bg-slate-50 border border-slate-200 rounded-md p-3.5 flex flex-col justify-between flex-1 hover:bg-white hover:shadow-md transition-all"
            >
              <div>
                <Link
                  to={`/news/${item.slug}`}
                  className="relative aspect-video overflow-hidden bg-slate-200 rounded mb-2.5 block"
                >
                  <NewsImage
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>
                <div className="flex items-center justify-between gap-2 text-[11px] mb-1.5">
                  <span className="font-bold text-red-700">
                    {getCategoryName(item.categorySlug)}
                  </span>
                  <span className="text-slate-500">
                    {formatTeluguDate(item.publishedAt)}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-red-700 mb-1.5">
                  <Link to={`/news/${item.slug}`}>{item.title}</Link>
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2">
                  {item.shortDescription}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
