import type { L, LList } from '../i18n';
import type { Category } from './types';

export interface Service {
  id: string;
  icon: 'cpu' | 'circuit' | 'box' | 'bot' | 'eye' | 'code' | 'heart';
  short: L;
  title: L;
  summary: L;
  items: LList;
  deliver: LList;
  categories: Category[];
}

export const services: Service[] = [
  {
    id: 'embedded',
    icon: 'cpu',
    short: { en: 'Embedded Systems & IoT', ar: 'الأنظمة المدمجة وإنترنت الأشياء' },
    title: { en: 'Embedded Systems & IoT', ar: 'الأنظمة المدمجة وإنترنت الأشياء' },
    summary: {
      en: 'Reliable firmware and connected devices — from a single sensor node to fleets reporting to the cloud.',
      ar: 'برمجيات مدمجة موثوقة وأجهزة متصلة — من حساس واحد إلى أسطول أجهزة يرسل بياناته إلى السحابة.',
    },
    items: {
      en: ['ESP32 / ESP32-S3, STM32, AVR firmware in C/C++', 'RTOS, low-power design and OTA updates', 'Wi-Fi, BLE, LoRa, Sub-GHz, CAN, Modbus, MQTT', 'Sensor fusion, data logging and device dashboards'],
      ar: ['برمجة ESP32 / ESP32-S3 وSTM32 وAVR بلغة C/C++', 'أنظمة RTOS وتصميم منخفض الاستهلاك وتحديث OTA', 'Wi-Fi وBLE وLoRa وSub-GHz وCAN وModbus وMQTT', 'دمج الحساسات وتسجيل البيانات ولوحات متابعة الأجهزة'],
    },
    deliver: {
      en: ['Documented firmware source code', 'Communication protocol & architecture docs', 'Test reports on real hardware', 'IoT dashboard or mobile app if needed'],
      ar: ['كود برمجيات مدمجة موثق', 'توثيق البروتوكولات ومعمارية النظام', 'تقارير اختبار على الهاردوير الفعلي', 'لوحة تحكم IoT أو تطبيق موبايل عند الحاجة'],
    },
    categories: ['embedded-iot', 'energy-power'],
  },
  {
    id: 'electronics',
    icon: 'circuit',
    short: { en: 'Electronics & PCB Design', ar: 'تصميم الإلكترونيات والـ PCB' },
    title: { en: 'Electronics & PCB Design', ar: 'تصميم الإلكترونيات ولوحات PCB' },
    summary: {
      en: 'Schematics, multi-layer PCB layout and manufacturing files that pass the factory the first time.',
      ar: 'مخططات إلكترونية وتصميم لوحات PCB متعددة الطبقات وملفات تصنيع تجتاز المصنع من أول مرة.',
    },
    items: {
      en: ['Schematic capture & component selection', '2–8 layer PCB layout in KiCad / Altium', 'Power, battery charging and RF layout', 'SI/PI checks, DFM and BOM cost optimization'],
      ar: ['تصميم المخططات واختيار المكونات', 'تصميم لوحات من 2 إلى 8 طبقات على KiCad وAltium', 'دوائر التغذية وشحن البطاريات وتصميم RF', 'فحص سلامة الإشارة والقدرة وقابلية التصنيع وتحسين تكلفة المكونات'],
    },
    deliver: {
      en: ['Schematics (PDF + source)', 'Gerbers, drill & pick-and-place files', 'Costed BOM with sourcing', '3D PCB model for enclosure fit'],
      ar: ['المخططات الإلكترونية (PDF + ملفات المصدر)', 'ملفات Gerber والتثقيب والتجميع', 'قائمة مكونات مسعّرة مع مصادر التوريد', 'نموذج ثلاثي الأبعاد للوحة لمطابقة الغلاف'],
    },
    categories: ['embedded-iot', 'energy-power'],
  },
  {
    id: 'product-design',
    icon: 'box',
    short: { en: 'Product & Mechanical Design', ar: 'تصميم المنتجات والميكانيكا' },
    title: { en: 'Product & Mechanical Design', ar: 'التصميم الصناعي والميكانيكي للمنتجات' },
    summary: {
      en: 'Enclosures and mechanisms designed around the electronics — ready for 3D printing, CNC or injection molding.',
      ar: 'أغلفة وآليات تُصمم حول الإلكترونيات — جاهزة للطباعة ثلاثية الأبعاد أو التشغيل CNC أو الحقن البلاستيكي.',
    },
    items: {
      en: ['Industrial design, 3D CAD and photoreal renders', 'Enclosure design with PCB & battery integration', 'Design for 3D printing, CNC and injection molding', 'Mechanisms, tolerancing and engineering drawings'],
      ar: ['تصميم صناعي ونمذجة ثلاثية الأبعاد وصور واقعية', 'تصميم الأغلفة مع دمج اللوحات والبطاريات', 'التصميم للطباعة ثلاثية الأبعاد والـ CNC والحقن', 'الآليات والتفاوتات والرسومات الهندسية'],
    },
    deliver: {
      en: ['STEP / native CAD files', 'Renders & exploded views for marketing', 'Engineering drawings', 'Print-ready STL and mold-ready data'],
      ar: ['ملفات STEP وملفات CAD الأصلية', 'صور ومناظر تفكيكية للتسويق', 'رسومات هندسية', 'ملفات STL جاهزة للطباعة وبيانات جاهزة للقوالب'],
    },
    categories: ['product-mechanical'],
  },
  {
    id: 'robotics',
    icon: 'bot',
    short: { en: 'Robotics & Automation', ar: 'الروبوتات والأتمتة' },
    title: { en: 'Robotics & Industrial Automation', ar: 'الروبوتات والأتمتة الصناعية' },
    summary: {
      en: 'Robots, machines and control systems — from mobile service robots and robot arms to PLC/SCADA lines.',
      ar: 'روبوتات وماكينات وأنظمة تحكم — من روبوتات الخدمة المتحركة والأذرع الروبوتية إلى خطوط PLC وSCADA.',
    },
    items: {
      en: ['Mobile robots, robot arms and custom machines', 'ROS / ROS 2, motion control and kinematics', 'PLC, HMI and SCADA (Siemens, Delta, more)', 'Motor drives, sensors and safety logic'],
      ar: ['روبوتات متحركة وأذرع روبوتية وماكينات خاصة', 'ROS / ROS 2 والتحكم في الحركة والكينماتيكا', 'برمجة PLC وHMI وSCADA (Siemens وDelta وغيرها)', 'محركات وحساسات ومنطق أمان'],
    },
    deliver: {
      en: ['System architecture & component list', 'Mechanical, electrical and control design', 'Control software / PLC programs', 'Commissioning support & documentation'],
      ar: ['معمارية النظام وقائمة المكونات', 'التصميم الميكانيكي والكهربائي ونظام التحكم', 'برمجيات التحكم وبرامج PLC', 'دعم التشغيل والتوثيق'],
    },
    categories: ['robotics-automation'],
  },
  {
    id: 'ai',
    icon: 'eye',
    short: { en: 'AI & Computer Vision', ar: 'الذكاء الاصطناعي والرؤية' },
    title: { en: 'AI, Data & Computer Vision', ar: 'الذكاء الاصطناعي والبيانات والرؤية الحاسوبية' },
    summary: {
      en: 'Practical AI that runs on real data — vision at the edge, predictive models and intelligent automation.',
      ar: 'ذكاء اصطناعي عملي يعمل على بيانات حقيقية — رؤية حاسوبية على الأجهزة ونماذج تنبؤية وأتمتة ذكية.',
    },
    items: {
      en: ['Object detection & tracking (YOLO, OpenCV)', 'Edge AI on embedded boards', 'Predictive maintenance & anomaly detection', 'LLM / RAG assistants and workflow automation'],
      ar: ['اكتشاف وتتبع الأجسام (YOLO وOpenCV)', 'ذكاء اصطناعي على الأجهزة المدمجة', 'الصيانة التنبؤية واكتشاف الأعطال', 'مساعدات LLM / RAG وأتمتة سير العمل'],
    },
    deliver: {
      en: ['Trained models & evaluation report', 'Data pipeline and inference code', 'Integration with your device or app', 'Monitoring dashboard'],
      ar: ['نماذج مدربة وتقرير تقييم', 'خط معالجة البيانات وكود التشغيل', 'الدمج مع جهازك أو تطبيقك', 'لوحة متابعة الأداء'],
    },
    categories: ['ai-vision'],
  },
  {
    id: 'software',
    icon: 'code',
    short: { en: 'Software, Web & Mobile', ar: 'السوفت وير والويب والموبايل' },
    title: { en: 'Software, Web & Mobile Apps', ar: 'تطوير البرمجيات والويب وتطبيقات الموبايل' },
    summary: {
      en: 'Web platforms, dashboards and mobile apps — standalone, or as the digital side of your device.',
      ar: 'منصات ويب ولوحات تحكم وتطبيقات موبايل — كمنتج مستقل أو كالجانب الرقمي لجهازك.',
    },
    items: {
      en: ['Web apps & dashboards (React, Vue, Angular)', 'Backends & APIs (.NET, Laravel, Node, Python)', 'Mobile apps (Flutter, React Native)', 'ERP, POS, clinic and business systems'],
      ar: ['تطبيقات ويب ولوحات تحكم (React وVue وAngular)', 'خوادم وواجهات API (.NET وLaravel وNode وPython)', 'تطبيقات موبايل (Flutter وReact Native)', 'أنظمة ERP ونقاط بيع وعيادات وأعمال'],
    },
    deliver: {
      en: ['Source code & deployment', 'Admin panel and user roles', 'Arabic / English interfaces', 'Maintenance & support plans'],
      ar: ['الكود المصدري والنشر على السيرفر', 'لوحة إدارة وصلاحيات مستخدمين', 'واجهات بالعربية والإنجليزية', 'خطط صيانة ودعم'],
    },
    categories: ['software-platforms'],
  },
  {
    id: 'medtech',
    icon: 'heart',
    short: { en: 'Medical & Rehab Devices', ar: 'الأجهزة الطبية والتأهيلية' },
    title: { en: 'Medical & Rehabilitation Technology', ar: 'التقنيات الطبية والتأهيلية' },
    summary: {
      en: 'Biofeedback, rehabilitation and monitoring devices engineered with biomedical engineers on the team.',
      ar: 'أجهزة للارتجاع البيولوجي والتأهيل والمراقبة يصممها فريق يضم مهندسين طبيين حيويين.',
    },
    items: {
      en: ['Biosignal acquisition (EMG, pressure, motion)', 'Rehabilitation & assistive devices', 'Patient-facing apps and clinician dashboards', 'Design with medical safety in mind'],
      ar: ['قياس الإشارات الحيوية (EMG والضغط والحركة)', 'أجهزة التأهيل والأجهزة المساعدة', 'تطبيقات للمرضى ولوحات متابعة للأطباء', 'تصميم يراعي معايير السلامة الطبية'],
    },
    deliver: {
      en: ['Device prototype', 'Signal-processing algorithms', 'Companion app', 'Technical documentation'],
      ar: ['نموذج أولي للجهاز', 'خوارزميات معالجة الإشارات', 'تطبيق مصاحب', 'توثيق فني'],
    },
    categories: ['medical-rehab'],
  },
];
