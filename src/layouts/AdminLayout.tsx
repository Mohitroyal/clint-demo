import { Link, Outlet } from 'react-router-dom';
import { ArrowLeft, LogOut, ShieldAlert } from 'lucide-react';
import { useNewsStore } from '../store/newsStore';
import { PORTAL_CONFIG } from '../utils/constants';

export function AdminLayout() {
  const isAdminAuthenticated = useNewsStore((s) => s.isAdminAuthenticated);
  const logoutAdmin = useNewsStore((s) => s.logoutAdmin);

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900">
      <header className="bg-slate-900 text-white border-b-2 border-red-700 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded bg-red-700 text-white flex items-center justify-center font-extrabold text-lg">
              తె
            </div>
            <div>
              <div className="font-bold text-sm sm:text-base flex items-center gap-2">
                <span>{PORTAL_CONFIG.nameFullTe} — Admin Demo</span>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-400/40 px-2 py-0.5 rounded uppercase tracking-wider">
                  Prototype Only
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Frontend CMS Demonstration (LocalStorage)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs sm:text-sm font-medium text-slate-200 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>వెబ్‌సైట్ చూడండి</span>
            </Link>
            {isAdminAuthenticated && (
              <button
                type="button"
                onClick={logoutAdmin}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-red-700 hover:bg-red-800 text-xs sm:text-sm font-semibold text-white transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>లాగ్ అవుట్</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="bg-amber-50 border-b border-amber-200 text-amber-900 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>గమనిక:</strong> ఇది కేవలం ఫ్రంట్‌ఎండ్ ప్రోటోటైప్ మాత్రమే. ఇందులో బ్యాకెండ్ డేటాబేస్ లేదా ప్రొడక్షన్ సెక్యూరిటీ లేదు. మార్పులు బ్రౌజర్ LocalStorageలో మాత్రమే సేవ్ అవుతాయి.
          </span>
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        <Outlet />
      </main>
    </div>
  );
}
