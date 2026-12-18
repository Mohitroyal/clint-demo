import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search as SearchIcon, Home } from 'lucide-react';
import { useNewsStore } from '../../store/newsStore';
import { NewsCard } from '../../components/NewsCard/NewsCard';
import { Sidebar } from '../../components/Sidebar/Sidebar';

export function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeQuery = (searchParams.get('q') ?? '').trim();
  const [draft, setDraft] = useState<{ syncedQ: string; value: string }>({
    syncedQ: activeQuery,
    value: activeQuery,
  });
  const input = draft.syncedQ === activeQuery ? draft.value : activeQuery;
  const articles = useNewsStore((s) => s.articles);

  const results = useMemo(() => {
    const published = articles.filter((a) => a.status === 'published');
    if (!activeQuery) return published.slice(0, 9);
    const q = activeQuery.toLowerCase();
    return published.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.shortDescription.toLowerCase().includes(q) ||
        a.content.toLowerCase().includes(q)
    );
  }, [articles, activeQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (trimmed) {
      setSearchParams({ q: trimmed });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6">
      <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-4">
        <Link to="/" className="hover:text-red-700 inline-flex items-center gap-1">
          <Home className="w-3.5 h-3.5" />
          <span>హోమ్</span>
        </Link>
        <span>/</span>
        <span className="font-semibold text-slate-900">వార్తల శోధన</span>
      </nav>

      <div className="bg-slate-50 border border-slate-200 rounded-md p-5 sm:p-6 mb-8">
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
          వార్తలను వెతకండి (Search News)
        </h1>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <SearchIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={input}
              onChange={(e) =>
                setDraft({ syncedQ: activeQuery, value: e.target.value })
              }
              placeholder="శీర్షిక లేదా కీవర్డ్ నమోదు చేయండి (ఉదా: అమరావతి, మెట్రో, క్రికెట్)..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-red-700"
            />
          </div>
          <button
            type="submit"
            className="bg-red-700 hover:bg-red-800 text-white px-6 py-2.5 rounded-md text-sm font-bold transition-colors shrink-0"
          >
            శోధించండి
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-5">
            <h2 className="text-lg font-bold text-slate-900">
              {activeQuery
                ? `"${activeQuery}" కోసం ఫలితాలు (${results.length})`
                : `తాజా వార్తలు (${results.length})`}
            </h2>
            {activeQuery && (
              <button
                type="button"
                onClick={() => {
                  setDraft({ syncedQ: '', value: '' });
                  setSearchParams({});
                }}
                className="text-xs font-semibold text-red-700 hover:underline"
              >
                ఫిల్టర్ క్లియర్ చేయండి
              </button>
            )}
          </div>

          {results.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-md p-10 text-center">
              <p className="text-base font-bold text-slate-800 mb-1">
                ఎటువంటి ఫలితాలు కనుగొనబడలేదు
              </p>
              <p className="text-sm text-slate-500">
                దయచేసి వేరే తెలుగు లేదా ఆంగ్ల పదాలతో మళ్లీ ప్రయత్నించండి.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {results.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-4">
          <Sidebar />
        </div>
      </div>
    </div>
  );
}
