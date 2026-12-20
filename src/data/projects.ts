import type { L } from '../i18n';
import type { Category, Group, Project } from './types';
import raw from './projects.json';

export const projects = raw as Project[];

export const categories: Record<Category, L> = {
  'embedded-iot': { en: 'Embedded & IoT', ar: 'الأنظمة المدمجة وإنترنت الأشياء' },
  'robotics-automation': { en: 'Robotics & Automation', ar: 'الروبوتات والأتمتة' },
  'product-mechanical': { en: 'Product & Mechanical Design', ar: 'تصميم المنتجات والميكانيكا' },
  'ai-vision': { en: 'AI & Computer Vision', ar: 'الذكاء الاصطناعي والرؤية الحاسوبية' },
  'software-platforms': { en: 'Software & Platforms', ar: 'السوفت وير والمنصات' },
  'energy-power': { en: 'Energy & Power', ar: 'الطاقة والقدرة الكهربائية' },
  'medical-rehab': { en: 'Medical & Rehab Tech', ar: 'التقنيات الطبية والتأهيلية' },
};

/** Software & AI categories form "Software solutions"; everything else is "Engineering solutions". */
export const softwareCategories: Category[] = ['software-platforms', 'ai-vision'];
export const groupOf = (c: Category): Group => (softwareCategories.includes(c) ? 'software' : 'engineering');

export const groups: Record<Group, { title: L; lead: L }> = {
  engineering: {
    title: { en: 'Engineering solutions', ar: 'حلول هندسية' },
    lead: {
      en: 'Electronics, embedded systems, robotics, control, mechanical design and medical technology: hardware we designed, simulated and built.',
      ar: 'إلكترونيات وأنظمة مدمجة وروبوتات وتحكم وتصميم ميكانيكي وتقنيات طبية: هاردوير صممناه وحاكيناه ونفذناه.',
    },
  },
  software: {
    title: { en: 'Software solutions', ar: 'حلول برمجية' },
    lead: {
      en: 'Web platforms, e-commerce, payments, business systems and AI: software that runs online today, with live demos and source code.',
      ar: 'منصات ويب وتجارة إلكترونية ومدفوعات وأنظمة للشركات وذكاء اصطناعي: برمجيات تعمل أونلاين الآن، مع نسخ حية وكود مصدري.',
    },
  },
};

export const projectsIn = (g: Group) => projects.filter((p) => groupOf(p.category) === g);

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(id: string | undefined): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function relatedProjects(project: Project, n = 3): Project[] {
  const g = groupOf(project.category);
  const others = projects.filter((p) => p.id !== project.id);
  const same = others.filter((p) => p.category === project.category);
  const sameGroup = others.filter((p) => p.category !== project.category && groupOf(p.category) === g);
  const rest = others.filter((p) => groupOf(p.category) !== g);
  return [...same, ...sameGroup, ...rest].slice(0, n);
}
