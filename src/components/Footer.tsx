import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useLang } from '../i18n';
import { site, whatsappUrl } from '../config/site';
import { services } from '../data/services';
import { FacebookIcon, GitHubIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon, YouTubeIcon } from './Icons';

export function Footer() {
  const { t, p, tr } = useLang();
  const wa = whatsappUrl(t.common.waHello);
  const socials = [
    { url: site.social.linkedin, label: 'LinkedIn', Icon: LinkedInIcon },
    { url: site.social.facebook, label: 'Facebook', Icon: FacebookIcon },
    { url: site.social.instagram, label: 'Instagram', Icon: InstagramIcon },
    { url: site.social.github, label: 'GitHub', Icon: GitHubIcon },
    { url: site.social.youtube, label: 'YouTube', Icon: YouTubeIcon },
  ].filter((s) => s.url);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__about">
            <Link to={p('/')} className="brand" aria-label="MORVEX">
              <img src="/images/brand/morvex-mark-sm.webp" alt="" width={52} height={29} loading="lazy" />
              <span className="brand__name">
                MOR<b>VEX</b>
              </span>
            </Link>
            <p>{t.footer.about}</p>
            {socials.length > 0 && (
              <div className="socials">
                {socials.map(({ url, label, Icon }) => (
                  <a key={label} href={url} target="_blank" rel="noopener" aria-label={label}>
                    <Icon />
                  </a>
                ))}
              </div>
            )}
          </div>
          <div>
            <h4>{t.footer.company}</h4>
            <ul>
              <li><Link to={p('/projects')}>{t.nav.projects}</Link></li>
              <li><Link to={p('/team')}>{t.nav.team}</Link></li>
              <li><Link to={p('/about')}>{t.nav.about}</Link></li>
              <li><Link to={p('/contact')}>{t.nav.contact}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{t.footer.services}</h4>
            <ul>
              {services.map((s) => (
                <li key={s.id}>
                  <Link to={`${p('/services')}#${s.id}`}>{tr(s.short)}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{t.footer.contact}</h4>
            <ul>
              <li>
                <a href={`mailto:${site.email}`} style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                  <Mail size={15} /> {site.email}
                </a>
              </li>
              {wa && (
                <li>
                  <a href={wa} target="_blank" rel="noopener" style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                    <WhatsAppIcon width={15} height={15} /> {t.common.whatsappShort}
                  </a>
                </li>
              )}
              {site.phoneDisplay && (
                <li>
                  <a href={`tel:${site.phoneDisplay.replace(/\s/g, '')}`} style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }} dir="ltr">
                    <Phone size={15} /> {site.phoneDisplay}
                  </a>
                </li>
              )}
              <li style={{ display: 'flex', gap: 8, color: 'var(--text-2)', fontSize: 14.5 }}>
                <MapPin size={15} style={{ flex: 'none', marginTop: 5 }} /> {tr(site.location)}
              </li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} MORVEX. {t.footer.rights}
          </span>
          <span>{t.footer.made}</span>
        </div>
      </div>
    </footer>
  );
}
