import { useMemo } from 'react';
import { useNewsStore } from '../../store/newsStore';
import { FeaturedNews } from '../../components/FeaturedNews/FeaturedNews';
import { NewsCard } from '../../components/NewsCard/NewsCard';
import { CategorySection } from '../../components/CategorySection/CategorySection';
import { Sidebar } from '../../components/Sidebar/Sidebar';
import { Advertisement } from '../../components/Advertisement/Advertisement';

const HOMEPAGE_SECTION_SLUGS = [
  'andhra-pradesh',
  'telangana',
  'national',
  'politics',
  'cinema',
  'sports',
  'education',
];

export function Home() {
  const articles = useNewsStore((s) => s.articles);
  const categories = useNewsStore((s) => s.categories);

  const publishedArticles = useMemo(
    () =>
      [...articles]
        .filter((a) => a.status === 'published')
        .sort(
          (a, b) =>
            new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        ),
    [articles]
  );

  const latestGridArticles = publishedArticles.slice(0, 9);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6">
      {/* Featured Newspaper Hero */}
      <FeaturedNews articles={publishedArticles} />

      {/* Homepage Banner Advertisement */}
      <Advertisement variant="banner" />

      {/* Main Content + Desktop Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
        <div className="lg:col-span-8">
          {/* Latest News Grid */}
          <section className="mb-10" aria-label="తాజా వార్తలు">
            <div className="flex items-center justify-between border-b-2 border-red-700 pb-2 mb-5">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-red-700 inline-block rounded-xs" />
                <span>తాజా వార్తలు (Latest News)</span>
              </h2>
              <span className="text-xs text-slate-500 font-medium">
                మొత్తం {publishedArticles.length} వార్తలు
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {latestGridArticles.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          </section>

          {/* Between-news Advertisement */}
          <Advertisement variant="inline" />

          {/* Category-wise Sections */}
          {HOMEPAGE_SECTION_SLUGS.map((slug, index) => {
            const cat = categories.find((c) => c.slug === slug);
            if (!cat) return null;
            const catArticles = publishedArticles.filter(
              (a) => a.categorySlug === slug
            );
            return (
              <div key={cat.id}>
                <CategorySection category={cat} articles={catArticles} />
                {index === 2 && <Advertisement variant="inline" />}
              </div>
            );
          })}
        </div>

        {/* Desktop Sidebar */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-16">
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
