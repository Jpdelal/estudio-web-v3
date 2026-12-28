export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base.slice(0, -1) : base;
  if (!path || path === '/') {
    return cleanBase ? `${cleanBase}/` : '/';
  }
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  // Astro serves these pages as directories. Leave files, anchors and API paths alone.
  const page = /^\/(?:blog(?:\/[^/.?#]+)?|privacidad|gracias)$/.test(cleanPath);
  return `${cleanBase}${cleanPath}${page ? '/' : ''}`;
}
