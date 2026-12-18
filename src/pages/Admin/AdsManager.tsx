import { useState } from 'react';
import { Plus, Pencil, Trash2, X, Upload, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNewsStore } from '../../store/newsStore';
import type { AdPlacement, AdvertisementItem } from '../../types/news';
import { NewsImage } from '../../components/NewsImage';

const PLACEMENT_LABELS: Record<AdPlacement, string> = {
  header: 'హెడర్ బ్యానర్ (Header)',
  banner: 'హోమ్‌పేజీ బ్యానర్ (Homepage Banner)',
  sidebar: 'సైడ్‌బార్ (Sidebar)',
  inline: 'వార్తల మధ్య బ్యానర్ (Inline)',
};

export function AdsManager() {
  const {
    advertisements,
    addAdvertisement,
    updateAdvertisement,
    deleteAdvertisement,
    toggleAdvertisementActive,
  } = useNewsStore();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingAd, setEditingAd] = useState<AdvertisementItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdvertisementItem | null>(null);

  const [title, setTitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [destinationUrl, setDestinationUrl] = useState('https://example.com');
  const [placement, setPlacement] = useState<AdPlacement>('banner');
  const [active, setActive] = useState(true);

  const openNew = () => {
    setEditingAd(null);
    setTitle('');
    setImageUrl(
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80'
    );
    setDestinationUrl('https://example.com');
    setPlacement('banner');
    setActive(true);
    setModalOpen(true);
  };

  const openEdit = (ad: AdvertisementItem) => {
    setEditingAd(ad);
    setTitle(ad.title);
    setImageUrl(ad.imageUrl);
    setDestinationUrl(ad.destinationUrl);
    setPlacement(ad.placement);
    setActive(ad.active);
    setModalOpen(true);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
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
        toast.success('బ్యానర్ చిత్రం లోడ్ అయింది');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !imageUrl.trim() || !destinationUrl.trim()) {
      toast.error('అన్ని వివరాలు తప్పనిసరి');
      return;
    }

    if (editingAd) {
      updateAdvertisement(editingAd.id, {
        title: title.trim(),
        imageUrl: imageUrl.trim(),
        destinationUrl: destinationUrl.trim(),
        placement,
        active,
      });
      toast.success('ప్రకటన నవీకరించబడింది!');
    } else {
      addAdvertisement({
        title: title.trim(),
        imageUrl: imageUrl.trim(),
        destinationUrl: destinationUrl.trim(),
        placement,
        active,
      });
      toast.success('కొత్త ప్రకటన జోడించబడింది!');
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            ప్రకటనల నిర్వహణ (Advertisement Management)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            యాక్టివ్ ప్రకటనలు పబ్లిక్ వెబ్‌సైట్‌లోని సంబంధిత స్థలాల్లో కనిపిస్తాయి
          </p>
        </div>

        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white px-4 py-2.5 rounded-md text-sm font-bold shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>కొత్త ప్రకటన జోడించు</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {advertisements.map((ad) => (
          <div
            key={ad.id}
            className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col"
          >
            <div className="aspect-[16/7] bg-slate-100 relative overflow-hidden">
              <NewsImage
                src={ad.imageUrl}
                alt={ad.title}
                className="w-full h-full object-cover"
              />
              <span
                className={`absolute top-2.5 right-2.5 text-xs font-bold px-2.5 py-1 rounded shadow-xs ${
                  ad.active
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-700 text-slate-200'
                }`}
              >
                {ad.active ? 'Active' : 'Inactive'}
              </span>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold text-red-700 uppercase">
                  {PLACEMENT_LABELS[ad.placement]}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">
                  {ad.title}
                </h3>
                <a
                  href={ad.destinationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-blue-700 hover:underline mt-1 break-all"
                >
                  <span>{ad.destinationUrl}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    toggleAdvertisementActive(ad.id);
                    toast.success(
                      ad.active ? 'ప్రకటన నిలిపివేయబడింది' : 'ప్రకటన యాక్టివేట్ చేయబడింది'
                    );
                  }}
                  className={`text-xs font-bold px-3 py-1.5 rounded transition-colors ${
                    ad.active
                      ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                      : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                  }`}
                >
                  {ad.active ? 'Deactivate' : 'Activate'}
                </button>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEdit(ad)}
                    className="p-1.5 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                    title="సవరించండి"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(ad)}
                    className="p-1.5 rounded text-slate-500 hover:text-red-700 hover:bg-red-50"
                    title="తొలగించండి"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-lg w-full p-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
              <h3 className="text-lg font-bold text-slate-900">
                {editingAd ? 'ప్రకటన సవరణ' : 'కొత్త ప్రకటన'}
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
                  ప్రకటన శీర్షిక (Ad Title) *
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
                  ప్రదర్శన స్థలం (Placement)
                </label>
                <select
                  value={placement}
                  onChange={(e) => setPlacement(e.target.value as AdPlacement)}
                  className="w-full px-3 py-2 border border-slate-300 rounded text-sm bg-white"
                >
                  {Object.entries(PLACEMENT_LABELS).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-700">
                    బ్యానర్ చిత్రం URL లేదా అప్‌లోడ్ *
                  </label>
                  <label className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 cursor-pointer hover:underline">
                    <Upload className="w-3.5 h-3.5" />
                    <span>ఫైల్ ఎంచుకోండి</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  లింక్ URL (Destination URL) *
                </label>
                <input
                  type="url"
                  value={destinationUrl}
                  onChange={(e) => setDestinationUrl(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                  required
                />
              </div>

              <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={active}
                  onChange={(e) => setActive(e.target.checked)}
                  className="rounded border-slate-300 text-red-700"
                />
                <span>వెంటనే యాక్టివేట్ చేయండి (Active)</span>
              </label>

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
              ప్రకటనను తొలగించాలా?
            </h3>
            <p className="text-sm text-slate-600 mb-5">
              &ldquo;{deleteTarget.title}&rdquo; ప్రకటన శాశ్వతంగా తొలగించబడుతుంది.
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
                  deleteAdvertisement(deleteTarget.id);
                  setDeleteTarget(null);
                  toast.success('ప్రకటన తొలగించబడింది');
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
