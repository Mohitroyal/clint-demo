import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  X,
  Search,
  Upload,
  Star,
  Zap,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useNewsStore } from '../../store/newsStore';
import type { Article, ArticleStatus } from '../../types/news';
import { formatTeluguDate, slugify } from '../../utils/date';
import { NewsImage } from '../../components/NewsImage';

const DEFAULT_DEMO_IMAGE =
  'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80';

function toLocalDatetimeValue(iso?: string): string {
  const d = iso ? new Date(iso) : new Date();
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export function NewsManager() {
  const [searchParams] = useSearchParams();
  const {
    articles,
    categories,
    addArticle,
    updateArticle,
    deleteArticle,
    toggleArticleStatus,
  } = useNewsStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ArticleStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const [modalOpen, setModalOpen] = useState(
    () => searchParams.get('new') === '1'
  );
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Article | null>(null);

  // Form fields
  const [title, setTitle] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [subheading, setSubheading] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [shortDescriptionEn, setShortDescriptionEn] = useState('');
  const [content, setContent] = useState('');
  const [categorySlug, setCategorySlug] = useState(
    categories[0]?.slug ?? 'andhra-pradesh'
  );
  const [imageUrl, setImageUrl] = useState(DEFAULT_DEMO_IMAGE);
  const [author, setAuthor] = useState('ఎడిటోరియల్ డెస్క్');
  const [publishedAt, setPublishedAt] = useState(toLocalDatetimeValue());
  const [slug, setSlug] = useState('');
  const [status, setStatus] = useState<ArticleStatus>('published');
  const [featured, setFeatured] = useState(false);
  const [breaking, setBreaking] = useState(false);

  const openNewModal = () => {
    setEditingArticle(null);
    setTitle('');
    setTitleEn('');
    setSubheading('');
    setShortDescription('');
    setShortDescriptionEn('');
    setContent('');
    setCategorySlug(categories[0]?.slug ?? 'andhra-pradesh');
    setImageUrl(DEFAULT_DEMO_IMAGE);
    setAuthor('ఎడిటోరియల్ డెస్క్');
    setPublishedAt(toLocalDatetimeValue());
    setSlug('');
    setStatus('published');
    setFeatured(false);
    setBreaking(false);
    setModalOpen(true);
  };

  const openEditModal = (art: Article) => {
    setEditingArticle(art);
    setTitle(art.title);
    setTitleEn(art.titleEn ?? '');
    setSubheading(art.subheading ?? '');
    setShortDescription(art.shortDescription);
    setShortDescriptionEn(art.shortDescriptionEn ?? '');
    setContent(art.content);
    setCategorySlug(art.categorySlug);
    setImageUrl(art.imageUrl);
    setAuthor(art.author);
    setPublishedAt(toLocalDatetimeValue(art.publishedAt));
    setSlug(art.slug);
    setStatus(art.status);
    setFeatured(art.featured);
    setBreaking(Boolean(art.breaking));
    setModalOpen(true);
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('దయచేసి సరైన ఇమేజ్ ఫైల్ ఎంచుకోండి');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
        toast.success('చిత్రం ప్రివ్యూ లోడ్ అయింది (LocalStorage డెమో)');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateSlug = () => {
    const source = titleEn.trim() || title.trim();
    if (!source) {
      toast.error('ముందుగా శీర్షిక నమోదు చేయండి');
      return;
    }
    setSlug(slugify(source));
  };

  const saveArticle = (targetStatus: ArticleStatus) => {
    if (!title.trim() || !shortDescription.trim()) {
      toast.error('దయచేసి తెలుగు శీర్షిక మరియు సంక్షిప్త వివరణ నమోదు చేయండి');
      return;
    }

    const isoDate = publishedAt
      ? new Date(publishedAt).toISOString()
      : new Date().toISOString();

    if (editingArticle) {
      updateArticle(editingArticle.id, {
        title: title.trim(),
        titleEn: titleEn.trim() || undefined,
        subheading: subheading.trim() || undefined,
        shortDescription: shortDescription.trim(),
        shortDescriptionEn: shortDescriptionEn.trim() || undefined,
        content: content.trim() || shortDescription.trim(),
        categorySlug,
        imageUrl: imageUrl.trim() || DEFAULT_DEMO_IMAGE,
        author: author.trim() || 'ఎడిటోరియల్ డెస్క్',
        publishedAt: isoDate,
        slug: slug.trim() ? slugify(slug) : editingArticle.slug,
        status: targetStatus,
        featured,
        breaking,
      });
      toast.success('వార్త నవీకరించబడింది!');
    } else {
      addArticle({
        title: title.trim(),
        titleEn: titleEn.trim() || undefined,
        subheading: subheading.trim() || undefined,
        shortDescription: shortDescription.trim(),
        shortDescriptionEn: shortDescriptionEn.trim() || undefined,
        content: content.trim() || shortDescription.trim(),
        categorySlug,
        imageUrl: imageUrl.trim() || DEFAULT_DEMO_IMAGE,
        author: author.trim() || 'ఎడిటోరియల్ డెస్క్',
        publishedAt: isoDate,
        slug: slug.trim() || undefined,
        status: targetStatus,
        featured,
        breaking,
      });
      toast.success(
        targetStatus === 'published'
          ? 'కొత్త వార్త ప్రచురించబడింది!'
          : 'వార్త డ్రాఫ్ట్‌గా సేవ్ చేయబడింది!'
      );
    }

    setModalOpen(false);
  };

  const filteredArticles = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return articles.filter((art) => {
      if (statusFilter !== 'all' && art.status !== statusFilter) return false;
      if (categoryFilter !== 'all' && art.categorySlug !== categoryFilter)
        return false;
      if (q) {
        return (
          art.title.toLowerCase().includes(q) ||
          (art.titleEn ?? '').toLowerCase().includes(q) ||
          art.author.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [articles, searchTerm, statusFilter, categoryFilter]);

  const getCategoryName = (catSlug: string) =>
    categories.find((c) => c.slug === catSlug)?.nameTe ?? catSlug;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            వార్తల నిర్వహణ (News Management)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            మొత్తం {articles.length} వార్తలు • మార్పులు పబ్లిక్ సైట్‌లో వెంటనే కనిపిస్తాయి
          </p>
        </div>

        <button
          type="button"
          onClick={openNewModal}
          className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white px-4 py-2.5 rounded-md text-sm font-bold shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>కొత్త వార్త జోడించు</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white border border-slate-200 rounded-lg p-4 grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-6 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="శీర్షిక లేదా రచయిత పేరుతో వెతకండి..."
            className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-red-700"
          />
        </div>
        <div className="md:col-span-3">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm bg-white"
          >
            <option value="all">అన్ని విభాగాలు</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.nameTe}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-3">
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as 'all' | ArticleStatus)
            }
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm bg-white"
          >
            <option value="all">అన్ని స్థితులు</option>
            <option value="published">Published మాత్రమే</option>
            <option value="draft">Drafts మాత్రమే</option>
          </select>
        </div>
      </div>

      {/* Articles Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                <th className="py-3 px-4">వార్త</th>
                <th className="py-3 px-4">విభాగం</th>
                <th className="py-3 px-4">తేదీ</th>
                <th className="py-3 px-4">స్థితి</th>
                <th className="py-3 px-4 text-right">చర్యలు</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredArticles.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-slate-500">
                    ఎటువంటి వార్తలు కనుగొనబడలేదు.
                  </td>
                </tr>
              ) : (
                filteredArticles.map((art) => (
                  <tr key={art.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-10 rounded overflow-hidden bg-slate-100 shrink-0">
                          <NewsImage
                            src={art.imageUrl}
                            alt={art.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 max-w-md">
                          <div className="font-semibold text-slate-900 line-clamp-1">
                            {art.title}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                            <span>{art.author}</span>
                            {art.featured && (
                              <span className="inline-flex items-center gap-0.5 text-amber-600 font-semibold">
                                <Star className="w-3 h-3 fill-amber-500" />
                                Featured
                              </span>
                            )}
                            {art.breaking && (
                              <span className="inline-flex items-center gap-0.5 text-red-700 font-semibold">
                                <Zap className="w-3 h-3 fill-red-600" />
                                Breaking
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap text-xs font-semibold text-slate-700">
                      {getCategoryName(art.categorySlug)}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap text-xs text-slate-500">
                      {formatTeluguDate(art.publishedAt)}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => {
                          toggleArticleStatus(art.id);
                          toast.success(
                            art.status === 'published'
                              ? 'వార్త అన్‌పబ్లిష్ (Draft) చేయబడింది'
                              : 'వార్త పబ్లిష్ చేయబడింది'
                          );
                        }}
                        className={`text-xs font-bold px-2.5 py-1 rounded cursor-pointer transition-colors ${
                          art.status === 'published'
                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                            : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                        }`}
                      >
                        {art.status === 'published' ? 'Published' : 'Draft'}
                      </button>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap text-right">
                      <div className="inline-flex items-center gap-1">
                        {art.status === 'published' && (
                          <Link
                            to={`/news/${art.slug}`}
                            className="p-1.5 rounded text-slate-500 hover:text-blue-700 hover:bg-blue-50"
                            title="వార్త చూడండి"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                        )}
                        <button
                          type="button"
                          onClick={() => openEditModal(art)}
                          className="p-1.5 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                          title="సవరించండి"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(art)}
                          className="p-1.5 rounded text-slate-500 hover:text-red-700 hover:bg-red-50"
                          title="తొలగించండి"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-lg max-w-3xl w-full p-5 sm:p-6 shadow-xl my-8 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
              <h3 className="text-lg font-extrabold text-slate-900">
                {editingArticle ? 'వార్తను సవరించండి' : 'కొత్త వార్తను జోడించండి'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    తెలుగు శీర్షిక (Telugu Headline) *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="తెలుగులో వార్త శీర్షిక..."
                    className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    ఆంగ్ల శీర్షిక (English Headline)
                  </label>
                  <input
                    type="text"
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    placeholder="Optional English headline..."
                    className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  ఉప శీర్షిక (Subheading)
                </label>
                <input
                  type="text"
                  value={subheading}
                  onChange={(e) => setSubheading(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    తెలుగు సంక్షిప్త వివరణ (Telugu Description) *
                  </label>
                  <textarea
                    rows={2}
                    value={shortDescription}
                    onChange={(e) => setShortDescription(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    ఆంగ్ల సంక్షిప్త వివరణ (English Description)
                  </label>
                  <textarea
                    rows={2}
                    value={shortDescriptionEn}
                    onChange={(e) => setShortDescriptionEn(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  పూర్తి వార్త (Full News Content)
                </label>
                <textarea
                  rows={5}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="పూర్తి వార్త కథనాన్ని ఇక్కడ రాయండి (పేరాల మధ్య ఖాళీ లైన్ ఉంచండి)..."
                  className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    విభాగం (Category) *
                  </label>
                  <select
                    value={categorySlug}
                    onChange={(e) => setCategorySlug(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded text-sm bg-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.slug}>
                        {c.nameTe} ({c.nameEn})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    రచయిత (Author Name)
                  </label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    ప్రచురణ తేదీ & సమయం
                  </label>
                  <input
                    type="datetime-local"
                    value={publishedAt}
                    onChange={(e) => setPublishedAt(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                  />
                </div>
              </div>

              {/* Slug */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  URL Slug
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="auto-generated-slug"
                    className="flex-1 px-3 py-2 border border-slate-300 rounded text-sm font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleGenerateSlug}
                    className="px-3 py-2 rounded border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 shrink-0"
                  >
                    Generate Slug
                  </button>
                </div>
              </div>

              {/* Image Upload & URL Preview */}
              <div className="bg-slate-50 border border-slate-200 rounded-md p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-bold text-slate-700">
                    వార్త చిత్రం (Image URL లేదా ఫైల్ అప్‌లోడ్ - బ్రౌజర్ ప్రివ్యూ)
                  </label>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>చిత్రం ఎంచుకోండి</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileChange}
                      className="hidden"
                    />
                  </label>
                </div>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs"
                />
                {imageUrl && (
                  <div className="w-48 aspect-video rounded overflow-hidden border border-slate-300 bg-white">
                    <NewsImage
                      src={imageUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Flags */}
              <div className="flex flex-wrap items-center gap-6 pt-1">
                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="rounded border-slate-300 text-red-700"
                  />
                  <span>ప్రధాన వార్త (Featured)</span>
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={breaking}
                    onChange={(e) => setBreaking(e.target.checked)}
                    className="rounded border-slate-300 text-red-700"
                  />
                  <span>బ్రేకింగ్ న్యూస్ (Breaking Ticker)</span>
                </label>
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-semibold text-slate-700">స్థితి:</span>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ArticleStatus)}
                    className="px-2.5 py-1 border border-slate-300 rounded text-xs bg-white font-semibold"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap justify-end gap-2 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  రద్దు చేయండి
                </button>
                <button
                  type="button"
                  onClick={() => saveArticle('draft')}
                  className="px-4 py-2 rounded bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold"
                >
                  డ్రాఫ్ట్‌గా సేవ్ చేయండి
                </button>
                <button
                  type="button"
                  onClick={() => saveArticle(editingArticle ? status : 'published')}
                  className="px-5 py-2 rounded bg-red-700 hover:bg-red-800 text-white text-sm font-bold"
                >
                  {editingArticle ? 'మార్పులు సేవ్ చేయండి' : 'ప్రచురించండి (Publish)'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              వార్తను తొలగించాలా?
            </h3>
            <p className="text-sm text-slate-600 mb-5">
              &ldquo;{deleteTarget.title}&rdquo; వార్త శాశ్వతంగా తొలగించబడుతుంది. కొనసాగాలా?
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                రద్దు చేయండి
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteArticle(deleteTarget.id);
                  setDeleteTarget(null);
                  toast.success('వార్త తొలగించబడింది');
                }}
                className="px-4 py-2 rounded bg-red-700 hover:bg-red-800 text-white text-sm font-bold"
              >
                తొలగించండి
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
