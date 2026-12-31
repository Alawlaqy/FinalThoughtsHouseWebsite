/*
 * Knowledge-base articles (/insights/<slug>/ and /ar/insights/<slug>/).
 * Practical guides for IT decision makers in Saudi Arabia; each links to a related service.
 * Metadata only — article bodies live in articleBodies.ts, loaded only on article pages.
 */
import type { Language } from "@/seo";
import type { ServiceSlug } from "./services";

export type ArticleSlug =
  | "qnap-600tb-cement"
  | "sophos-edr-finance"
  | "dell-training-institute"
  | "microsoft-365-technology-company"
  | "nca-essential-cybersecurity-controls"
  | "pdpl-technical-requirements"
  | "how-to-choose-a-firewall"
  | "3-2-1-backup-ransomware"
  | "office-wifi-planning"
  | "how-to-choose-it-system-integrator"
  | "pdpl-gap-assessment"
  | "nca-ecc-compliance-checklist"
  | "edr-vs-xdr-vs-mdr"
  | "cloud-disaster-recovery-saudi-arabia"
  | "cat6-vs-cat6a"
  | "immutable-backup"
  | "microsoft-licensing-oem-vs-volume"
  | "how-to-choose-a-server-small-business"
  | "sme-cybersecurity-checklist-saudi-arabia"
  | "microsoft-365-business-plans-saudi-arabia"
  | "microsoft-365-e3-vs-e5-vs-e7"
  | "how-to-choose-it-company-dammam"
  | "what-is-it-amc-saudi-arabia"
  | "how-to-read-it-amc-contract"
  | "nas-vs-san-vs-cloud-storage"
  | "it-company-vs-system-integrator"
  | "how-to-choose-a-nas-for-business"
  | "structured-cabling-new-office"
  | "fortinet-vs-sophos-firewall"
  | "protect-business-email-phishing-bec"
  | "business-cctv-saudi-arabia"
  | "wifi-6-vs-6e-vs-7-business"
  | "windows-server-2016-end-of-support"
  | "connect-branch-offices-vpn-sd-wan-mpls"
  | "microsoft-365-backup";

interface LocalizedArticle {
  title: string;
  metaTitle: string;
  description: string;
}

export interface Article {
  slug: ArticleSlug;
  /** ISO date */
  published: string;
  image: string;
  service: ServiceSlug;
  /** Show a contextual link to the Dammam IT company page. */
  linkDammam?: boolean;
  content: Record<Language, LocalizedArticle>;
}

export const ARTICLES: Article[] = [
  {
    slug: "microsoft-365-backup",
    linkDammam: true,
    published: "2026-12-27",
    image: "/images/cloud-backup-1280.webp",
    service: "cloud-backup",
    content: {
      en: {
        title:
          "Does Your Business Need a Microsoft 365 Backup? What Microsoft Covers and What It Doesn't",
        metaTitle: "Microsoft 365 Backup for Business: Do You Need It?",
        description:
          "What Microsoft 365 recycle bins and retention really protect, where the gaps are, and how to choose between Microsoft 365 Backup and a third-party backup.",
      },
      ar: {
        title:
          "هل تحتاج منشأتك إلى نسخ احتياطي لبيانات Microsoft 365؟ ما الذي تحميه Microsoft وما الذي يبقى عليك",
        metaTitle: "النسخ الاحتياطي لبيانات Microsoft 365 | بيت الأفكار",
        description:
          "ما الذي تحميه سلال المحذوفات وسياسات الاحتفاظ في Microsoft 365 فعلاً، وأين الثغرات، وكيف تختار بين Microsoft 365 Backup وحلول النسخ الاحتياطي من جهات أخرى.",
      },
    },
  },
  {
    slug: "connect-branch-offices-vpn-sd-wan-mpls",
    linkDammam: true,
    published: "2026-12-20",
    image: "/images/network-infrastructure-1280.webp",
    service: "network-infrastructure",
    content: {
      en: {
        title:
          "How to Connect Branch Offices in Saudi Arabia: VPN vs SD-WAN vs MPLS",
        metaTitle: "VPN vs SD-WAN vs MPLS for Saudi Branches | Decision Guide",
        description:
          "Compare IP VPN, SD-WAN and MPLS for Saudi branches. See when to keep a carrier link, add backup or pilot a new design, then build your branch brief.",
      },
      ar: {
        title: "كيف تربط فروع شركتك في السعودية: VPN أم SD-WAN أم MPLS؟",
        metaTitle: "مقارنة VPN وSD-WAN وMPLS لربط فروع الشركات في السعودية",
        description:
          "متى تحتفظ بخط MPLS ومتى تختار VPN أو SD-WAN؟ قارن خيارات ربط الفروع حسب التطبيقات واستمرارية العمل، ثم جهّز مخططًا أوليًا لشركتك.",
      },
    },
  },

  {
    "slug": "qnap-600tb-cement",
    "published": "2026-12-14",
    "image": "/images/cloud-backup-1280.webp",
    "service": "nas-storage",
    "content": {
      "en": {
        "title": "600 TB of QNAP storage for a Saudi cement company",
        "metaTitle": "600 TB of QNAP storage for a Saudi cement company | Thoughts House",
        "description": "600 TB of QNAP storage for a Saudi cement company. See the scope of supply from Thoughts House and prepare a similar request for your business."
      },
      "ar": {
        "title": "توريد 600 تيرابايت من وحدات تخزين QNAP لشركة إسمنت سعودية",
        "metaTitle": "توريد 600 تيرابايت من وحدات تخزين QNAP لشركة إسمنت سعودية | بيت الأفكار",
        "description": "توريد 600 تيرابايت من وحدات تخزين QNAP لشركة إسمنت سعودية ضمن مشاريع بيت الأفكار. تعرّف على بنود الطلب وكيف تجهّز طلبًا مماثلًا لمنشأتك."
      }
    }
  },
  {
    "slug": "sophos-edr-finance",
    "published": "2026-12-14",
    "image": "/images/cybersecurity-1280.webp",
    "service": "cybersecurity",
    "content": {
      "en": {
        "title": "Sophos EDR supply for a Saudi financial institution",
        "metaTitle": "Sophos EDR supply for a Saudi financial institution | Thoughts House",
        "description": "Sophos EDR supply for a Saudi financial institution. See the scope of supply from Thoughts House and prepare a similar request for your business."
      },
      "ar": {
        "title": "توريد Sophos EDR لمؤسسة مالية في السعودية",
        "metaTitle": "توريد Sophos EDR لمؤسسة مالية في السعودية | بيت الأفكار",
        "description": "توريد Sophos EDR لمؤسسة مالية في السعودية ضمن مشاريع بيت الأفكار. تعرّف على بنود الطلب وكيف تجهّز طلبًا مماثلًا لمنشأتك."
      }
    }
  },
  {
    "slug": "dell-training-institute",
    "published": "2026-12-14",
    "image": "/images/it-supply-1280.webp",
    "service": "it-supply",
    "content": {
      "en": {
        "title": "Deploying 230+ Dell computers at a training institute",
        "metaTitle": "Deploying 230+ Dell computers at a training institute | Thoughts House",
        "description": "Deploying 230+ Dell computers at a training institute. See the scope of supply from Thoughts House and prepare a similar request for your business."
      },
      "ar": {
        "title": "تركيب أكثر من 230 جهاز Dell لمعهد تدريب في الشرقية",
        "metaTitle": "تركيب أكثر من 230 جهاز Dell لمعهد تدريب في الشرقية | بيت الأفكار",
        "description": "تركيب أكثر من 230 جهاز Dell لمعهد تدريب في الشرقية ضمن مشاريع بيت الأفكار. تعرّف على بنود الطلب وكيف تجهّز طلبًا مماثلًا لمنشأتك."
      }
    }
  },
  {
    "slug": "microsoft-365-technology-company",
    "published": "2026-12-14",
    "image": "/images/it-supply-1280.webp",
    "service": "it-supply",
    "content": {
      "en": {
        "title": "Supplying 300+ Microsoft 365 licenses to a technology company",
        "metaTitle": "Supplying 300+ Microsoft 365 licenses to a technology company | Thoughts House",
        "description": "Supplying 300+ Microsoft 365 licenses to a technology company. See the scope of supply from Thoughts House and prepare a similar request for your business."
      },
      "ar": {
        "title": "توريد أكثر من 300 ترخيص Microsoft 365 لشركة تقنية",
        "metaTitle": "توريد أكثر من 300 ترخيص Microsoft 365 لشركة تقنية | بيت الأفكار",
        "description": "توريد أكثر من 300 ترخيص Microsoft 365 لشركة تقنية ضمن مشاريع بيت الأفكار. تعرّف على بنود الطلب وكيف تجهّز طلبًا مماثلًا لمنشأتك."
      }
    }
  }
,
  {
    slug: "windows-server-2016-end-of-support",
    linkDammam: true,
    published: "2026-12-13",
    image: "/images/it-supply-1280.webp",
    service: "it-supply",
    content: {
      en: {
        title:
          "Windows Server 2016 End of Support: What Your Business Should Do Before January 2027",
        metaTitle: "Windows Server 2016 End of Support | Thoughts House",
        description:
          "Windows Server 2016 support ends on 12 January 2027. The risks, paid ESU, upgrading to Windows Server 2025 or moving to Azure, licensing and a migration plan.",
      },
      ar: {
        title: "انتهاء دعم Windows Server 2016: ماذا تفعل منشأتك قبل يناير 2027؟",
        metaTitle: "انتهاء دعم Windows Server 2016 | بيت الأفكار",
        description:
          "ينتهي دعم Windows Server 2016 في 12 يناير 2027: المخاطر، والتحديثات الأمنية الممتدة، والترقية إلى Windows Server 2025 أو Azure، والتراخيص وخطة التنفيذ.",
      },
    },
  },
  {
    slug: "wifi-6-vs-6e-vs-7-business",
    linkDammam: true,
    published: "2026-12-06",
    image: "/images/wifi-installation-1280.webp",
    service: "wifi-installation",
    content: {
      en: {
        title:
          "Wi-Fi 6 vs Wi-Fi 6E vs Wi-Fi 7: Which Should Your Business Choose?",
        metaTitle: "Wi-Fi 6 vs 6E vs 7 for Business | Thoughts House",
        description:
          "Wi-Fi 6, 6E or Wi-Fi 7 for your office in Saudi Arabia? The 6 GHz band, real speeds, WPA3, PoE and switch uplinks, client support and when to upgrade.",
      },
      ar: {
        title: "Wi-Fi 6 أم Wi-Fi 6E أم Wi-Fi 7: أيها تختار لمنشأتك؟",
        metaTitle: "مقارنة Wi-Fi 6 و6E و7 للشركات | بيت الأفكار",
        description:
          "هل تختار Wi-Fi 6 أو 6E أو Wi-Fi 7 لمكتبك في السعودية؟ نطاق 6 جيجاهرتز، والسرعات الفعلية، وWPA3، وتغذية PoE ومنافذ السويتشات، ودعم الأجهزة، ومتى تستحق الترقية.",
      },
    },
  },
  {
    slug: "business-cctv-saudi-arabia",
    linkDammam: true,
    published: "2026-11-29",
    image: "/images/cctv-installation-1280.webp",
    service: "cctv-installation",
    content: {
      en: {
        title:
          "Business CCTV in Saudi Arabia: How to Plan a System That Meets the Law",
        metaTitle: "Business CCTV in Saudi Arabia: Planning and the Law",
        description:
          "Plan a business CCTV system in Saudi Arabia: what the surveillance cameras law requires, camera coverage, IP network, storage, security and maintenance.",
      },
      ar: {
        title:
          "كاميرات المراقبة للمنشآت في السعودية: دليل التخطيط والمتطلبات النظامية",
        metaTitle: "دليل كاميرات المراقبة للمنشآت في السعودية | بيت الأفكار",
        description:
          "كيف تخطط لنظام كاميرات مراقبة لمنشأتك في السعودية: متطلبات نظام كاميرات المراقبة الأمنية، وتوزيع الكاميرات، والشبكة، والتخزين، والأمان، والصيانة.",
      },
    },
  },
  {
    slug: "protect-business-email-phishing-bec",
    linkDammam: true,
    published: "2026-11-22",
    image: "/images/cybersecurity-1280.webp",
    service: "cybersecurity",
    content: {
      en: {
        title: "How to Protect Business Email from Phishing and BEC Fraud",
        metaTitle: "Protect Business Email from Phishing and BEC Fraud",
        description:
          "Protect your company email from phishing and business email compromise (BEC): MFA, filtering, SPF, DKIM and DMARC, payment checks, training and incident steps.",
      },
      ar: {
        title: "كيف تحمي بريد منشأتك من التصيّد الاحتيالي واحتيال البريد (BEC)",
        metaTitle: "حماية بريد الشركة من التصيّد واحتيال BEC | بيت الأفكار",
        description:
          "خطوات عملية لحماية بريد شركتك من التصيّد الاحتيالي واحتيال اختراق البريد (BEC): التحقق المتعدد، والتصفية، وSPF وDKIM وDMARC، وضوابط الدفع، والتوعية.",
      },
    },
  },
  {
    slug: "fortinet-vs-sophos-firewall",
    linkDammam: true,
    published: "2026-11-18",
    image: "/images/firewall-installation-1280.webp",
    service: "firewall-installation",
    content: {
      en: {
        title:
          "Fortinet or Sophos: Which Firewall Fits Your Business in Saudi Arabia?",
        metaTitle: "FortiGate vs Sophos Firewall | Saudi Business Buying Guide",
        description:
          "Compare Fortinet FortiGate and Sophos Firewall performance, subscriptions and management. Request a quote for the same licence term and installation scope.",
      },
      ar: {
        title: "Fortinet أم Sophos: أي جدار حماية يناسب منشأتك في السعودية؟",
        metaTitle: "مقارنة FortiGate وSophos للشركات في السعودية | الأداء والتراخيص",
        description:
          "قارن جدار حماية FortiGate من Fortinet مع Sophos من حيث الأداء والاشتراك وإدارة الأجهزة. اطلب عرض سعر يشمل التركيب ونقل السياسات لنفس مدة الترخيص.",
      },
    },
  },
  {
    slug: "structured-cabling-new-office",
    published: "2026-11-15",
    image: "/images/structured-cabling-1280.webp",
    service: "structured-cabling",
    content: {
      en: {
        title: "Structured Cabling for a New Office: A Step-by-Step Guide",
        metaTitle: "Structured Cabling for a New Office: Step by Step",
        description:
          "Plan structured cabling for a new office in Saudi Arabia step by step: outlet count, cable type, network room, pathways, installation, labeling and testing.",
      },
      ar: {
        title: "تمديدات الشبكات لمكتب جديد: دليل عملي خطوة بخطوة",
        metaTitle: "تمديدات الشبكات لمكتب جديد خطوة بخطوة | بيت الأفكار",
        description:
          "خطوات تخطيط تمديدات الشبكات لمكتب جديد في السعودية: عدد المنافذ، ونوع الكابل، وغرفة الشبكة، والمسارات، والتنفيذ، والترقيم، واختبار الاعتماد والتسليم.",
      },
    },
  },
  {
    slug: "how-to-choose-a-nas-for-business",
    published: "2026-11-15",
    image: "/images/cloud-backup-1280.webp",
    service: "nas-storage",
    content: {
      en: {
        title: "How to Choose a NAS for Your Business",
        metaTitle: "How to Choose a NAS for Your Business",
        description:
          "How to choose a business NAS: bays and capacity, RAID level, HDD or SSD, network speed, operating system, security and backup, with a pre-purchase checklist.",
      },
      ar: {
        title: "كيف تختار جهاز NAS لشركتك",
        metaTitle: "كيف تختار جهاز NAS لشركتك | بيت الأفكار",
        description:
          "دليل عملي لاختيار جهاز NAS لشركتك: عدد الفتحات والسعة، ومستوى RAID، ونوع الأقراص، وسرعة الشبكة، ونظام التشغيل، والحماية والنسخ الاحتياطي، مع قائمة قبل الشراء.",
      },
    },
  },
  {
    slug: "it-company-vs-system-integrator",
    published: "2026-11-08",
    image: "/images/network-infrastructure-1280.webp",
    service: "network-infrastructure",
    content: {
      en: {
        title: "IT Company vs System Integrator: What Is the Difference?",
        metaTitle: "IT Company vs System Integrator: The Difference",
        description:
          "What an IT company does, what a system integrator adds, and how to tell which one your project needs, with practical examples for businesses in Saudi Arabia.",
      },
      ar: {
        title: "الفرق بين شركة تقنية المعلومات وشركة تكامل الأنظمة",
        metaTitle: "الفرق بين شركة تقنية المعلومات وشركة تكامل الأنظمة",
        description:
          "ما الذي تقدمه شركة تقنية المعلومات، وما الذي تضيفه شركة تكامل الأنظمة، وكيف تعرف أيهما يحتاجه مشروعك القادم، مع أمثلة عملية للشركات في السعودية.",
      },
    },
  },
  {
    slug: "nas-vs-san-vs-cloud-storage",
    published: "2026-11-08",
    image: "/images/cloud-backup-1280.webp",
    service: "nas-storage",
    content: {
      en: {
        title: "NAS vs SAN vs Cloud Storage: Where Should Company Data Live?",
        metaTitle: "NAS vs SAN vs Cloud Storage for Business Data",
        description:
          "NAS, SAN or cloud storage for company data? Compare how each works, performance, cost, backup and data residency in Saudi Arabia, and when to combine them.",
      },
      ar: {
        title: "NAS أم SAN أم التخزين السحابي: أين تحفظ بيانات شركتك؟",
        metaTitle: "الفرق بين NAS وSAN والتخزين السحابي | بيت الأفكار",
        description:
          "مقارنة عملية بين NAS وSAN والتخزين السحابي لبيانات الشركات: طريقة العمل والأداء والتكلفة والنسخ الاحتياطي وبقاء البيانات داخل المملكة، ومتى تجمع بينها.",
      },
    },
  },
  {
    slug: "how-to-read-it-amc-contract",
    published: "2026-11-05",
    image: "/images/it-support-amc-1280.webp",
    service: "it-support-amc",
    content: {
      en: {
        title: "How to Read an IT Maintenance Contract (AMC) Before You Sign",
        metaTitle: "How to Read an IT AMC Contract Before You Sign",
        description:
          "What to check in an IT annual maintenance contract in Saudi Arabia: scope, asset list, response terms, visits, exclusions, spare parts, renewal and handover.",
      },
      ar: {
        title: "كيف تقرأ عقد صيانة تقنية المعلومات قبل التوقيع",
        metaTitle:
          "كيف تقرأ عقد صيانة تقنية المعلومات قبل التوقيع | بيت الأفكار",
        description:
          "ما الذي تراجعه في عقد الصيانة السنوي لتقنية المعلومات: النطاق، وقائمة الأجهزة، وزمن الاستجابة، والزيارات، والاستثناءات، وقطع الغيار، والتجديد والتسليم.",
      },
    },
  },
  {
    slug: "how-to-choose-it-company-dammam",
    published: "2026-11-02",
    image: "/images/it-supply-1280.webp",
    service: "it-support-amc",
    content: {
      en: {
        title: "How to Choose an IT Company in Dammam: 8 Questions to Ask",
        metaTitle: "How to Choose an IT Company in Dammam | Thoughts House",
        description:
          "Eight practical questions for choosing an IT company in Dammam or the Eastern Province, from accountability and site surveys to support scope and handover.",
      },
      ar: {
        title: "كيف تختار شركة تقنية معلومات في الدمام: 8 أسئلة قبل التعاقد",
        metaTitle: "كيف تختار شركة تقنية معلومات في الدمام | بيت الأفكار",
        description:
          "ثمانية أسئلة عملية لاختيار شركة تقنية معلومات في الدمام والمنطقة الشرقية، من المسؤولية والمعاينة إلى نطاق الدعم والتسليم.",
      },
    },
  },

  {
    slug: "what-is-it-amc-saudi-arabia",
    published: "2026-11-02",
    image: "/images/it-support-amc-1280.webp",
    service: "it-support-amc",
    content: {
      en: {
        title: "What Is an IT AMC? What It Covers and What Affects the Cost",
        metaTitle: "What Is an IT AMC? Coverage and Cost in Saudi Arabia",
        description:
          "What an IT annual maintenance contract covers, what it usually excludes, what affects the price, and how to compare AMC quotations in Saudi Arabia.",
      },
      ar: {
        title:
          "ما هو عقد صيانة تقنية المعلومات؟ ماذا يشمل وما الذي يحدد تكلفته",
        metaTitle: "ما هو عقد صيانة تقنية المعلومات AMC؟ | بيت الأفكار",
        description:
          "ماذا يشمل عقد الصيانة السنوي لتقنية المعلومات، وما الذي يستثنيه عادةً، وما الذي يحدد سعره، وكيف تقارن عروض الصيانة في السعودية.",
      },
    },
  },

  {
    slug: "microsoft-365-e3-vs-e5-vs-e7",
    published: "2026-11-02",
    image: "/images/it-supply-1280.webp",
    service: "it-supply",
    content: {
      en: {
        title:
          "Microsoft 365 E3 vs E5 vs E7: Which Enterprise Plan Do You Need?",
        metaTitle: "Microsoft 365 E3 vs E5 vs E7: Differences Explained",
        description:
          "Compare Microsoft 365 E3, E5 and E7: security, compliance, Copilot, Entra Suite and Agent 365, with guidance on mixing plans across your users.",
      },
      ar: {
        title: "الفرق بين Microsoft 365 E3 وE5 وE7: أي باقة تحتاج شركتك؟",
        metaTitle: "الفرق بين Microsoft 365 E3 وE5 وE7 | بيت الأفكار",
        description:
          "مقارنة بين Microsoft 365 E3 وE5 وE7 من حيث الحماية والامتثال وCopilot وEntra Suite وAgent 365، مع إرشادات للجمع بين الباقات حسب المستخدمين.",
      },
    },
  },

  {
    slug: "microsoft-365-business-plans-saudi-arabia",
    published: "2026-11-01",
    image: "/images/it-supply-1280.webp",
    service: "it-supply",
    content: {
      en: {
        title:
          "Microsoft 365 for Businesses in Saudi Arabia: Plans and CSP Licensing Explained",
        metaTitle: "Microsoft 365 Business Plans in Saudi Arabia via CSP",
        description:
          "Compare Microsoft 365 Business Basic, Standard, Premium and E3, see how CSP licensing and NCE terms work, and pick the right plan for your Saudi business.",
      },
      ar: {
        title:
          "Microsoft 365 للشركات في السعودية: الباقات والترخيص عبر شريك CSP",
        metaTitle: "باقات Microsoft 365 للشركات في السعودية | بيت الأفكار",
        description:
          "مقارنة بين باقات Microsoft 365 Business Basic وStandard وPremium وE3، وكيف يعمل الترخيص عبر شريك CSP والالتزام الشهري والسنوي، وأي باقة تناسب شركتك.",
      },
    },
  },

  {
    slug: "cat6-vs-cat6a",
    published: "2026-10-06",
    image: "/images/structured-cabling-1280.webp",
    service: "structured-cabling",
    content: {
      en: {
        title:
          "Cat6 vs Cat6A: Which Network Cabling Should Saudi Businesses Install?",
        metaTitle: "Cat6 vs Cat6A Cabling: Which Should You Install?",
        description:
          "Cat6 vs Cat6A for offices and warehouses in Saudi Arabia: speed, distance, PoE, Wi-Fi 6/7 access points, cost and when the upgrade is worth it.",
      },
      ar: {
        title: "كابلات Cat6 أم Cat6A: أيهما تختار لشبكة شركتك؟",
        metaTitle: "الفرق بين كابلات Cat6 وCat6A | بيت الأفكار",
        description:
          "مقارنة بين كابلات Cat6 وCat6A للمكاتب والمستودعات في السعودية: السرعة، والمسافة، وPoE، ونقاط وصول Wi-Fi 6 و7، والتكلفة، ومتى تستحق الترقية.",
      },
    },
  },

  {
    slug: "immutable-backup",
    published: "2026-10-06",
    image: "/images/cloud-backup-1280.webp",
    service: "cloud-backup",
    content: {
      en: {
        title:
          "Immutable Backup Explained: How It Stops Ransomware From Deleting Your Backups",
        metaTitle: "Immutable Backup Explained: Protection From Ransomware",
        description:
          "What immutable backup is, how it differs from air-gapped and offsite copies, the 3-2-1-1-0 rule, and how to add immutability to your backups in Saudi Arabia.",
      },
      ar: {
        title:
          "النسخ الاحتياطي غير القابل للتعديل: كيف يمنع برامج الفدية من حذف نسخك",
        metaTitle: "النسخ الاحتياطي غير القابل للتعديل (Immutable Backup)",
        description:
          "ما هو النسخ الاحتياطي غير القابل للتعديل، وكيف يختلف عن النسخ المعزولة وخارج الموقع، وقاعدة 3-2-1-1-0، وكيف تضيفه لنسخك الاحتياطية.",
      },
    },
  },

  {
    slug: "microsoft-licensing-oem-vs-volume",
    published: "2026-10-06",
    image: "/images/it-supply-1280.webp",
    service: "it-supply",
    content: {
      en: {
        title: "Microsoft Licensing Explained: OEM vs Retail vs Volume and CSP",
        metaTitle: "Microsoft OEM vs Retail vs Volume Licensing Explained",
        description:
          "Is a Microsoft OEM license transferable? Compare OEM, retail (FPP), volume and CSP licensing, see the Windows Server core rules, and choose the right option.",
      },
      ar: {
        title:
          "شرح تراخيص Microsoft: الفرق بين OEM والتجزئة والتراخيص المؤسسية وCSP",
        metaTitle: "الفرق بين تراخيص Microsoft OEM والمؤسسية وCSP",
        description:
          "كيف تختلف تراخيص Microsoft من نوع OEM والتجزئة والتراخيص المؤسسية وCSP لنظام Windows وWindows Server وMicrosoft 365، وأيها يناسب شركتك.",
      },
    },
  },

  {
    slug: "how-to-choose-a-server-small-business",
    published: "2026-10-06",
    image: "/images/it-support-amc-1280.webp",
    service: "it-supply",
    content: {
      en: {
        title:
          "How to Choose a Server for a Small Business: A Practical Sizing Guide",
        metaTitle: "How to Choose a Server for a Small Business",
        description:
          "Do you need a server, and which one? Tower vs rack, CPU, RAM, storage and RAID, redundancy, licensing and warranty, explained for Saudi SMEs.",
      },
      ar: {
        title: "كيف تختار سيرفر لشركة صغيرة أو متوسطة: دليل عملي للمواصفات",
        metaTitle: "كيف تختار سيرفر لشركتك الصغيرة | بيت الأفكار",
        description:
          "هل تحتاج إلى سيرفر، وأي نوع؟ مقارنة البرج والرف، والمعالج والذاكرة والتخزين وRAID، والاحتياطية، والتراخيص، والضمان، للشركات في السعودية.",
      },
    },
  },

  {
    slug: "sme-cybersecurity-checklist-saudi-arabia",
    published: "2026-10-06",
    image: "/images/cybersecurity-1280.webp",
    service: "cybersecurity",
    content: {
      en: {
        title:
          "Cybersecurity Checklist for SMEs in Saudi Arabia: 15 Essentials",
        metaTitle: "Cybersecurity Checklist for SMEs in Saudi Arabia",
        description:
          "15 practical cybersecurity essentials for small and mid-sized businesses in Saudi Arabia: MFA, patching, EDR, email security, backups, firewall and more.",
      },
      ar: {
        title:
          "قائمة الأمن السيبراني للشركات الصغيرة والمتوسطة في السعودية: 15 أساسية",
        metaTitle: "قائمة الأمن السيبراني للشركات الصغيرة والمتوسطة",
        description:
          "15 إجراءً عملياً للأمن السيبراني للشركات الصغيرة والمتوسطة في السعودية: التحقق متعدد العوامل، والتحديثات، وEDR، وحماية البريد، والنسخ الاحتياطي، وجدار الحماية.",
      },
    },
  },

  {
    slug: "pdpl-gap-assessment",
    published: "2026-10-06",
    image: "/images/cybersecurity-1280.webp",
    service: "cybersecurity",
    content: {
      en: {
        title:
          "PDPL Gap Assessment: How to Check Your Compliance in Saudi Arabia",
        metaTitle: "PDPL Gap Assessment for Saudi Organizations",
        description:
          "How to run a PDPL gap assessment in Saudi Arabia: map personal data, review legal basis, notices, rights handling, security controls and breach response.",
      },
      ar: {
        title:
          "تقييم الفجوات لنظام حماية البيانات الشخصية: كيف تتحقق من امتثالك",
        metaTitle: "تقييم الفجوات لنظام حماية البيانات الشخصية PDPL",
        description:
          "خطوات عملية لتقييم فجوات الامتثال لنظام حماية البيانات الشخصية في السعودية: حصر البيانات، والأساس النظامي، والحقوق، والضوابط الأمنية، والإبلاغ عن التسرب.",
      },
    },
  },

  {
    slug: "nca-ecc-compliance-checklist",
    published: "2026-10-06",
    image: "/images/firewall-installation-1280.webp",
    service: "cybersecurity",
    content: {
      en: {
        title: "NCA ECC Compliance Checklist: 20 Controls to Check First",
        metaTitle: "NCA ECC Compliance Checklist for Saudi Organizations",
        description:
          "A practical NCA ECC compliance checklist: governance, asset and access management, patching, logging, backup, incident response, third parties and cloud.",
      },
      ar: {
        title:
          "قائمة التحقق من الامتثال للضوابط الأساسية للأمن السيبراني (ECC)",
        metaTitle: "قائمة التحقق من الامتثال لضوابط ECC | بيت الأفكار",
        description:
          "قائمة عملية للتحقق من الامتثال للضوابط الأساسية للأمن السيبراني: الحوكمة، والأصول، والصلاحيات، والتحديثات، والسجلات، والنسخ الاحتياطي، والأطراف الخارجية.",
      },
    },
  },

  {
    slug: "edr-vs-xdr-vs-mdr",
    published: "2026-10-06",
    image: "/images/cybersecurity-1280.webp",
    service: "cybersecurity",
    content: {
      en: {
        title:
          "EDR vs XDR vs MDR: What's the Difference and Which Do You Need?",
        metaTitle: "EDR vs XDR vs MDR: Differences and How to Choose",
        description:
          "EDR, XDR and MDR explained: what each one does, how they differ from antivirus, and how Saudi organizations can choose the right option for their team.",
      },
      ar: {
        title: "الفرق بين EDR وXDR وMDR: أيها تحتاج منشأتك؟",
        metaTitle: "الفرق بين EDR وXDR وMDR وكيف تختار | بيت الأفكار",
        description:
          "شرح مبسّط لحلول EDR وXDR وخدمة MDR: ماذا يفعل كل منها، وكيف تختلف عن مضاد الفيروسات، وكيف تختار المنشآت في السعودية الخيار المناسب لفريقها.",
      },
    },
  },

  {
    slug: "cloud-disaster-recovery-saudi-arabia",
    published: "2026-10-06",
    image: "/images/cloud-backup-1280.webp",
    service: "cloud-backup",
    content: {
      en: {
        title: "Cloud Disaster Recovery in Saudi Arabia: A Practical Guide",
        metaTitle: "Cloud Disaster Recovery in Saudi Arabia (KSA)",
        description:
          "Cloud disaster recovery in KSA: set RPO and RTO, choose backup restore, pilot light or warm standby, keep data in the Kingdom, and test your DR plan.",
      },
      ar: {
        title: "التعافي من الكوارث سحابياً في السعودية: دليل عملي",
        metaTitle: "التعافي من الكوارث سحابياً في السعودية | بيت الأفكار",
        description:
          "كيف تخطط للتعافي من الكوارث عبر السحابة في السعودية: أهداف RPO وRTO، وخيارات التعافي، ومتطلبات بقاء البيانات داخل المملكة، واختبار خطة التعافي.",
      },
    },
  },

  {
    slug: "how-to-choose-it-system-integrator",
    published: "2026-09-30",
    image: "/images/it-supply-1280.webp",
    service: "it-supply",
    content: {
      en: {
        title:
          "How to Choose an IT System Integrator in Saudi Arabia: 8 Questions to Ask",
        metaTitle: "How to Choose an IT System Integrator in Saudi Arabia",
        description:
          "A checklist for choosing an IT system integrator or reseller in Saudi Arabia: partnerships, certified engineers, local presence, support and references.",
      },
      ar: {
        title:
          "كيف تختار شركة تكامل أنظمة تقنية المعلومات في السعودية: 8 أسئلة قبل التعاقد",
        metaTitle: "كيف تختار شركة تكامل أنظمة في السعودية | بيت الأفكار",
        description:
          "قائمة عملية لاختيار شركة تكامل أنظمة أو موزّع تقنية معلومات في المملكة: الشراكات، والمهندسون المعتمدون، والتواجد المحلي، والدعم، والمراجع.",
      },
    },
  },

  {
    slug: "nca-essential-cybersecurity-controls",
    published: "2026-09-27",
    image: "/images/cybersecurity-1280.webp",
    service: "cybersecurity",
    content: {
      en: {
        title:
          "NCA Essential Cybersecurity Controls (ECC): A Practical Starting Guide",
        metaTitle: "NCA Essential Cybersecurity Controls (ECC) Explained",
        description:
          "What the NCA Essential Cybersecurity Controls are, who they apply to, and practical steps for Saudi organizations to start working towards compliance.",
      },
      ar: {
        title: "الضوابط الأساسية للأمن السيبراني (ECC): دليل عملي للبدء",
        metaTitle: "شرح الضوابط الأساسية للأمن السيبراني ECC | بيت الأفكار",
        description:
          "ما هي الضوابط الأساسية للأمن السيبراني الصادرة عن الهيئة الوطنية للأمن السيبراني، ومن تنطبق عليه، وخطوات عملية تبدأ بها المنشآت في السعودية للامتثال لها.",
      },
    },
  },

  {
    slug: "pdpl-technical-requirements",
    published: "2026-09-27",
    image: "/images/cloud-backup-1280.webp",
    service: "cybersecurity",
    content: {
      en: {
        title: "Saudi PDPL: The Technical Measures Your IT Team Needs",
        metaTitle: "Saudi PDPL Technical Requirements | Thoughts House",
        description:
          "An overview of Saudi Arabia's Personal Data Protection Law (PDPL) and the practical IT and security measures that help organizations meet it.",
      },
      ar: {
        title:
          "نظام حماية البيانات الشخصية PDPL: الإجراءات التقنية التي يحتاجها فريق تقنية المعلومات",
        metaTitle:
          "المتطلبات التقنية لنظام حماية البيانات الشخصية | بيت الأفكار",
        description:
          "نظرة عامة على نظام حماية البيانات الشخصية في المملكة (PDPL) والإجراءات التقنية والأمنية العملية التي تساعد المنشآت على الالتزام به.",
      },
    },
  },

  {
    slug: "how-to-choose-a-firewall",
    published: "2026-09-27",
    image: "/images/cybersecurity-1280.webp",
    service: "cybersecurity",
    content: {
      en: {
        title:
          "How to Choose the Right Next-Generation Firewall for Your Business",
        metaTitle: "How to Choose a Next-Generation Firewall | Thoughts House",
        description:
          "What matters when choosing a next-generation firewall: real-world throughput, features, licensing, management and support, explained without vendor bias.",
      },
      ar: {
        title: "كيف تختار جدار الحماية المناسب لشركتك",
        metaTitle: "كيف تختار جدار حماية من الجيل التالي (NGFW) | بيت الأفكار",
        description:
          "المعايير المهمة عند اختيار جدار حماية من الجيل التالي: الأداء الفعلي والمزايا والتراخيص والإدارة والدعم، بشرح محايد لا ينحاز لعلامة تجارية.",
      },
    },
  },

  {
    slug: "3-2-1-backup-ransomware",
    published: "2026-09-27",
    image: "/images/cloud-backup-1280.webp",
    service: "cloud-backup",
    content: {
      en: {
        title: "The 3-2-1 Backup Rule: Your Best Defense Against Ransomware",
        metaTitle: "3-2-1 Backup Rule & Ransomware Protection | Thoughts House",
        description:
          "What the 3-2-1 backup rule is, why ransomware targets backups, and how immutable copies, testing and clear recovery targets keep your business running.",
      },
      ar: {
        title: "قاعدة النسخ الاحتياطي 3-2-1: أفضل دفاع ضد برامج الفدية",
        metaTitle: "قاعدة النسخ الاحتياطي 3-2-1 ضد برامج الفدية | بيت الأفكار",
        description:
          "ما هي قاعدة النسخ الاحتياطي 3-2-1، ولماذا تستهدف برامج الفدية النسخ الاحتياطية، وكيف تحمي النسخ غير القابلة للتعديل واختبار الاستعادة أعمالك.",
      },
    },
  },

  {
    slug: "office-wifi-planning",
    published: "2026-09-27",
    image: "/images/network-infrastructure-1280.webp",
    service: "network-infrastructure",
    content: {
      en: {
        title: "Planning Reliable Wi-Fi for Your Office: A Practical Checklist",
        metaTitle: "How to Plan Reliable Office Wi-Fi | Thoughts House",
        description:
          "A practical checklist for planning business Wi-Fi: site surveys, coverage versus capacity, access point placement, PoE, guest access and central management.",
      },
      ar: {
        title: "تخطيط شبكة Wi-Fi موثوقة للمكاتب: قائمة عملية",
        metaTitle: "كيف تخطط لشبكة Wi-Fi موثوقة في المكتب | بيت الأفكار",
        description:
          "قائمة عملية لتخطيط شبكات Wi-Fi للشركات: المسح الميداني، والتغطية مقابل السعة، وتوزيع نقاط الوصول، وتغذية PoE، وشبكة الزوار، والإدارة المركزية.",
      },
    },
  },
];

export const ARTICLE_SLUGS = ARTICLES.map(a => a.slug);

export function getArticle(slug: ArticleSlug) {
  return ARTICLES.find(a => a.slug === slug)!;
}
