import { Link } from 'react-router-dom';
import { Home, CheckCircle2, Newspaper, Users, Globe } from 'lucide-react';
import { useNewsStore } from '../../store/newsStore';

export function About() {
  const settings = useNewsStore((s) => s.settings);
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-5">
        <Link to="/" className="hover:text-red-700 inline-flex items-center gap-1">
          <Home className="w-3.5 h-3.5" />
          <span>హోమ్</span>
        </Link>
        <span>/</span>
        <span className="font-semibold text-slate-900">మా గురించి (About Us)</span>
      </nav>

      <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-xs">
        <span className="inline-block bg-red-50 text-red-700 text-xs font-bold px-3 py-1 rounded mb-3">
          ABOUT THE PORTAL
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
          {settings.nameFullTe} — నిష్పక్షపాత డిజిటల్ జర్నలిజం
        </h1>
        <p className="text-slate-700 leading-relaxed mb-6">
          {settings.nameFullTe} అనేది ఆంధ్రప్రదేశ్, తెలంగాణతో పాటు జాతీయ మరియు అంతర్జాతీయ వార్తలను వేగంగా, ఖచ్చితంగా తెలుగు పాఠకులకు అందించే ఆధునిక డిజిటల్ వార్తా వేదిక.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-50 border border-slate-200 rounded-md p-4">
            <Newspaper className="w-6 h-6 text-red-700 mb-2" />
            <h3 className="font-bold text-slate-900 mb-1">24/7 తాజా వార్తలు</h3>
            <p className="text-xs text-slate-600">
              ప్రతి క్షణం బ్రేకింగ్ న్యూస్ మరియు విశ్లేషణాత్మక కథనాలు.
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-md p-4">
            <Users className="w-6 h-6 text-red-700 mb-2" />
            <h3 className="font-bold text-slate-900 mb-1">అనుభవజ్ఞులైన జర్నలిస్టులు</h3>
            <p className="text-xs text-slate-600">
              ప్రజా సమస్యలను వెలుగులోకి తెచ్చే నిబద్ధత గల సంపాదక బృందం.
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-md p-4">
            <Globe className="w-6 h-6 text-red-700 mb-2" />
            <h3 className="font-bold text-slate-900 mb-1">డిజిటల్ & ఇ-పేపర్</h3>
            <p className="text-xs text-slate-600">
              మొబైల్, టాబ్లెట్ మరియు డెస్క్‌టాప్‌లలో సులభంగా చదివే సౌకర్యం.
            </p>
          </div>
        </div>

        <h2 className="text-lg font-bold text-slate-900 mb-3">మా ప్రధాన విలువలు</h2>
        <ul className="space-y-2 text-sm text-slate-700 mb-6">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-red-700 shrink-0" />
            <span>నిర్ధారించబడిన వాస్తవాలు మరియు నిష్పక్షపాత కథనాలు</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-red-700 shrink-0" />
            <span>గ్రామీణ స్థాయి నుండి అంతర్జాతీయ స్థాయి వరకు సమగ్ర కవరేజ్</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-red-700 shrink-0" />
            <span>పాఠకుల సౌకర్యానికి అనుగుణంగా స్పష్టమైన తెలుగు టైపోగ్రఫీ</span>
          </li>
        </ul>

        <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="bg-red-700 hover:bg-red-800 text-white px-5 py-2.5 rounded-md text-sm font-bold"
          >
            మమ్మల్ని సంప్రదించండి
          </Link>
          <Link
            to="/"
            className="border border-slate-300 hover:bg-slate-100 text-slate-800 px-5 py-2.5 rounded-md text-sm font-semibold"
          >
            వార్తలకు తిరిగి వెళ్ళండి
          </Link>
        </div>
      </div>
    </div>
  );
}
