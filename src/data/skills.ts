import type { L } from '../i18n';

/** Technical skills of the MORVEX team, grouped by field (source: founder's portfolio, Skills page). */
export type SkillField =
  | 'embedded'
  | 'automation'
  | 'robotics'
  | 'mechanical'
  | 'simulation'
  | 'programming'
  | 'frontend'
  | 'backend'
  | 'ai'
  | 'tools'
  | 'engineering'
  | 'control';

export const skillFields: Record<SkillField, L> = {
  embedded: { en: 'Embedded', ar: 'الأنظمة المدمجة' },
  automation: { en: 'Automation', ar: 'الأتمتة' },
  robotics: { en: 'Robotics', ar: 'الروبوتات' },
  mechanical: { en: 'Mechanical', ar: 'الميكانيكا' },
  simulation: { en: 'Simulation', ar: 'المحاكاة' },
  programming: { en: 'Programming', ar: 'البرمجة' },
  frontend: { en: 'Frontend', ar: 'واجهات الويب' },
  backend: { en: 'Backend', ar: 'الـ Backend' },
  ai: { en: 'AI', ar: 'الذكاء الاصطناعي' },
  tools: { en: 'Tools', ar: 'الأدوات' },
  engineering: { en: 'Engineering', ar: 'الهندسة' },
  control: { en: 'Control', ar: 'التحكم' },
};

export interface Skill {
  name: string;
  field: SkillField;
  text: L;
}

const s = (name: string, field: SkillField, en: string, ar: string): Skill => ({ name, field, text: { en, ar } });

export const skills: Skill[] = [
  s('Arduino', 'embedded', 'Sensors, motors, relays, control logic and practical embedded projects.', 'الحساسات والمحركات والريليهات ومنطق التحكم ومشاريع مدمجة عملية.'),
  s('ESP32', 'embedded', 'Wi-Fi, camera modules, IoT tests and embedded connectivity.', 'الـ Wi-Fi وموديولات الكاميرا واختبارات إنترنت الأشياء والاتصال في الأنظمة المدمجة.'),
  s('C / C++', 'programming', 'Embedded logic, microcontroller programming and project control code.', 'منطق الأنظمة المدمجة وبرمجة المتحكمات الدقيقة وأكواد التحكم في المشاريع.'),
  s('Python', 'programming', 'Automation scripts, AI, image processing and data handling.', 'سكربتات الأتمتة والذكاء الاصطناعي ومعالجة الصور والتعامل مع البيانات.'),
  s('PLC', 'automation', 'Ladder logic, timers, counters, alarms and industrial control sequences.', 'منطق Ladder والمؤقتات والعدادات والإنذارات وتسلسلات التحكم الصناعي.'),
  s('SCADA / WinCC', 'automation', 'HMI screens, tags, alarms, monitoring and operator interface design.', 'شاشات HMI والـ Tags والإنذارات والمراقبة وتصميم واجهات المشغل.'),
  s('Proteus', 'simulation', 'Circuit simulation, Arduino testing, motor drivers and relay circuits.', 'محاكاة الدوائر واختبار Arduino ودوائر تشغيل المحركات والريليهات.'),
  s('SolidWorks', 'mechanical', '3D modelling, assemblies, mechanical parts, drawings and CNC concepts.', 'النمذجة ثلاثية الأبعاد والتجميعات والأجزاء الميكانيكية والرسومات ومفاهيم الـ CNC.'),
  s('MATLAB / Simulink', 'control', 'Control systems, response analysis, root locus, PID and simulations.', 'أنظمة التحكم وتحليل الاستجابة والـ Root locus والـ PID والمحاكاة.'),
  s('Robotics', 'robotics', 'Robot cars, line followers, motor drivers, sensors and motion control.', 'سيارات الروبوت وروبوتات تتبع الخط ودوائر تشغيل المحركات والحساسات والتحكم في الحركة.'),
  s('Sensor integration', 'embedded', 'Temperature, ultrasonic, IR and analog sensors in real systems.', 'حساسات الحرارة والموجات فوق الصوتية والأشعة تحت الحمراء والحساسات التناظرية في أنظمة حقيقية.'),
  s('Motor drivers', 'embedded', 'Controlling DC motors, relays and actuators with drivers and PWM.', 'التحكم في محركات DC والريليهات والمشغلات عبر دوائر التشغيل والـ PWM.'),
  s('Control systems', 'control', 'PID control, system response, transfer functions and stability analysis.', 'التحكم PID واستجابة الأنظمة ودوال التحويل وتحليل الاستقرار.'),
  s('System integration', 'engineering', 'Integrating hardware, software, sensors and control into complete systems.', 'دمج الهاردوير والسوفت وير والحساسات والتحكم في أنظمة متكاملة.'),
  s('Industrial automation', 'automation', 'PLC and SCADA integration, industrial processes and real control systems.', 'ربط الـ PLC والـ SCADA والعمليات الصناعية وأنظمة التحكم الحقيقية.'),
  s('HMI design', 'automation', 'Operator interfaces, alarms, dashboards and monitoring systems.', 'واجهات المشغل والإنذارات ولوحات المتابعة وأنظمة المراقبة.'),
  s('Problem solving', 'engineering', 'Debugging hardware and software issues and finding practical engineering solutions.', 'تشخيص أعطال الهاردوير والسوفت وير وإيجاد حلول هندسية عملية.'),
  s('Project design', 'mechanical', 'Designing complete systems from idea to implementation.', 'تصميم أنظمة كاملة من الفكرة حتى التنفيذ.'),
  s('React', 'frontend', 'Component-based UIs, hooks, routing and responsive web interfaces.', 'واجهات مبنية على المكونات والـ Hooks والتنقل وواجهات ويب متجاوبة.'),
  s('Next.js', 'frontend', 'App Router, server components, API routes and production builds.', 'الـ App Router ومكونات السيرفر ومسارات الـ API والنشر للإنتاج.'),
  s('TypeScript', 'frontend', 'Typed React and Next.js code for safer, easier-to-maintain front ends.', 'كود React وNext.js بأنواع بيانات محددة لواجهات أكثر أمانًا وأسهل في الصيانة.'),
  s('Tailwind CSS', 'frontend', 'Utility-first styling, responsive layouts and modern dark UI design.', 'تنسيق Utility-first وتخطيطات متجاوبة وتصميم واجهات داكنة حديثة.'),
  s('WordPress & Elementor', 'frontend', 'Websites and landing pages with Elementor, plus WooCommerce stores.', 'مواقع وصفحات هبوط بـ Elementor، ومتاجر WooCommerce.'),
  s('Node.js', 'backend', 'REST APIs, authentication, server logic and backend services.', 'واجهات REST API والمصادقة ومنطق السيرفر وخدمات الـ Backend.'),
  s('REST APIs', 'backend', 'Endpoint design, validation, error handling and API documentation.', 'تصميم الـ Endpoints والتحقق من المدخلات ومعالجة الأخطاء وتوثيق الـ API.'),
  s('SQL & Prisma', 'backend', 'Relational schema design, migrations and type-safe database queries.', 'تصميم قواعد البيانات العلائقية والـ Migrations واستعلامات آمنة الأنواع.'),
  s('PostgreSQL', 'backend', 'Relational data modelling, indexing and production database work.', 'نمذجة البيانات العلائقية والفهرسة والعمل على قواعد بيانات الإنتاج.'),
  s('Online payments', 'backend', 'Stripe Checkout, secure card payments and webhook-driven orders.', 'Stripe Checkout والدفع الآمن بالبطاقات وتأكيد الطلبات عبر Webhooks.'),
  s('PyTorch', 'ai', 'Training CNN models, evaluation metrics and image classification.', 'تدريب نماذج CNN ومقاييس التقييم وتصنيف الصور.'),
  s('Computer vision', 'ai', 'Image preprocessing, object detection and product classification models.', 'المعالجة المسبقة للصور واكتشاف الأجسام ونماذج تصنيف المنتجات.'),
  s('AI agents', 'ai', 'Complete AI agents end to end, from agent logic to API integrations and deployment.', 'وكلاء ذكاء اصطناعي متكاملون، من منطق الوكيل إلى ربط الـ APIs والنشر.'),
  s('Claude Code', 'ai', 'Daily AI-assisted development: features, tests, debugging and code review.', 'تطوير يومي بمساعدة الذكاء الاصطناعي: بناء المزايا والاختبارات وتصحيح الأخطاء ومراجعة الكود.'),
  s('OpenAI Codex', 'ai', 'Scaffolding features, running tests and reviewing code alongside Claude Code.', 'تجهيز المزايا وتشغيل الاختبارات ومراجعة الكود جنبًا إلى جنب مع Claude Code.'),
  s('ElevenLabs', 'ai', 'Voice AI: text-to-speech and voice features for AI agents.', 'الذكاء الاصطناعي الصوتي: تحويل النص إلى كلام ومزايا صوتية لوكلاء الذكاء الاصطناعي.'),
  s('GitHub', 'tools', 'Version control, repositories and pull-request reviews.', 'إدارة الإصدارات والمستودعات ومراجعة الـ Pull requests.'),
  s('n8n & Make', 'tools', 'Workflow automations that connect apps, APIs and webhooks.', 'أتمتة سير العمل لربط التطبيقات والـ APIs والـ Webhooks.'),
  s('Team leadership', 'engineering', 'Leading a backend team: code reviews, planning and delivering tasks.', 'قيادة فريق Backend: مراجعة الكود والتخطيط وتسليم المهام.'),
];

export const skillFieldOrder = Object.keys(skillFields) as SkillField[];
