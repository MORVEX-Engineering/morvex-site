import type { L } from '../i18n';
import type { Category, Project } from './types';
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

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(id: string | undefined): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function relatedProjects(project: Project, n = 3): Project[] {
  const same = projects.filter((p) => p.id !== project.id && p.category === project.category);
  const rest = projects.filter((p) => p.id !== project.id && p.category !== project.category);
  return [...same, ...rest].slice(0, n);
}
