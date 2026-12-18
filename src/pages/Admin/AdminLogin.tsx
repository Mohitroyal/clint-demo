import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, ArrowLeft, ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNewsStore } from '../../store/newsStore';
import brandLogo from '../../assets/transperent.png';

export function AdminLogin() {
  const isAdminAuthenticated = useNewsStore((s) => s.isAdminAuthenticated);
  const loginAdmin = useNewsStore((s) => s.loginAdmin);
  const settings = useNewsStore((s) => s.settings);
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  if (isAdminAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setError('దయచేసి Username నమోదు చేయండి.');
      return;
    }
    if (!password) {
      setError('దయచేసి Password నమోదు చేయండి.');
      return;
    }

    const ok = loginAdmin(username, password);
    if (!ok) {
      setError('తప్పు Username లేదా Password. డెమో వివరాలు: admin / admin123');
      toast.error('లాగిన్ విఫలమైంది');
      return;
    }

    setError('');
    toast.success('అడ్మిన్ ప్యానెల్‌లోకి స్వాగతం!');
    navigate('/admin/dashboard', { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-4 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-red-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>పబ్లిక్ వెబ్‌సైట్‌కు వెళ్ళండి</span>
          </Link>
          <span className="text-[11px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded">
            Demo Only
          </span>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="bg-white px-6 py-4 border-b border-slate-200 flex justify-center">
            <img
              src={settings.logoUrl || brandLogo}
              alt={settings.nameFullTe}
              className="h-20 w-auto max-w-[320px] object-contain"
            />
          </div>
          <div className="bg-slate-900 text-white px-6 py-3.5 border-b-2 border-red-700 flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-red-700 flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base font-extrabold leading-tight">
                అడ్మిన్ లాగిన్ (Admin Login)
              </h1>
              <p className="text-[11px] text-slate-400">
                Frontend CMS Demonstration Panel
              </p>
            </div>
          </div>

          <div className="p-6">
            <div className="bg-amber-50 border border-amber-200 rounded-md p-3 mb-5 text-xs text-amber-900 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold mb-1">డెమో లాగిన్ వివరాలు (Demo Credentials):</p>
                <p>
                  Username:{' '}
                  <code className="bg-amber-100 px-1.5 py-0.5 rounded font-bold">
                    admin
                  </code>{' '}
                  • Password:{' '}
                  <code className="bg-amber-100 px-1.5 py-0.5 rounded font-bold">
                    admin123
                  </code>
                </p>
                <p className="text-[11px] text-amber-700 mt-1">
                  గమనిక: ఇది ప్రొడక్షన్ సెక్యూరిటీ కాదు; కేవలం క్లయింట్ డెమో కోసం మాత్రమే.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  autoComplete="username"
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-red-700"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="w-full pl-3.5 pr-10 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-red-700"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-800"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-medium px-3 py-2 rounded">
                  {error}
                </div>
              )}

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setUsername('admin');
                    setPassword('admin123');
                    setError('');
                  }}
                  className="text-xs font-semibold text-slate-600 hover:text-red-700 underline"
                >
                  డెమో వివరాలు నింపండి
                </button>
                <button
                  type="submit"
                  className="bg-red-700 hover:bg-red-800 text-white px-6 py-2.5 rounded-md text-sm font-bold transition-colors shadow-xs"
                >
                  లాగిన్ చేయండి
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
