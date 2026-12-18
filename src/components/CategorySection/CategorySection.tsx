import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import type { Article, Category } from '../../types/news';
import { formatTeluguDate } from '../../utils/date';
import { NewsImage } from '../NewsImage';

interface CategorySectionProps {
  category: Category;
  articles: Article[];
}

export function CategorySection({ category, articles }: CategorySectionProps) {
  if (articles.length === 0) return null;

  const featured = articles[0];
  const rest = articles.slice(1, 5);

  return (
    <section className="mb-10">
      <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2 mb-4">
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
          <span className="w-2 h-5 bg-red-700 inline-block rounded-xs" />
          <span>{category.nameTe}</span>
        </h2>
        <Link
          to={`/category/${category.slug}`}
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-red-700 hover:text-red-800"
        >
          <span>అన్నీ చూడండి</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Category Featured Card */}
        <article className="md:col-span-6 group bg-white border border-slate-200 rounded-md overflow-hidden flex flex-col hover:shadow-md transition-shadow">
          <Link
            to={`/news/${featured.slug}`}
            className="aspect-video overflow-hidden bg-slate-100 block"
          >
            <NewsImage
              src={featured.imageUrl}
              alt={featured.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </Link>
          <div className="p-4 flex flex-col flex-1">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1.5">
              <Calendar className="w-3.5 h-3.5 text-red-700" />
              <span>{formatTeluguDate(featured.publishedAt)}</span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug group-hover:text-red-700 mb-2 line-clamp-2">
              <Link to={`/news/${featured.slug}`}>{featured.title}</Link>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 line-clamp-2">
              {featured.shortDescription}
            </p>
          </div>
        </article>

        {/* Additional News Cards */}
        <div className="md:col-span-6 flex flex-col gap-3">
          {rest.map((item) => (
            <article
              key={item.id}
              className="group flex gap-3 bg-white border border-slate-200 rounded-md p-2.5 hover:shadow-sm transition-shadow"
            >
              <Link
                to={`/news/${item.slug}`}
                className="w-24 sm:w-28 aspect-[4/3] rounded overflow-hidden bg-slate-100 shrink-0"
              >
                <NewsImage
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </Link>
              <div className="min-w-0 flex flex-col justify-between flex-1">
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-red-700">
                  <Link to={`/news/${item.slug}`}>{item.title}</Link>
                </h4>
                <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-1">
                  <Calendar className="w-3 h-3" />
                  <span>{formatTeluguDate(item.publishedAt)}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
