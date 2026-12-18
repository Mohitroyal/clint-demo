import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Newspaper,
  FolderKanban,
  Megaphone,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useNewsStore } from '../store/newsStore';

const NAV_ITEMS = [
  { to: '/admin/dashboard', label: 'డ్యాష్‌బోర్డ్ (Overview)', icon: LayoutDashboard },
  { to: '/admin/news', label: 'వార్తల నిర్వహణ (News)', icon: Newspaper },
  { to: '/admin/categories', label: 'విభాగాలు (Categories)', icon: FolderKanban },
  { to: '/admin/ads', label: 'ప్రకటనలు (Ads)', icon: Megaphone },
  { to: '/admin/settings', label: 'వెబ్‌సైట్ సెట్టింగ్స్', icon: Settings },
];

export function AdminSidebarLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const logoutAdmin = useNewsStore((s) => s.logoutAdmin);
  const resetDemoData = useNewsStore((s) => s.resetDemoData);
  const settings = useNewsStore((s) => s.settings);
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutAdmin();
    toast.success('లాగ్ అవుట్ అయ్యారు');
    navigate('/admin', { replace: true });
  };

  const handleReset = () => {
    if (window.confirm('అన్ని డెమో వార్తలు, విభాగాలు మరియు సెట్టింగ్స్‌ను మొదటి స్థితికి రీసెట్ చేయాలా?')) {
      resetDemoData();
      toast.success('డెమో డేటా రీసెట్ చేయబడింది');
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-900 text-slate-200">
      <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded bg-red-700 text-white flex items-center justify-center font-extrabold text-lg shrink-0">
            తె
          </div>
          <div className="min-w-0">
            <div className="font-bold text-sm text-white truncate">
              {settings.nameFullTe}
            </div>
            <div className="text-[10px] text-amber-300 uppercase tracking-wider font-semibold">
              Admin Demo CMS
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1 rounded text-slate-400 hover:text-white"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-red-700 text-white font-bold shadow-xs'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-3 border-t border-slate-800 space-y-2">
        <Link
          to="/"
          className="flex items-center justify-between px-3.5 py-2 rounded-md bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors"
        >
          <span>పబ్లిక్ వెబ్‌సైట్ చూడండి</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
        <button
          type="button"
          onClick={handleReset}
          className="w-full flex items-center gap-2 px-3.5 py-2 rounded-md border border-slate-700 hover:bg-slate-800 text-xs font-medium text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Demo Data</span>
        </button>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3.5 py-2 rounded-md bg-red-700/20 hover:bg-red-700 text-red-300 hover:text-white text-xs font-bold transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>లాగ్ అవుట్ (Logout)</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/60"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-64 max-w-[80vw] h-full z-10">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
          <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100"
                aria-label="Open admin menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-sm sm:text-base font-extrabold text-slate-900">
                  {settings.nameFullTe} — అడ్మిన్ ప్యానెల్
                </h1>
                <p className="text-[11px] text-slate-500">
                  Client Frontend Demo • LocalStorage Persistence
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                to="/"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <span>వెబ్‌సైట్</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">లాగ్ అవుట్</span>
              </button>
            </div>
          </div>

          <div className="bg-amber-50 border-t border-amber-200 px-4 sm:px-6 py-1.5 text-[11px] text-amber-900 flex items-center gap-2">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>
              ఫ్రంట్‌ఎండ్ డెమో మాత్రమే: మార్పులు మీ బ్రౌజర్ LocalStorageలో సేవ్ అవుతాయి మరియు పబ్లిక్ వెబ్‌సైట్‌లో వెంటనే కనిపిస్తాయి.
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
