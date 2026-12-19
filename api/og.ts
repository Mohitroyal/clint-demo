import { INITIAL_ARTICLES } from '../src/data/news';

interface VercelRequest {
  query?: Record<string, string | string[] | undefined>;
  headers?: Record<string, string | string[] | undefined>;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  setHeader: (name: string, value: string) => void;
  send: (body: string) => void;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default function handler(req: VercelRequest, res: VercelResponse) {
  const rawSlug = req.query?.slug;
  const slug = Array.isArray(rawSlug) ? rawSlug[0] : rawSlug ?? '';

  const hostHeader = req.headers?.['x-forwarded-host'] || req.headers?.host || '';
  const host = Array.isArray(hostHeader) ? hostHeader[0] : hostHeader;
  const protoHeader = req.headers?.['x-forwarded-proto'] || 'https';
  const proto = Array.isArray(protoHeader) ? protoHeader[0] : protoHeader;
  const origin = host ? `${proto}://${host}` : '';

  const article = INITIAL_ARTICLES.find((a) => a.slug === slug);

  const title = article?.title || 'సూర్య వాస్తవం | Surya Vastavam - Truth of News';
  const description =
    article?.shortDescription ||
    'ఆంధ్రప్రదేశ్, తెలంగాణ, జాతీయ మరియు అంతర్జాతీయ తాజా తెలుగు వార్తలు.';
  const image = article?.imageUrl || `${origin}/logo.png`;
  const pageUrl = `${origin}/news/${encodeURIComponent(slug)}`;

  const html = `<!doctype html>
<html lang="te">
  <head>
    <meta charset="UTF-8" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="సూర్య వాస్తవం (Surya Vastavam)" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:image" content="${escapeHtml(image)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:url" content="${escapeHtml(pageUrl)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${escapeHtml(image)}" />
    <meta http-equiv="refresh" content="0;url=${escapeHtml(pageUrl)}" />
  </head>
  <body>
    <p><a href="${escapeHtml(pageUrl)}">${escapeHtml(title)}</a></p>
  </body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  res.status(200).send(html);
}
