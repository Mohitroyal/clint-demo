import { Link } from 'react-router-dom';
import {
  CheckCircle,
  FileEdit,
  FolderKanban,
  Megaphone,
  Plus,
  Clock,
  Activity,
  ArrowRight,
} from 'lucide-react';
import { useNewsStore } from '../../store/newsStore';
import { formatTeluguDate, formatTeluguDateTime } from '../../utils/date';

export function AdminOverview() {
  const articles = useNewsStore((s) => s.articles);
  const categories = useNewsStore((s) => s.categories);
  const advertisements = useNewsStore((s) => s.advertisements);
  const activityLogs = useNewsStore((s) => s.activityLogs);

  const publishedCount = articles.filter((a) => a.status === 'published').length;
  const draftCount = articles.filter((a) => a.status === 'draft').length;
  const activeAdsCount = advertisements.filter((a) => a.active).length;

  const recentNews = [...articles]
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .slice(0, 5);

  const recentlyUpdated = [...articles]
    .sort(
      (a, b) =>
        new Date(b.updatedAt ?? b.publishedAt).getTime() -
        new Date(a.updatedAt ?? a.publishedAt).getTime()
    )
    .slice(0, 5);

  const getCategoryName = (slug: string) =>
    categories.find((c) => c.slug === slug)?.nameTe ?? slug;

  return (
    <div className="space-y-6">
      {/* Header + Quick Action */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            డ్యాష్‌బోర్డ్ (Dashboard Overview)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            వార్తల గణాంకాలు, ఇటీవలి మార్పులు మరియు త్వరిత చర్యలు
          </p>
        </div>

        <Link
          to="/admin/news?new=1"
          className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white px-4 py-2.5 rounded-md text-sm font-bold shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>కొత్త వార్త జోడించండి</span>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-lg p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">
              ప్రచురించిన వార్తలు (Published)
            </p>
            <p className="text-3xl font-extrabold text-emerald-700 mt-1">
              {publishedCount}
            </p>
          </div>
          <div className="w-11 h-11 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <CheckCircle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">
              డ్రాఫ్ట్ కథనాలు (Drafts)
            </p>
            <p className="text-3xl font-extrabold text-amber-600 mt-1">
              {draftCount}
            </p>
          </div>
          <div className="w-11 h-11 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
            <FileEdit className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">
              మొత్తం విభాగాలు (Categories)
            </p>
            <p className="text-3xl font-extrabold text-slate-900 mt-1">
              {categories.length}
            </p>
          </div>
          <div className="w-11 h-11 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
            <FolderKanban className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">
              యాక్టివ్ ప్రకటనలు (Active Ads)
            </p>
            <p className="text-3xl font-extrabold text-red-700 mt-1">
              {activeAdsCount}
            </p>
          </div>
          <div className="w-11 h-11 rounded-lg bg-red-50 text-red-700 flex items-center justify-center">
            <Megaphone className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Recent News & Recently Updated */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm sm:text-base">
              తాజా వార్తలు (Recent News)
            </h3>
            <Link
              to="/admin/news"
              className="text-xs font-bold text-red-700 hover:underline inline-flex items-center gap-1"
            >
              <span>అన్నీ చూడండి</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {recentNews.map((art) => (
              <div
                key={art.id}
                className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-slate-50"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[11px] mb-0.5">
                    <span className="font-bold text-red-700">
                      {getCategoryName(art.categorySlug)}
                    </span>
                    <span className="text-slate-400">•</span>
                    <span className="text-slate-500">
                      {formatTeluguDate(art.publishedAt)}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 line-clamp-1">
                    {art.title}
                  </p>
                </div>
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded shrink-0 ${
                    art.status === 'published'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {art.status === 'published' ? 'Published' : 'Draft'}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 flex items-center gap-2">
            <Clock className="w-4 h-4 text-slate-500" />
            <h3 className="font-bold text-slate-900 text-sm sm:text-base">
              ఇటీవల సవరించిన వార్తలు (Recently Updated)
            </h3>
          </div>
          <div className="divide-y divide-slate-100">
            {recentlyUpdated.map((art) => (
              <div
                key={art.id}
                className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-slate-50"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 line-clamp-1">
                    {art.title}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    నవీకరణ: {formatTeluguDateTime(art.updatedAt ?? art.publishedAt)}
                  </p>
                </div>
                <Link
                  to="/admin/news"
                  className="text-xs font-semibold text-blue-700 hover:underline shrink-0"
                >
                  సవరించు
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Recent Activity Section */}
      <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center gap-2">
          <Activity className="w-4 h-4 text-red-700" />
          <h3 className="font-bold text-slate-900 text-sm sm:text-base">
            ఇటీవలి కార్యకలాపాలు (Recent Activity)
          </h3>
        </div>
        <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
          {activityLogs.slice(0, 10).map((log) => (
            <div
              key={log.id}
              className="px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded shrink-0">
                  {log.action}
                </span>
                <span className="text-slate-600 truncate">{log.detail}</span>
              </div>
              <span className="text-[11px] text-slate-400 shrink-0">
                {formatTeluguDateTime(log.timestamp)}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
