import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  X,
  ShieldCheck,
} from 'lucide-react';
import { FacebookIcon, YoutubeIcon, InstagramIcon } from '../SocialIcons';
import { useNewsStore } from '../../store/newsStore';
import { EXTERNAL_LINKS, PORTAL_CONFIG } from '../../utils/constants';

export function Footer() {
  const categories = useNewsStore((s) => s.categories);
  const settings = useNewsStore((s) => s.settings);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="bg-slate-900 text-slate-300 mt-12 border-t-4 border-red-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & About */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 mb-4">
              {settings.logoUrl ? (
                <img
                  src={settings.logoUrl}
                  alt={settings.nameFullTe}
                  className="w-10 h-10 rounded-md object-cover border border-slate-700"
                />
              ) : (
                <div className="w-10 h-10 rounded-md bg-red-700 text-white flex items-center justify-center font-extrabold text-xl">
                  తె
                </div>
              )}
              <div>
                <div className="text-xl font-extrabold text-white leading-none">
                  {settings.nameFullTe}
                </div>
                <div className="text-[10px] tracking-widest text-slate-400 uppercase mt-1">
                  {settings.nameEn}
                </div>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              ఆంధ్రప్రదేశ్, తెలంగాణ మరియు జాతీయ, అంతర్జాతీయ వార్తలను వేగంగా, నిష్పక్షపాతంగా పాఠకులకు అందించే డిజిటల్ తెలుగు వార్తా వేదిక.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={settings.facebookUrl || EXTERNAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded bg-slate-800 hover:bg-blue-600 text-white flex items-center justify-center transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={settings.youtubeUrl || EXTERNAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded bg-slate-800 hover:bg-red-600 text-white flex items-center justify-center transition-colors"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
              <a
                href={settings.instagramUrl || EXTERNAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded bg-slate-800 hover:bg-pink-600 text-white flex items-center justify-center transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4 pb-2 border-b border-slate-800">
              వార్తా విభాగాలు
            </h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
              {categories.slice(0, 10).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="hover:text-white hover:underline transition-colors"
                  >
                    {cat.nameTe}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4 pb-2 border-b border-slate-800">
              ముఖ్యమైన లింకులు
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="hover:text-white hover:underline">
                  మా గురించి (About Us)
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:underline">
                  సంప్రదించండి (Contact Us)
                </Link>
              </li>
              <li>
                <Link to="/search" className="hover:text-white hover:underline">
                  వార్తల శోధన (Search)
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal('privacy')}
                  className="hover:text-white hover:underline text-left"
                >
                  గోప్యతా విధానం (Privacy Policy)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal('terms')}
                  className="hover:text-white hover:underline text-left"
                >
                  నియమ నిబంధనలు (Terms & Conditions)
                </button>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-medium"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>అడ్మిన్ డెమో (Demo CMS)</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4 pb-2 border-b border-slate-800">
              సంప్రదింపు వివరాలు
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <a href={`tel:${settings.phone}`} className="hover:text-white">
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-red-500 shrink-0" />
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-white"
                >
                  {settings.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="bg-slate-950 py-4 px-4 text-center text-xs text-slate-400 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>{PORTAL_CONFIG.copyright}</p>
          <p className="text-slate-500">
            Frontend Prototype Demo • Local Mock Data
          </p>
        </div>
      </div>

      {/* Legal Info Modal */}
      {legalModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-lg max-w-lg w-full p-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
              <h3 className="text-lg font-bold">
                {legalModal === 'privacy'
                  ? 'గోప్యతా విధానం (Privacy Policy)'
                  : 'నియమ నిబంధనలు (Terms & Conditions)'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-1 rounded hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-sm text-slate-600 space-y-3 leading-relaxed">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    {PORTAL_CONFIG.nameFullTe} పాఠకుల గోప్యతకు అత్యధిక ప్రాధాన్యత ఇస్తుంది. ఈ డెమో వెబ్‌సైట్ కేవలం ఫ్రంట్‌ఎండ్ ప్రదర్శన కోసం రూపొందించబడింది.
                  </p>
                  <p>
                    మీరు అడ్మిన్ డెమోలో చేసే మార్పులు కేవలం మీ బ్రౌజర్ LocalStorageలో మాత్రమే సేవ్ అవుతాయి; ఎటువంటి వ్యక్తిగత డేటా సర్వర్‌కు పంపబడదు.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    ఈ డిజిటల్ న్యూస్ పోర్టల్‌లో ప్రచురించబడిన వార్తలు, చిత్రాలు మరియు సమాచారం ప్రదర్శన (Demo) ఉద్దేశ్యంతో మాత్రమే అందించబడ్డాయి.
                  </p>
                  <p>
                    లైవ్ టీవీ మరియు ఇ-పేపర్ లింక్‌లు క్లయింట్ యొక్క అసలు URLలతో అనుసంధానించడానికి ప్లేస్‌హోల్డర్‌లుగా ఉంచబడ్డాయి.
                  </p>
                </>
              )}
            </div>
            <div className="mt-5 text-right">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded text-sm font-semibold"
              >
                మూసివేయండి
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
