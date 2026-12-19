import type { L } from '../i18n';

export const techMarquee = [
  'ESP32-S3', 'STM32', 'KiCad', 'Altium', 'SolidWorks', 'Fusion 360', 'ROS 2', 'Nav2', 'EtherCAT', 'AUTOSAR', 'CAN bus',
  'LoRa', 'BLE', 'MQTT', 'FreeRTOS', 'Siemens TIA Portal', 'YOLOv8', 'OpenCV', 'PyTorch', 'LightGBM', 'FastAPI',
  '.NET', 'Laravel', 'React', 'Flutter', 'PostgreSQL', 'Docker', 'Three.js',
];

export interface Step { n: string; title: L; text: L }
export const process: Step[] = [
  { n: '01', title: { en: 'Discovery call', ar: 'جلسة تعارف' }, text: { en: 'A free technical consultation to understand the problem, users, constraints and budget.', ar: 'استشارة فنية مجانية لفهم المشكلة والمستخدمين والقيود والميزانية.' } },
  { n: '02', title: { en: 'Engineering proposal', ar: 'العرض الهندسي' }, text: { en: 'Architecture, scope, milestones and a fixed quote — in Arabic or English.', ar: 'معمارية النظام ونطاق العمل والمراحل وعرض سعر واضح — بالعربية أو الإنجليزية.' } },
  { n: '03', title: { en: 'Design', ar: 'التصميم' }, text: { en: 'Schematics, PCB, CAD, firmware and software architecture designed together, with design reviews.', ar: 'المخططات واللوحات وCAD والبرمجيات المدمجة ومعمارية السوفت وير تُصمم معًا مع مراجعات هندسية.' } },
  { n: '04', title: { en: 'Prototype', ar: 'النموذج الأولي' }, text: { en: 'We build and bring up the first working units to validate the riskiest assumptions early.', ar: 'نبني ونشغّل أول وحدات عاملة لاختبار أخطر الافتراضات مبكرًا.' } },
  { n: '05', title: { en: 'Test & validate', ar: 'الاختبار والتحقق' }, text: { en: 'Functional, reliability and integration testing with documented test reports.', ar: 'اختبارات وظيفية واعتمادية وتكامل مع تقارير اختبار موثقة.' } },
  { n: '06', title: { en: 'Production files', ar: 'ملفات التصنيع' }, text: { en: 'Gerbers, BOM, STEP/STL, drawings and source code — ready for a factory or your team.', ar: 'ملفات Gerber وقائمة المكونات وSTEP/STL والرسومات والكود — جاهزة للمصنع أو لفريقك.' } },
  { n: '07', title: { en: 'Handover', ar: 'التسليم' }, text: { en: 'Full documentation, training sessions and a clean handover of all files and IP.', ar: 'توثيق كامل وجلسات تدريب وتسليم منظم لكل الملفات وحقوق الملكية.' } },
  { n: '08', title: { en: 'Support', ar: 'الدعم' }, text: { en: 'Maintenance, improvements and scaling to the next version of your product.', ar: 'صيانة وتحسينات وتطوير المنتج إلى إصداره التالي.' } },
];

export interface Industry { icon: 'utensils' | 'factory' | 'car' | 'heart' | 'battery' | 'hotel' | 'package' | 'graduation'; title: L; text: L }
export const industries: Industry[] = [
  { icon: 'utensils', title: { en: 'Restaurants & retail', ar: 'المطاعم والتجزئة' }, text: { en: 'Guest paging, POS-adjacent devices and smart counters.', ar: 'أنظمة استدعاء العملاء وأجهزة نقاط البيع والكاونترات الذكية.' } },
  { icon: 'factory', title: { en: 'Manufacturing', ar: 'التصنيع' }, text: { en: 'Welding robots, PLC lines and machine condition monitoring.', ar: 'روبوتات اللحام وخطوط PLC ومراقبة حالة الماكينات.' } },
  { icon: 'car', title: { en: 'Automotive', ar: 'السيارات' }, text: { en: 'Lighting ECUs, CAN networks and driver-assistance prototypes.', ar: 'وحدات تحكم الإضاءة وشبكات CAN ونماذج أنظمة مساعدة السائق.' } },
  { icon: 'heart', title: { en: 'Healthcare & assistive tech', ar: 'الرعاية الصحية والتقنيات المساعدة' }, text: { en: 'Wearables, biofeedback and rehabilitation devices.', ar: 'أجهزة قابلة للارتداء وأجهزة ارتجاع بيولوجي وتأهيل.' } },
  { icon: 'battery', title: { en: 'Energy & batteries', ar: 'الطاقة والبطاريات' }, text: { en: 'Battery management, monitoring and predictive analytics.', ar: 'إدارة البطاريات ومراقبتها والتحليلات التنبؤية.' } },
  { icon: 'hotel', title: { en: 'Hospitality', ar: 'الفنادق والضيافة' }, text: { en: 'Service robots and smart guest-experience systems.', ar: 'روبوتات الخدمة وأنظمة تجربة الضيوف الذكية.' } },
  { icon: 'package', title: { en: 'Consumer products', ar: 'المنتجات الاستهلاكية' }, text: { en: 'From concept render to injection-mold-ready design.', ar: 'من صورة المفهوم إلى تصميم جاهز لقوالب الحقن.' } },
  { icon: 'graduation', title: { en: 'Research & universities', ar: 'البحث العلمي والجامعات' }, text: { en: 'Engineering partnership for labs and R&D teams.', ar: 'شراكة هندسية للمعامل وفرق البحث والتطوير.' } },
];

export interface Why { title: L; text: L }
export const whyUs: Why[] = [
  { title: { en: 'One team, the whole product', ar: 'فريق واحد للمنتج بالكامل' }, text: { en: 'Electronics, firmware, mechanics, software and AI are designed together — no gaps between vendors.', ar: 'الإلكترونيات والبرمجيات المدمجة والميكانيكا والسوفت وير والذكاء الاصطناعي تُصمم معًا — بلا فجوات بين الموردين.' } },
  { title: { en: 'Files you actually own', ar: 'ملفات تملكها فعلًا' }, text: { en: 'You receive the source: schematics, Gerbers, CAD, code and documentation — not a black box.', ar: 'تستلم الملفات الأصلية: المخططات وملفات Gerber وCAD والكود والتوثيق — لا صندوقًا مغلقًا.' } },
  { title: { en: 'Engineering you can verify', ar: 'هندسة يمكن التحقق منها' }, text: { en: 'Design reviews, automated tests, DRC/ERC and interference checks on every release.', ar: 'مراجعات تصميم واختبارات آلية وفحوص DRC/ERC وفحوص التداخل في كل إصدار.' } },
  { title: { en: 'Honest status, always', ar: 'شفافية كاملة في حالة المشروع' }, text: { en: 'Weekly updates with evidence. We tell you what is tested, what is simulated and what is next.', ar: 'تحديثات أسبوعية موثقة. نخبرك بما تم اختباره وما هو محاكاة وما الخطوة التالية.' } },
  { title: { en: 'Built for local manufacturing', ar: 'مصمم للتصنيع المحلي' }, text: { en: 'Component choices and designs that can be sourced, assembled and serviced in Egypt and the region.', ar: 'اختيارات مكونات وتصميمات يمكن توريدها وتجميعها وصيانتها في مصر والمنطقة.' } },
  { title: { en: 'Arabic & English', ar: 'بالعربية والإنجليزية' }, text: { en: 'Proposals, documentation, interfaces and training in the language your team works in.', ar: 'العروض والتوثيق والواجهات والتدريب باللغة التي يعمل بها فريقك.' } },
];

export interface Faq { q: L; a: L }
export const faqs: Faq[] = [
  { q: { en: 'Do you work with startups that only have an idea?', ar: 'هل تعملون مع شركات ناشئة لديها فكرة فقط؟' }, a: { en: 'Yes. Many projects start with a sketch or a problem statement. We help define requirements, choose the right architecture and build a prototype you can test with users or show to investors.', ar: 'نعم. كثير من المشاريع تبدأ برسم أو وصف لمشكلة. نساعدك في تحديد المتطلبات واختيار المعمارية المناسبة وبناء نموذج أولي تختبره مع المستخدمين أو تعرضه على المستثمرين.' } },
  { q: { en: 'Who owns the designs and the code?', ar: 'لمن تعود ملكية التصميمات والكود؟' }, a: { en: 'You do. After final payment, the design files, source code and documentation are handed over to you, as agreed in the contract.', ar: 'لك أنت. بعد السداد النهائي تُسلَّم إليك ملفات التصميم والكود المصدري والتوثيق وفق ما يتفق عليه في العقد.' } },
  { q: { en: 'How much does a project cost?', ar: 'كم تكلفة المشروع؟' }, a: { en: 'It depends on scope and complexity. After a free discovery call we send a clear proposal with milestones and a fixed price for each phase, so there are no surprises.', ar: 'تعتمد على النطاق ودرجة التعقيد. بعد جلسة تعارف مجانية نرسل عرضًا واضحًا بالمراحل وسعر ثابت لكل مرحلة، بلا مفاجآت.' } },
  { q: { en: 'Can you also manufacture the product?', ar: 'هل يمكنكم تصنيع المنتج أيضًا؟' }, a: { en: 'We deliver production-ready files and can coordinate PCB fabrication, assembly, 3D printing and mold making with trusted suppliers for prototypes and pilot batches.', ar: 'نسلم ملفات جاهزة للإنتاج، ويمكننا تنسيق تصنيع اللوحات وتجميعها والطباعة ثلاثية الأبعاد وصناعة القوالب مع موردين موثوقين للنماذج الأولية والدفعات التجريبية.' } },
  { q: { en: 'Do you sign NDAs?', ar: 'هل توقعون اتفاقيات سرية؟' }, a: { en: 'Yes. We regularly work under confidentiality agreements — that is why some projects on this site show only limited details.', ar: 'نعم. نعمل بانتظام وفق اتفاقيات سرية — ولهذا تظهر بعض المشاريع في هذا الموقع بتفاصيل محدودة.' } },
  { q: { en: 'Do you work with clients outside Egypt?', ar: 'هل تعملون مع عملاء خارج مصر؟' }, a: { en: 'Yes. We already work with international clients, including in Europe — remotely, with clear milestones, shared repositories and regular video reviews.', ar: 'نعم. نعمل بالفعل مع عملاء دوليين منهم عملاء في أوروبا — عن بُعد، بمراحل واضحة ومستودعات مشتركة ومراجعات دورية بالفيديو.' } },
];

export const values: Why[] = [
  { title: { en: 'Engineering excellence', ar: 'التميز الهندسي' }, text: { en: 'Technically sound, reliable and maintainable solutions.', ar: 'حلول سليمة تقنيًا وموثوقة وقابلة للصيانة.' } },
  { title: { en: 'Ownership', ar: 'تحمّل المسؤولية' }, text: { en: 'We take responsibility for outcomes, not just assigned tasks.', ar: 'نتحمل مسؤولية النتائج، لا المهام فقط.' } },
  { title: { en: 'Curiosity', ar: 'الفضول المعرفي' }, text: { en: 'We keep learning, experimenting and questioning.', ar: 'نواصل التعلم والتجربة وطرح الأسئلة.' } },
  { title: { en: 'Collaboration', ar: 'التعاون' }, text: { en: 'Great products come from combining disciplines early.', ar: 'المنتجات العظيمة تأتي من دمج التخصصات مبكرًا.' } },
  { title: { en: 'Integrity', ar: 'النزاهة' }, text: { en: 'Honest communication and commitments we keep.', ar: 'تواصل صادق والتزامات نفي بها.' } },
  { title: { en: 'Impact', ar: 'الأثر' }, text: { en: 'Technology matters when it solves real problems.', ar: 'التكنولوجيا تهم عندما تحل مشكلات حقيقية.' } },
];
