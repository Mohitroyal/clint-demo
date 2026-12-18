import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, ChevronLeft, ChevronRight, Home } from 'lucide-react';
import { useNewsStore } from '../../store/newsStore';
import { formatTeluguDate } from '../../utils/date';
import { NewsCard } from '../../components/NewsCard/NewsCard';
import { Sidebar } from '../../components/Sidebar/Sidebar';
import { Advertisement } from '../../components/Advertisement/Advertisement';
import { NewsImage } from '../../components/NewsImage';

const PAGE_SIZE = 6;

export function Category() {
  const { slug } = useParams<{ slug: string }>();
  const articles = useNewsStore((s) => s.articles);
  const categories = useNewsStore((s) => s.categories);
  const [pageState, setPageState] = useState<{ slug?: string; page: number }>({
    slug,
    page: 1,
  });
  const page = pageState.slug === slug ? pageState.page : 1;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const category = categories.find((c) => c.slug === slug);

  const filteredArticles = useMemo(() => {
    return articles
      .filter((a) => a.status === 'published' && a.categorySlug === slug)
      .sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
  }, [articles, slug]);

  if (!category) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900 mb-3">
          ఈ విభాగం కనుగొనబడలేదు
        </h1>
        <p className="text-slate-600 mb-6">
          మీరు వెతుకుతున్న వార్తా విభాగం అందుబాటులో లేదు.
        </p>
        <Link
          to="/"
          className="inline-block bg-red-700 text-white px-5 py-2.5 rounded-md font-semibold hover:bg-red-800"
        >
          హోమ్‌పేజీకి వెళ్ళండి
        </Link>
      </div>
    );
  }

  const featuredArticle = filteredArticles[0];
  const listPool = filteredArticles.slice(1);
  const totalPages = Math.max(1, Math.ceil(listPool.length / PAGE_SIZE));
  const paginatedArticles = listPool.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6">
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-4"
      >
        <Link to="/" className="hover:text-red-700 inline-flex items-center gap-1">
          <Home className="w-3.5 h-3.5" />
          <span>హోమ్</span>
        </Link>
        <span>/</span>
        <span className="font-semibold text-slate-900">{category.nameTe}</span>
      </nav>

      {/* Category Heading */}
      <div className="bg-slate-50 border-l-4 border-red-700 p-4 sm:p-5 rounded-r-md mb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {category.nameTe}
          </h1>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {category.nameEn} • {filteredArticles.length} వార్తలు
          </span>
        </div>
        {category.description && (
          <p className="text-sm text-slate-600 mt-1.5">{category.description}</p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          {filteredArticles.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-md p-10 text-center">
              <p className="text-slate-600 font-medium">
                ఈ విభాగంలో ప్రస్తుతం వార్తలు అందుబాటులో లేవు.
              </p>
            </div>
          ) : (
            <>
              {/* Featured Category Article */}
              {featuredArticle && (
                <article className="group bg-white border border-slate-200 rounded-md overflow-hidden mb-6 shadow-xs hover:shadow-md transition-shadow">
                  <Link
                    to={`/news/${featuredArticle.slug}`}
                    className="block aspect-video overflow-hidden bg-slate-100"
                  >
                    <NewsImage
                      src={featuredArticle.imageUrl}
                      alt={featuredArticle.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                      <span className="bg-red-700 text-white px-2.5 py-0.5 rounded font-bold">
                        ప్రధాన వార్త
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-red-700" />
                        {formatTeluguDate(featuredArticle.publishedAt)}
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug group-hover:text-red-700 mb-2.5">
                      <Link to={`/news/${featuredArticle.slug}`}>
                        {featuredArticle.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {featuredArticle.shortDescription}
                    </p>
                  </div>
                </article>
              )}

              <Advertisement variant="inline" />

              {/* News Listing Grid */}
              {paginatedArticles.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {paginatedArticles.map((article) => (
                    <NewsCard key={article.id} article={article} />
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    disabled={page === 1}
                    onClick={() =>
                      setPageState({ slug, page: Math.max(1, page - 1) })
                    }
                    className="inline-flex items-center gap-1 px-3 py-2 rounded border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>మునుపటి</span>
                  </button>

                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                    (num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setPageState({ slug, page: num })}
                        className={`w-9 h-9 rounded text-sm font-bold transition-colors ${
                          page === num
                            ? 'bg-red-700 text-white'
                            : 'border border-slate-300 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {num}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    disabled={page === totalPages}
                    onClick={() =>
                      setPageState({ slug, page: Math.min(totalPages, page + 1) })
                    }
                    className="inline-flex items-center gap-1 px-3 py-2 rounded border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <span>తర్వాత</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4">
          <Sidebar />
        </div>
      </div>
    </div>
  );
}
