import { useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNewsStore } from '../../store/newsStore';
import type { Category } from '../../types/news';
import { slugify } from '../../utils/date';

export function CategoriesManager() {
  const {
    categories,
    articles,
    addCategory,
    updateCategory,
    deleteCategory,
  } = useNewsStore();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<Category | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);

  const [nameTe, setNameTe] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');

  const openNew = () => {
    setEditingCat(null);
    setNameTe('');
    setNameEn('');
    setSlug('');
    setDescription('');
    setModalOpen(true);
  };

  const openEdit = (cat: Category) => {
    setEditingCat(cat);
    setNameTe(cat.nameTe);
    setNameEn(cat.nameEn);
    setSlug(cat.slug);
    setDescription(cat.description ?? '');
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameTe.trim() || !nameEn.trim()) {
      toast.error('తెలుగు మరియు ఆంగ్ల పేర్లు తప్పనిసరి');
      return;
    }

    const nextSlug = slug.trim() ? slugify(slug) : slugify(nameEn);
    const duplicate = categories.some(
      (c) =>
        c.id !== editingCat?.id &&
        (c.slug === nextSlug ||
          c.nameTe.trim() === nameTe.trim() ||
          c.nameEn.trim().toLowerCase() === nameEn.trim().toLowerCase())
    );
    if (duplicate) {
      toast.error('ఈ విభాగం లేదా Slug ఇప్పటికే ఉంది');
      return;
    }

    if (editingCat) {
      updateCategory(editingCat.id, {
        nameTe: nameTe.trim(),
        nameEn: nameEn.trim(),
        slug: nextSlug,
        description: description.trim(),
      });
      toast.success('విభాగం నవీకరించబడింది!');
    } else {
      addCategory({
        nameTe: nameTe.trim(),
        nameEn: nameEn.trim(),
        slug: nextSlug,
        description: description.trim(),
      });
      toast.success('కొత్త విభాగం జోడించబడింది!');
    }
    setModalOpen(false);
  };

  const getArticleCount = (catSlug: string) =>
    articles.filter((a) => a.categorySlug === catSlug).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            విభాగాల నిర్వహణ (Category Management)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            మొత్తం {categories.length} విభాగాలు • ప్రతి విభాగంలోని వార్తల సంఖ్యతో
          </p>
        </div>

        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white px-4 py-2.5 rounded-md text-sm font-bold shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>కొత్త విభాగం జోడించు</span>
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                <th className="py-3 px-4">తెలుగు పేరు</th>
                <th className="py-3 px-4">ఆంగ్ల పేరు</th>
                <th className="py-3 px-4">Slug</th>
                <th className="py-3 px-4">వార్తల సంఖ్య</th>
                <th className="py-3 px-4 text-right">చర్యలు</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {categories.map((cat) => {
                const count = getArticleCount(cat.slug);
                return (
                  <tr key={cat.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-bold text-slate-900">
                      {cat.nameTe}
                    </td>
                    <td className="py-3 px-4 text-slate-700">{cat.nameEn}</td>
                    <td className="py-3 px-4 text-xs font-mono text-slate-500">
                      {cat.slug}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-800">
                        {count} వార్తలు
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(cat)}
                          className="p-1.5 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                          title="సవరించండి"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(cat)}
                          className="p-1.5 rounded text-slate-500 hover:text-red-700 hover:bg-red-50"
                          title="తొలగించండి"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
              <h3 className="text-lg font-bold text-slate-900">
                {editingCat ? 'విభాగాన్ని సవరించండి' : 'కొత్త విభాగం'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  తెలుగు పేరు *
                </label>
                <input
                  type="text"
                  value={nameTe}
                  onChange={(e) => setNameTe(e.target.value)}
                  placeholder="ఉదా: సాంకేతికత"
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
                  value={nameEn}
                  onChange={(e) => setNameEn(e.target.value)}
                  placeholder="e.g. Technology"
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
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="technology"
                  className="w-full px-3 py-2 border border-slate-300 rounded text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  వివరణ
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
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

      {/* Delete Confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              విభాగాన్ని తొలగించాలా?
            </h3>
            <p className="text-sm text-slate-600 mb-5">
              &ldquo;{deleteTarget.nameTe}&rdquo; విభాగాన్ని తొలగించాలా? ఇందులో ప్రస్తుతం{' '}
              <strong>{getArticleCount(deleteTarget.slug)}</strong> వార్తలు ఉన్నాయి.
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
                  deleteCategory(deleteTarget.id);
                  setDeleteTarget(null);
                  toast.success('విభాగం తొలగించబడింది');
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
