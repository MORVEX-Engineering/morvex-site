import type { L, LList } from '../i18n';

export type Category =
  | 'embedded-iot'
  | 'robotics-automation'
  | 'product-mechanical'
  | 'ai-vision'
  | 'software-platforms'
  | 'energy-power'
  | 'medical-rehab';

export type Status = 'delivered' | 'live' | 'completed' | 'prototype' | 'design-ready' | 'in-development' | 'proposal' | 'internal-rnd';

/** Top-level split of the portfolio: hardware/engineering work vs software and AI. */
export type Group = 'engineering' | 'software';

export interface Metric {
  value: string;
  label: L;
}

export interface Project {
  id: string;
  title: L;
  category: Category;
  industry: L;
  client: L;
  region?: L;
  status: Status;
  year?: string;
  summary: L;
  challenge: L;
  solution: L;
  features: LList;
  tech: string[];
  deliverables: LList;
  metrics: Metric[];
  /** image base paths, see components/Img */
  images: string[];
  /** caption shown when images are concept visuals */
  imageNote?: L;
  /** confidential engagement: only name, role and summary are shown */
  limited?: boolean;
  /** public links: live demo, source code, project files */
  links?: { label: L; url: string }[];
  featured?: boolean;
}

export type Discipline =
  | 'management'
  | 'embedded-hardware'
  | 'software-web'
  | 'mobile'
  | 'ai-data'
  | 'robotics-mechatronics'
  | 'mechanical-design'
  | 'automation-plc'
  | 'biomedical';

export interface Member {
  id: string;
  name: L;
  role: L;
  discipline: Discipline;
  bio: L;
  skills: string[];
  highlights: LList;
  education?: L;
  photo?: string;
  links: { linkedin?: string; github?: string; portfolio?: string };
}

export interface ArchiveProject {
  id: string;
  category: string;
  title: string;
  owner: string;
  description: string;
  images: string[];
  hasPhotos: boolean;
  links: { label: string; url: string }[];
}
