import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Code, Cpu, Languages, Menu, X } from 'lucide-react';
import { switchLangPath, useLang } from '../i18n';
import { whatsappUrl } from '../config/site';
import { services } from '../data/services';
import { groups, projectsIn } from '../data/projects';
import type { Group } from '../data/types';
import { ServiceIcon } from './ServiceIcon';
import { WhatsAppIcon } from './Icons';

export function Navbar() {
  const { t, p, tr, other } = useLang();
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
  const projectGroups: { g: Group; Icon: typeof Cpu }[] = [
    { g: 'engineering', Icon: Cpu },
    { g: 'software', Icon: Code },
  ];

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
          {links.map((l) =>
            l.to === p('/services') ? (
              <div key={l.to} className="nav__drop">
                <NavLink to={l.to} className={({ isActive }) => (isActive ? 'active' : undefined)} aria-haspopup="true">
                  {l.label}
                  <ChevronDown className="nav__chev" />
                </NavLink>
                <div className="nav__menu">
                  {services.map((s) => (
                    <NavLink key={s.id} to={p(`/services/${s.id}`)} className={({ isActive }) => `nav__item${isActive ? ' active' : ''}`}>
                      <ServiceIcon icon={s.icon} />
                      <span>
                        <b>{tr(s.short)}</b>
                        <small>{tr(s.summary)}</small>
                      </span>
                    </NavLink>
                  ))}
                </div>
              </div>
            ) : l.to === p('/projects') ? (
              <div key={l.to} className="nav__drop">
                <NavLink to={l.to} className={({ isActive }) => (isActive ? 'active' : undefined)} aria-haspopup="true">
                  {l.label}
                  <ChevronDown className="nav__chev" />
                </NavLink>
                <div className="nav__menu nav__menu--narrow">
                  {projectGroups.map(({ g, Icon }) => (
                    <Link key={g} to={`${p('/projects')}#${g}`} className="nav__item">
                      <span className="icon-box">
                        <Icon />
                      </span>
                      <span>
                        <b>
                          {tr(groups[g].title)} · {projectsIn(g).length}
                        </b>
                        <small>{tr(groups[g].lead)}</small>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? 'active' : undefined)}>
                {l.label}
              </NavLink>
            ),
          )}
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
          <div key={l.to}>
            <NavLink to={l.to} className={({ isActive }) => `m-link${isActive ? ' active' : ''}`} tabIndex={open ? 0 : -1}>
              {l.label}
            </NavLink>
            {l.to === p('/projects') && (
              <div className="m-sub">
                {projectGroups.map(({ g }) => (
                  <Link key={g} to={`${p('/projects')}#${g}`} tabIndex={open ? 0 : -1}>
                    {tr(groups[g].title)}
                  </Link>
                ))}
              </div>
            )}
            {l.to === p('/services') && (
              <div className="m-sub">
                {services.map((s) => (
                  <NavLink key={s.id} to={p(`/services/${s.id}`)} className={({ isActive }) => (isActive ? 'active' : undefined)} tabIndex={open ? 0 : -1}>
                    {tr(s.short)}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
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
