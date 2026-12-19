import { site } from './config/site';
import { isLang, type Lang } from './i18n';
import { getProject, projects } from './data/projects';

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
      title: 'MORVEX — Electronics, Embedded, Robotics & Software Engineering Company in Egypt',
      description: 'MORVEX designs electronics, PCBs, firmware, mechanical products, robots, software and AI as one system — from idea to working product. Free first consultation.',
    },
    ar: {
      title: 'MORVEX — شركة هندسة إلكترونيات وأنظمة مدمجة وروبوتات وبرمجيات في مصر',
      description: 'تصمم MORVEX الإلكترونيات ولوحات PCB والبرمجيات المدمجة والمنتجات الميكانيكية والروبوتات والسوفت وير والذكاء الاصطناعي كنظام واحد — من الفكرة إلى منتج يعمل. استشارة أولى مجانية.',
    },
  },
  services: {
    en: { title: 'Engineering Services — Embedded, PCB, Product Design, Robotics, AI & Software | MORVEX', description: 'Embedded systems & IoT, PCB design, product and mechanical design, robotics & automation, AI & computer vision, web and mobile apps — delivered with complete engineering files.' },
    ar: { title: 'الخدمات الهندسية — أنظمة مدمجة وPCB وتصميم منتجات وروبوتات وذكاء اصطناعي وبرمجيات | MORVEX', description: 'الأنظمة المدمجة وإنترنت الأشياء، تصميم لوحات PCB، التصميم الصناعي والميكانيكي، الروبوتات والأتمتة، الذكاء الاصطناعي، تطبيقات الويب والموبايل — مع تسليم ملفات هندسية كاملة.' },
  },
  projects: {
    en: { title: 'Projects & Case Studies | MORVEX', description: 'Case studies of products, prototypes and systems engineered by MORVEX: restaurant paging system, smart BMS, adaptive headlamp ECU, hotel service robot, welding robot and more.' },
    ar: { title: 'المشاريع ودراسات الحالة | MORVEX', description: 'دراسات حالة لمنتجات ونماذج أولية وأنظمة صممتها MORVEX: نظام بيجر للمطاعم، نظام إدارة بطاريات ذكي، كشاف سيارة متكيف، روبوت خدمة فندقي، روبوت لحام والمزيد.' },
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
      });
    }
  } else if (rest.length === 1 && pages[rest[0]]) {
    ({ title, description } = pages[rest[0]][lang]);
  }

  return { lang, title, description, canonical: abs(`/${lang}${restPath}`), image, alternates, jsonLd };
}

/** every route that is prerendered to static HTML */
export function allRoutes(): string[] {
  const base = ['', '/services', '/projects', '/team', '/about', '/contact'];
  const projectRoutes = projects.map((p) => `/projects/${p.id}`);
  return (['en', 'ar'] as Lang[]).flatMap((l) => [...base, ...projectRoutes].map((r) => `/${l}${r}`));
}
