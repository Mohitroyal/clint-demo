import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Home, Mail, Phone, MapPin, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNewsStore } from '../../store/newsStore';

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function Contact() {
  const settings = useNewsStore((s) => s.settings);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'దయచేసి మీ పేరు నమోదు చేయండి (కనీసం 2 అక్షరాలు).';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'దయచేసి సరైన ఈమెయిల్ చిరునామా నమోదు చేయండి.';
    }
    if (!phone.trim() || !/^[0-9+\-\s]{8,15}$/.test(phone.trim())) {
      nextErrors.phone = 'దయచేసి సరైన ఫోన్ నంబర్ నమోదు చేయండి.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'దయచేసి కనీసం 10 అక్షరాల సందేశాన్ని రాయండి.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    toast.success('మీ సందేశం విజయవంతంగా పంపబడింది! (డెమో)');
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrors({});
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-5">
        <Link to="/" className="hover:text-red-700 inline-flex items-center gap-1">
          <Home className="w-3.5 h-3.5" />
          <span>హోమ్</span>
        </Link>
        <span>/</span>
        <span className="font-semibold text-slate-900">సంప్రదించండి (Contact Us)</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-5 bg-slate-900 text-white rounded-lg p-6 flex flex-col justify-between">
          <div>
            <h1 className="text-2xl font-extrabold mb-2">సంప్రదించండి</h1>
            <p className="text-sm text-slate-300 mb-6">
              వార్తల సమాచారం, ప్రకటనలు లేదా అభిప్రాయాల కోసం మా సంపాదక బృందాన్ని సంప్రదించండి.
            </p>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-red-400 shrink-0" />
                <span>{settings.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-red-400 shrink-0" />
                <span>{settings.email}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-800 text-xs text-slate-400">
            గమనిక: ఇది ఫ్రంట్‌ఎండ్ డెమో ఫారమ్ మాత్రమే.
          </div>
        </div>

        <div className="md:col-span-7 bg-white border border-slate-200 rounded-lg p-6 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-4">
            సందేశం పంపండి
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                మీ పేరు *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="పూర్తి పేరు"
                className="w-full px-3.5 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-red-700"
              />
              {errors.name && (
                <p className="text-xs text-red-600 mt-1">{errors.name}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  ఈమెయిల్ *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-red-700"
                />
                {errors.email && (
                  <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  ఫోన్ నంబర్ *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-red-700"
                />
                {errors.phone && (
                  <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                సందేశం *
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="మీ సందేశాన్ని ఇక్కడ రాయండి..."
                className="w-full px-3.5 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-red-700"
              />
              {errors.message && (
                <p className="text-xs text-red-600 mt-1">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white px-6 py-2.5 rounded-md text-sm font-bold transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>సందేశం పంపండి</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
