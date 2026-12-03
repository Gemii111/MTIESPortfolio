export const companyProfile = {
  brandName: 'MTI ENGINEERING SOLUTIONS',
  brandSubtitle: {
    en: 'Software Engineering Department',
    ar: 'قسم السوفت وير',
  },
  tagline: {
    en: 'INNOVATION • PEOPLE • SOLUTIONS',
    ar: 'ابتكار • كوادر • حلول هندسية',
  },
  logo: '/brand/app_icon_logo.png',
  emblem: '/brand/app_icon_full_bleed.png',
  heroImage: '/brand/mti_blueprint_night.jpg',
  buildingImage: '/brand/mti_building_exterior.jpg',
  email: 'software@mti-engineering.com',
  whatsappUrl: 'https://wa.me/201000000000',
  location: {
    en: 'Egypt',
    ar: 'مصر',
  },
};

export const teamMembers = [
  {
    id: 'ahmed-soliman',
    initials: { en: 'AS', ar: 'أ س' },
    name: {
      en: 'Ahmed Soliman',
      ar: 'أحمد سليمان',
    },
    role: {
      en: 'Senior Software & Application Support Engineer',
      ar: 'مهندس أول برمجيات ودعم الأنظمة',
    },
    experience: {
      en: '4+ Years Exp.',
      ar: '+4 سنوات خبرة',
    },
    bio: {
      en: 'Software & Application Support Engineer with 4+ years of experience in enterprise system integration, troubleshooting, and database-driven applications—contributing to major infrastructure projects including the Suez Canal Tunnels automated toll and ticketing system.',
      ar: 'مهندس برمجيات ودعم تطبيقات بخبرة تتجاوز 4 سنوات في دعم وتكامل الأنظمة المؤسسية وقواعد البيانات وإدارة الخوادم، مع مساهمة أساسية في مشاريع البنية التحتية ومنها منظومة تحصيل رسوم وتذاكر أنفاق قناة السويس وتكامل أنظمة المراقبة والتحكم في الدخول.',
    },
    skills: [
      'C# / .NET / WPF',
      'SQL Server & MongoDB',
      'VMware vSphere & Windows Server',
      'IIS & Enterprise SLA Support',
      'ERP Implementation',
      'Access Control / BMS / VMS / LPR',
    ],
  },
  {
    id: 'khaled-gamal',
    initials: { en: 'KG', ar: 'خ ج' },
    name: {
      en: 'Khaled Gamal',
      ar: 'خالد جمال',
    },
    role: {
      en: 'Senior Software & Application Support Engineer',
      ar: 'مهندس أول برمجيات ودعم الأنظمة',
    },
    experience: {
      en: '4+ Years Exp.',
      ar: '+4 سنوات خبرة',
    },
    bio: {
      en: 'Software & Application Support Engineer with 4+ years of experience maintaining 99.9% uptime and 90% SLA resolution while building .NET/WPF desktop apps, Flutter mobile apps, Python/FastAPI backends, and production computer-vision pipelines (YOLOv8, InsightFace, ONNX).',
      ar: 'مهندس برمجيات ودعم تطبيقات بخبرة تتجاوز 4 سنوات في تطوير ودعم تطبيقات الشركات بمعدل استقرار 99.9% والتزام SLA بنسبة 90%، وتطوير تطبيقات .NET/WPF وموبايل Flutter وخدمات Python/FastAPI وأنظمة الرؤية الحاسوبية بـ YOLOv8 و InsightFace و ONNX.',
    },
    skills: [
      '.NET / WPF / C#',
      'Flutter & React',
      'Python / FastAPI',
      'SQL Server / MongoDB / PostgreSQL',
      'YOLOv8 / InsightFace / OpenCV / ONNX',
      'Windows, Network & SLA Support',
    ],
  },
  {
    id: 'abdelhamid-ismail',
    initials: { en: 'AI', ar: 'ع إ' },
    name: {
      en: 'Abdelhamid Ismail',
      ar: 'عبد الحميد إسماعيل',
    },
    role: {
      en: 'Software Developer',
      ar: 'مطور برمجيات',
    },
    experience: {
      en: 'Software Team',
      ar: 'فريق التطوير',
    },
    bio: {
      en: 'Software Developer on the MTI Software Department team, contributing to application modules, backend API integrations, UI implementation, and quality verification across enterprise projects.',
      ar: 'مطور برمجيات ضمن فريق التطوير بقسم السوفت وير في MTI، يشارك في بناء الوحدات البرمجية، ربط الـ APIs وقواعد البيانات، وتنفيذ اختبارات الجودة والتشغيل للمشاريع.',
    },
    skills: [
      'C# / .NET',
      'REST APIs',
      'SQL Server',
      'Web & UI Development',
      'QA & System Integration',
    ],
  },
  {
    id: 'ahmed-emad',
    initials: { en: 'AE', ar: 'أ ع' },
    name: {
      en: 'Ahmed Emad',
      ar: 'أحمد عماد',
    },
    role: {
      en: 'Software Developer',
      ar: 'مطور برمجيات',
    },
    experience: {
      en: 'Software Team',
      ar: 'فريق التطوير',
    },
    bio: {
      en: 'Software Developer on the MTI Software Department team, focusing on feature development, frontend and mobile interfaces, database integration, and field deployment support.',
      ar: 'مطور برمجيات ضمن فريق التطوير بقسم السوفت وير في MTI، يشارك في تطوير المميزات الجديدة، بناء واجهات الويب والموبايل، وربط قواعد البيانات ودعم النشر في المواقع.',
    },
    skills: [
      'C# / .NET',
      'Flutter / Frontend',
      'Database Integration',
      'UI Components',
      'Deployment & Testing',
    ],
  },
];

export const projects = [
  {
    id: 'deepguard-vms',
    code: 'PRJ-01',
    title: {
      en: 'DeepGuard Enterprise VMS',
      ar: 'نظام إدارة الكاميرات والمراقبة DeepGuard Enterprise VMS',
    },
    clientSector: {
      en: 'Enterprise Video Surveillance & AI Security',
      ar: 'أنظمة المراقبة الأمنية وإدارة الفيديو VMS',
    },
    categories: ['enterprise', 'desktop', 'web', 'ai'],
    deliveryStatus: 'in-progress',
    completion: 60,
    handoverDate: {
      en: 'In Development • 60% Completed (Not Delivered Yet)',
      ar: 'قيد التنفيذ • مكتمل بنسبة 60%',
    },
    summary: {
      en: 'Distributed enterprise-grade Video Management System engineered on .NET 9, WebRTC SFU, in-process MPEG-TS archiving, SQL/Gateway failover clustering, YOLOv5 ANPR, and an extensible WPF Plugin SDK.',
      ar: 'نظام إدارة كاميرات ومراقبة موزع (Enterprise VMS) مبني على .NET 9 و WebRTC SFU، مع تسجيل مباشر MPEG-TS بدون ffmpeg خارجي، و Failover Clustering، والتعرف على لوحات السيارات بـ YOLOv5، و SDK لإضافات الشركاء.',
    },
    platforms: ['WPF Desktop (.NET 9)', 'Web Portal (:5000)', 'Windows Services', 'Plugin SDK'],
    techStack: [
      '.NET 9 / C#',
      'WPF',
      'ASP.NET Core',
      'SignalR',
      'SQL Server',
      'EF Core 9 + Dapper',
      'WebRTC (SIPSorcery)',
      'RTSP / ONVIF',
      'LibVLCSharp',
      'Redis',
      'Python YOLOv5',
      'PowerShell Installer',
    ],
    // Add screenshot objects here when ready: { src: '/projects/deepguard/1.png', caption: { ar: '...', en: '...' } }
    images: [
      {
        src: '/projects/deepGuardVMS/02_DeepGuard_Live/01_Live_Command_Center_Home.png',
        group: 'DeepGuard Live',
        caption: {
          ar: 'DeepGuard Live — الشاشة الرئيسية لمركز المتابعة والتحكم',
          en: 'DeepGuard Live — Command Center Home',
        },
      },
      {
        src: '/projects/deepGuardVMS/02_DeepGuard_Live/02_Live_Monitoring_Matrix_Timeline.png',
        group: 'DeepGuard Live',
        caption: {
          ar: 'DeepGuard Live — مصفوفة العرض المباشر والـ Timeline المتزامن',
          en: 'DeepGuard Live — Multi-View Monitoring Matrix & Synchronized Timeline',
        },
      },
      {
        src: '/projects/deepGuardVMS/02_DeepGuard_Live/03_ANPR_Plates_And_ActiveGuard.png',
        group: 'DeepGuard Live',
        caption: {
          ar: 'DeepGuard Live — قراءة اللوحات ANPR وتنبيهات Active Guard اللحظية',
          en: 'DeepGuard Live — ANPR License Plates & Active Guard Alerts',
        },
      },
      {
        src: '/projects/deepGuardVMS/02_DeepGuard_Live/04_Forensic_Evidence_Exporter.png',
        group: 'DeepGuard Live',
        caption: {
          ar: 'DeepGuard Live — أداة استخراج الأدلة والمقاطع المسجلة',
          en: 'DeepGuard Live — Forensic Evidence Exporter',
        },
      },
      {
        src: '/projects/deepGuardVMS/01_VMS_Server/01_Server_Command_Hub.png',
        group: 'VMS.Server',
        caption: {
          ar: 'VMS.Server — لوحة إدارة السيرفر المركزي والخدمات',
          en: 'VMS.Server — Server Command Hub',
        },
      },
      {
        src: '/projects/deepGuardVMS/01_VMS_Server/02_Device_Topology_And_Config.png',
        group: 'VMS.Server',
        caption: {
          ar: 'VMS.Server — خريطة الأجهزة وإعدادات الكاميرات',
          en: 'VMS.Server — Device Topology & Configuration',
        },
      },
      {
        src: '/projects/deepGuardVMS/01_VMS_Server/03_Cluster_Failover_DualSQL_HA.png',
        group: 'VMS.Server',
        caption: {
          ar: 'VMS.Server — إعدادات Cluster Failover ومزامنة Dual SQL HA',
          en: 'VMS.Server — Cluster Failover & Dual SQL High Availability',
        },
      },
      {
        src: '/projects/deepGuardVMS/01_VMS_Server/04_Archiver_HotCold_Standby_Farm.png',
        group: 'VMS.Server',
        caption: {
          ar: 'VMS.Server — إدارة وحدات الأرشفة Hot/Cold Standby Farm',
          en: 'VMS.Server — Archiver Hot/Cold Standby Farm',
        },
      },
      {
        src: '/projects/deepGuardVMS/03_Web_VMS/01_Web_Overview_Diagnostics.png',
        group: 'Web VMS',
        caption: {
          ar: 'Web VMS — لوحة المتابعة والتشخيص عبر المتصفح',
          en: 'Web VMS — Overview & System Diagnostics',
        },
      },
      {
        src: '/projects/deepGuardVMS/03_Web_VMS/02_Web_Directory_And_Archiver_Nodes.png',
        group: 'Web VMS',
        caption: {
          ar: 'Web VMS — دليل السيرفرات وعقد الأرشفة Archiver Nodes',
          en: 'Web VMS — Directory & Archiver Nodes',
        },
      },
      {
        src: '/projects/deepGuardVMS/03_Web_VMS/03_Web_Dual_SQL_Core_HA.png',
        group: 'Web VMS',
        caption: {
          ar: 'Web VMS — مراقبة حالة قواعد البيانات Dual SQL Core HA',
          en: 'Web VMS — Dual SQL Core High Availability Monitor',
        },
      },
      {
        src: '/projects/deepGuardVMS/03_Web_VMS/04_Web_Storage_Infrastructure.png',
        group: 'Web VMS',
        caption: {
          ar: 'Web VMS — مراقبة البنية التحتية للتخزين والمساحات',
          en: 'Web VMS — Storage Infrastructure Monitor',
        },
      },
      {
        src: '/projects/deepGuardVMS/03_Web_VMS/05_Web_ANPR_Intelligence.png',
        group: 'Web VMS',
        caption: {
          ar: 'Web VMS — لوحة متابعة قراءات اللوحات ANPR Intelligence',
          en: 'Web VMS — ANPR Intelligence Portal',
        },
      },
    ],
    scopeWorkedOn: [
      {
        label: {
          en: 'VMS.Core — Shared Models, EF Core 9/Dapper, Zero-IP Discovery (UDP 45321 & mDNS), AES Encryption, ONVIF & PTZ',
          ar: 'VMS.Core — قاعدة البيانات (EF Core 9 + Dapper)، الاكتشاف التلقائي للشبكة بدون IP، تشفير البيانات، وبروتوكول ONVIF و PTZ',
        },
        done: true,
        progress: 85,
      },
      {
        label: {
          en: 'VMS.Server (:7260) — Central REST API, SignalR Hubs, RBAC (BCrypt), Cluster Failover & VIP, SQL Mirror Sync & Server Studio',
          ar: 'VMS.Server (:7260) — السيرفر المركزي، SignalR، الصلاحيات، الـ Cluster Failover و VIP، مزامنة SQL، وواجهة Server Studio',
        },
        done: false,
        progress: 65,
      },
      {
        label: {
          en: 'VMS.Gateway (:7261) — ProStream 1-to-N RTSP Ingest, WebRTC SFU, Pure C# H264 MPEG-TS Archiver, HTTP Playback & Clock Sync',
          ar: 'VMS.Gateway (:7261) — سحب بث RTSP مرة واحدة وتوزيعه لـ WebRTC SFU، أرشفة MPEG-TS بالـ C#، والتشغيل الزمني المتزامن',
        },
        done: false,
        progress: 60,
      },
      {
        label: {
          en: 'AI & Analytics — Python YOLOv5 ANPR (run_anpr.py / best.pt) & Real-Time Video Motion Detection (VMD)',
          ar: 'الذكاء الاصطناعي — قراءة لوحات السيارات بـ YOLOv5 ANPR وكشف الحركة اللحظي VMD مع تنبيهات الكاميرات',
        },
        done: false,
        progress: 55,
      },
      {
        label: {
          en: 'DeepGuardLiveProject — WPF Operator Workstation, Multi-View Layouts, Timeline & Evidence Export, Embedded Hub (:8001)',
          ar: 'DeepGuardLiveProject — برنامج المشغل WPF، تقسيم الشاشات، الـ Timeline واستخراج الفيديوهات، وشاشة المتابعة اللحظية',
        },
        done: false,
        progress: 55,
      },
      {
        label: {
          en: 'DeepGuardWebVMS_App (:5000) — Razor Pages Web Portal (Overview, SiteServer, Storage, Database, ANPR) + SignalR',
          ar: 'DeepGuardWebVMS_App (:5000) — بوابة الويب الإدارية لمراقبة السيرفرات والتخزين وقاعدة البيانات والـ ANPR لحظياً',
        },
        done: false,
        progress: 50,
      },
      {
        label: {
          en: 'DeepGuard.Plugin.Sdk — IDeepGuardPlugin Contract, Live Player Embedding, PTZ Control & Active Guard Floating Alerts',
          ar: 'DeepGuard.Plugin.Sdk — حزمة SDK للمطورين والشركاء لإضافة شاشات، تشغيل كاميرات، وإرسال تنبيهات Active Guard',
        },
        done: false,
        progress: 60,
      },
      {
        label: {
          en: 'Enterprise Installer — Setup.exe / PowerShell Wizard (Server+Client, Server Only, Client Only, SQL Bootstrap & Services)',
          ar: 'برنامج التثبيت (Setup.exe / PowerShell) — تثبيت تلقائي للسيرفر والعميل وتجهيز SQL Server وخدمات الويندوز والفايروول',
        },
        done: false,
        progress: 45,
      },
    ],
    highlights: {
      en: [
        'ProStream 1-Ingest-to-N-Sinks pipeline: single RTSP pull fans out simultaneously to WebRTC SFU, TCP MPEG-TS relay, and disk archiving',
        'Process-free Pure C# H264MpegTsMuxer using ArrayPool<byte> — avoids spawning external ffmpeg.exe per camera',
        'High availability failover clustering with Virtual Cluster IP, SQL mirror sync, and Hot-Standby catch-up sync',
        'Zero-IP LAN service discovery via UDP Broadcast (45321), mDNS (Makaretu.Dns), and SQL Server registry',
        'Gateway-calibrated UTC clock-drift compensation (/api/gateways/server-time) for synchronized multi-camera playback',
      ],
      ar: [
        'سحب بث RTSP واحد من الكاميرا وتوزيعه في نفس الوقت على WebRTC SFU والتسجيل على الهارد بدون تكرار الاتصال بالكاميرا',
        'مُجمّع MPEG-TS مكتوب بالكامل بـ C# (ArrayPool<byte>) لتسجيل مقاطع .ts بدون تشغيل ffmpeg.exe منفصل لكل كاميرا',
        'نظام High Availability & Failover كامل بين السيرفرات مع Virtual Cluster IP ومزامنة قواعد البيانات والتسجيلات الناقصة',
        'اكتشاف تلقائي للسيرفرات على الشبكة بدون كتابة IPs عن طريق UDP Broadcast (45321) و mDNS',
        'مزامنة التوقيت (Clock Drift Compensation) لضمان دقة العرض المباشر والرجوع إلى التسجيلات بين الكاميرات',
      ],
    },
    ports: [
      { service: 'VMS.Server', port: '7260 / 7263', role: { en: 'Management REST API & SignalR Hubs', ar: 'واجهة الإدارة API و SignalR' } },
      { service: 'VMS.Gateway', port: '7261', role: { en: 'Media Engine, Playback & YOLOv5 ANPR', ar: 'محرك الفيديو والتسجيل و ANPR' } },
      { service: 'DeepGuardWebVMS', port: '5000', role: { en: 'Web Management Portal (Razor Pages)', ar: 'لوحة متابعة الويب' } },
      { service: 'DeepGuardLive Hub', port: '8001', role: { en: 'In-app Operator SignalR Hub', ar: 'Hub داخلي لبرنامج التشغيل' } },
      { service: 'LAN Discovery', port: 'UDP 45321 + mDNS', role: { en: 'Zero-IP Auto Discovery', ar: 'اكتشاف السيرفرات تلقائياً' } },
    ],
    liveUrl: '',
  },
  {
    id: 'prime-anpr-intelligence',
    code: 'PRJ-02',
    title: {
      en: 'Prime ANPR Intelligence (Milestone XProtect Plugin)',
      ar: 'نظام قراءة لوحات السيارات Prime ANPR Intelligence لـ Milestone XProtect',
    },
    clientSector: {
      en: 'ANPR / LPR & Milestone XProtect Integration',
      ar: 'التعرف التلقائي على اللوحات ANPR وتكامل Milestone XProtect',
    },
    categories: ['enterprise', 'desktop', 'ai'],
    deliveryStatus: 'delivered',
    completion: 100,
    handoverDate: {
      en: 'Delivered • Production Deployed Across 3 Sites',
      ar: 'تم التسليم بالكامل • يعمل في 3 جهات',
    },
    deployments: {
      en: ['Military Entity', 'Security Agency', 'Exhibition Grounds'],
      ar: ['الكيان العسكري', 'جهاز الأمن', 'أرض المعارض'],
    },
    summary: {
      en: 'Production-grade ANPR/LPR platform built as a Milestone XProtect MIP plugin. Captures plate events from Dahua ITC, IPRO/Panasonic, Axis, and ARH cameras, streams them live into Smart Client via .NET 8 SignalR, stores searchable history in MongoDB + disk index, and triggers real-time watchlist, speeding, and wrong-direction alarms.',
      ar: 'منظومة ANPR/LPR متكاملة مبنية كإضافة رسمية داخل Milestone XProtect Smart Client. تستقبل قراءات اللوحات من كاميرات Dahua و IPRO و Axis و ARH وتعرضها لحظياً عبر SignalR، مع أرشفة منظمة في MongoDB والقرص الصلب، وتنبيهات فورية للقوائم السوداء ومخالفات السرعة والسير العكسي ونوع ولون المركبة.',
    },
    platforms: ['Milestone Smart Client (WPF)', '.NET 8 SignalR Hub', 'Windows Camera Services', 'MongoDB + Disk Store'],
    techStack: [
      'Milestone MIP SDK',
      'C# / WPF',
      '.NET Framework 4.8',
      '.NET 8 (SignalR Hub)',
      'MongoDB 2.24',
      'MaterialDesign & LiveCharts',
      'Dahua ITC / IPRO / Axis / ARH',
      'EPPlus & PDFsharp',
    ],
    coverImage: '/projects/anpr/01_live_monitoring.png',
    images: [
      {
        src: '/projects/anpr/01_live_monitoring.png',
        group: 'المراقبة المباشرة Live',
        caption: {
          ar: '01 — المراقبة المباشرة ورصد اللوحات لحظياً داخل Milestone Smart Client',
          en: '01 — Live Monitoring & Real-Time Plate Feed in Milestone Smart Client',
        },
      },
      {
        src: '/projects/anpr/02_live_speed_alerts.png',
        group: 'المراقبة المباشرة Live',
        caption: {
          ar: '02 — المراقبة المباشرة مع تنبيهات تجاوز السرعة الفورية (SPEED)',
          en: '02 — Live Plate Stream with Instant Speed Violation Alerts',
        },
      },
      {
        src: '/projects/anpr/03_live_gates_feed.png',
        group: 'المراقبة المباشرة Live',
        caption: {
          ar: '03 — بث كاميرات الدخول والخروج للبوابات مع بيانات الماركة والموديل واللون',
          en: '03 — Entry/Exit Gate Feeds with Vehicle Make, Model & Color',
        },
      },
      {
        src: '/projects/anpr/04_search_forensics.png',
        group: 'البحث والمخالفات',
        caption: {
          ar: '04 — شاشة البحث المتقدم باللوحة والماركة واللون والكاميرا وتصدير PDF',
          en: '04 — Forensic Search by Plate, Make, Color, Camera & PDF Export',
        },
      },
      {
        src: '/projects/anpr/05_event_intelligence.png',
        group: 'البحث والمخالفات',
        caption: {
          ar: '05 — تفاصيل الحدث: صورة المركبة كاملة، لقطة اللوحة، وإطار السائق',
          en: '05 — Event Intelligence Detail: Full Scene, Plate Crop & Driver Frame',
        },
      },
      {
        src: '/projects/anpr/06_speed_violations.png',
        group: 'البحث والمخالفات',
        caption: {
          ar: '06 — سجلات مخالفات السرعة مع مقارنة السرعة المحددة وتصدير PDF',
          en: '06 — Speed Violations Registry with Enforcement Details & PDF Export',
        },
      },
      {
        src: '/projects/anpr/07_wrong_way_violations.png',
        group: 'البحث والمخالفات',
        caption: {
          ar: '07 — سجلات مخالفات السير عكس الاتجاه (WrongWay)',
          en: '07 — Wrong-Way Direction Violations Registry',
        },
      },
      {
        src: '/projects/anpr/08_analytics_overview.png',
        group: 'التحليلات والرسوم البيانية',
        caption: {
          ar: '08 — لوحة تحليلات ANPR: إجمالي المرور، دقة OCR، ومؤشرات المخالفات',
          en: '08 — ANPR Analytics Dashboard: Traffic Totals, OCR Accuracy & Trends',
        },
      },
      {
        src: '/projects/anpr/09_analytics_distributions.png',
        group: 'التحليلات والرسوم البيانية',
        caption: {
          ar: '09 — الرسوم البيانية لتوزيع أنواع وألوان وماركات المركبات والمنحنى الزمني',
          en: '09 — Vehicle Type, Color, Make Distributions & Time-Series Charts',
        },
      },
    ],
    scopeWorkedOn: [
      {
        label: {
          en: 'ANPRPlugin & ANPRplug — Milestone MIP Plugin + WPF Smart Client UI (Live, Search, Speeding, Wrong Direction, Charts, Watch List, Setup, Alarm Center)',
          ar: 'ANPRPlugin & ANPRplug — واجهة Smart Client كاملة (مراقبة لايف، بحث، مخالفات سرعة، سير عكسي، رسوم بيانية، قوائم مراقبة، إعدادات، ومركز إنذارات)',
        },
        done: true,
        progress: 100,
      },
      {
        label: {
          en: 'MTI.Hub.Server & MTI_Hub_DLL — ASP.NET Core 8 SignalR Realtime Bus with Auto-Reconnect, Group Rejoin & Heartbeat',
          ar: 'MTI.Hub.Server & MTI_Hub_DLL — سيرفر بث لحظي .NET 8 SignalR مع إعادة اتصال تلقائية ومجموعات البث والـ Heartbeat',
        },
        done: true,
        progress: 100,
      },
      {
        label: {
          en: 'Camera Ingestion Services — Multi-Vendor Windows Services for Dahua ITC (attachFileProc), IPRO / Panasonic, Axis & ARH',
          ar: 'خدمات سحب الكاميرات — خدمات ويندوز موحدة لكاميرات Dahua ITC و IPRO / Panasonic و Axis و ARH',
        },
        done: true,
        progress: 100,
      },
      {
        label: {
          en: 'ANPR_Backend & Image Index — MongoDB PasserData + Disk Store (PasserImageIndex) with UNC Remote Remapping',
          ar: 'ANPR_Backend وتخزين الصور — قاعدة بيانات MongoDB مع فهرسة الصور على الهارد (PasserImageIndex) وربط UNC للأجهزة البعيدة',
        },
        done: true,
        progress: 100,
      },
      {
        label: {
          en: 'Watchlist, Forensics & Bilingual Reporting — Blacklist/Whitelist Excel Import, Vehicle Make/Model/Color Search, Arabic PDF & Excel Export',
          ar: 'التقارير والبحث المتقدم — استيراد القوائم بـ Excel، بحث بالموديل واللون والماركة، وتصدير تقارير PDF بالعربي و Excel',
        },
        done: true,
        progress: 100,
      },
      {
        label: {
          en: 'Production Deployment & Handover — Deployed & Delivered at Military Entity, Security Agency, and Exhibition Grounds',
          ar: 'التشغيل والتسليم الفعلي — تم التنفيذ والتسليم بنجاح في الكيان العسكري، جهاز الأمن، وأرض المعارض',
        },
        done: true,
        progress: 100,
      },
    ],
    highlights: {
      en: [
        'Unified multi-vendor camera ingestion (Dahua ITC, IPRO / Panasonic, Axis, ARH) into one PassingCar transaction pipeline',
        'Hybrid MongoDB + disk image storage (PasserImageIndex) preventing database bloat while serving remote Smart Clients over UNC paths',
        'Real-time SignalR fan-out into Milestone Smart Client with instant toast alarms for Blacklist, Whitelist, Speeding & Wrong Direction',
        'Vehicle intelligence tracking plate text alongside vehicle make, model, and color with full crop/full/driver image inspection',
        'Bilingual Arabic / English Smart Client UI with LiveCharts analytics and Arabic-font PDFsharp & EPPlus Excel reporting',
      ],
      ar: [
        'توحيد بيانات كاميرات متعددة الأنواع (Dahua ITC، IPRO/Panasonic، Axis، ARH) داخل نموذج موحد داخل Milestone XProtect',
        'نظام تخزين هجين ذكي للصور على الهارد وفهرستها في MongoDB (PasserImageIndex) لمنع تضخم قاعدة البيانات مع دعم الوصول عبر الشبكة UNC',
        'تنبيهات لحظية داخل Smart Client عبر SignalR لمخالفات السرعة، السير العكسي، والقوائم السوداء والبيضاء',
        'عرض وتحليل بيانات السيارة بالكامل (رقم اللوحة، الماركة، الموديل، اللون) مع صور اللوحة والسيارة كاملة والسائق',
        'واجهة ثنائية اللغة عربي/إنجليزي مع رسوم بيانية LiveCharts وتصدير تقارير PDF بالعربي وملفات Excel',
      ],
    },
    ports: [
      { service: 'MTI.Hub.Server', port: '.NET 8 SignalR', role: { en: 'Real-time plate & alarm fan-out', ar: 'بث القراءات والإنذارات لحظياً' } },
      { service: 'ANPR_Backend', port: 'MongoDB 2.24', role: { en: 'PasserData & PasserImageIndex', ar: 'سجل المرور وفهرس الصور' } },
      { service: 'Camera Services', port: 'Windows Services', role: { en: 'Dahua ITC / IPRO / Axis / ARH ingest', ar: 'استقبال أحداث الكاميرات' } },
      { service: 'MIP Plugin', port: 'Smart Client', role: { en: 'Workspace, View Item & Alarm Center', ar: 'إضافة داخل Milestone Smart Client' } },
    ],
    liveUrl: '',
  },
  {
    id: 'mti-enterprise-erp',
    code: 'PRJ-03',
    title: {
      en: 'MTI Enterprise ERP & MTIES Mobile Platform',
      ar: 'منظومة MTI Enterprise ERP وتطبيق الموبايل MTIES',
    },
    clientSector: {
      en: 'Enterprise ERP, Contracting & Field Operations (Web + Backend + Flutter)',
      ar: 'نظام إدارة الشركات والمواقع الميدانية (ERP + تطبيق الموبايل MTIES)',
    },
    categories: ['enterprise', 'web', 'mobile', 'ai'],
    deliveryStatus: 'in-progress',
    completion: 70,
    handoverDate: {
      en: 'Overall ERP 70% • MTIES Mobile v1.0.0+15 (~94%) • 108/108 Tests Passing',
      ar: 'اكتمال المنظومة 70% • تطبيق الموبايل MTIES مكتمل ~94% (قيد الاستكمال)',
    },
    summary: {
      en: 'Full-stack enterprise ERP & smart field operations ecosystem uniting a .NET 8 Clean Architecture API (46 controllers, 135+ RBAC permissions), Next.js 14 executive web portal, and the MTIES Flutter mobile app (v1.0.0+15, 140 Dart files across 26 modules) featuring Offline-First batch sync, biometric vault login, 4-tab approvals center, custody tracking, and MTI Intelligence 2.0 AI.',
      ar: 'منظومة ERP متكاملة تجمع بين خادم .NET 8 (46 Controller و +135 صلاحية)، بوابة ويب Next.js 14، وتطبيق الموبايل MTIES بـ Flutter (إصدار 1.0.0+15 — 140 ملف Dart و 26 وحدة بنسبة اكتمال ~94%). يدعم التطبيق العمل دون اتصال بالإنترنت (Offline-First) مع مزامنة ذكية للحضور والتقارير والمصروفات، وتسجيل الدخول بالبصمة و WhatsApp OTP، ومركز اعتمادات من 4 تبويبات، ومتابعة المخازن وعهد أجهزة الفحص، ومساعد ذكاء اصطناعي ميداني.',
    },
    platforms: ['MTIES Flutter Mobile (v1.0.0+15)', 'Next.js 14 Web App', '.NET 8 REST API + SignalR', 'Docker / Nginx'],
    techStack: [
      '.NET 8 / C# 12',
      'Next.js 14.2 + TypeScript',
      'Flutter + Dart 3.7 (140 files)',
      'BLoC / Cubit + Dio',
      'SQL Server (EF Core 8)',
      'SignalR WebSockets',
      'Offline-First Sync (Idempotent)',
      'Biometrics + WhatsApp OTP',
      'Backblaze B2 & Firebase FCM',
      'Gemini / OpenAI / Claude / Ollama',
      'Docker & xUnit (108/108)',
    ],
    images: [
      {
        src: '/projects/mties/02_dashboard_engineer_mockup.jpg',
        group: 'MTIES Mobile App',
        caption: {
          ar: 'MTIES — لوحة القيادة التنفيذية لمهندس الموقع وحالة SignalR اللحظية',
          en: 'MTIES — Site Engineer Executive Dashboard & Live SignalR Status',
        },
      },
      {
        src: '/projects/mties/01_login_biometric_mockup.jpg',
        group: 'MTIES Mobile App',
        caption: {
          ar: 'MTIES — شاشة تسجيل الدخول والخزنة البيومترية (البصمة / Face ID)',
          en: 'MTIES — Login Screen & Persistent Biometric Vault',
        },
      },
      {
        src: '/projects/mties/03_approvals_center_mockup.jpg',
        group: 'MTIES Mobile App',
        caption: {
          ar: 'MTIES — مركز الاعتمادات والموافقات التنفيذي (4 تبويبات موحدة)',
          en: 'MTIES — Executive Approvals Center (Reports, Materials, Expenses, Overtime)',
        },
      },
      {
        src: '/projects/mties/04_materials_accounting_dual_mockup.jpg',
        group: 'MTIES Mobile App',
        caption: {
          ar: 'MTIES — منظومة المواد وعهد أجهزة الفحص + الإدارة المالية والمستخلصات',
          en: 'MTIES — Materials / Equipment Custody & Accounting Showcase',
        },
      },
      {
        src: '/projects/mties/05_ai_assistant_mockup.jpg',
        group: 'MTIES Mobile App',
        caption: {
          ar: 'MTIES — المساعد الهندسي الذكي MTI Intelligence 2.0 لتشخيص الأعطال',
          en: 'MTIES — MTI Intelligence 2.0 Field AI Diagnostic Assistant',
        },
      },
      {
        src: '/projects/mties/06_attendance_chat_dual_mockup.jpg',
        group: 'MTIES Mobile App',
        caption: {
          ar: 'MTIES — الحضور والمزامنة أوفلاين (دورة 24/25) + الشات الفوري الشامل',
          en: 'MTIES — Offline Attendance (Cycle 24/25) & Real-Time Unified Chat',
        },
      },
    ],
    scopeWorkedOn: [
      {
        label: {
          en: 'MTIES Flutter Mobile App (v1.0.0+15) — 140 Dart Files, 26 Feature Modules, BLoC/Cubit, Biometric Vault, Offline-First Sync & Apple Light UI',
          ar: 'تطبيق الموبايل MTIES بـ Flutter (140 ملف Dart / 26 موديول) — بصمة دائمة، Offline-First Sync، شات صوتي، ومركز اعتمادات (مكتمل ~94%)',
        },
        done: true,
        progress: 94,
      },
      {
        label: {
          en: '.NET 8 Clean Architecture Backend — 46 REST Controllers, 135+ RBAC Permissions, ResourceScopeEngine & WhatsApp 2FA OTP',
          ar: 'الخادم الخلفي بـ .NET 8 Clean Architecture — 46 Controller، أكثر من 135 صلاحية RBAC، عزل النطاق، وتأكيد WhatsApp OTP',
        },
        done: true,
        progress: 90,
      },
      {
        label: {
          en: 'Next.js 14 Executive Web App — 14 Feature Domains, 29 Typed API Clients, Bilingual EN/AR RTL & Inline Media Preview',
          ar: 'واجهة الويب بـ Next.js 14 و TypeScript — 14 قسم متكامل، دعم عربي/إنجليزي RTL، ومعاينة فورية للصور والـ PDF وملفات الأوفيس',
        },
        done: false,
        progress: 75,
      },
      {
        label: {
          en: 'Site Operations, Daily Reports & Cycle-25 Attendance — Offline Batch Punches (clientPunchId Idempotency), GPS/Biometrics & PDF Export',
          ar: 'المواقع والتقارير اليومية والحضور — بصمات ومصروفات أوفلاين بدون تكرار (Idempotency)، تقارير بالصور PDF، ودورة رواتب 24/25',
        },
        done: true,
        progress: 92,
      },
      {
        label: {
          en: 'Approvals Center, Materials Custody & Accounting — 4-Tab Approvals, Fluke/Fujikura Device Custody, Expenses Review/Pay & Invoices',
          ar: 'مركز الاعتمادات والمخازن والحسابات — اعتماد التقارير والمواد والإضافي لحظياً، عهد أجهزة الفحص (Fluke / Fujikura)، والمستخلصات',
        },
        done: false,
        progress: 75,
      },
      {
        label: {
          en: 'Technical Office (EDMS), BI Analytics & RACI — Drawings, Datasheets, BOQ, Audit Logs & Server BI Export Integration',
          ar: 'المكتب الفني والرقابة والتحليلات — اللوحات، الـ Datasheets، جداول الكميات BOQ، الهيكل التنظيمي RACI، واستكمال ربط تقارير BI',
        },
        done: false,
        progress: 68,
      },
      {
        label: {
          en: 'MTI Intelligence 2.0 (AI & RAG) — Gemini, OpenAI, Claude & Local Ollama, Image/File Fault Diagnosis, Quotas & PDF/Office Export',
          ar: 'المساعد الذكي MTI Intelligence 2.0 — تشخيص أعطال الكاميرات والشبكات بالصور والملفات (Gemini/OpenAI/Claude/Ollama) وتصدير PDF',
        },
        done: false,
        progress: 80,
      },
      {
        label: {
          en: 'Customer Portal, Support Tickets & Real-Time SignalR — Isolated Client Portal, Security Tickets, Voice Chat, FCM & 108/108 xUnit Tests',
          ar: 'بوابة العملاء والتذاكر والتواصل اللحظي — متابعة أعطال الصيانة، شات SignalR بالرسائل الصوتية، إشعارات FCM، و 108 اختبار وحدة ناجح',
        },
        done: true,
        progress: 90,
      },
    ],
    highlights: {
      en: [
        'MTIES Flutter Mobile App (~94% complete): 140 Dart files across 26 modules with BLoC/Cubit, persistent biometric vault login & AppLockGate',
        'Offline-First Idempotent Sync (/api/sync/offline-batch): field punches, daily reports & expenses queue locally with clientPunchId deduplication',
        '46 REST API controllers & SignalR hub (/hubs/project) with 15s keep-alive streaming live chat, voice notes, typing receipts & 4-tab approvals',
        'Multi-provider MTI Intelligence 2.0 (Gemini, OpenAI, Claude, Ollama) diagnosing CCTV/NVR/Network faults with image attachments & RAG knowledge',
        'Verified automated backend test suite: 108 / 108 passing xUnit tests covering RBAC, ResourceScopeEngine, biometrics, OTP fallback & AI',
      ],
      ar: [
        'تطبيق الموبايل MTIES (مكتمل ~94%): 140 ملف Dart في 26 وحدة بـ BLoC/Cubit، مع خزنة بصمة دائمة وقفل تلقائي للتطبيق و WhatsApp OTP',
        'العمل دون إنترنت (Offline-First + Idempotency): حفظ البصمات والتقارير والمصروفات محلياً بتوقيت حدوثها ورفعها للخادم دون تكرار',
        'تحديثات لحظية كاملة عبر SignalR (Keep-Alive 15s): محادثات فورية ورسائل صوتية، إشعارات FCM، واعتمادات فورية من 4 تبويبات موحدة',
        'المساعد الهندسي الذكي MTI Intelligence 2.0: تشخيص أعطال الكاميرات والـ NVR والشبكات بالصور والملفات عبر Gemini/OpenAI/Claude/Ollama',
        'تغطية اختبارات تلقائية للـ Backend: نجاح 108 من 108 اختبار xUnit للأمان وعزل البيانات والبصمة وتكامل الذكاء الاصطناعي',
      ],
    },
    ports: [
      { service: 'MTI.ProjectManagement.Api', port: '.NET 8 (46 APIs)', role: { en: 'REST API, Swagger & SignalR /hubs/project', ar: 'السيرفر المركزي و SignalR' } },
      { service: 'mti-project-management-web', port: 'Next.js 14', role: { en: '14 Feature Modules & 29 Typed Clients', ar: 'واجهة الويب الإدارية والتنفيذية' } },
      { service: 'MTIES Mobile App', port: 'Flutter v1.0.0+15', role: { en: '140 Dart Files • 26 Modules • Offline Sync', ar: 'تطبيق المهندسين والعملاء (26 موديول)' } },
      { service: 'Docker + Nginx', port: 'Reverse Proxy', role: { en: 'api + web + nginx TLS/WebSocket stack', ar: 'تشغيل الحاويات والـ Reverse Proxy' } },
    ],
    liveUrl: '',
  },
  {
    id: 'kayan-bms',
    code: 'PRJ-04',
    title: {
      en: 'Kayan BMS — Building & Gate Security Platform',
      ar: 'منصة Kayan BMS لأمن المباني والبوابات والتحكم',
    },
    clientSector: {
      en: 'Building Management, Access Control & Gate Security',
      ar: 'أمن المباني والبوابات والتحكم في الدخول BMS',
    },
    categories: ['enterprise', 'desktop', 'ai'],
    deliveryStatus: 'delivered',
    completion: 100,
    handoverDate: {
      en: '100% Completed • Delivered',
      ar: 'مكتمل 100% • تم التسليم',
    },
    summary: {
      en: 'Windows building and gate security platform uniting live Genetec video, ARH license-plate reading, barriers, and sliding gates on one operator desk with real-time Honeywell EBI control via SignalR and MongoDB configuration.',
      ar: 'نظام أمن للمباني والبوابات يجمع بث الكاميرات على Genetec، وقراءة لوحات المركبات ARH، والتحكم في الحواجز والبوابات المنزلقة عبر Honeywell EBI من شاشة مشغل واحدة. يتم حفظ الإعدادات مرة واحدة في MongoDB وتعمل كل محطة على البوابات المخصصة لها.',
    },
    platforms: ['Genetec Security Center Plugins (WPF)', 'ASP.NET Web API', '.NET 8 SignalR Hub', 'Windows Services'],
    techStack: [
      'C# / WPF (.NET 4.8)',
      'Genetec Security Center',
      'Honeywell EBI',
      'ARH LPR',
      '.NET 8 (SignalR Hub)',
      'ASP.NET Web API',
      'MongoDB',
      'Windows Services',
    ],
    coverImage: '/projects/kayanBMS/11.png',
    images: [
      { src: '/projects/kayanBMS/01.png', group: 'غرفة التحكم والمباني', caption: { ar: 'الشاشة الرئيسية — غرفة التحكم الأمنية (البوابات والمباني)', en: 'Command Center Home — Gates & Buildings' } },
      { src: '/projects/kayanBMS/02.png', group: 'غرفة التحكم والمباني', caption: { ar: 'قائمة المباني المتاحة في النظام', en: 'Buildings Directory' } },
      { src: '/projects/kayanBMS/03.png', group: 'غرفة التحكم والمباني', caption: { ar: 'قائمة الأبواب داخل المبنى وبث الكاميرا المباشر', en: 'Building Doors List & Live Camera Stream' } },
      { src: '/projects/kayanBMS/04.png', group: 'غرفة التحكم والمباني', caption: { ar: 'التحكم بباب محدد وعرض إشعار الإنذار المباشر', en: 'Door Control & Live Alarm Streaming' } },
      { src: '/projects/kayanBMS/05.png', group: 'غرفة التحكم والمباني', caption: { ar: 'حالة الطوارئ — فتح أو إغلاق جميع أبواب المبنى فوراً', en: 'Emergency Mode — Open / Close All Doors' } },
      { src: '/projects/kayanBMS/06.png', group: 'مركز التقارير', caption: { ar: 'مركز التقارير — تقارير حالة الأبواب وحاملي البطاقات', en: 'Reports Center — Doors & Cardholders Reports' } },
      { src: '/projects/kayanBMS/07.png', group: 'مركز التقارير', caption: { ar: 'استخراج تقرير حالة الأبواب وتصفية النتائج', en: 'Door Status Report Generator' } },
      { src: '/projects/kayanBMS/08.png', group: 'مركز التقارير', caption: { ar: 'تقرير ما بعد ساعات العمل — رصد الحركة خارج الدوام', en: 'After-Hours Movement Report' } },
      { src: '/projects/kayanBMS/09.png', group: 'البوابات والسور الفولاذي', caption: { ar: 'قسم البوابات — البوابات الخارجية والسور الفولاذي', en: 'Gates Hub — External Gates & Steel Fence' } },
      { src: '/projects/kayanBMS/10.png', group: 'البوابات والسور الفولاذي', caption: { ar: 'قائمة البوابات الخارجية (Gate 1 – Gate 8)', en: 'External Gates List (Gate 1 – Gate 8)' } },
      { src: '/projects/kayanBMS/11.png', group: 'البوابات والسور الفولاذي', caption: { ar: 'واجهة تفاصيل البوابة — كاميرات الدخول والخروج وقراءة ARH والحواجز', en: 'Gate Detail View — In/Out Cameras, ARH Plates & Barriers' } },
      { src: '/projects/kayanBMS/12.png', group: 'البوابات والسور الفولاذي', caption: { ar: 'السور الفولاذي — مسارات البوابات المعدنية وكاميرا المتابعة', en: 'Steel Fence Lanes & Overview Camera' } },
      { src: '/projects/kayanBMS/13.png', group: 'الإعدادات وأسطول EBI', caption: { ar: 'قسم الإعدادات المتقدمة — القائمة البيضاء/السوداء، البحث، وإعدادات المشروع', en: 'Advanced Settings — Whitelist/Blacklist, Vehicle Search & Project Setup' } },
      { src: '/projects/kayanBMS/14.png', group: 'الإعدادات وأسطول EBI', caption: { ar: 'إعدادات المشروع — ضبط بيانات اعتماد خوادم Honeywell EBI', en: 'Project Setup — Honeywell EBI Credentials & Controls' } },
      { src: '/projects/kayanBMS/15.png', group: 'الإعدادات وأسطول EBI', caption: { ar: 'لوحة أسطول خوادم EBI ومراقبة حالة الاتصال لكل سيرفر', en: 'EBI Server Fleet Monitor & Live Health Status' } },
      { src: '/projects/kayanBMS/16.png', group: 'الإعدادات وأسطول EBI', caption: { ar: 'خطوات تشغيل خوادم EBI الخمس وإدارة الاعتماد', en: 'EBI Server Fleet 5-Step Activation Workflow' } },
    ],
    scopeWorkedOn: [
      {
        label: {
          en: 'CCC & Vms_App/SimpleVms — Genetec Security Center Plugins for Command Center, External Gates, Steel-Fence Lanes & Dynamic Barrier/Gate Cards',
          ar: 'CCC & SimpleVms — إضافات Genetec لمركز القيادة والتحكم في البوابات الخارجية والممرات المعدنية وكروت الحواجز والبوابات الديناميكية',
        },
        done: true,
        progress: 100,
      },
      {
        label: {
          en: 'KianSetup & kianIntegration_Adminstration — WPF Site Configuration (Gates, Lanes, Devices, Cameras) & Genetec Users/Groups Admin',
          ar: 'KianSetup & Adminstration — تطبيقات إعداد الموقع (البوابات، الحارات، الأجهزة، الكاميرات) وإدارة مستخدمي ومجموعات Genetec',
        },
        done: true,
        progress: 100,
      },
      {
        label: {
          en: 'KianVMS_API & KianBuildingAPI — ASP.NET Web APIs for Gates, Vehicles, Cameras, Cardholders, Departments, Floors & Access Events',
          ar: 'KianVMS_API & KianBuildingAPI — واجهات APIs للبوابات والمركبات والكاميرات وحاملي البطاقات والأقسام والأدوار وأحداث الدخول',
        },
        done: true,
        progress: 100,
      },
      {
        label: {
          en: 'KianIntegrationsBckEnd & Client Libraries — Business Layer, MongoDB Persistence, KianAccessControlManagement & SimpleVmsManagement',
          ar: 'KianIntegrationsBckEnd والمكتبات المشتركة — طبقة المنطق والربط مع MongoDB ومكتبات إدارة البوابات والتحكم في الدخول',
        },
        done: true,
        progress: 100,
      },
      {
        label: {
          en: 'MTI.Hub.Server & MTI_Hub_DLL — ASP.NET Core 8 SignalR Hub (/hub/mti) & Shared Client for .NET 4.7.2 / 4.8',
          ar: 'MTI.Hub.Server & MTI_Hub_DLL — سيرفر بث لحظي .NET 8 SignalR (/hub/mti) ومكتبة عميل مشتركة لتطبيقات .NET Framework',
        },
        done: true,
        progress: 100,
      },
      {
        label: {
          en: 'HoneywellControlservice — Windows Service for Real-Time Open/Close Gate Commands & Live Device Status Sync with Honeywell EBI',
          ar: 'HoneywellControlservice — خدمة ويندوز لتنفيذ أوامر الفتح والغلق واستقبال حالة الأجهزة لحظياً من منظومة Honeywell EBI',
        },
        done: true,
        progress: 100,
      },
      {
        label: {
          en: 'ARHServiceConsole, LPR_Backend & LPRplug — ARH License-Plate Reader Service, MongoDB Plate Storage & Live Lane Plate Panel',
          ar: 'ARHServiceConsole & LPR — خدمة قارئ اللوحات ARH وتخزين اللوحات في MongoDB وعرضها لحظياً داخل شاشة الممر',
        },
        done: true,
        progress: 100,
      },
    ],
    highlights: {
      en: [
        'Single-desk operator workflow inside Genetec combining live camera feeds, ARH plate recognition, and instant barrier/sliding-gate control',
        'Workstation gate assignment: single assigned gate opens directly, while multiple assigned gates launch a command-center style picker',
        'Database-driven dynamic UI drawing one card per configured barrier or sliding gate in the Intelligence-Office gate screen',
        'Bidirectional real-time SignalR bus (/hub/mti) linking WPF lane screens with Honeywell EBI Windows service',
        'Centralized MongoDB configuration entered once via KianSetup and consumed across all operator workstations and APIs',
      ],
      ar: [
        'شاشة تشغيل موحدة داخل Genetec تجمع بث الكاميرات وقراءة لوحات المركبات ARH وفتح وغلق الحواجز والبوابات فوراً',
        'تخصيص مرن لكل جهاز تشغيل: عند تخصيص بوابة واحدة تُفتح مباشرة، وعند تخصيص عدة بوابات تظهر قائمة اختيار سريعة',
        'إنشاء تلقائي لبطاقات الأجهزة من قاعدة البيانات في شاشة البوابة الثالثة (تظهر كل بوابة أو حاجز معرف ببطاقة تحكم مستقلة)',
        'ربط لحظي ثنائي الاتجاه عبر SignalR (/hub/mti) بين شاشات المشغل وخدمة Honeywell EBI لعرض حالة الحاجز فورياً',
        'إعداد مركزي في MongoDB عبر KianSetup يتم إدخاله مرة واحدة وتستهلكه جميع أجهزة التشغيل تلقائياً',
      ],
    },
    ports: [
      { service: 'MTI.Hub.Server', port: '.NET 8 (/hub/mti)', role: { en: 'SignalR live commands & Honeywell status', ar: 'بث الأوامر وحالة الأجهزة لحظياً' } },
      { service: 'KianVMS_API & BuildingAPI', port: 'ASP.NET Web API', role: { en: 'Gates, cameras, cardholders & access events', ar: 'بيانات البوابات والمباني والبطاقات' } },
      { service: 'HoneywellControlservice', port: 'Windows Service', role: { en: 'Honeywell EBI device bridge', ar: 'الربط المباشر مع Honeywell EBI' } },
      { service: 'ARHServiceConsole', port: 'LPR Service', role: { en: 'ARH plate reader ingestion', ar: 'استقبال قراءات لوحات ARH' } },
    ],
    liveUrl: '',
  },
  {
    id: 'deepguard-track',
    code: 'PRJ-05',
    title: {
      en: 'DeepGuard Track — AI Video Forensics & Cross-Camera Tracking',
      ar: 'منصة DeepGuard Track للتحقيق الجنائي وتتبع الأهداف عبر الكاميرات',
    },
    clientSector: {
      en: 'AI Video Forensics, Re-ID Tracking & VMS Intelligence',
      ar: 'التحقيق الجنائي بالفيديو وتتبع الأهداف بالذكاء الاصطناعي',
    },
    categories: ['ai', 'enterprise', 'desktop', 'web'],
    deliveryStatus: 'in-progress',
    completion: 90,
    handoverDate: {
      en: '90% Completed • Core AI, VMS & Web/Desktop Ready (Genetec SDK Pending)',
      ar: 'مكتمل 90% • قيد التنفيذ (يتبقى ربط Genetec SDK الميداني)',
    },
    summary: {
      en: 'Enterprise AI Video Forensics & Cross-Camera Re-ID Tracking platform running 100% locally (On-Premises / Air-Gapped) via ONNX Runtime (YOLOv8n + UltraFace), in-memory vector similarity search, SHA-256/HMAC forensic cases, -5s VMS archive playback, and deep integrations with DeepGuard VMS, Milestone XProtect, ONVIF/i-PRO Edge Relay, and Genetec.',
      ar: 'منصة ذكاء اصطناعي للتحقيق الجنائي وتتبع الأشخاص والمركبات عبر الكاميرات (Cross-Camera Re-ID). تعمل على تحليل الفيديو محلياً بالكامل دون الحاجة للإنترنت عبر ONNX Runtime (YOLOv8n + UltraFace)، مع بحث بالصفات أو الصورة أو اللغة الطبيعية العربية، وإدارة قضايا موثقة بـ SHA-256 و HMAC، وتشغيل أرشيف الكاميرات قبل الحدث بـ 5 ثوانٍ مع تكامل DeepGuard VMS و Milestone XProtect و ONVIF/Edge Relay.',
    },
    platforms: ['WPF Desktop & VMS Plugins', 'React 18 Web Portal', '.NET 8 AI Server', 'Edge Relay (SQLite)'],
    techStack: [
      '.NET 8 / C#',
      'ONNX Runtime 1.20',
      'YOLOv8n & UltraFace',
      'LPR OCR',
      'SQL Server (EF Core 8)',
      'InMemory Vector Search',
      'SignalR',
      'React 18 + Vite + TypeScript',
      'WPF (.NET 8 / 9 / 4.8)',
      'Milestone MIP SDK',
      'DeepGuard Plugin SDK',
      'SQLite Edge Relay',
    ],
    images: [
      {
        src: '/projects/deepGuardTrack/01_DeepGuard_Track_Workstation.jpg',
        group: 'Workstation',
        caption: {
          ar: 'محطة التحقيق والمراقبة والبحث الجنائي بالصفات والصور',
          en: 'Forensic Investigation & AI Attribute Search Workstation',
        },
      },
      {
        src: '/projects/deepGuardTrack/02_DeepGuard_Track_Journey_Map.jpg',
        group: 'Journey Map',
        caption: {
          ar: 'تتبع المسار الجنائي عبر الكاميرات والمخطط المعماري (Cross-Camera Journey)',
          en: 'Cross-Camera Journey Tracking & Floor Plan Architecture',
        },
      },
      {
        src: '/projects/deepGuardTrack/03_DeepGuard_Track_Web_Admin.jpg',
        group: 'Web Command Portal',
        caption: {
          ar: 'لوحة تحكم السيرفر المركزي وإدارة أنظمة الـ VMS والـ Edge Nodes',
          en: 'Central AI Server & VMS / Edge Management Web Portal',
        },
      },
    ],
    scopeWorkedOn: [
      {
        label: {
          en: 'Local ONNX AI Pipeline — YOLOv8n (Person/Vehicle/Bag), UltraFace Re-ID Embeddings, Clothing/PPE/Vehicle Attributes & LPR OCR',
          ar: 'محرك الذكاء الاصطناعي المحلي (ONNX Runtime) — YOLOv8n و UltraFace Re-ID وتحليل الصفات (الملابس، الحقيبة، الخوذة، لون ونوع العربية، LPR OCR)',
        },
        done: true,
        progress: 95,
      },
      {
        label: {
          en: 'Vector Search, Watchlists & Forensic Cases — In-Memory Cosine Similarity Search, Arabic NLP Search, SHA-256 BestShots & HMAC Case Reports',
          ar: 'البحث الجنائي والقضايا — فهرس تشابه بصري سريع، بحث بالعربي، حفظ اللقطات ببصمة SHA-256، وتقارير قضايا موقعة بـ HMAC',
        },
        done: true,
        progress: 95,
      },
      {
        label: {
          en: 'DeepGuard VMS v4.2.0 Integration — Embedded IDeepGuardPlugin, Active Guard Floating Alerts, Clock-Sync (-5s MPEG-TS Playback) & PTZ',
          ar: 'تكامل DeepGuard VMS v4.2.0 — إضافة مدمجة، تنبيهات Active Guard، معايرة الساعة وتشغيل أرشيف MPEG-TS قبل الحدث بـ 5 ثوانٍ',
        },
        done: true,
        progress: 95,
      },
      {
        label: {
          en: 'Milestone XProtect Integration — ServerCommandService + ImageServer:7563 & MIP Plugin (WorkSpace, Side Panel, Search Agent, -5s Player)',
          ar: 'تكامل Milestone XProtect — سحب عبر ImageServer:7563 وإضافة MIP SDK (تبويب رئيسي، لوحة جانبية، ومشغل بقاعدة -5s)',
        },
        done: true,
        progress: 95,
      },
      {
        label: {
          en: 'ONVIF / RTSP / i-PRO AI & Edge Relay Service — Branch Motion Filtering with Durable SQLite Store-and-Forward Buffer',
          ar: 'الربط المباشر وخدمة الفروع Edge Relay — سحب ONVIF / i-PRO AI مع فلترة الحركة وتخزين مؤقت SQLite لمنع فقدان اللقطات',
        },
        done: true,
        progress: 92,
      },
      {
        label: {
          en: 'Web Command Portal & WPF Workstation + Offline Installer — React 18 TypeScript Portal, Trail Overlay & Single-File SQL Express Setup',
          ar: 'بوابة الويب React 18 وتطبيق المشغل WPF ومثبّت الأوفلاين — رسم مسار الحركة وتثبيت SQL Server 2022 والـ Windows Service تلقائياً',
        },
        done: true,
        progress: 95,
      },
      {
        label: {
          en: 'Genetec Security Desk Connector — OmniGuardTaskProvider & GenetecPlaybackHandler (-5s Ready; Awaiting Live Client SDK Binding)',
          ar: 'ربط Genetec Security Desk — طبقة التكامل جاهزة (OmniGuardTaskProvider) ومتبقي الربط الميداني ببيئة Genetec عند العميل',
        },
        done: false,
        progress: 40,
      },
    ],
    highlights: {
      en: [
        '100% On-Premises / Air-Gapped ONNX Runtime AI pipeline (YOLOv8n + UltraFace + Attributes + LPR OCR) with zero cloud dependency',
        'One-click -5s forensic VMS playback with automatic clock-drift calibration and live tracking trail overlay across cameras',
        'In-memory vector similarity index (Cosine Similarity) supporting reference-image search and Arabic natural-language attribute queries',
        'Tamper-evident forensic integrity: SHA-256 BestShot hashing and HMAC-signed HTML/PDF investigation case reports',
        'Durable SQLite Edge Relay buffering frames at remote branches with limited connectivity and forwarding only high-value detections',
      ],
      ar: [
        'تحليل فيديو بالذكاء الاصطناعي محلياً 100% (On-Premises / Air-Gapped) بدون سحابة باستخدام ONNX Runtime و YOLOv8n و UltraFace',
        'تشغيل فوري لتسجيلات الـ VMS قبل الحدث بـ 5 ثوانٍ (-5s) مع معايرة فرق التوقيت ورسم مسار حركة الهدف على الكاميرا',
        'بحث سريع بالتشابه البصري (Vector Cosine Similarity) بالصورة المرجعية أو بالوصف النصي بالعربي والصفات التفصيلية',
        'توثيق جنائي رقمي موثوق: بصمة SHA-256 لكل لقطة وتقارير قضايا موقعة بـ HMAC مع مخططات المواقع Floor Plans',
        'خدمة Edge Relay للفروع ذات الإنترنت الضعيف مع Buffer محلي على SQLite لمنع ضياع أي لقطة عند انقطاع الشبكة',
      ],
    },
    ports: [
      { service: 'DeepGuard Track Server', port: '.NET 8 + SignalR', role: { en: 'ONNX AI Engine, Vector Index & Case API', ar: 'محرك الذكاء الاصطناعي والبحث الجنائي' } },
      { service: 'Web Command Portal', port: 'React 18 + Vite', role: { en: 'Forensic Search, Journey Map & Admin UI', ar: 'بوابة التحقيق وإدارة السيرفر' } },
      { service: 'VMS Connectors', port: '7563 / 7261', role: { en: 'Milestone ImageServer, DeepGuard VMS, ONVIF', ar: 'الربط مع Milestone و DeepGuard و ONVIF' } },
      { service: 'Edge Relay Service', port: 'SQLite Buffer', role: { en: 'Remote branch store-and-forward', ar: 'ترحيل لقطات الفروع البعيدة' } },
    ],
    liveUrl: '',
  },
  {
    id: 'suez-canal-tunnels-toll',
    code: 'PRJ-06',
    title: {
      en: 'AnfaAdminstration — Suez Canal Tunnels Toll & Control System',
      ar: 'منظومة إدارة وتحصيل رسوم أنفاق قناة السويس (AnfaAdminstration)',
    },
    clientSector: {
      en: 'Tunnel Toll Collection, Lane Control & Financial Administration',
      ar: 'أنفاق قناة السويس — أنظمة تحصيل الرسوم وإدارة الحارات',
    },
    categories: ['enterprise', 'desktop'],
    deliveryStatus: 'in-progress',
    completion: 90,
    handoverDate: {
      en: '90% Completed • Core System Live (Enterprise Modernization In Progress)',
      ar: 'مكتمل 90% • قيد الاستكمال (جاري إنهاء التطوير المتبقي)',
    },
    deployments: {
      en: ['Suez Canal Tunnels'],
      ar: ['أنفاق قناة السويس'],
    },
    summary: {
      en: 'Desktop toll-collection and tunnel management platform (AnfaAdminstration & Lane Client) engineered on .NET 8 Windows + WPF with SQL Server (EF6 EDMX), native WPF reporting (PDFsharp / ClosedXML), SqlTableDependency real-time alerts, Milestone XProtect camera integration, and ARH LPR / UHF RFID subscriptions.',
      ar: 'نظام متكامل لإدارة وتحصيل رسوم أنفاق قناة السويس (تطبيق الإدارة AnfaAdminstration + تطبيق الحارات والمحصلين Client) مبني على .NET 8 WPF و SQL Server. يشمل متابعة الحارات لحظياً، استلام النقدية ومطابقة الورديات، اشتراكات UHF و RFID، القوائم البيضاء والسوداء، كاميرات ARH و Milestone، وأكثر من 20 تقريراً مالياً وإدارياً بصيغ PDF و Excel.',
    },
    platforms: ['Admin Desktop (WPF .NET 8)', 'Lane Collector Client', 'SQL Server (EF6)', 'Milestone XProtect'],
    techStack: [
      '.NET 8 Windows / WPF',
      'C# (Clean Core + Infra)',
      'SQL Server (EF6 EDMX)',
      'SqlTableDependency',
      'Milestone MIP SDK',
      'ARH Cameras & UHF RFID',
      'WPF Report Viewer',
      'PDFsharp & ClosedXML',
      'MaterialDesign & MahApps',
      'Serilog & DI',
    ],
    coverImage: '/projects/suezCanalTunnels/admin/02.png',
    images: [
      { src: '/projects/suezCanalTunnels/admin/01.png', group: 'تطبيق الإدارة Admin', caption: { ar: '01 — شاشة تسجيل الدخول والتحقق من السيرفر', en: '01 — Admin Login & Server Verification' } },
      { src: '/projects/suezCanalTunnels/admin/02.png', group: 'تطبيق الإدارة Admin', caption: { ar: '02 — الشاشة الرئيسية لتطبيق الإدارة', en: '02 — Admin Main Dashboard' } },
      { src: '/projects/suezCanalTunnels/admin/03.png', group: 'تطبيق الإدارة Admin', caption: { ar: '03 — الإعدادات العامة للنظام', en: '03 — General System Settings' } },
      { src: '/projects/suezCanalTunnels/admin/04.png', group: 'تطبيق الإدارة Admin', caption: { ar: '04 — إدخال البيانات الأساسية', en: '04 — Master Data Entry' } },
      { src: '/projects/suezCanalTunnels/admin/05.png', group: 'تطبيق الإدارة Admin', caption: { ar: '05 — لوحة التقارير (أكثر من 20 تقريراً)', en: '05 — Reports Hub (20+ Reports)' } },
      { src: '/projects/suezCanalTunnels/admin/06.png', group: 'تطبيق الإدارة Admin', caption: { ar: '06 — متابعة التحصيل — اختيار الاتجاه', en: '06 — Collection Monitoring — Direction Selection' } },
      { src: '/projects/suezCanalTunnels/admin/07.png', group: 'تطبيق الإدارة Admin', caption: { ar: '07 — لوحة متابعة الحارات المباشرة', en: '07 — Live Lanes Monitoring Board' } },
      { src: '/projects/suezCanalTunnels/admin/08.png', group: 'تطبيق الإدارة Admin', caption: { ar: '08 — بيانات التحصيل', en: '08 — Collection Data' } },
      { src: '/projects/suezCanalTunnels/admin/09.png', group: 'تطبيق الإدارة Admin', caption: { ar: '09 — حالة المحصلين والورديات', en: '09 — Collectors & Shift Status' } },
      { src: '/projects/suezCanalTunnels/admin/10.png', group: 'تطبيق الإدارة Admin', caption: { ar: '10 — إعداد الحارات', en: '10 — Lanes Setup' } },
      { src: '/projects/suezCanalTunnels/admin/11.png', group: 'تطبيق الإدارة Admin', caption: { ar: '11 — إعدادات النفق', en: '11 — Tunnel Configuration' } },
      { src: '/projects/suezCanalTunnels/admin/12.png', group: 'تطبيق الإدارة Admin', caption: { ar: '12 — إعدادات المركبات والحارات', en: '12 — Vehicles & Lanes Settings' } },
      { src: '/projects/suezCanalTunnels/admin/13.png', group: 'تطبيق الإدارة Admin', caption: { ar: '13 — ترتيب فئات المحصل', en: '13 — Collector Categories Ordering' } },
      { src: '/projects/suezCanalTunnels/admin/14.png', group: 'تطبيق الإدارة Admin', caption: { ar: '14 — إعدادات المستخدمين', en: '14 — Users Management' } },
      { src: '/projects/suezCanalTunnels/admin/15.png', group: 'تطبيق الإدارة Admin', caption: { ar: '15 — إعدادات الضريبة والرسوم', en: '15 — Fees & Tax Settings' } },
      { src: '/projects/suezCanalTunnels/admin/16.png', group: 'تطبيق الإدارة Admin', caption: { ar: '16 — إعدادات المجموعات والصلاحيات', en: '16 — Groups & Permissions Setup' } },
      { src: '/projects/suezCanalTunnels/admin/17.png', group: 'تطبيق الإدارة Admin', caption: { ar: '17 — إعدادات الوردية', en: '17 — Shift Configuration' } },
      { src: '/projects/suezCanalTunnels/admin/18.png', group: 'تطبيق الإدارة Admin', caption: { ar: '18 — إعدادات كاميرات ARH', en: '18 — ARH Cameras Integration' } },
      { src: '/projects/suezCanalTunnels/admin/19.png', group: 'تطبيق الإدارة Admin', caption: { ar: '19 — أنواع الاشتراكات', en: '19 — Subscription Types' } },
      { src: '/projects/suezCanalTunnels/admin/20.png', group: 'تطبيق الإدارة Admin', caption: { ar: '20 — إعدادات المشتركين وبطاقات UHF/RFID', en: '20 — Subscribers & UHF/RFID Cards' } },
      { src: '/projects/suezCanalTunnels/admin/21.png', group: 'تطبيق الإدارة Admin', caption: { ar: '21 — القوائم البيضاء والسوداء للوحات', en: '21 — Whitelist & Blacklist Plates' } },
      { src: '/projects/suezCanalTunnels/admin/22.png', group: 'تطبيق الإدارة Admin', caption: { ar: '22 — بحث مرور المركبات', en: '22 — Passing Cars Search' } },
      { src: '/projects/suezCanalTunnels/admin/23.png', group: 'تطبيق الإدارة Admin', caption: { ar: '23 — استرجاع تذكرة', en: '23 — Ticket Refund' } },
      { src: '/projects/suezCanalTunnels/admin/24.png', group: 'تطبيق الإدارة Admin', caption: { ar: '24 — استلام النقدية من المحصلين', en: '24 — Cash Handover & Receipt' } },
      { src: '/projects/suezCanalTunnels/admin/25.png', group: 'تطبيق الإدارة Admin', caption: { ar: '25 — مراجعة إيرادات الوردية', en: '25 — Shift Revenue Review' } },
      { src: '/projects/suezCanalTunnels/admin/26.png', group: 'تطبيق الإدارة Admin', caption: { ar: '26 — مطابقة بيانات الوردية', en: '26 — Shift Reconciliation' } },
      { src: '/projects/suezCanalTunnels/admin/27.png', group: 'تطبيق الإدارة Admin', caption: { ar: '27 — سحب البيانات من الحارات', en: '27 — Lane Data Pull & Sync' } },
      { src: '/projects/suezCanalTunnels/admin/28.png', group: 'تطبيق الإدارة Admin', caption: { ar: '28 — إعدادات الاتصال المشفرة AES', en: '28 — AES Connection Settings' } },
      { src: '/projects/suezCanalTunnels/admin/29.png', group: 'تطبيق الإدارة Admin', caption: { ar: '29 — رسائل الحارات والإدارة', en: '29 — Lane & Admin Messaging' } },
      { src: '/projects/suezCanalTunnels/admin/30.png', group: 'تطبيق الإدارة Admin', caption: { ar: '30 — تقرير مرور يومي بالورديات', en: '30 — Daily Traffic by Shift Report' } },
      { src: '/projects/suezCanalTunnels/admin/31.png', group: 'تطبيق الإدارة Admin', caption: { ar: '31 — تقرير وردية المحصل', en: '31 — Collector Shift Report' } },
      { src: '/projects/suezCanalTunnels/admin/32.png', group: 'تطبيق الإدارة Admin', caption: { ar: '32 — التقرير التفصيلي للحارة', en: '32 — Detailed Lane Report' } },
      { src: '/projects/suezCanalTunnels/admin/33.png', group: 'تطبيق الإدارة Admin', caption: { ar: '33 — جدول التقارير المهمة', en: '33 — Key Reports Summary Table' } },
      { src: '/projects/suezCanalTunnels/client/01.png', group: 'تطبيق الكلاينت (الوضع الليلي)', caption: { ar: 'تسجيل الدخول إلى برنامج الحارة (الوضع الليلي)', en: 'Lane Client Login (Dark Theme)' } },
      { src: '/projects/suezCanalTunnels/client/04.png', group: 'تطبيق الكلاينت (الوضع الليلي)', caption: { ar: 'إدخال القيمة الافتتاحية لبداية الوردية (الوضع الليلي)', en: 'Shift Opening Balance (Dark Theme)' } },
      { src: '/projects/suezCanalTunnels/client/05.png', group: 'تطبيق الكلاينت (الوضع الليلي)', caption: { ar: 'الشاشة الرئيسية للمحصل وتصنيفات العبور (الوضع الليلي)', en: 'Main Collector Screen & Vehicle Categories (Dark Theme)' } },
      { src: '/projects/suezCanalTunnels/client/08.png', group: 'تطبيق الكلاينت (الوضع الليلي)', caption: { ar: 'اختيار طريقة الدفع والتحصيل: كاش أو فيزا (الوضع الليلي)', en: 'Payment Method: Cash or Card (Dark Theme)' } },
      { src: '/projects/suezCanalTunnels/client/09.png', group: 'تطبيق الكلاينت (الوضع الليلي)', caption: { ar: 'تحصيل التذكرة المخفضة وتأكيد اللوحة (الوضع الليلي)', en: 'Discounted Ticket & Plate Confirmation (Dark Theme)' } },
      { src: '/projects/suezCanalTunnels/client/12.png', group: 'تطبيق الكلاينت (الوضع الليلي)', caption: { ar: 'التصنيفات الفرعية للمركبات — أخرى (الوضع الليلي)', en: 'Vehicle Subcategories — Other (Dark Theme)' } },
      { src: '/projects/suezCanalTunnels/client/11.png', group: 'تطبيق الكلاينت (الوضع الليلي)', caption: { ar: 'خيار تخصيص صورة فئة المركبات (الوضع الليلي)', en: 'Category Icon Customization Prompt (Dark Theme)' } },
      { src: '/projects/suezCanalTunnels/client/10.png', group: 'تطبيق الكلاينت (الوضع الليلي)', caption: { ar: 'تخصيص مظهر وشكل فئة السيارات (الوضع الليلي)', en: 'Vehicle Icon Gallery Customizer (Dark Theme)' } },
      { src: '/projects/suezCanalTunnels/client/06.png', group: 'تطبيق الكلاينت (الوضع الليلي)', caption: { ar: 'المحادثة الفورية مع الإدارة والرسائل السريعة (الوضع الليلي)', en: 'Live Chat with Admin & Quick Replies (Dark Theme)' } },
      { src: '/projects/suezCanalTunnels/client/07.png', group: 'تطبيق الكلاينت (الوضع الليلي)', caption: { ar: 'إعادة ضبط بكرة ورق الطابعة (الوضع الليلي)', en: 'Printer Paper Roll Reset (Dark Theme)' } },
      { src: '/projects/suezCanalTunnels/client/13.png', group: 'تطبيق الكلاينت (الوضع الليلي)', caption: { ar: 'تسجيل دخول مستلم النقدية (الوضع الليلي)', en: 'Cash Receiver Authentication (Dark Theme)' } },
      { src: '/projects/suezCanalTunnels/client/14.png', group: 'تطبيق الكلاينت (الوضع الليلي)', caption: { ar: 'تسليم النقدية للخزنة وإغلاق العهدة (الوضع الليلي)', en: 'Cash Handover & Treasury Settlement (Dark Theme)' } },
      { src: '/projects/suezCanalTunnels/client/15.png', group: 'تطبيق الكلاينت (الوضع الليلي)', caption: { ar: 'خيارات الخروج المؤقت أو إنهاء الوردية (الوضع الليلي)', en: 'Shift Exit & End Options (Dark Theme)' } },
      { src: '/projects/suezCanalTunnels/client/02.png', group: 'تطبيق الكلاينت (الوضع النهاري)', caption: { ar: 'تسجيل الدخول إلى برنامج الحارة (الوضع النهاري)', en: 'Lane Client Login (Light Theme)' } },
      { src: '/projects/suezCanalTunnels/client/03.png', group: 'تطبيق الكلاينت (الوضع النهاري)', caption: { ar: 'إدخال القيمة الافتتاحية لبداية الوردية (الوضع النهاري)', en: 'Shift Opening Balance (Light Theme)' } },
      { src: '/projects/suezCanalTunnels/client/16.png', group: 'تطبيق الكلاينت (الوضع النهاري)', caption: { ar: 'الشاشة الرئيسية للمحصل وتصنيفات العبور (الوضع النهاري)', en: 'Main Collector Screen & Vehicle Categories (Light Theme)' } },
      { src: '/projects/suezCanalTunnels/client/17.png', group: 'تطبيق الكلاينت (الوضع النهاري)', caption: { ar: 'اختيار طريقة الدفع والتحصيل: كاش أو فيزا (الوضع النهاري)', en: 'Payment Method: Cash or Card (Light Theme)' } },
      { src: '/projects/suezCanalTunnels/client/18.png', group: 'تطبيق الكلاينت (الوضع النهاري)', caption: { ar: 'تحصيل التذكرة المخفضة وتأكيد اللوحة (الوضع النهاري)', en: 'Discounted Ticket & Plate Confirmation (Light Theme)' } },
      { src: '/projects/suezCanalTunnels/client/21.png', group: 'تطبيق الكلاينت (الوضع النهاري)', caption: { ar: 'التصنيفات الفرعية للمركبات — أخرى (الوضع النهاري)', en: 'Vehicle Subcategories — Other (Light Theme)' } },
      { src: '/projects/suezCanalTunnels/client/24.png', group: 'تطبيق الكلاينت (الوضع النهاري)', caption: { ar: 'تصنيفات الإعفاءات والاشتراكات المعتمدة (الوضع النهاري)', en: 'Exemptions & Subscriptions Categories (Light Theme)' } },
      { src: '/projects/suezCanalTunnels/client/20.png', group: 'تطبيق الكلاينت (الوضع النهاري)', caption: { ar: 'المحادثة الفورية مع الإدارة والرسائل السريعة (الوضع النهاري)', en: 'Live Chat with Admin & Quick Replies (Light Theme)' } },
      { src: '/projects/suezCanalTunnels/client/19.png', group: 'تطبيق الكلاينت (الوضع النهاري)', caption: { ar: 'إعادة ضبط بكرة ورق الطابعة (الوضع النهاري)', en: 'Printer Paper Roll Reset (Light Theme)' } },
      { src: '/projects/suezCanalTunnels/client/22.png', group: 'تطبيق الكلاينت (الوضع النهاري)', caption: { ar: 'تسجيل دخول مستلم النقدية (الوضع النهاري)', en: 'Cash Receiver Authentication (Light Theme)' } },
      { src: '/projects/suezCanalTunnels/client/23.png', group: 'تطبيق الكلاينت (الوضع النهاري)', caption: { ar: 'تسليم النقدية للخزنة وإغلاق العهدة (الوضع النهاري)', en: 'Cash Handover & Treasury Settlement (Light Theme)' } },
      { src: '/projects/suezCanalTunnels/client/25.png', group: 'تطبيق الكلاينت (الوضع النهاري)', caption: { ar: 'خيارات الخروج المؤقت أو إنهاء الوردية (الوضع النهاري)', en: 'Shift Exit & End Options (Light Theme)' } },
    ],
    scopeWorkedOn: [
      {
        label: {
          en: '4-Project Clean Solution (.NET 8) — AnfaAdminstration Host, Core Contracts/MVVM, Infrastructure (EF6 EDMX + UnitOfWork) & DiHost',
          ar: 'معمارية 4 مشاريع (.NET 8) — المستضيف مع Core و Infrastructure (EF6 EDMX + UnitOfWork) و DiHost و Serilog',
        },
        done: true,
        progress: 92,
      },
      {
        label: {
          en: 'Tunnel, Lane, Fees, Users & RBAC Setup — TunnelSetup, LaneSetup, GroupFormAuth Permissions & AES ConnectionSetup Encryption',
          ar: 'إعدادات النفق والحارات والصلاحيات — شاشات الأنفاق والحارات وفئات الرسوم والمجموعات وتشفير الاتصال بـ AES',
        },
        done: true,
        progress: 95,
      },
      {
        label: {
          en: 'Cash Collection, Shifts, Refunds & Lane Operations — Cash Handover, Shift Reconciliation, Ticket Refunds & Lane Data Sync',
          ar: 'التحصيل والورديات واسترجاع التذاكر — استلام النقدية من المحصلين، مطابقة الورديات، استرجاع التذاكر، وسحب بيانات الحارات',
        },
        done: true,
        progress: 95,
      },
      {
        label: {
          en: 'Subscriptions, UHF / RFID Cards, Owners & Whitelist/Blacklist — Card Assignment, Discounts, ARH Cameras & Passing Car Search',
          ar: 'الاشتراكات وبطاقات UHF/RFID والملاك — القوائم البيضاء والسوداء، كاميرات ARH، وبحث مرور المركبات',
        },
        done: true,
        progress: 92,
      },
      {
        label: {
          en: 'Native WPF Report Engine (20+ Reports) — WpfModernReportViewer (RTL) with PDFsharp, ClosedXML Excel & PNG Export',
          ar: 'محرك التقارير WPF الأصلي (أكثر من 20 تقريراً) — معاينة عربية RTL وتصدير مباشر إلى PDF و Excel و PNG بدون RDLC',
        },
        done: true,
        progress: 95,
      },
      {
        label: {
          en: 'Realtime SQL Notifications & Milestone Cameras — SqlTableDependency (Messages, Lane Alerts, Unmatched Vehicles) & VideoOS SDK',
          ar: 'الإشعارات اللحظية وكاميرات Milestone — مراقبة جداول SQL لحظياً (تنبيهات الحارات والمخالفات) وتكامل VideoOS.Platform',
        },
        done: true,
        progress: 90,
      },
      {
        label: {
          en: 'Legacy WinForms-to-WPF Modernization — Migrating Remaining HostedWinFormWindow Controls (LaneCard, DataEntry) to Pure WPF MVVM',
          ar: 'ترحيل باقي الشاشات القديمة من WinForms إلى WPF MVVM وتوحيد طبقة الـ Application',
        },
        done: false,
        progress: 70,
      },
    ],
    highlights: {
      en: [
        'Full RTL Arabic enterprise UI managing Suez Canal Tunnel toll lanes, shifts, collectors, and cash reconciliation',
        'Native WpfModernReportViewer engine replacing legacy RDLC with 20+ financial/traffic reports exported to PDF, Excel & PNG',
        'Real-time SQL monitoring via SqlTableDependency raising instant alerts for urgent messages, lane cash thresholds & unmatched vehicles',
        'Integrated with Milestone XProtect (VideoOS.Platform) cameras, ARH plate readers, and UHF/RFID subscription cards',
        'Clean DI composition (DiHost) with AES-encrypted ConnectionSetup configuration and stored-procedure authentication',
      ],
      ar: [
        'واجهة عربية RTL متكاملة لإدارة حارات التحصيل والورديات والمحصلين ومطابقة النقدية لأنفاق قناة السويس',
        'محرك تقارير WPF أصلي (WpfModernReportViewer) يغطي أكثر من 20 تقرير مرور ومالي مع تصدير PDF و Excel وصور',
        'متابعة لحظية عبر SqlTableDependency لإطلاق تنبيهات فورية للرسائل العاجلة، تجاوز حد النقدية بالحارة، والمركبات المخالفة',
        'تكامل كامل مع كاميرات Milestone XProtect وكاميرات ARH وقارئات بطاقات الاشتراك UHF / RFID',
        'حقن تبعيات DiHost وتشغيل مشفر بـ AES لملفات الاتصال مع سجل أخطاء Serilog',
      ],
    },
    ports: [
      { service: 'AnfaAdminstration', port: '.NET 8 WPF', role: { en: 'Main Admin & Toll Operations Host', ar: 'تطبيق الإدارة الرئيسي والتحصيل' } },
      { service: 'Lane Collector Client', port: 'Lane Workstation', role: { en: 'Toll Booth / Lane UI (25 Screens)', ar: 'واجهة المحصل والحارة (25 شاشة)' } },
      { service: 'SQL Server + EF6', port: 'ZuezCanalTunnels', role: { en: 'EDMX Data Model & SqlTableDependency', ar: 'قاعدة البيانات والمراقبة اللحظية' } },
      { service: 'Milestone + ARH', port: 'VideoOS SDK', role: { en: 'Tunnel Camera Streams & LPR', ar: 'كاميرات النفق وقراءة اللوحات' } },
    ],
    liveUrl: '',
  },
  {
    id: 'mti-mouse-enterprise',
    code: 'PRJ-07',
    title: {
      en: 'MTI Mouse Enterprise — Multi-PC Software KVM',
      ar: 'منظومة MTI Mouse Enterprise — نظام KVM برمجي للتحكم في عدة شاشات بماوس واحد',
    },
    clientSector: {
      en: 'Zero-Lag Software KVM, Encrypted LAN Input & Workstation Control',
      ar: 'التحكم المركزي في عدة أجهزة وشاشات عبر الشبكة المحلية بماوس واحد',
    },
    categories: ['desktop', 'enterprise'],
    deliveryStatus: 'delivered',
    completion: 100,
    handoverDate: {
      en: '100% Completed • Deployed at Command & Staff Project',
      ar: 'مكتمل 100% • تم التسليم والتشغيل في مشروع القادة والأركان',
    },
    deployments: {
      en: ['Command & Staff Project'],
      ar: ['مشروع القادة والأركان'],
    },
    summary: {
      en: 'Zero-lag Windows software KVM built on .NET 9 Native AOT, Avalonia 12 Fluent UI, Win32 Raw Input & low-level hooks, and ECDH + AES-256-GCM encrypted P2P networking. Lets operators control multiple PCs and monitors seamlessly with one mouse and keyboard—even on headless clients and UAC/lock screens—with clipboard and 1 MB chunked file sharing.',
      ar: 'برنامج KVM برمجي عالي الأداء لنظام ويندوز يتيح التحكم الكامل في عدة أجهزة كمبيوتر وشاشات باستخدام ماوس واحد وكيبورد واحدة دون أي تأخير (أقل من 3ms على الشبكة المحلية) ودون الحاجة لخوادم سحابية. مبني بتقنيات .NET 9 Native AOT و Avalonia 12 وتشفير ECDH + AES-256-GCM مع دعم الأجهزة بدون ماوس فعلي وشاشات صلاحيات UAC وقفل النظام ونقل الحافظة والملفات.',
    },
    platforms: ['Windows 10/11 Desktop (.NET 9 Native AOT)', 'Avalonia 12 Fluent UI', 'LocalSystem Service + Helper', 'Single-File Setup'],
    techStack: [
      '.NET 9 Native AOT',
      'C# / Win32 Raw Input & Hooks',
      'Avalonia 12 Fluent (EN/AR RTL)',
      'ECDH + ECDSA P-256',
      'AES-256-GCM + DPAPI',
      'TCP 24800 / UDP 24801',
      'GDI32 Virtual Cursor',
      'Named Pipes v3 (UAC)',
      'xUnit',
    ],
    coverImage: '/projects/mouse/mockups/mockup-hero-workstation.jpg',
    images: [
      {
        src: '/projects/mouse/mockups/mockup-hero-workstation.jpg',
        group: 'Workstation & Overview',
        caption: {
          ar: 'تصور بيئة العمل متعددة الشاشات — التحكم في عدة أجهزة بماوس واحد',
          en: 'Multi-Monitor Workstation Concept — Single Mouse & Keyboard Control',
        },
      },
      {
        src: '/projects/mouse/mockups/mockup-overview.png',
        group: 'Workstation & Overview',
        caption: {
          ar: 'نظرة شاملة على واجهة وتخطيط الشاشات في MTI Mouse Enterprise',
          en: 'MTI Mouse Enterprise Overview & Screen Layout Canvas',
        },
      },
      {
        src: '/projects/mouse/mockups/mockup-bilingual-ui.png',
        group: 'UI & Localization',
        caption: {
          ar: 'واجهة ثنائية اللغة (عربي RTL / إنجليزي LTR) مع الوضع الليلي والنهاري',
          en: 'Native Bilingual UI (Arabic RTL / English LTR) with Light & Dark Themes',
        },
      },
      {
        src: '/projects/mouse/mockups/mockup-security-network.png',
        group: 'Security & Installer',
        caption: {
          ar: 'الأمان الشبكي والاكتشاف التلقائي وتشفير ECDH + AES-256-GCM',
          en: 'Zero-Trust Peer Networking, UDP Auto-Discovery & ECDSA P-256 Pairing',
        },
      },
      {
        src: '/projects/mouse/mockups/mockup-enterprise-installer.png',
        group: 'Security & Installer',
        caption: {
          ar: 'المثبّت الاحترافي MTI-Mouse-Setup.exe وخدمة الخلفية وحماية الانتقال',
          en: 'Custom Enterprise Installer (MTI-Mouse-Setup.exe), 24/7 Service & Crossing Guards',
        },
      },
    ],
    scopeWorkedOn: [
      {
        label: {
          en: 'RoboMouse.Core — Raw Input (WM_INPUT), WH_MOUSE_LL / WH_KEYBOARD_LL Hooks, VirtualDesktop, CrossingGuard & Protocol v6',
          ar: 'RoboMouse.Core — محرك الإدخال الخام WM_INPUT والخطافات، تخطيط الشاشات الافتراضي، وحماية الانتقال CrossingGuard',
        },
        done: true,
        progress: 100,
      },
      {
        label: {
          en: 'RoboMouse.App — Avalonia 12 Fluent UI (Native AOT), Drag-and-Drop ScreenLayoutControl & Bilingual EN/AR RTL Localization',
          ar: 'RoboMouse.App — واجهة Avalonia 12 بلغة عربية RTL وإنجليزية LTR مع لوحة ترتيب الشاشات بالسحب والإفلات',
        },
        done: true,
        progress: 100,
      },
      {
        label: {
          en: 'Headless VirtualCursorOverlay & Server ConfigSync — Win32 GDI32 Click-Through Cursor + Central Policy Sync',
          ar: 'مؤشر افتراضي للأجهزة بدون ماوس (GDI32 VirtualCursorOverlay) ومزامنة مركزية لتخطيط الشاشات من الخادم',
        },
        done: true,
        progress: 100,
      },
      {
        label: {
          en: 'Zero-Trust Crypto & UAC Isolation — ECDSA P-256 (DPAPI), Ephemeral ECDH, AES-256-GCM & LocalSystem Service + Helper',
          ar: 'التشفير وعزل صلاحيات UAC — مصادقة ECDSA P-256 وتشفير AES-256-GCM وخدمة MTIMouseService للشاشات المحمية',
        },
        done: true,
        progress: 100,
      },
      {
        label: {
          en: 'Clipboard, Chunked File Transfer & Power Sync — VirtualFileDataObject (1 MB Chunks), LockWithHost & Wake-on-LAN',
          ar: 'مشاركة الحافظة والملفات ومزامنة الطاقة — نقل النصوص والصور والملفات (1 MB) وقفل الأجهزة معاً و Wake-on-LAN',
        },
        done: true,
        progress: 100,
      },
      {
        label: {
          en: 'Custom Enterprise Installer & Headless QA — Single-File MTI-Mouse-Setup.exe, Firewall Rules & xUnit + UiPreview Suites',
          ar: 'المثبّت المستقل MTI-Mouse-Setup.exe واختبارات xUnit وتوليد لقطات الواجهة آلياً',
        },
        done: true,
        progress: 100,
      },
    ],
    highlights: {
      en: [
        'Sub-3 ms LAN latency using Win32 WM_INPUT raw hardware counts, low-level hooks, and scan-code key injection',
        'Headless GDI32 VirtualCursorOverlay renders a crisp cursor on mouse-less client PCs without breaking numpad keys',
        'Mutual ECDSA P-256 identity keys (Windows DPAPI), ephemeral ECDH forward secrecy, and per-frame AES-256-GCM encryption',
        'Hardened Session-0 LocalSystem Windows Service + restricted Helper enabling seamless input inside UAC & Windows lock screens',
        'Direct virtual clipboard & Explorer file transfer (1 MB chunks) plus server-driven ConfigSyncMessage screen layout sync',
      ],
      ar: [
        'استجابة فورية بأقل من 3ms على الشبكة المحلية باستخدام Win32 Raw Input والخطافات وحقن أزرار Scan Code مع الحفاظ على لغة الجهاز',
        'مؤشر افتراضي بـ GDI32 للأجهزة التابعة التي لا يتصل بها ماوس فعلي دون تعطيل لوحة الأرقام',
        'أمان وتشفير كامل: مفاتيح هوية ECDSA P-256 محمية بـ DPAPI وتبادل مفاتيح ECDH وتشفير AES-256-GCM لكل حزمة بيانات',
        'عزل صلاحيات UAC وشاشات القفل عبر خدمة MTIMouseService بصلاحيات LocalSystem والتحقق الأمني CallerPolicy',
        'مشاركة الحافظة والملفات مباشرة عبر الشبكة (أجزاء 1 MB) ومزامنة مركزية لترتيب الشاشات مع Wake-on-LAN',
      ],
    },
    ports: [
      { service: 'P2P Encrypted Transport', port: 'TCP 24800', role: { en: 'ECDH + AES-256-GCM input & file transfer', ar: 'نقل الإدخال والحافظة والملفات المشفر' } },
      { service: 'Signed LAN Discovery', port: 'UDP 24801', role: { en: 'Automatic peer discovery & pairing', ar: 'اكتشاف الأجهزة تلقائياً على الشبكة' } },
      { service: 'MTIMouseService', port: 'Named Pipe v3', role: { en: 'Session-0 service to Winlogon/UAC desktop', ar: 'التحكم داخل شاشات UAC وقفل ويندوز' } },
      { service: 'MTI-Mouse-Setup.exe', port: 'Native AOT', role: { en: 'Single-file enterprise installer & firewall', ar: 'مثبت موحد وإعداد تلقائي للخدمة والفايروول' } },
    ],
    liveUrl: '',
  },
];
