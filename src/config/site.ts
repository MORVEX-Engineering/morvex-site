/**
 * MORVEX — single place for company contact details.
 * Edit these values and rebuild; every page, button and the structured data use them.
 */
interface Bi {
  en: string;
  ar: string;
}
export interface SiteConfig {
  name: string;
  tagline: Bi;
  url: string;
  email: string;
  whatsapp: string;
  phoneDisplay: string;
  location: Bi;
  formEndpoint: string;
  social: { linkedin: string; facebook: string; instagram: string; github: string; youtube: string };
}

export const site: SiteConfig = {
  name: 'MORVEX',
  tagline: { en: 'Engineering the Future', ar: 'نهندس المستقبل' },
  /** Public URL of the site, no trailing slash (used for canonical links, sitemap and social previews). */
  url: 'https://morvex.morvexengineering.workers.dev',
  email: 'morvexengineering@gmail.com',
  /**
   * WhatsApp number in international format, digits only, e.g. '2010XXXXXXXX'.
   * Leave empty to hide every WhatsApp button.
   */
  whatsapp: '201152371851',
  /** Phone as it should be shown on the site, e.g. '+20 10 XXXX XXXX'. Leave empty to hide. */
  phoneDisplay: '+20 115 237 1851',
  location: { en: 'Egypt — serving clients in the MENA region and Europe', ar: 'مصر — نخدم عملاء في الشرق الأوسط وأوروبا' },
  /**
   * Optional form backend (e.g. a Formspree / Web3Forms / your own API endpoint that accepts JSON POST).
   * When empty, the contact form opens the visitor's email app (and WhatsApp, if set) with the brief pre-filled.
   */
  formEndpoint: '',
  social: {
    linkedin: '',
    facebook: '',
    instagram: '',
    github: 'https://github.com/MORVEX-Engineering',
    youtube: '',
  },
};

export function whatsappUrl(text?: string): string | null {
  if (!site.whatsapp) return null;
  const q = text ? `?text=${encodeURIComponent(text)}` : '';
  return `https://wa.me/${site.whatsapp}${q}`;
}

export function mailtoUrl(subject?: string, body?: string): string {
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${site.email}${params.length ? `?${params.join('&')}` : ''}`;
}
