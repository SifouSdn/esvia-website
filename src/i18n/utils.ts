import { ui, defaultLang, type Lang } from './ui';

/** Detect the active language from the URL pathname (e.g. /en/... -> 'en'). */
export function getLangFromUrl(url: URL): Lang {
  const [, seg] = url.pathname.split('/');
  if (seg === 'en') return 'en';
  return defaultLang;
}

/** Returns a translate function `t('key')` bound to the given language. */
export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)['tr']): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Build a localized path. Default language (tr) has no prefix; en is prefixed. */
export function localizedPath(lang: Lang, path = ''): string {
  const clean = path.replace(/^\//, '');
  if (lang === 'en') return `/en/${clean}`.replace(/\/$/, '') || '/en';
  return `/${clean}`.replace(/\/$/, '') || '/';
}

/** Given the current URL, return the path for the *other* language. */
export function alternateLangPath(url: URL, target: Lang): string {
  let path = url.pathname;
  // strip a leading /en
  path = path.replace(/^\/en(\/|$)/, '/');
  if (target === 'en') {
    return path === '/' ? '/en' : `/en${path}`.replace(/\/$/, '');
  }
  return path === '' ? '/' : path;
}
