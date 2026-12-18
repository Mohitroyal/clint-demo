import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';
import { useNewsStore } from '../../store/newsStore';

export function BreakingNews() {
  const articles = useNewsStore((s) => s.articles);
  const breakingArticles = articles.filter(
    (a) => a.status === 'published' && a.breaking
  );
  const items =
    breakingArticles.length > 0
      ? breakingArticles
      : articles.filter((a) => a.status === 'published').slice(0, 5);

  if (items.length === 0) return null;

  return (
    <div className="bg-red-700 text-white border-b border-red-800">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 flex items-stretch overflow-hidden">
        <div className="bg-slate-900 text-white px-3 sm:px-4 py-2 flex items-center gap-1.5 font-extrabold text-xs sm:text-sm tracking-wider uppercase shrink-0 z-10 shadow-sm">
          <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span>BREAKING NEWS</span>
        </div>

        <div className="ticker-wrapper flex-1 overflow-hidden flex items-center py-2 pl-4">
          <div className="ticker-track">
            {[...items, ...items].map((item, idx) => (
              <Link
                key={`${item.id}-${idx}`}
                to={`/news/${item.slug}`}
                className="inline-flex items-center text-xs sm:text-sm font-medium text-white hover:text-amber-200 transition-colors whitespace-nowrap mr-10"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-300 mr-2.5 shrink-0" />
                <span>{item.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
