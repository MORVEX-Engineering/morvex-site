import { useEffect } from 'react';
import { Navigate, Outlet, useLocation, useParams } from 'react-router-dom';
import { isLang, LangProvider, useLang } from '../i18n';
import { whatsappUrl } from '../config/site';
import { buildMeta } from '../seo';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { WhatsAppIcon } from './Icons';
import { ScrollChrome } from './fx/Fx';

function Chrome() {
  const { lang, dir, t } = useLang();
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  // scroll handling on navigation
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  // keep <head> in sync on client-side navigation
  useEffect(() => {
    const m = buildMeta(pathname);
    document.title = m.title;
    const set = (sel: string, attr: string, val: string) => {
      const el = document.head.querySelector(sel);
      if (el) el.setAttribute(attr, val);
    };
    set('meta[name="description"]', 'content', m.description);
    set('meta[property="og:title"]', 'content', m.title);
    set('meta[property="og:description"]', 'content', m.description);
    set('meta[property="og:url"]', 'content', m.canonical);
    set('meta[property="og:image"]', 'content', m.image);
    set('link[rel="canonical"]', 'href', m.canonical);
  }, [pathname]);

  const wa = whatsappUrl(t.common.waHello);
  return (
    <>
      <a href="#main" className="skip-link">
        {t.nav.skip}
      </a>
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <ScrollChrome />
      {wa && (
        <a href={wa} className="wa-fab" target="_blank" rel="noopener" aria-label={t.common.whatsapp}>
          <WhatsAppIcon />
        </a>
      )}
    </>
  );
}

export function LangLayout() {
  const { lang } = useParams();
  if (!isLang(lang)) return <Navigate to="/en" replace />;
  return (
    <LangProvider lang={lang}>
      <Chrome />
    </LangProvider>
  );
}
