export function normalizeCanonicalPath(path: string): string {
  if (!path || path === '/') return '/';
  const cleaned = path.split('#')[0].split('?')[0].trim();
  const withLeading = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  // Preserve file extensions (e.g. .xml, .txt, .json) without trailing slash
  if (/\.[a-z0-9]{2,5}$/i.test(withLeading)) return withLeading;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

function trimAtWord(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen).replace(/[\s,;:\-\u2013\u2014]+$/u, '');
  const lastSpace = sliced.lastIndexOf(' ');
  const cut = lastSpace > Math.floor(maxLen * 0.6) ? sliced.slice(0, lastSpace) : sliced;
  return cut.replace(/[\s,;:\-\u2013\u2014]+$/u, '');
}

export function formatSeoTitle(rawTitle: string, brand = 'Management Gourmet', maxLen = 60): string {
  const clean = rawTitle.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;

  // If title already ends with `| Management Gourmet`, try shortening suffix to `| MG`
  const fullSuffix = ` | ${brand}`;
  if (clean.endsWith(fullSuffix)) {
    const base = clean.slice(0, -fullSuffix.length).trim();
    if (`${base} | MG`.length <= maxLen) return `${base} | MG`;
    return `${trimAtWord(base, maxLen - 5)} | MG`;
  }

  return trimAtWord(clean, maxLen);
}

export function formatMetaDescription(rawDesc: string, maxLen = 155): string {
  const clean = rawDesc.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const trimmed = trimAtWord(clean, maxLen - 1);
  return trimmed.endsWith('.') ? trimmed : `${trimmed}.`;
}
