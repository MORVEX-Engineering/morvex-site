import { site } from './config/site';
import { isLang, type Lang } from './i18n';
import { getProject, projects } from './data/projects';
import { getService, services } from './data/services';

export interface Meta {
  lang: Lang;
  title: string;
  description: string;
  canonical: string;
  image: string;
  alternates: Record<Lang, string>;
  jsonLd: object[];
}

const pages: Record<string, Record<Lang, { title: string; description: string }>> = {
  '': {
    en: {
      title: 'MORVEX — Engineering the Future | Robotics, Embedded Systems, AI & Software Engineering',
      description: 'MORVEX is an Egyptian engineering company for robotics & automation, embedded systems, AI & computer vision, software development and electronics — from idea to working product.',
    },
    ar: {
      title: 'MORVEX — نهندس المستقبل | الروبوتات والأنظمة المدمجة والذكاء الاصطناعي والبرمجيات',
      description: 'MORVEX شركة هندسية مصرية في الروبوتات والأتمتة والأنظمة المدمجة والذكاء الاصطناعي والرؤية الحاسوبية وتطوير البرمجيات والإلكترونيات — من الفكرة إلى منتج يعمل.',
    },
  },
  services: {
    en: { title: 'Engineering Services — Robotics, Embedded Systems, AI, Software & Electronics | MORVEX', description: 'Robotics & automation, embedded systems & IoT, AI & computer vision, software development, and electronics & engineering solutions — delivered with complete engineering files.' },
    ar: { title: 'الخدمات الهندسية — الروبوتات والأنظمة المدمجة والذكاء الاصطناعي والبرمجيات والإلكترونيات | MORVEX', description: 'الروبوتات والأتمتة، الأنظمة المدمجة وإنترنت الأشياء، الذكاء الاصطناعي والرؤية الحاسوبية، تطوير البرمجيات، والإلكترونيات والحلول الهندسية — مع تسليم ملفات هندسية كاملة.' },
  },
  projects: {
    en: { title: 'Projects & Portfolio — Engineering & Software Solutions | MORVEX', description: 'Engineering solutions (paging system, smart BMS, adaptive headlamp, hotel robot, CNC soldering machine) and software solutions (AI product classifier, e-commerce stores, Stripe payments, restaurant POS) built by MORVEX.' },
    ar: { title: 'المشاريع وسابقة الأعمال — حلول هندسية وبرمجية | MORVEX', description: 'حلول هندسية (نظام بيجر للمطاعم، نظام إدارة بطاريات ذكي، كشاف سيارة متكيف، روبوت فندقي، ماكينة لحام CNC) وحلول برمجية (تصنيف منتجات بالذكاء الاصطناعي، متاجر إلكترونية، دفع Stripe، نظام كاشير للمطاعم) من MORVEX.' },
  },
  team: {
    en: { title: 'Our Team — Embedded, Hardware, Software & Robotics Engineers | MORVEX', description: 'Meet the MORVEX engineers: embedded systems & PCB, industrial automation, robotics & ROS, full-stack, frontend, mobile and biomedical engineering.' },
    ar: { title: 'فريقنا — مهندسو أنظمة مدمجة وهاردوير وبرمجيات وروبوتات | MORVEX', description: 'تعرّف على مهندسي MORVEX: الأنظمة المدمجة وPCB، الأتمتة الصناعية، الروبوتات وROS، تطوير الويب والموبايل، والهندسة الطبية الحيوية.' },
  },
  about: {
    en: { title: 'About MORVEX — Multidisciplinary Engineering Company', description: 'MORVEX is an Egyptian engineering & technology company that puts electronics, firmware, mechanics, software and AI in one accountable team.' },
    ar: { title: 'عن MORVEX — شركة هندسية متعددة التخصصات', description: 'MORVEX شركة هندسة وتكنولوجيا مصرية تجمع الإلكترونيات والبرمجيات المدمجة والميكانيكا والسوفت وير والذكاء الاصطناعي في فريق واحد مسؤول.' },
  },
  contact: {
    en: { title: 'Contact MORVEX — Start Your Engineering Project', description: 'Tell us about your product idea, prototype or technical problem. We reply within one working day. Free first consultation.' },
    ar: { title: 'تواصل مع MORVEX — ابدأ مشروعك الهندسي', description: 'أخبرنا عن فكرة منتجك أو نموذجك الأولي أو مشكلتك التقنية. نرد خلال يوم عمل واحد. استشارة أولى مجانية.' },
  },
};

const notFound = {
  en: { title: 'Page not found | MORVEX', description: 'The page you are looking for does not exist.' },
  ar: { title: 'الصفحة غير موجودة | MORVEX', description: 'الصفحة التي تبحث عنها غير موجودة.' },
};

const abs = (path: string) => `${site.url}${path}`;

const crumbsLd = (items: { name: string; path: string }[]): object => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
});
const crumbLabels = { en: { home: 'Home', services: 'Services', projects: 'Projects' }, ar: { home: 'الرئيسية', services: 'الخدمات', projects: 'المشاريع' } };

export function organizationLd(): object {
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'MORVEX',
    url: site.url,
    logo: abs('/icon-512.png'),
    email: site.email,
    ...(site.phoneDisplay ? { telephone: site.phoneDisplay } : {}),
    address: { '@type': 'PostalAddress', addressCountry: 'EG' },
    slogan: site.tagline.en,
    description: 'Engineering company for robotics & automation, embedded systems, AI & computer vision, software development and electronics & engineering solutions.',
    knowsAbout: services.map((s) => s.title.en),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function buildMeta(pathname: string): Meta {
  const parts = pathname.replace(/\/+$/, '').split('/').filter(Boolean);
  const lang: Lang = isLang(parts[0]) ? parts[0] : 'en';
  const rest = parts.slice(1);
  const restPath = rest.length ? `/${rest.join('/')}` : '';
  const alternates = { en: abs(`/en${restPath}`), ar: abs(`/ar${restPath}`) };
  let title = notFound[lang].title;
  let description = notFound[lang].description;
  let image = abs('/og-image.jpg');
  const jsonLd: object[] = [];

  if (rest.length === 0) {
    ({ title, description } = pages[''][lang]);
    jsonLd.push(organizationLd(), { '@context': 'https://schema.org', '@type': 'WebSite', name: 'MORVEX', url: site.url, inLanguage: lang });
  } else if (rest[0] === 'services' && rest[1]) {
    const s = getService(rest[1]);
    if (s) {
      title = s.seo.title[lang];
      description = s.seo.description[lang];
      const c = crumbLabels[lang];
      jsonLd.push(
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.title[lang],
          serviceType: s.title.en,
          description: s.summary[lang],
          inLanguage: lang,
          url: abs(`/${lang}/services/${s.id}`),
          provider: { '@type': 'Organization', name: 'MORVEX', url: site.url, email: site.email },
          areaServed: ['EG', 'Middle East', 'Europe'],
          keywords: s.tech.join(', '),
        },
        crumbsLd([
          { name: c.home, path: `/${lang}` },
          { name: c.services, path: `/${lang}/services` },
          { name: s.short[lang], path: `/${lang}/services/${s.id}` },
        ]),
      );
    }
  } else if (rest[0] === 'projects' && rest[1]) {
    const p = getProject(rest[1]);
    if (p) {
      title = `${p.title[lang]} | MORVEX`;
      description = p.summary[lang];
      if (p.images[0]) image = abs(`${p.images[0]}.webp`);
      jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: p.title[lang],
        description: p.summary[lang],
        inLanguage: lang,
        creator: { '@type': 'Organization', name: 'MORVEX', url: site.url },
        ...(p.images[0] ? { image } : {}),
        keywords: p.tech.join(', '),
      }, crumbsLd([
        { name: crumbLabels[lang].home, path: `/${lang}` },
        { name: crumbLabels[lang].projects, path: `/${lang}/projects` },
        { name: p.title[lang], path: `/${lang}/projects/${p.id}` },
      ]));
    }
  } else if (rest.length === 1 && pages[rest[0]]) {
    ({ title, description } = pages[rest[0]][lang]);
  }

  return { lang, title, description, canonical: abs(`/${lang}${restPath}`), image, alternates, jsonLd };
}

/** every route that is prerendered to static HTML */
export function allRoutes(): string[] {
  const base = ['', '/services', '/projects', '/team', '/about', '/contact'];
  const serviceRoutes = services.map((s) => `/services/${s.id}`);
  const projectRoutes = projects.map((p) => `/projects/${p.id}`);
  return (['en', 'ar'] as Lang[]).flatMap((l) => [...base, ...serviceRoutes, ...projectRoutes].map((r) => `/${l}${r}`));
}
