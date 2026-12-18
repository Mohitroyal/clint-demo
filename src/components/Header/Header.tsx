import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Tv,
  Newspaper,
  Phone,
  Mail,
  Menu,
  X,
  ShieldCheck,
} from 'lucide-react';
import { FacebookIcon, YoutubeIcon, InstagramIcon } from '../SocialIcons';
import { EXTERNAL_LINKS, PORTAL_CONFIG } from '../../utils/constants';
import { getCurrentTeluguHeaderDate } from '../../utils/date';
import { useNewsStore } from '../../store/newsStore';
import { Advertisement } from '../Advertisement/Advertisement';

interface HeaderProps {
  onToggleMobileMenu: () => void;
  isMobileMenuOpen: boolean;
}

export function Header({ onToggleMobileMenu, isMobileMenuOpen }: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const settings = useNewsStore((s) => s.settings);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setSearchOpen(false);
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="bg-white border-b border-slate-200">
      {/* A. Top Information Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-medium text-white">
              {getCurrentTeluguHeaderDate()}
            </span>
            <span className="hidden sm:inline text-slate-500">|</span>
            <span className="hidden sm:inline text-slate-300">
              {PORTAL_CONFIG.tagline}
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href={`tel:${settings.phone}`}
              className="hidden md:inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-red-400" />
              <span>{settings.phone}</span>
            </a>
            <a
              href={`mailto:${settings.email}`}
              className="hidden lg:inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-red-400" />
              <span>{settings.email}</span>
            </a>
            <a
              href={settings.ePaperUrl || EXTERNAL_LINKS.ePaper}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-semibold transition-colors"
            >
              <Newspaper className="w-3.5 h-3.5" />
              <span>ఇ-పేపర్</span>
            </a>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
              title="Demo Admin Panel"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Admin</span>
            </Link>
            <div className="flex items-center gap-2 pl-2 border-l border-slate-700">
              <a
                href={settings.facebookUrl || EXTERNAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-blue-400 transition-colors"
              >
                <FacebookIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href={settings.youtubeUrl || EXTERNAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="hover:text-red-400 transition-colors"
              >
                <YoutubeIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href={settings.instagramUrl || EXTERNAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-pink-400 transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* B. Main Header */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Mobile menu button + Brand Logo */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onToggleMobileMenu}
              className="lg:hidden p-2 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100"
              aria-label={isMobileMenuOpen ? 'మెనూ మూసివేయండి' : 'మెనూ తెరవండి'}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link to="/" className="flex items-center gap-2.5 group">
              {settings.logoUrl ? (
                <img
                  src={settings.logoUrl}
                  alt={settings.nameFullTe}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-md object-cover border border-slate-200 shrink-0"
                />
              ) : (
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-md bg-red-700 text-white flex items-center justify-center font-extrabold text-xl sm:text-2xl shadow-sm group-hover:bg-red-800 transition-colors shrink-0">
                  తె
                </div>
              )}
              <div>
                <div className="text-xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-none">
                  {settings.nameTe}{' '}
                  <span className="text-red-700">న్యూస్</span>
                </div>
                <div className="text-[10px] sm:text-xs font-semibold tracking-widest text-slate-500 uppercase mt-1">
                  {settings.nameEn}
                </div>
              </div>
            </Link>
          </div>

          {/* Header Advertisement (Desktop) */}
          <Advertisement variant="header" />

          {/* Action Buttons: Search, Live TV, e-Paper */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="p-2 sm:px-3 sm:py-2 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-red-700 transition-colors inline-flex items-center gap-1.5 text-sm font-medium"
              aria-label="వార్తలను వెతకండి"
            >
              <Search className="w-4 h-4" />
              <span className="hidden xl:inline">శోధన</span>
            </button>

            <a
              href={settings.liveTvUrl || EXTERNAL_LINKS.liveTv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-red-700 hover:bg-red-800 text-white px-2.5 sm:px-3.5 py-2 rounded-md text-xs sm:text-sm font-bold shadow-sm transition-colors"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
              </span>
              <Tv className="w-4 h-4 hidden sm:inline" />
              <span>LIVE TV</span>
            </a>

            <a
              href={settings.ePaperUrl || EXTERNAL_LINKS.ePaper}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2 rounded-md text-xs sm:text-sm font-bold shadow-sm transition-colors"
            >
              <Newspaper className="w-4 h-4 text-amber-300" />
              <span>ఇ-పేపర్</span>
            </a>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <form
            onSubmit={handleSearchSubmit}
            className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="వార్తలు, అంశాలు లేదా కీవర్డ్‌లను శోధించండి..."
              className="flex-1 px-3.5 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-700 focus:border-transparent"
              autoFocus
            />
            <button
              type="submit"
              className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors"
            >
              వెతకండి
            </button>
          </form>
        )}
      </div>
    </header>
  );
}
