import { useState } from 'react';

interface NewsImageProps {
  src: string;
  alt: string;
  className?: string;
}

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
      <rect width="800" height="450" fill="#f1f5f9"/>
      <rect x="0" y="0" width="800" height="8" fill="#b91c1c"/>
      <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#64748b" font-family="sans-serif" font-size="24" font-weight="bold">తెలుగు వెలుగు న్యూస్</text>
      <text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="14">Telugu Velugu Digital News</text>
    </svg>`
  );

export function NewsImage({ src, alt, className = '' }: NewsImageProps) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_SVG);

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      onError={() => {
        if (imgSrc !== FALLBACK_SVG) {
          setImgSrc(FALLBACK_SVG);
        }
      }}
      className={className}
    />
  );
}
