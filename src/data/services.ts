import type { L, LList } from '../i18n';

/**
 * The five MORVEX service lines. `id` is also the URL slug: /en/services/<id>.
 * `projects` lists published case-study ids (src/data/projects.json) that show this capability.
 */
export interface Service {
  id: string;
  icon: 'cpu' | 'circuit' | 'bot' | 'eye' | 'code';
  short: L;
  title: L;
  summary: L;
  intro: L;
  items: LList;
  deliver: LList;
  applications: LList;
  tech: string[];
  projects: string[];
  seo: { title: L; description: L };
}

export const services: Service[] = [
  {
    id: 'robotics-automation',
    icon: 'bot',
    short: { en: 'Robotics & Automation', ar: 'الروبوتات والأتمتة' },
    title: { en: 'Robotics & Automation', ar: 'الروبوتات والأتمتة' },
    summary: {
      en: 'Robots, machines and control systems — from autonomous service robots and six-axis arms to PLC-controlled production lines.',
      ar: 'روبوتات وماكينات وأنظمة تحكم — من روبوتات الخدمة الذاتية والأذرع سداسية المحاور إلى خطوط الإنتاج المتحكَّم فيها بالـ PLC.',
    },
    intro: {
      en: 'We engineer the full robot: mechanics, motor drives, sensors, real-time control and the software people use to operate it. Our robotics work spans autonomous navigation with ROS 2 and LiDAR, EtherCAT motion control for industrial arms, and the safety chain that keeps people and machines protected.',
      ar: 'نهندس الروبوت بالكامل: الميكانيكا ومشغلات المحركات والحساسات والتحكم اللحظي والبرنامج الذي يستخدمه المشغّل. يمتد عملنا من الملاحة الذاتية باستخدام ROS 2 والليدار، إلى التحكم في الحركة عبر EtherCAT للأذرع الصناعية، وصولًا إلى سلسلة الأمان التي تحمي الأفراد والماكينات.',
    },
    items: {
      en: ['Autonomous mobile robots: SLAM, navigation and fleet dashboards', 'Industrial robot arms: kinematics, motion control and teach pendants', 'PLC, HMI and SCADA programming for machines and lines', 'Motor drives, sensors, safety circuits and E-stop logic'],
      ar: ['روبوتات متحركة ذاتية: رسم الخرائط والملاحة ولوحات متابعة الأسطول', 'أذرع روبوتية صناعية: الكينماتيكا والتحكم في الحركة وأجهزة التعليم', 'برمجة PLC وHMI وSCADA للماكينات وخطوط الإنتاج', 'مشغلات المحركات والحساسات ودوائر الأمان ومنطق الإيقاف الطارئ'],
    },
    deliver: {
      en: ['System architecture & costed component list', 'Mechanical, electrical and control design', 'Robot software / PLC programs with source code', 'Commissioning support, manuals and training'],
      ar: ['معمارية النظام وقائمة مكونات مسعّرة', 'التصميم الميكانيكي والكهربائي ونظام التحكم', 'برمجيات الروبوت وبرامج PLC مع الكود المصدري', 'دعم التشغيل وأدلة الاستخدام والتدريب'],
    },
    applications: {
      en: ['Hotel and hospitality service robots', 'Welding and material-handling cells', 'Custom machines and production-line automation', 'Robot safety and supervisory systems'],
      ar: ['روبوتات الخدمة في الفنادق والضيافة', 'خلايا اللحام ومناولة المواد', 'الماكينات الخاصة وأتمتة خطوط الإنتاج', 'أنظمة أمان الروبوتات والإشراف عليها'],
    },
    tech: ['ROS 2', 'Nav2', 'SLAM', 'LiDAR', 'EtherCAT', 'PREEMPT_RT Linux', 'Kinematics', 'AC servos', 'FOC motor control', 'PLC / HMI', 'Siemens TIA Portal', 'MQTT'],
    projects: ['hotel-service-robot', 'cnc-soldering-machine', 'automatic-roller-blind'],
    seo: {
      title: { en: 'Robotics & Automation Engineering — Service Robots, Robot Arms, PLC | MORVEX', ar: 'هندسة الروبوتات والأتمتة — روبوتات خدمة وأذرع روبوتية وPLC | MORVEX' },
      description: {
        en: 'MORVEX designs autonomous service robots, industrial robot arms and PLC/SCADA automation: mechanics, drives, ROS 2 navigation, EtherCAT motion control and safety.',
        ar: 'تصمم MORVEX روبوتات الخدمة الذاتية والأذرع الروبوتية الصناعية وأنظمة الأتمتة بالـ PLC وSCADA: الميكانيكا والمحركات وملاحة ROS 2 والتحكم بالحركة عبر EtherCAT ودوائر الأمان.',
      },
    },
  },
  {
    id: 'embedded-systems',
    icon: 'cpu',
    short: { en: 'Embedded Systems', ar: 'الأنظمة المدمجة' },
    title: { en: 'Embedded Systems & IoT', ar: 'الأنظمة المدمجة وإنترنت الأشياء' },
    summary: {
      en: 'Reliable firmware and connected devices — from a single sensor node to automotive ECUs and fleets reporting to the cloud.',
      ar: 'برمجيات مدمجة موثوقة وأجهزة متصلة — من حساس واحد إلى وحدات تحكم السيارات وأساطيل أجهزة ترسل بياناتها إلى السحابة.',
    },
    intro: {
      en: 'Embedded engineering is at the core of most MORVEX products. We write production firmware for ESP32 and STM32 families, design the radio and bus protocols that connect devices, and make sure they keep working when power, links or sensors misbehave.',
      ar: 'الهندسة المدمجة هي قلب معظم منتجات MORVEX. نكتب برمجيات إنتاجية لعائلات ESP32 وSTM32، ونصمم بروتوكولات الاتصال اللاسلكي والشبكات التي تربط الأجهزة، ونتأكد أنها تستمر في العمل عند اضطراب التغذية أو الاتصال أو الحساسات.',
    },
    items: {
      en: ['ESP32 / ESP32-S3 / C6 and STM32 firmware in C/C++', 'RTOS, low-power design, bootloaders and OTA updates', 'Wi-Fi, BLE, LoRa / Sub-GHz, CAN, Modbus and MQTT', 'Automotive ECUs with AUTOSAR Classic layering', 'Secure messaging with AES-128 and message authentication', 'Sensor fusion, data logging and device dashboards'],
      ar: ['برمجة ESP32 / ESP32-S3 / C6 وSTM32 بلغة C/C++', 'أنظمة RTOS وتصميم منخفض الاستهلاك ومحمّلات إقلاع وتحديث OTA', 'Wi-Fi وBLE وLoRa / Sub-GHz وCAN وModbus وMQTT', 'وحدات تحكم للسيارات بطبقات AUTOSAR Classic', 'رسائل مؤمّنة بتشفير AES-128 والتحقق من الرسائل', 'دمج الحساسات وتسجيل البيانات ولوحات متابعة الأجهزة'],
    },
    deliver: {
      en: ['Documented firmware source code', 'Communication protocol & architecture documents', 'Test reports on real hardware', 'IoT dashboard or mobile app when needed'],
      ar: ['كود برمجيات مدمجة موثق', 'توثيق البروتوكولات ومعمارية النظام', 'تقارير اختبار على الهاردوير الفعلي', 'لوحة تحكم IoT أو تطبيق موبايل عند الحاجة'],
    },
    applications: {
      en: ['Restaurant and retail devices', 'Battery management and energy monitoring', 'Automotive lighting and CAN networks', 'Machine condition monitoring'],
      ar: ['أجهزة المطاعم والتجزئة', 'إدارة البطاريات ومراقبة الطاقة', 'إضاءة السيارات وشبكات CAN', 'مراقبة حالة الماكينات'],
    },
    tech: ['ESP32-S3', 'ESP32-C6', 'STM32', 'C / C++', 'FreeRTOS', 'AUTOSAR Classic', 'CAN 2.0B', 'Sub-GHz / LoRa', 'BLE', 'Wi-Fi', 'MQTT', 'AES-128 / CMAC'],
    projects: ['restaurant-paging-system', 'smart-bms', 'adaptive-headlamp'],
    seo: {
      title: { en: 'Embedded Systems & IoT Development — ESP32, STM32, CAN, AUTOSAR | MORVEX', ar: 'تطوير الأنظمة المدمجة وإنترنت الأشياء — ESP32 وSTM32 وCAN وAUTOSAR | MORVEX' },
      description: {
        en: 'Production firmware and connected devices by MORVEX: ESP32 and STM32, RTOS, LoRa, BLE, CAN and MQTT, automotive ECUs and secure device protocols, tested on real hardware.',
        ar: 'برمجيات مدمجة إنتاجية وأجهزة متصلة من MORVEX: ESP32 وSTM32 وRTOS وLoRa وBLE وCAN وMQTT ووحدات تحكم السيارات وبروتوكولات أجهزة مؤمّنة، مختبرة على الهاردوير الفعلي.',
      },
    },
  },
  {
    id: 'ai-computer-vision',
    icon: 'eye',
    short: { en: 'AI & Computer Vision', ar: 'الذكاء الاصطناعي والرؤية الحاسوبية' },
    title: { en: 'AI & Computer Vision', ar: 'الذكاء الاصطناعي والرؤية الحاسوبية' },
    summary: {
      en: 'Practical AI that runs on real data — object detection, predictive models and intelligent automation, at the edge or in the cloud.',
      ar: 'ذكاء اصطناعي عملي يعمل على بيانات حقيقية — اكتشاف الأجسام والنماذج التنبؤية والأتمتة الذكية، على الجهاز نفسه أو في السحابة.',
    },
    intro: {
      en: 'We build AI as part of an engineered system, not as a demo. That means vision models that drive real hardware, machine-learning estimators with rule-based safety above them, and data pipelines that hold up when the input is noisy or incomplete.',
      ar: 'نبني الذكاء الاصطناعي كجزء من نظام هندسي متكامل، لا كعرض تجريبي. أي نماذج رؤية تتحكم في هاردوير حقيقي، ونماذج تعلم آلي تعلوها قواعد أمان ثابتة، وخطوط بيانات تصمد أمام المدخلات المشوشة أو الناقصة.',
    },
    items: {
      en: ['Object detection and tracking (YOLO, OpenCV)', 'Edge AI on embedded and single-board computers', 'Predictive maintenance, anomaly detection and remaining-life estimation', 'Simulation-based training and validation', 'Assistive vision for wearables', 'LLM / RAG assistants and workflow automation'],
      ar: ['اكتشاف وتتبع الأجسام (YOLO وOpenCV)', 'ذكاء اصطناعي على الأجهزة المدمجة والحواسيب أحادية اللوحة', 'الصيانة التنبؤية واكتشاف الأعطال وتقدير العمر المتبقي', 'التدريب والتحقق باستخدام المحاكاة', 'رؤية مساعدة للأجهزة القابلة للارتداء', 'مساعدات LLM / RAG وأتمتة سير العمل'],
    },
    deliver: {
      en: ['Trained models & evaluation report', 'Data pipeline and inference code', 'Integration with your device or application', 'Monitoring dashboard and model versioning'],
      ar: ['نماذج مدربة وتقرير تقييم', 'خط معالجة البيانات وكود التشغيل', 'الدمج مع جهازك أو تطبيقك', 'لوحة متابعة الأداء وإدارة إصدارات النماذج'],
    },
    applications: {
      en: ['Driver-assistance and adaptive lighting', 'Battery health and state estimation', 'Assistive smart glasses', 'Industrial inspection and monitoring'],
      ar: ['أنظمة مساعدة السائق والإضاءة المتكيفة', 'تقدير صحة البطاريات وحالتها', 'النظارات الذكية المساعدة', 'الفحص والمراقبة الصناعية'],
    },
    tech: ['YOLOv8', 'OpenCV', 'PyTorch', 'scikit-learn', 'LightGBM', 'CARLA', 'Python', 'FastAPI', 'Edge AI', 'Docker'],
    projects: ['market-vision-ai', 'i-vision', 'smart-bms'],
    seo: {
      title: { en: 'AI & Computer Vision Development — Object Detection, Edge AI, Predictive Models | MORVEX', ar: 'تطوير الذكاء الاصطناعي والرؤية الحاسوبية — اكتشاف الأجسام وذكاء الأجهزة والنماذج التنبؤية | MORVEX' },
      description: {
        en: 'MORVEX builds practical AI: YOLO object detection, edge AI, predictive maintenance and battery-health models, integrated with real devices and dashboards.',
        ar: 'تبني MORVEX ذكاءً اصطناعيًا عمليًا: اكتشاف الأجسام بـ YOLO وذكاء الأجهزة المدمجة والصيانة التنبؤية ونماذج صحة البطاريات، مدمجة مع أجهزة ولوحات تحكم حقيقية.',
      },
    },
  },
  {
    id: 'software-development',
    icon: 'code',
    short: { en: 'Software Development', ar: 'تطوير البرمجيات' },
    title: { en: 'Software Development', ar: 'تطوير البرمجيات' },
    summary: {
      en: 'Web platforms, dashboards, APIs and mobile apps — as standalone products, or as the digital side of your device.',
      ar: 'منصات ويب ولوحات تحكم وواجهات API وتطبيقات موبايل — كمنتجات مستقلة أو كالجانب الرقمي لجهازك.',
    },
    intro: {
      en: 'Hardware needs software people can trust. We build the backends that collect device data, the dashboards operators watch every day and the apps customers hold in their hands, with Arabic and English interfaces and clean, documented code.',
      ar: 'يحتاج الهاردوير إلى برمجيات يثق بها الناس. نبني الخوادم التي تجمع بيانات الأجهزة، ولوحات التحكم التي يتابعها المشغلون يوميًا، والتطبيقات التي يحملها العملاء، بواجهات عربية وإنجليزية وكود نظيف وموثق.',
    },
    items: {
      en: ['Web apps and admin dashboards (React, TypeScript)', 'Backends and REST APIs (FastAPI, Node.js, .NET, Laravel)', 'E-commerce stores and online payments (Next.js, Stripe, webhooks)', 'Mobile apps (Flutter, React Native)', 'Device telemetry: MQTT ingestion, time-series storage and alerts', 'ERP, POS and business systems', 'Arabic / English interfaces with right-to-left support'],
      ar: ['تطبيقات ويب ولوحات إدارة (React وTypeScript)', 'خوادم وواجهات REST API (FastAPI وNode.js و.NET وLaravel)', 'متاجر إلكترونية ودفع أونلاين (Next.js وStripe وWebhooks)', 'تطبيقات موبايل (Flutter وReact Native)', 'بيانات الأجهزة: استقبال MQTT وتخزين البيانات الزمنية والتنبيهات', 'أنظمة ERP ونقاط البيع وأنظمة الأعمال', 'واجهات بالعربية والإنجليزية مع دعم الاتجاه من اليمين لليسار'],
    },
    deliver: {
      en: ['Source code & deployment', 'Admin panel and user roles', 'API documentation and automated tests', 'Maintenance & support plans'],
      ar: ['الكود المصدري والنشر على السيرفر', 'لوحة إدارة وصلاحيات مستخدمين', 'توثيق واجهات API واختبارات آلية', 'خطط صيانة ودعم'],
    },
    applications: {
      en: ['Fleet and device monitoring dashboards', 'Robot dispatch and reception consoles', 'Telemetry backends for IoT products', 'Business and operations platforms'],
      ar: ['لوحات متابعة الأجهزة والأساطيل', 'لوحات توجيه الروبوتات وأنظمة الاستقبال', 'خوادم بيانات لمنتجات إنترنت الأشياء', 'منصات الأعمال والعمليات'],
    },
    tech: ['React', 'Next.js', 'TypeScript', 'Node.js', 'NestJS', 'FastAPI', 'Python', '.NET', 'Laravel', 'Flutter', 'Prisma', 'PostgreSQL', 'SQLite', 'Stripe', 'Docker', 'MQTT'],
    projects: ['sprintly-sneaker-store', 'arabic-rtl-storefronts', 'restaurant-pos-accounting'],
    seo: {
      title: { en: 'Software Development — Web Apps, Dashboards, APIs & Mobile | MORVEX', ar: 'تطوير البرمجيات — تطبيقات ويب ولوحات تحكم وواجهات API وموبايل | MORVEX' },
      description: {
        en: 'MORVEX develops web platforms, dashboards, REST APIs and mobile apps, including telemetry backends for connected devices, with Arabic and English interfaces.',
        ar: 'تطور MORVEX منصات الويب ولوحات التحكم وواجهات REST API وتطبيقات الموبايل، ومنها خوادم بيانات للأجهزة المتصلة، بواجهات عربية وإنجليزية.',
      },
    },
  },
  {
    id: 'electronics-engineering',
    icon: 'circuit',
    short: { en: 'Electronics & Engineering Solutions', ar: 'الإلكترونيات والحلول الهندسية' },
    title: { en: 'Electronics & Engineering Solutions', ar: 'الإلكترونيات والحلول الهندسية' },
    summary: {
      en: 'Schematics, PCB layout, enclosures and manufacturing files — the physical product, engineered to pass the factory the first time.',
      ar: 'المخططات الإلكترونية وتصميم لوحات PCB والأغلفة وملفات التصنيع — المنتج المادي مصممًا ليجتاز المصنع من أول مرة.',
    },
    intro: {
      en: 'This is where electronics and mechanics meet. We design the circuit boards, power and charging stages, enclosures and mechanisms together, then deliver the Gerbers, BOM, CAD and drawings a factory needs — including medical and rehabilitation devices built with biomedical engineers on the team.',
      ar: 'هنا تلتقي الإلكترونيات بالميكانيكا. نصمم اللوحات الإلكترونية ودوائر التغذية والشحن والأغلفة والآليات معًا، ثم نسلم ملفات Gerber وقائمة المكونات وملفات CAD والرسومات التي يحتاجها المصنع — ومنها أجهزة طبية وتأهيلية يصممها فريق يضم مهندسين طبيين حيويين.',
    },
    items: {
      en: ['Schematic capture and component selection', 'Multi-layer PCB layout in KiCad and Altium', 'Power, battery charging and RF design', 'Enclosure and mechanism design around the PCB', 'Design for 3D printing, CNC and injection molding', 'Medical and rehabilitation device engineering'],
      ar: ['تصميم المخططات الإلكترونية واختيار المكونات', 'تصميم لوحات PCB متعددة الطبقات على KiCad وAltium', 'دوائر التغذية وشحن البطاريات وتصميم RF', 'تصميم الأغلفة والآليات حول اللوحة الإلكترونية', 'التصميم للطباعة ثلاثية الأبعاد والـ CNC والحقن البلاستيكي', 'هندسة الأجهزة الطبية والتأهيلية'],
    },
    deliver: {
      en: ['Schematics (PDF + source files)', 'Gerbers, drill and pick-and-place files', 'Costed BOM with sourcing options', 'STEP / native CAD, drawings and renders'],
      ar: ['المخططات الإلكترونية (PDF + ملفات المصدر)', 'ملفات Gerber والتثقيب والتجميع', 'قائمة مكونات مسعّرة مع بدائل التوريد', 'ملفات STEP وCAD الأصلية والرسومات والصور'],
    },
    applications: {
      en: ['Consumer products ready for molding', 'Battery-powered and rechargeable devices', 'Custom PCBs for prototypes and pilot batches', 'Medical and assistive devices'],
      ar: ['منتجات استهلاكية جاهزة للقوالب', 'أجهزة تعمل بالبطاريات وقابلة للشحن', 'لوحات PCB مخصصة للنماذج الأولية والدفعات التجريبية', 'الأجهزة الطبية والمساعدة'],
    },
    tech: ['KiCad', 'Altium', 'SolidWorks', 'Fusion 360', 'CadQuery', 'Li-Po charging', 'USB-C', 'DFM', 'Injection molding', '3D printing', 'Blender', 'STEP / DWG'],
    projects: ['restaurant-paging-system', 'pocket-miswak-holder', 'remi-micromouse-board'],
    seo: {
      title: { en: 'Electronics, PCB & Product Engineering — Schematics, Enclosures, DFM | MORVEX', ar: 'هندسة الإلكترونيات ولوحات PCB والمنتجات — مخططات وأغلفة وتصميم للتصنيع | MORVEX' },
      description: {
        en: 'MORVEX designs schematics, multi-layer PCBs, power and charging circuits, enclosures and mold-ready products, delivered with Gerbers, BOM and CAD files.',
        ar: 'تصمم MORVEX المخططات الإلكترونية ولوحات PCB متعددة الطبقات ودوائر التغذية والشحن والأغلفة والمنتجات الجاهزة للقوالب، مع تسليم ملفات Gerber وقائمة المكونات وملفات CAD.',
      },
    },
  },
];

export function getService(id: string | undefined): Service | undefined {
  return services.find((s) => s.id === id);
}
