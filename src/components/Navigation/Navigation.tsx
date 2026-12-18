import { NavLink, Link } from 'react-router-dom';
import { Home, X, Tv, Newspaper, ShieldCheck } from 'lucide-react';
import { useNewsStore } from '../../store/newsStore';
import { EXTERNAL_LINKS } from '../../utils/constants';

interface NavigationProps {
  isMobileMenuOpen: boolean;
  onCloseMobileMenu: () => void;
}

export function Navigation({
  isMobileMenuOpen,
  onCloseMobileMenu,
}: NavigationProps) {
  const categories = useNewsStore((s) => s.categories);
  const settings = useNewsStore((s) => s.settings);

  return (
    <>
      {/* Desktop & Tablet Sticky Navigation Bar */}
      <nav
        className="bg-red-700 text-white sticky top-0 z-40 shadow-md border-b border-red-800"
        aria-label="Main Categories"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="flex items-center overflow-x-auto no-scrollbar gap-0.5 sm:gap-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `shrink-0 inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-bold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-white/95 hover:bg-red-800'
                }`
              }
            >
              <Home className="w-4 h-4" />
              <span>హోమ్</span>
            </NavLink>

            {categories.map((cat) => (
              <NavLink
                key={cat.id}
                to={`/category/${cat.slug}`}
                className={({ isActive }) =>
                  `shrink-0 px-3 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'text-white/95 hover:bg-red-800'
                  }`
                }
              >
                {cat.nameTe}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Hamburger Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            onClick={onCloseMobileMenu}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col z-10 overflow-y-auto">
            <div className="flex items-center justify-between px-4 py-3.5 bg-slate-900 text-white">
              <div>
                <div className="font-bold text-base">{settings.nameFullTe}</div>
                <div className="text-[10px] text-slate-400 tracking-wider uppercase">
                  {settings.nameEn}
                </div>
              </div>
              <button
                type="button"
                onClick={onCloseMobileMenu}
                className="p-1.5 rounded hover:bg-slate-800 text-slate-300"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 space-y-1 flex-1">
              <NavLink
                to="/"
                end
                onClick={onCloseMobileMenu}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2.5 rounded-md text-sm font-semibold ${
                    isActive
                      ? 'bg-red-50 text-red-700'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                <Home className="w-4 h-4" />
                <span>హోమ్ (Home)</span>
              </NavLink>

              {categories.map((cat) => (
                <NavLink
                  key={cat.id}
                  to={`/category/${cat.slug}`}
                  onClick={onCloseMobileMenu}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium ${
                      isActive
                        ? 'bg-red-50 text-red-700 font-bold'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`
                  }
                >
                  <span>{cat.nameTe}</span>
                  <span className="text-xs text-slate-400">{cat.nameEn}</span>
                </NavLink>
              ))}

              <div className="pt-3 mt-3 border-t border-slate-200 space-y-1">
                <Link
                  to="/search"
                  onClick={onCloseMobileMenu}
                  className="block px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  వార్తల శోధన (Search)
                </Link>
                <Link
                  to="/about"
                  onClick={onCloseMobileMenu}
                  className="block px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  మా గురించి (About Us)
                </Link>
                <Link
                  to="/contact"
                  onClick={onCloseMobileMenu}
                  className="block px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  సంప్రదించండి (Contact Us)
                </Link>
                <Link
                  to="/admin"
                  onClick={onCloseMobileMenu}
                  className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Admin Demo</span>
                </Link>
              </div>
            </div>

            <div className="p-3 border-t border-slate-200 grid grid-cols-2 gap-2 bg-slate-50">
              <a
                href={settings.liveTvUrl || EXTERNAL_LINKS.liveTv}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 bg-red-700 text-white py-2 rounded text-xs font-bold"
              >
                <Tv className="w-3.5 h-3.5" />
                <span>LIVE TV</span>
              </a>
              <a
                href={settings.ePaperUrl || EXTERNAL_LINKS.ePaper}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 bg-slate-900 text-white py-2 rounded text-xs font-bold"
              >
                <Newspaper className="w-3.5 h-3.5 text-amber-300" />
                <span>ఇ-పేపర్</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
