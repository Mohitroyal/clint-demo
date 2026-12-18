import { useState } from 'react';
import { Save, Upload } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNewsStore } from '../../store/newsStore';

export function SettingsManager() {
  const settings = useNewsStore((s) => s.settings);
  const updateSettings = useNewsStore((s) => s.updateSettings);

  const [form, setForm] = useState(settings);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('దయచేసి సరైన లోగో చిత్రం ఎంచుకోండి');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, logoUrl: reader.result as string }));
        toast.success('లోగో ప్రివ్యూ అప్‌డేట్ అయింది');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nameFullTe.trim() || !form.email.trim()) {
      toast.error('వెబ్‌సైట్ పేరు మరియు ఈమెయిల్ తప్పనిసరి');
      return;
    }
    updateSettings(form);
    toast.success('వెబ్‌సైట్ సెట్టింగ్స్ సేవ్ చేయబడ్డాయి!');
  };

  return (
    <div className="max-w-4xl space-y-5">
      <div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
          వెబ్‌సైట్ సెట్టింగ్స్ (Website Settings)
        </h2>
        <p className="text-xs sm:text-sm text-slate-500">
          ఇక్కడ చేసిన మార్పులు హెడర్, ఫుటర్ మరియు సంప్రదింపు విభాగాలలో వెంటనే కనిపిస్తాయి
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-6"
      >
        {/* Brand & Logo */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-2 mb-4">
            బ్రాండ్ & లోగో వివరాలు
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                వెబ్‌సైట్ పూర్తి పేరు (తెలుగు) *
              </label>
              <input
                type="text"
                value={form.nameFullTe}
                onChange={(e) =>
                  setForm({
                    ...form,
                    nameFullTe: e.target.value,
                    nameTe: e.target.value.replace(/\s*న్యూస్\s*$/, '') || e.target.value,
                  })
                }
                className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                ఆంగ్ల ఉపశీర్షిక (English Subtitle)
              </label>
              <input
                type="text"
                value={form.nameEn}
                onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
              />
            </div>
          </div>

          <div className="mt-4 bg-slate-50 border border-slate-200 rounded p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {form.logoUrl ? (
                <img
                  src={form.logoUrl}
                  alt="Logo preview"
                  className="w-12 h-12 rounded object-cover border border-slate-300 bg-white"
                />
              ) : (
                <div className="w-12 h-12 rounded bg-red-700 text-white flex items-center justify-center font-extrabold text-xl">
                  తె
                </div>
              )}
              <div>
                <div className="text-xs font-bold text-slate-800">
                  వెబ్‌సైట్ లోగో (Frontend Preview)
                </div>
                <div className="text-[11px] text-slate-500">
                  కొత్త లోగో అప్‌లోడ్ చేయండి లేదా డిఫాల్ట్ లోగోను ఉపయోగించండి
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {form.logoUrl && (
                <button
                  type="button"
                  onClick={() => setForm({ ...form, logoUrl: '' })}
                  className="px-3 py-1.5 rounded border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-white"
                >
                  రీసెట్ లోగో
                </button>
              )}
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>లోగో అప్‌లోడ్</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Contact Details */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-2 mb-4">
            సంప్రదింపు వివరాలు
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                సంప్రదింపు ఈమెయిల్ *
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                ఫోన్ నంబర్ *
              </label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                required
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              కార్యాలయ చిరునామా
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
            />
          </div>
        </div>

        {/* External & Social Links */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-2 mb-4">
            ఇ-పేపర్, లైవ్ టీవీ & సోషల్ మీడియా లింక్‌లు
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                e-Paper URL
              </label>
              <input
                type="url"
                value={form.ePaperUrl}
                onChange={(e) => setForm({ ...form, ePaperUrl: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Live TV URL
              </label>
              <input
                type="url"
                value={form.liveTvUrl}
                onChange={(e) => setForm({ ...form, liveTvUrl: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                YouTube URL
              </label>
              <input
                type="url"
                value={form.youtubeUrl}
                onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Facebook URL
              </label>
              <input
                type="url"
                value={form.facebookUrl}
                onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Instagram URL
              </label>
              <input
                type="url"
                value={form.instagramUrl}
                onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Twitter / X URL
              </label>
              <input
                type="url"
                value={form.twitterUrl}
                onChange={(e) => setForm({ ...form, twitterUrl: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white px-6 py-2.5 rounded-md text-sm font-bold shadow-xs"
          >
            <Save className="w-4 h-4" />
            <span>సెట్టింగ్స్ సేవ్ చేయండి</span>
          </button>
        </div>
      </form>
    </div>
  );
}
