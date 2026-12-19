import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Calendar,
  User,
  Home,
  Share2,
  MessageCircle,
  Link as LinkIcon,
  Image as ImageIcon,
} from 'lucide-react';
import { FacebookIcon } from '../../components/SocialIcons';
import toast from 'react-hot-toast';
import { useNewsStore } from '../../store/newsStore';
import { formatTeluguDateTime } from '../../utils/date';
import { Sidebar } from '../../components/Sidebar/Sidebar';
import { NewsCard } from '../../components/NewsCard/NewsCard';
import { Advertisement } from '../../components/Advertisement/Advertisement';
import { NewsImage } from '../../components/NewsImage';

export function Article() {
  const { slug } = useParams<{ slug: string }>();
  const articles = useNewsStore((s) => s.articles);
  const categories = useNewsStore((s) => s.categories);
  const [sharingPhoto, setSharingPhoto] = useState(false);

  const article = articles.find(
    (a) => a.slug === slug && a.status === 'published'
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  useEffect(() => {
    if (!article) return;
    document.title = `${article.title} | సూర్య వాస్తవం`;

    const setMeta = (attr: 'property' | 'name', key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('property', 'og:type', 'article');
    setMeta('property', 'og:title', article.title);
    setMeta('property', 'og:description', article.shortDescription);
    setMeta('property', 'og:image', article.imageUrl);
    setMeta('property', 'og:url', window.location.href);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', article.title);
    setMeta('name', 'twitter:description', article.shortDescription);
    setMeta('name', 'twitter:image', article.imageUrl);
  }, [article]);

  if (!article) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900 mb-3">
          వార్త కనుగొనబడలేదు
        </h1>
        <p className="text-slate-600 mb-6">
          మీరు కోరిన కథనం తొలగించబడి ఉండవచ్చు లేదా అందుబాటులో లేదు.
        </p>
        <Link
          to="/"
          className="inline-block bg-red-700 text-white px-5 py-2.5 rounded-md font-semibold hover:bg-red-800"
        >
          హోమ్‌పేజీకి వెళ్ళండి
        </Link>
      </div>
    );
  }

  const category = categories.find((c) => c.slug === article.categorySlug);

  const relatedNews = articles
    .filter(
      (a) =>
        a.status === 'published' &&
        a.id !== article.id &&
        a.categorySlug === article.categorySlug
    )
    .slice(0, 3);

  const fallbackRelated =
    relatedNews.length > 0
      ? relatedNews
      : articles
          .filter((a) => a.status === 'published' && a.id !== article.id)
          .slice(0, 3);

  const shareUrl = window.location.href;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success('వార్త లింక్ కాపీ చేయబడింది!');
    } catch {
      toast.success('లింక్ షేర్ చేయడానికి సిద్ధంగా ఉంది');
    }
  };

  const handleSocialShare = (platform: 'whatsapp' | 'facebook' | 'twitter') => {
    const encodedUrl = encodeURIComponent(shareUrl);
    const encodedTitle = encodeURIComponent(article.title);
    const whatsappText = encodeURIComponent(
      `*${article.title}*\n\n${article.shortDescription}\n\nపూర్తి వార్త చదవండి:\n${shareUrl}`
    );
    const urls = {
      whatsapp: `https://wa.me/?text=${whatsappText}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    };
    window.open(urls[platform], '_blank', 'noopener,noreferrer');
    toast.success('షేర్ విండో తెరవబడింది');
  };

  const handleShareWithPhoto = async () => {
    if (!navigator.share) {
      handleSocialShare('whatsapp');
      return;
    }

    setSharingPhoto(true);
    try {
      const shareData: ShareData = {
        title: article.title,
        text: `${article.title}\n\n${article.shortDescription}`,
        url: shareUrl,
      };

      try {
        const resp = await fetch(article.imageUrl);
        if (resp.ok) {
          const blob = await resp.blob();
          const ext = blob.type.includes('png') ? 'png' : 'jpg';
          const file = new File([blob], `${article.slug}.${ext}`, {
            type: blob.type || 'image/jpeg',
          });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            shareData.files = [file];
          }
        }
      } catch {
        // Fallback to sharing title + text + url if image fetch is blocked by CORS
      }

      await navigator.share(shareData);
      toast.success('వార్త మరియు ఫోటో షేర్ చేయబడ్డాయి!');
    } catch (err) {
      if ((err as Error)?.name !== 'AbortError') {
        handleSocialShare('whatsapp');
      }
    } finally {
      setSharingPhoto(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6">
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 mb-5"
      >
        <Link to="/" className="hover:text-red-700 inline-flex items-center gap-1">
          <Home className="w-3.5 h-3.5" />
          <span>హోమ్</span>
        </Link>
        <span>/</span>
        {category && (
          <>
            <Link
              to={`/category/${category.slug}`}
              className="hover:text-red-700 font-medium"
            >
              {category.nameTe}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="text-slate-800 font-medium line-clamp-1">
          {article.title}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Article Column */}
        <article className="lg:col-span-8">
          <header className="mb-6">
            {category && (
              <Link
                to={`/category/${category.slug}`}
                className="inline-block bg-red-700 text-white text-xs font-bold px-3 py-1 rounded mb-3 hover:bg-red-800"
              >
                {category.nameTe}
              </Link>
            )}

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight mb-3">
              {article.title}
            </h1>

            {article.subheading && (
              <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed mb-4">
                {article.subheading}
              </p>
            )}

            {/* Meta & Share Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-slate-200 text-xs sm:text-sm text-slate-600">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                  <User className="w-4 h-4 text-red-700" />
                  <span>{article.author}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-red-700" />
                  <span>{formatTeluguDateTime(article.publishedAt)}</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 mr-1">
                  <Share2 className="w-3.5 h-3.5" />
                  <span>షేర్:</span>
                </span>
                <button
                  type="button"
                  disabled={sharingPhoto}
                  onClick={handleShareWithPhoto}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-red-700 hover:bg-red-800 text-white text-xs font-bold transition-colors disabled:opacity-60"
                  aria-label="Share with photo"
                  title="ఫోటోతో షేర్ చేయండి"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">ఫోటోతో షేర్</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSocialShare('whatsapp')}
                  className="p-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
                  aria-label="Share on WhatsApp"
                  title="WhatsApp"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSocialShare('facebook')}
                  className="p-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                  aria-label="Share on Facebook"
                  title="Facebook"
                >
                  <FacebookIcon className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="p-2 rounded-full bg-slate-700 hover:bg-slate-800 text-white transition-colors"
                  aria-label="Copy article link"
                  title="లింక్ కాపీ చేయండి"
                >
                  <LinkIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </header>

          {/* Main Featured Image */}
          <figure className="mb-6">
            <div className="aspect-video rounded-md overflow-hidden bg-slate-100 border border-slate-200">
              <NewsImage
                src={article.imageUrl}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="text-xs text-slate-500 mt-2 italic">
              {article.title} — ప్రతీకాత్మక చిత్రం
            </figcaption>
          </figure>

          {/* Article Body */}
          <div className="space-y-4 text-base sm:text-[17px] text-slate-800 leading-8">
            <p className="font-semibold text-slate-900 bg-slate-50 border-l-4 border-red-700 p-4 rounded-r">
              {article.shortDescription}
            </p>
            {article.content.split('\n\n').map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <Advertisement variant="inline" />

          {/* Related News Section */}
          <section className="mt-10 pt-6 border-t-2 border-slate-200">
            <h2 className="text-xl font-extrabold text-slate-900 mb-5 flex items-center gap-2">
              <span className="w-2 h-6 bg-red-700 inline-block rounded-xs" />
              <span>సంబంధిత వార్తలు (Related News)</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {fallbackRelated.map((rel) => (
                <NewsCard key={rel.id} article={rel} showDescription={false} />
              ))}
            </div>
          </section>
        </article>

        {/* Trending Sidebar */}
        <div className="lg:col-span-4">
          <Sidebar />
        </div>
      </div>
    </div>
  );
}
