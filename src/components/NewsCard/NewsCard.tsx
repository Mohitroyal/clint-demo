import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import type { Article } from '../../types/news';
import { useNewsStore } from '../../store/newsStore';
import { formatTeluguDate } from '../../utils/date';
import { NewsImage } from '../NewsImage';

interface NewsCardProps {
  article: Article;
  variant?: 'default' | 'compact' | 'horizontal';
  showDescription?: boolean;
}

export function NewsCard({
  article,
  variant = 'default',
  showDescription = true,
}: NewsCardProps) {
  const categories = useNewsStore((s) => s.categories);
  const category = categories.find((c) => c.slug === article.categorySlug);

  if (variant === 'horizontal') {
    return (
      <article className="group flex gap-3.5 bg-white border border-slate-200 rounded-md p-3 hover:shadow-md transition-shadow">
        <Link
          to={`/news/${article.slug}`}
          className="w-28 sm:w-32 aspect-video sm:aspect-[4/3] shrink-0 overflow-hidden rounded bg-slate-100"
        >
          <NewsImage
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
        <div className="flex flex-col justify-between min-w-0 flex-1">
          <div>
            {category && (
              <Link
                to={`/category/${category.slug}`}
                className="text-[11px] font-bold text-red-700 hover:underline uppercase tracking-wide"
              >
                {category.nameTe}
              </Link>
            )}
            <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 mt-0.5 group-hover:text-red-700 transition-colors">
              <Link to={`/news/${article.slug}`}>{article.title}</Link>
            </h3>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-1.5">
            <Calendar className="w-3 h-3" />
            <span>{formatTeluguDate(article.publishedAt)}</span>
          </div>
        </div>
      </article>
    );
  }

  if (variant === 'compact') {
    return (
      <article className="group py-2.5 border-b border-slate-100 last:border-b-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          {category && (
            <Link
              to={`/category/${category.slug}`}
              className="text-[11px] font-bold text-red-700 hover:underline"
            >
              {category.nameTe}
            </Link>
          )}
          <span className="text-[11px] text-slate-400">
            {formatTeluguDate(article.publishedAt)}
          </span>
        </div>
        <h3 className="text-sm font-semibold text-slate-800 leading-snug group-hover:text-red-700 transition-colors line-clamp-2">
          <Link to={`/news/${article.slug}`}>{article.title}</Link>
        </h3>
      </article>
    );
  }

  return (
    <article className="group bg-white border border-slate-200 rounded-md overflow-hidden flex flex-col hover:shadow-md transition-shadow">
      <Link
        to={`/news/${article.slug}`}
        className="relative aspect-video overflow-hidden bg-slate-100 block"
      >
        <NewsImage
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {category && (
          <span className="absolute top-2.5 left-2.5 bg-red-700 text-white text-[11px] font-bold px-2.5 py-0.5 rounded shadow-sm">
            {category.nameTe}
          </span>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
          <Calendar className="w-3.5 h-3.5 text-red-700" />
          <span>{formatTeluguDate(article.publishedAt)}</span>
        </div>

        <h3 className="text-base font-bold text-slate-900 leading-snug group-hover:text-red-700 transition-colors line-clamp-2 mb-2">
          <Link to={`/news/${article.slug}`}>{article.title}</Link>
        </h3>

        {showDescription && (
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2 mb-3 flex-1">
            {article.shortDescription}
          </p>
        )}

        <Link
          to={`/news/${article.slug}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-red-700 hover:text-red-800 mt-auto pt-2 border-t border-slate-100"
        >
          <span>పూర్తి వార్త చదవండి</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
