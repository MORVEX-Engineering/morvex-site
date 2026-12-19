import type { Discipline, Member } from './types';
import type { L } from '../i18n';
import raw from './team.json';

export const team = raw as Member[];

export const disciplines: Record<Discipline, L> = {
  management: { en: 'Leadership', ar: 'الإدارة' },
  'embedded-hardware': { en: 'Embedded & Hardware', ar: 'الأنظمة المدمجة والهاردوير' },
  'software-web': { en: 'Software & Web', ar: 'السوفت وير والويب' },
  mobile: { en: 'Mobile', ar: 'تطبيقات الموبايل' },
  'ai-data': { en: 'AI & Data', ar: 'الذكاء الاصطناعي والبيانات' },
  'robotics-mechatronics': { en: 'Robotics & Mechatronics', ar: 'الروبوتات والميكاترونكس' },
  'mechanical-design': { en: 'Mechanical Design', ar: 'التصميم الميكانيكي' },
  'automation-plc': { en: 'Industrial Automation', ar: 'الأتمتة الصناعية' },
  biomedical: { en: 'Biomedical Engineering', ar: 'الهندسة الطبية الحيوية' },
};

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')).toUpperCase();
}
