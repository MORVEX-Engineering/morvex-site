import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Languages, Menu, X } from 'lucide-react';
import { switchLangPath, useLang } from '../i18n';
import { whatsappUrl } from '../config/site';
import { WhatsAppIcon } from './Icons';

export function Navbar() {
  const { t, p, other } = useLang();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const links = [
    { to: p('/services'), label: t.nav.services },
    { to: p('/projects'), label: t.nav.projects },
    { to: p('/team'), label: t.nav.team },
    { to: p('/about'), label: t.nav.about },
    { to: p('/contact'), label: t.nav.contact },
  ];
  const wa = whatsappUrl(t.common.waHello);

  return (
    <>
    <header className={`nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="container nav__inner">
        <Link to={p('/')} className="brand" aria-label="MORVEX — home">
          <img src="/images/brand/morvex-mark-sm.webp" alt="" width={52} height={29} />
          <span className="brand__name">
            MOR<b>VEX</b>
          </span>
        </Link>
        <nav className="nav__links" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? 'active' : undefined)}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="nav__actions">
          <Link to={switchLangPath(pathname, other)} className="lang-btn" aria-label={t.nav.switchLabel} hrefLang={other} lang={other}>
            <Languages />
            {t.nav.switchTo}
          </Link>
          <Link to={p('/contact')} className="btn btn--primary btn--sm">
            {t.nav.start}
            <ArrowUpRight className="flip" />
          </Link>
          <button className="menu-btn" aria-label={open ? t.nav.close : t.nav.menu} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
      <div className={`nav__mobile${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <NavLink to={p('/')} end className={({ isActive }) => `m-link${isActive ? ' active' : ''}`} tabIndex={open ? 0 : -1}>
          {t.nav.home}
        </NavLink>
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} className={({ isActive }) => `m-link${isActive ? ' active' : ''}`} tabIndex={open ? 0 : -1}>
            {l.label}
          </NavLink>
        ))}
        <div className="btn-row">
          <Link to={p('/contact')} className="btn btn--primary" tabIndex={open ? 0 : -1}>
            {t.nav.start}
          </Link>
          {wa && (
            <a href={wa} className="btn btn--wa" target="_blank" rel="noopener" tabIndex={open ? 0 : -1}>
              <WhatsAppIcon />
              {t.common.whatsappShort}
            </a>
          )}
        </div>
      </div>
    </>
  );
}
