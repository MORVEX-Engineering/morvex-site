import { createContext, useContext, type ReactNode } from 'react';
import { ui, type UI } from './ui';

export type Lang = 'en' | 'ar';
export const LANGS: Lang[] = ['en', 'ar'];
export type L = { en: string; ar: string };
export type LList = { en: string[]; ar: string[] };

export function isLang(v: string | undefined): v is Lang {
  return v === 'en' || v === 'ar';
}

const LangContext = createContext<Lang>('en');

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export interface LangTools {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  t: UI;
  /** pick the current language from a bilingual value */
  tr: (v: L) => string;
  trl: (v: LList) => string[];
  /** prefix a path with the current language: p('/projects') -> '/en/projects' */
  p: (path?: string) => string;
  other: Lang;
}

export function useLang(): LangTools {
  const lang = useContext(LangContext);
  return {
    lang,
    dir: lang === 'ar' ? 'rtl' : 'ltr',
    t: ui[lang],
    tr: (v) => v[lang],
    trl: (v) => v[lang],
    p: (path = '') => `/${lang}${path === '/' ? '' : path}`,
    other: lang === 'ar' ? 'en' : 'ar',
  };
}

/** Swap the language segment of a pathname. */
export function switchLangPath(pathname: string, to: Lang): string {
  const parts = pathname.split('/');
  if (isLang(parts[1])) parts[1] = to;
  else return `/${to}`;
  return parts.join('/') || `/${to}`;
}
