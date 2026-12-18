import { Link } from 'react-router-dom';
import { TrendingUp, Flame, Clock } from 'lucide-react';
import { useNewsStore } from '../../store/newsStore';
import { formatTeluguDate } from '../../utils/date';
import { Advertisement } from '../Advertisement/Advertisement';
import { NewsImage } from '../NewsImage';

export function Sidebar() {
  const articles = useNewsStore((s) => s.articles);
  const categories = useNewsStore((s) => s.categories);

  const published = articles.filter((a) => a.status === 'published');

  const trending = [...published]
    .sort((a, b) => (b.views ?? 0) - (a.views ?? 0))
    .slice(0, 5);

  const popular = [...published]
    .filter((a) => a.featured)
    .slice(0, 4);

  const latestUpdates = [...published]
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .slice(0, 5);

  const getCategoryName = (slug: string) =>
    categories.find((c) => c.slug === slug)?.nameTe ?? slug;

  return (
    <aside className="space-y-6">
      {/* Trending News */}
      <section className="bg-white border border-slate-200 rounded-md overflow-hidden">
        <div className="bg-slate-900 text-white px-4 py-3 flex items-center gap-2 border-b-2 border-red-700">
          <TrendingUp className="w-4 h-4 text-red-400" />
          <h2 className="text-sm font-bold tracking-wide">ట్రెండింగ్ వార్తలు</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {trending.map((article, index) => (
            <Link
              key={article.id}
              to={`/news/${article.slug}`}
              className="flex items-start gap-3 p-3.5 hover:bg-slate-50 transition-colors group"
            >
              <span className="w-7 h-7 rounded bg-red-50 text-red-700 font-extrabold text-sm flex items-center justify-center shrink-0">
                {index + 1}
              </span>
              <div className="min-w-0">
                <span className="text-[11px] font-bold text-red-700 block mb-0.5">
                  {getCategoryName(article.categorySlug)}
                </span>
                <h3 className="text-sm font-semibold text-slate-900 leading-snug line-clamp-2 group-hover:text-red-700">
                  {article.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Sidebar Advertisement */}
      <Advertisement variant="sidebar" />

      {/* Popular Articles */}
      <section className="bg-white border border-slate-200 rounded-md overflow-hidden">
        <div className="bg-red-700 text-white px-4 py-3 flex items-center gap-2">
          <Flame className="w-4 h-4 text-amber-300" />
          <h2 className="text-sm font-bold tracking-wide">ప్రముఖ కథనాలు</h2>
        </div>
        <div className="p-3.5 space-y-3.5">
          {popular.map((article) => (
            <Link
              key={article.id}
              to={`/news/${article.slug}`}
              className="flex gap-3 group"
            >
              <div className="w-20 aspect-[4/3] rounded overflow-hidden bg-slate-100 shrink-0">
                <NewsImage
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-red-700">
                  {article.title}
                </h3>
                <span className="text-[11px] text-slate-500 mt-1 block">
                  {formatTeluguDate(article.publishedAt)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Updates */}
      <section className="bg-slate-50 border border-slate-200 rounded-md overflow-hidden">
        <div className="bg-slate-800 text-white px-4 py-3 flex items-center gap-2">
          <Clock className="w-4 h-4 text-sky-300" />
          <h2 className="text-sm font-bold tracking-wide">తాజా అప్‌డేట్స్</h2>
        </div>
        <div className="p-3.5 divide-y divide-slate-200">
          {latestUpdates.map((article) => (
            <Link
              key={article.id}
              to={`/news/${article.slug}`}
              className="block py-2.5 first:pt-0 last:pb-0 group"
            >
              <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                <span className="font-bold text-red-700">
                  {getCategoryName(article.categorySlug)}
                </span>
                <span>{formatTeluguDate(article.publishedAt)}</span>
              </div>
              <h3 className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug line-clamp-2 group-hover:text-red-700">
                {article.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </aside>
  );
}
