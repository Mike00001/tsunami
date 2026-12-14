export type Locale = 'fr' | 'en';

export function withBase(path: string): string {
  const rawBase = import.meta.env.BASE_URL || '/';
  const base = rawBase === '/' ? '' : rawBase.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

export function localePath(route: string, lang: Locale): string {
  const [pathname, hash] = route.split('#');
  const norm = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const localized = lang === 'en' ? (norm === '/' ? '/en/' : `/en${norm}`) : norm;
  return withBase(localized) + (hash ? `#${hash}` : '');
}
