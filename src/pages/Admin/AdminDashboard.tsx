import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  CheckCircle,
  FileEdit,
  FolderKanban,
  Plus,
  Pencil,
  Trash2,
  RotateCcw,
  Lock,
  Eye,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useNewsStore } from '../../store/newsStore';
import type { Article, ArticleStatus, Category } from '../../types/news';
import { formatTeluguDate } from '../../utils/date';

const DEFAULT_DEMO_IMAGE =
  'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80';

export function AdminDashboard() {
  const {
    articles,
    categories,
    isAdminAuthenticated,
    loginAdmin,
    addArticle,
    updateArticle,
    deleteArticle,
    toggleArticleStatus,
    addCategory,
    updateCategory,
    deleteCategory,
    resetDemoData,
  } = useNewsStore();

  // Login state
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [loginError, setLoginError] = useState('');

  // Dashboard tabs
  const [activeTab, setActiveTab] = useState<'overview' | 'news' | 'categories'>('overview');

  // Article modal state
  const [articleModalOpen, setArticleModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [title, setTitle] = useState('');
  const [subheading, setSubheading] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [content, setContent] = useState('');
  const [categorySlug, setCategorySlug] = useState(categories[0]?.slug ?? 'andhra-pradesh');
  const [imageUrl, setImageUrl] = useState(DEFAULT_DEMO_IMAGE);
  const [author, setAuthor] = useState('ఎడిటోరియల్ డెస్క్');
  const [status, setStatus] = useState<ArticleStatus>('published');
  const [featured, setFeatured] = useState(false);
  const [breaking, setBreaking] = useState(false);

  // Category modal state
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [catNameTe, setCatNameTe] = useState('');
  const [catNameEn, setCatNameEn] = useState('');
  const [catSlug, setCatSlug] = useState('');
  const [catDesc, setCatDesc] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = loginAdmin(username, password);
    if (!ok) {
      setLoginError('తప్పు యూజర్‌నేమ్ లేదా పాస్‌వర్డ్. డెమో వివరాలు: admin / admin123');
      return;
    }
    setLoginError('');
    toast.success('అడ్మిన్ డెమోలోకి లాగిన్ అయ్యారు');
  };

  if (!isAdminAuthenticated) {
    return (
      <div className="max-w-md mx-auto my-10 bg-white border border-slate-200 rounded-lg shadow-sm p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-full bg-red-100 text-red-700 flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              అడ్మిన్ డెమో లాగిన్
            </h1>
            <p className="text-xs text-slate-500">
              Frontend Prototype Demonstration Only
            </p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded p-3 text-xs text-slate-700 mb-5">
          <div className="font-bold mb-1">డెమో లాగిన్ వివరాలు (Demo Credentials):</div>
          <div>Username: <code className="bg-slate-200 px-1.5 py-0.5 rounded font-bold">admin</code></div>
          <div className="mt-1">Password: <code className="bg-slate-200 px-1.5 py-0.5 rounded font-bold">admin123</code></div>
          <p className="text-[11px] text-slate-500 mt-2">
            గమనిక: ఇది కేవలం క్లయింట్ ప్రదర్శన కోసం మాత్రమే; ప్రొడక్షన్ సెక్యూరిటీ కాదు.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3.5 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-red-700"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-red-700"
              required
            />
          </div>

          {loginError && (
            <p className="text-xs text-red-600 font-medium">{loginError}</p>
          )}

          <button
            type="submit"
            className="w-full bg-red-700 hover:bg-red-800 text-white py-2.5 rounded-md text-sm font-bold transition-colors"
          >
            లాగిన్ చేయండి
          </button>
        </form>
      </div>
    );
  }

  const publishedCount = articles.filter((a) => a.status === 'published').length;
  const draftCount = articles.filter((a) => a.status === 'draft').length;
  const recentArticles = [...articles]
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .slice(0, 6);

  const openNewArticleModal = () => {
    setEditingArticle(null);
    setTitle('');
    setSubheading('');
    setShortDescription('');
    setContent('');
    setCategorySlug(categories[0]?.slug ?? 'andhra-pradesh');
    setImageUrl(DEFAULT_DEMO_IMAGE);
    setAuthor('ఎడిటోరియల్ డెస్క్');
    setStatus('published');
    setFeatured(false);
    setBreaking(false);
    setArticleModalOpen(true);
  };

  const openEditArticleModal = (art: Article) => {
    setEditingArticle(art);
    setTitle(art.title);
    setSubheading(art.subheading ?? '');
    setShortDescription(art.shortDescription);
    setContent(art.content);
    setCategorySlug(art.categorySlug);
    setImageUrl(art.imageUrl);
    setAuthor(art.author);
    setStatus(art.status);
    setFeatured(art.featured);
    setBreaking(Boolean(art.breaking));
    setArticleModalOpen(true);
  };

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !shortDescription.trim()) {
      toast.error('దయచేసి శీర్షిక మరియు సంక్షిప్త వివరణ నమోదు చేయండి');
      return;
    }

    if (editingArticle) {
      updateArticle(editingArticle.id, {
        title: title.trim(),
        subheading: subheading.trim() || undefined,
        shortDescription: shortDescription.trim(),
        content: content.trim() || shortDescription.trim(),
        categorySlug,
        imageUrl: imageUrl.trim() || DEFAULT_DEMO_IMAGE,
        author: author.trim() || 'ఎడిటోరియల్ డెస్క్',
        status,
        featured,
        breaking,
      });
      toast.success('వార్త నవీకరించబడింది!');
    } else {
      addArticle({
        title: title.trim(),
        subheading: subheading.trim() || undefined,
        shortDescription: shortDescription.trim(),
        content: content.trim() || shortDescription.trim(),
        categorySlug,
        imageUrl: imageUrl.trim() || DEFAULT_DEMO_IMAGE,
        author: author.trim() || 'ఎడిటోరియల్ డెస్క్',
        publishedAt: new Date().toISOString(),
        status,
        featured,
        breaking,
      });
      toast.success('కొత్త వార్త జోడించబడింది!');
    }
    setArticleModalOpen(false);
  };

  const openNewCategoryModal = () => {
    setEditingCategory(null);
    setCatNameTe('');
    setCatNameEn('');
    setCatSlug('');
    setCatDesc('');
    setCategoryModalOpen(true);
  };

  const openEditCategoryModal = (cat: Category) => {
    setEditingCategory(cat);
    setCatNameTe(cat.nameTe);
    setCatNameEn(cat.nameEn);
    setCatSlug(cat.slug);
    setCatDesc(cat.description ?? '');
    setCategoryModalOpen(true);
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catNameTe.trim() || !catNameEn.trim()) {
      toast.error('తెలుగు మరియు ఆంగ్ల పేర్లు అవసరం');
      return;
    }
    if (editingCategory) {
      updateCategory(editingCategory.id, {
        nameTe: catNameTe.trim(),
        nameEn: catNameEn.trim(),
        slug: catSlug.trim() || editingCategory.slug,
        description: catDesc.trim(),
      });
      toast.success('విభాగం నవీకరించబడింది!');
    } else {
      addCategory({
        nameTe: catNameTe.trim(),
        nameEn: catNameEn.trim(),
        slug: catSlug.trim() || catNameEn.trim().toLowerCase().replace(/\s+/g, '-'),
        description: catDesc.trim(),
      });
      toast.success('కొత్త విభాగం జోడించబడింది!');
    }
    setCategoryModalOpen(false);
  };

  const getCategoryName = (slug: string) =>
    categories.find((c) => c.slug === slug)?.nameTe ?? slug;

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-md text-sm font-bold transition-colors ${
              activeTab === 'overview'
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            డ్యాష్‌బోర్డ్ (Overview)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('news')}
            className={`px-4 py-2 rounded-md text-sm font-bold transition-colors ${
              activeTab === 'news'
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            వార్తల నిర్వహణ ({articles.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('categories')}
            className={`px-4 py-2 rounded-md text-sm font-bold transition-colors ${
              activeTab === 'categories'
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            విభాగాలు ({categories.length})
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              resetDemoData();
              toast.success('డెమో డేటా రీసెట్ చేయబడింది');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo Data</span>
          </button>
          <button
            type="button"
            onClick={openNewArticleModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-red-700 hover:bg-red-800 text-white text-sm font-bold"
          >
            <Plus className="w-4 h-4" />
            <span>కొత్త వార్త</span>
          </button>
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-lg p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  మొత్తం వార్తలు
                </p>
                <p className="text-3xl font-extrabold text-slate-900 mt-1">
                  {articles.length}
                </p>
              </div>
              <div className="w-11 h-11 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  ప్రచురించబడినవి (Published)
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
                  డ్రాఫ్ట్‌లు (Drafts)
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
                  మొత్తం విభాగాలు
                </p>
                <p className="text-3xl font-extrabold text-slate-900 mt-1">
                  {categories.length}
                </p>
              </div>
              <div className="w-11 h-11 rounded-lg bg-red-50 text-red-700 flex items-center justify-center">
                <FolderKanban className="w-6 h-6" />
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="font-bold text-slate-900">ఇటీవలి వార్తలు (Recent News)</h2>
              <button
                type="button"
                onClick={() => setActiveTab('news')}
                className="text-xs font-bold text-red-700 hover:underline"
              >
                అన్ని వార్తలు చూడండి
              </button>
            </div>
            <div className="divide-y divide-slate-100">
              {recentArticles.map((art) => (
                <div
                  key={art.id}
                  className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs mb-1">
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
                    className={`text-xs font-bold px-2.5 py-1 rounded ${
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
          </div>
        </div>
      )}

      {/* News Management Tab */}
      {activeTab === 'news' && (
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-bold text-slate-900">వార్తల జాబితా</h2>
            <button
              type="button"
              onClick={openNewArticleModal}
              className="inline-flex items-center gap-1 text-xs font-bold bg-red-700 text-white px-3 py-1.5 rounded hover:bg-red-800"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>కొత్త వార్త జోడించు</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                  <th className="py-3 px-4">శీర్షిక</th>
                  <th className="py-3 px-4">విభాగం</th>
                  <th className="py-3 px-4">తేదీ</th>
                  <th className="py-3 px-4">స్థితి</th>
                  <th className="py-3 px-4 text-right">చర్యలు</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {articles.map((art) => (
                  <tr key={art.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 max-w-md">
                      <div className="font-semibold text-slate-900 line-clamp-1">
                        {art.title}
                      </div>
                      <div className="text-xs text-slate-500">
                        రచయిత: {art.author}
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
                          toast.success('వార్త స్థితి మార్చబడింది');
                        }}
                        className={`text-xs font-bold px-2.5 py-1 rounded cursor-pointer ${
                          art.status === 'published'
                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                            : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                        }`}
                        title="స్థితి మార్చడానికి క్లిక్ చేయండి"
                      >
                        {art.status === 'published' ? 'Published' : 'Draft'}
                      </button>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap text-right">
                      <div className="inline-flex items-center gap-1.5">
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
                          onClick={() => openEditArticleModal(art)}
                          className="p-1.5 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                          title="ఎడిట్"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteArticle(art.id);
                            toast.success('వార్త తొలగించబడింది');
                          }}
                          className="p-1.5 rounded text-slate-500 hover:text-red-700 hover:bg-red-50"
                          title="తొలగించు"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Categories Management Tab */}
      {activeTab === 'categories' && (
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-bold text-slate-900">విభాగాల నిర్వహణ</h2>
            <button
              type="button"
              onClick={openNewCategoryModal}
              className="inline-flex items-center gap-1 text-xs font-bold bg-red-700 text-white px-3 py-1.5 rounded hover:bg-red-800"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>కొత్త విభాగం</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                  <th className="py-3 px-4">తెలుగు పేరు</th>
                  <th className="py-3 px-4">ఆంగ్ల పేరు</th>
                  <th className="py-3 px-4">Slug</th>
                  <th className="py-3 px-4 text-right">చర్యలు</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {categories.map((cat) => (
                  <tr key={cat.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-bold text-slate-900">
                      {cat.nameTe}
                    </td>
                    <td className="py-3 px-4 text-slate-700">{cat.nameEn}</td>
                    <td className="py-3 px-4 text-xs font-mono text-slate-500">
                      {cat.slug}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditCategoryModal(cat)}
                          className="p-1.5 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                          title="ఎడిట్"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteCategory(cat.id);
                            toast.success('విభాగం తొలగించబడింది');
                          }}
                          className="p-1.5 rounded text-slate-500 hover:text-red-700 hover:bg-red-50"
                          title="తొలగించు"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Article Add/Edit Modal */}
      {articleModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6 shadow-xl my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
              <h3 className="text-lg font-bold text-slate-900">
                {editingArticle ? 'వార్తను సవరించండి' : 'కొత్త వార్తను జోడించండి'}
              </h3>
              <button
                type="button"
                onClick={() => setArticleModalOpen(false)}
                className="p-1 rounded hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveArticle} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  తెలుగు శీర్షిక (Headline) *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                  required
                />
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    స్థితి (Status)
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ArticleStatus)}
                    className="w-full px-3 py-2 border border-slate-300 rounded text-sm bg-white"
                  >
                    <option value="published">Published (ప్రచురించు)</option>
                    <option value="draft">Draft (డ్రాఫ్ట్)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    చిత్రం URL (Image URL)
                  </label>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    రచయిత (Author)
                  </label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  సంక్షిప్త వివరణ (Short Description) *
                </label>
                <textarea
                  rows={2}
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  పూర్తి వార్త (Content)
                </label>
                <textarea
                  rows={4}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                />
              </div>

              <div className="flex flex-wrap gap-6 pt-1">
                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="rounded border-slate-300 text-red-700 focus:ring-red-700"
                  />
                  <span>ప్రధాన వార్త (Featured)</span>
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={breaking}
                    onChange={(e) => setBreaking(e.target.checked)}
                    className="rounded border-slate-300 text-red-700 focus:ring-red-700"
                  />
                  <span>బ్రేకింగ్ న్యూస్ (Breaking Ticker)</span>
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setArticleModalOpen(false)}
                  className="px-4 py-2 rounded border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  రద్దు చేయండి
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded bg-red-700 hover:bg-red-800 text-white text-sm font-bold"
                >
                  సేవ్ చేయండి
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category Add/Edit Modal */}
      {categoryModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
              <h3 className="text-lg font-bold text-slate-900">
                {editingCategory ? 'విభాగాన్ని సవరించండి' : 'కొత్త విభాగం'}
              </h3>
              <button
                type="button"
                onClick={() => setCategoryModalOpen(false)}
                className="p-1 rounded hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  తెలుగు పేరు *
                </label>
                <input
                  type="text"
                  value={catNameTe}
                  onChange={(e) => setCatNameTe(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  ఆంగ్ల పేరు *
                </label>
                <input
                  type="text"
                  value={catNameEn}
                  onChange={(e) => setCatNameEn(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  URL Slug
                </label>
                <input
                  type="text"
                  value={catSlug}
                  onChange={(e) => setCatSlug(e.target.value)}
                  placeholder="example-slug"
                  className="w-full px-3 py-2 border border-slate-300 rounded text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  వివరణ
                </label>
                <textarea
                  rows={2}
                  value={catDesc}
                  onChange={(e) => setCatDesc(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setCategoryModalOpen(false)}
                  className="px-4 py-2 rounded border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  రద్దు చేయండి
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded bg-red-700 hover:bg-red-800 text-white text-sm font-bold"
                >
                  సేవ్ చేయండి
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
