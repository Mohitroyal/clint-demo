import { useNewsStore } from '../../store/newsStore';
import { NewsImage } from '../NewsImage';

interface AdvertisementProps {
  variant: 'header' | 'banner' | 'sidebar' | 'inline';
  className?: string;
}

export function Advertisement({ variant, className = '' }: AdvertisementProps) {
  const advertisements = useNewsStore((s) => s.advertisements);
  const activeAd = advertisements.find(
    (ad) => ad.active && ad.placement === variant
  );

  if (activeAd) {
    if (variant === 'header') {
      return (
        <a
          href={activeAd.destinationUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={activeAd.title}
          className={`hidden lg:block w-[360px] xl:w-[460px] h-[72px] rounded overflow-hidden border border-slate-200 relative group ${className}`}
        >
          <NewsImage
            src={activeAd.imageUrl}
            alt={activeAd.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
          />
          <span className="absolute top-1 right-1 text-[9px] uppercase bg-slate-900/75 text-white px-1.5 py-0.5 rounded">
            Ad
          </span>
        </a>
      );
    }

    if (variant === 'sidebar') {
      return (
        <a
          href={activeAd.destinationUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={activeAd.title}
          className={`block rounded-md overflow-hidden border border-slate-200 relative group ${className}`}
        >
          <NewsImage
            src={activeAd.imageUrl}
            alt={activeAd.title}
            className="w-full min-h-[220px] max-h-[280px] object-cover group-hover:scale-105 transition-transform"
          />
          <div className="bg-slate-900/80 text-white px-3 py-2 text-xs font-semibold flex items-center justify-between">
            <span className="truncate">{activeAd.title}</span>
            <span className="text-[10px] uppercase text-amber-300 shrink-0 ml-2">
              Sponsored
            </span>
          </div>
        </a>
      );
    }

    return (
      <a
        href={activeAd.destinationUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={activeAd.title}
        className={`block my-6 rounded-md overflow-hidden border border-slate-200 relative group ${className}`}
      >
        <NewsImage
          src={activeAd.imageUrl}
          alt={activeAd.title}
          className="w-full h-28 sm:h-36 object-cover group-hover:scale-[1.02] transition-transform"
        />
        <div className="absolute bottom-2 left-3 bg-slate-900/80 text-white text-xs font-semibold px-2.5 py-1 rounded">
          {activeAd.title}
        </div>
        <span className="absolute top-2 right-2 bg-slate-900/75 text-white text-[10px] uppercase px-2 py-0.5 rounded">
          Sponsored
        </span>
      </a>
    );
  }

  if (variant === 'header') {
    return (
      <div
        className={`hidden lg:flex items-center justify-between bg-slate-100 border border-dashed border-slate-300 rounded px-4 py-2.5 w-[360px] xl:w-[460px] h-[72px] ${className}`}
        aria-label="Header Advertisement Placeholder"
      >
        <div>
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">
            ADVERTISEMENT • ప్రకటన స్థలం
          </span>
          <p className="text-sm font-semibold text-slate-700">
            మీ వ్యాపార ప్రకటనల కోసం సంప్రదించండి (728×90 బ్యానర్)
          </p>
        </div>
        <span className="text-xs font-medium bg-slate-200 text-slate-600 px-2.5 py-1 rounded">
          Demo Ad
        </span>
      </div>
    );
  }

  if (variant === 'sidebar') {
    return (
      <div
        className={`bg-slate-100 border border-dashed border-slate-300 rounded-md p-5 text-center flex flex-col items-center justify-center min-h-[250px] ${className}`}
        aria-label="Sidebar Advertisement Placeholder"
      >
        <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold mb-2">
          ADVERTISEMENT • ప్రకటన
        </span>
        <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-sm mb-3">
          AD
        </div>
        <p className="text-sm font-bold text-slate-700 mb-1">
          సైడ్‌బార్ ప్రకటన స్థలం (300×250)
        </p>
        <p className="text-xs text-slate-500 max-w-[220px]">
          మీ బ్రాండ్ మరియు ఉత్పత్తులను లక్షలాది మంది తెలుగు పాఠకులకు చేరువ చేయండి.
        </p>
      </div>
    );
  }

  if (variant === 'inline') {
    return (
      <div
        className={`bg-slate-50 border border-dashed border-slate-300 rounded-md px-5 py-4 my-6 flex flex-col sm:flex-row items-center justify-between gap-3 ${className}`}
        aria-label="Inline Advertisement Placeholder"
      >
        <div className="text-center sm:text-left">
          <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold block">
            SPONSORED • ప్రకటన స్థలం
          </span>
          <p className="text-sm font-semibold text-slate-700">
            వార్తల మధ్య ప్రకటన స్థలం — మీ సంస్థ ప్రకటనల కోసం ఇక్కడ ప్రదర్శించబడుతుంది
          </p>
        </div>
        <span className="text-xs font-semibold text-slate-600 bg-slate-200 px-3 py-1.5 rounded shrink-0">
          Demo Banner
        </span>
      </div>
    );
  }

  return (
    <div
      className={`bg-slate-100 border border-dashed border-slate-300 rounded-md px-6 py-5 my-6 flex flex-col md:flex-row items-center justify-between gap-4 ${className}`}
      aria-label="Homepage Banner Advertisement Placeholder"
    >
      <div className="text-center md:text-left">
        <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold block mb-1">
          ADVERTISEMENT • హోమ్‌పేజీ బ్యానర్ ప్రకటన
        </span>
        <p className="text-base font-bold text-slate-800">
          డిజిటల్ ప్రకటనల కోసం ప్రధాన బ్యానర్ స్థలం (970×90 / Responsive)
        </p>
        <p className="text-xs text-slate-500 mt-0.5">
          తెలుగు రాష్ట్రాల్లోని పాఠకులకు తక్షణమే చేరే నమ్మకమైన డిజిటల్ వేదిక
        </p>
      </div>
      <span className="text-xs font-semibold bg-slate-200 text-slate-700 px-4 py-2 rounded shrink-0">
        ప్రకటన స్థలం (Demo)
      </span>
    </div>
  );
}
