/*
 * Brand supply pages (/brands/<slug>/ and /ar/brands/<slug>/): what Thoughts House supplies,
 * installs and supports from each manufacturer. Uses "supply / install / support" wording —
 * official partnership tiers are not claimed.
 */
import type { Language } from "@/seo";
import type { ServiceSlug } from "./services";
import type { ArticleSlug } from "./articles";

export type BrandSlug =
  | "dell"
  | "hp"
  | "lenovo"
  | "cisco"
  | "sophos"
  | "microsoft"
  | "palo-alto-networks"
  | "veeam"
  | "dynamics-365"
  | "qnap"
  | "veritas"
  | "fortinet"
  | "huawei"
  | "avaya";

interface BrandPageCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  summary: string;
  intro: string;
  linesTitle: string;
  lines: { title: string; text: string }[];
  faq: { q: string; a: string }[];
}

export interface BrandPage {
  slug: BrandSlug;
  /** Name as used in the partner logo list */
  name: string;
  services: ServiceSlug[];
  /** Related guides shown on the brand page */
  articles?: ArticleSlug[];
  content: Record<Language, BrandPageCopy>;
}

const EN_LINES_TITLE = (b: string) => `${b} products we supply`;
const AR_LINES_TITLE = (b: string) => `منتجات ${b} التي نورّدها`;

export const BRAND_PAGES: BrandPage[] = [
  {
    slug: "dell",
    name: "Dell",
    services: ["it-supply", "cloud-backup", "it-support-amc"],
    content: {
      en: {
        metaTitle: "Dell Supplier in Dammam & Saudi Arabia: Servers & Laptops",
        metaDescription:
          "Dell PowerEdge servers, storage, Latitude laptops, OptiPlex desktops and Precision workstations supplied across Saudi Arabia, with installation and support.",
        h1: "Dell Servers, Laptops & Storage Supplier in Dammam & Saudi Arabia",
        summary:
          "Thoughts House supplies Dell PowerEdge servers, Dell storage, Latitude laptops, OptiPlex desktops and Precision workstations to organizations across Saudi Arabia, and sizes, installs and supports them.",
        intro:
          "From a single server to a full office refresh, we help you choose the right Dell models, supply them to your sites and set them up so they are ready to use.",
        linesTitle: EN_LINES_TITLE("Dell"),
        lines: [
          {
            title: "PowerEdge servers",
            text: "Rack and tower servers for virtualization, file, database and application workloads.",
          },
          {
            title: "Storage",
            text: "Dell storage systems for shared storage, virtualization and backup targets.",
          },
          {
            title: "Latitude laptops",
            text: "Business laptops for office and mobile staff.",
          },
          {
            title: "OptiPlex desktops",
            text: "Reliable desktops for offices, front desks and labs.",
          },
          {
            title: "Precision workstations",
            text: "High-performance workstations for engineering, design and data work.",
          },
        ],
        faq: [
          {
            q: "Do you supply Dell computers in Dammam?",
            a: "Yes. We supply Dell servers, laptops, desktops and workstations in Dammam and across Saudi Arabia, and have supplied and installed more than 230 Dell computers for a training institute in the Eastern Province.",
          },
          {
            q: "Do you supply Dell servers in Saudi Arabia?",
            a: "Yes. We supply Dell PowerEdge servers and storage to organizations across Saudi Arabia, and can size, install and configure them.",
          },
          {
            q: "Can you install and maintain the Dell equipment you supply?",
            a: "Yes. We deliver, install and configure Dell equipment, and can cover it under an IT maintenance contract.",
          },
        ],
      },
      ar: {
        metaTitle: "توريد أجهزة Dell في الدمام والسعودية | بيت الأفكار",
        metaDescription:
          "توريد سيرفرات Dell PowerEdge وأنظمة التخزين وأجهزة Latitude المحمولة وOptiPlex المكتبية ومحطات Precision في السعودية، مع اختيار المواصفات والتركيب والدعم.",
        h1: "توريد سيرفرات وأجهزة وأنظمة تخزين Dell في الدمام والسعودية",
        summary:
          "يورّد بيت الأفكار سيرفرات Dell PowerEdge وأنظمة تخزين Dell وأجهزة Latitude المحمولة وOptiPlex المكتبية ومحطات عمل Precision للمنشآت في جميع مناطق المملكة، ويحدد مواصفاتها ويركّبها ويدعمها.",
        intro:
          "من سيرفر واحد إلى تحديث أجهزة مكتب كامل، نساعدك في اختيار طرازات Dell المناسبة، ونوصلها إلى مواقعك ونجهّزها لتكون جاهزة للاستخدام.",
        linesTitle: AR_LINES_TITLE("Dell"),
        lines: [
          {
            title: "سيرفرات PowerEdge",
            text: "سيرفرات بأنواعها للافتراضية والملفات وقواعد البيانات والتطبيقات.",
          },
          {
            title: "أنظمة التخزين",
            text: "أنظمة تخزين Dell للتخزين المشترك والافتراضية ووجهات النسخ الاحتياطي.",
          },
          {
            title: "أجهزة Latitude المحمولة",
            text: "حواسيب محمولة للأعمال للموظفين في المكتب وخارجه.",
          },
          {
            title: "أجهزة OptiPlex المكتبية",
            text: "حواسيب مكتبية موثوقة للمكاتب والاستقبال والمعامل.",
          },
          {
            title: "محطات عمل Precision",
            text: "محطات عمل عالية الأداء للهندسة والتصميم وتحليل البيانات.",
          },
        ],
        faq: [
          {
            q: "هل تورّدون أجهزة Dell في الدمام؟",
            a: "نعم. نورّد سيرفرات Dell وأجهزتها المحمولة والمكتبية ومحطات العمل في الدمام وجميع مناطق المملكة، وقد ورّدنا وركّبنا أكثر من 230 جهاز Dell لمعهد تدريب في المنطقة الشرقية.",
          },
          {
            q: "هل تورّدون سيرفرات Dell في السعودية؟",
            a: "نعم. نورّد سيرفرات Dell PowerEdge وأنظمة التخزين للمنشآت في جميع مناطق المملكة، ويمكننا تحديد مواصفاتها وتركيبها وإعدادها.",
          },
          {
            q: "هل تركّبون أجهزة Dell التي تورّدونها وتصونونها؟",
            a: "نعم. نوصل أجهزة Dell ونركّبها ونُعدّها، ويمكن تغطيتها بعقد صيانة لتقنية المعلومات.",
          },
        ],
      },
    },
  },
  {
    slug: "hp",
    name: "HP",
    services: ["it-supply", "it-support-amc"],
    content: {
      en: {
        metaTitle: "HP Laptops, Desktops & Printers Supplier in Saudi Arabia",
        metaDescription:
          "Supply of HP EliteBook and ProBook laptops, Elite and Pro desktops, Z workstations and LaserJet printers in Saudi Arabia, with setup, deployment and support.",
        h1: "HP Laptops, Desktops & Printers Supplier in Saudi Arabia",
        summary:
          "Thoughts House supplies HP EliteBook and ProBook laptops, Elite and Pro desktops, Z workstations and LaserJet printers to organizations across Saudi Arabia, and handles setup, deployment and support.",
        intro:
          "We help you standardise on the right HP models for each team, deliver them ready to use, and keep them running.",
        linesTitle: EN_LINES_TITLE("HP"),
        lines: [
          {
            title: "EliteBook and ProBook laptops",
            text: "Business laptops for managers, office and field staff.",
          },
          {
            title: "Elite and Pro desktops",
            text: "Desktops and all-in-ones for offices and front desks.",
          },
          {
            title: "Z workstations",
            text: "Workstations for engineering, design and data-intensive work.",
          },
          {
            title: "LaserJet printers",
            text: "Office printers and multifunction devices.",
          },
          {
            title: "Monitors and accessories",
            text: "Displays, docks and accessories to complete each workstation.",
          },
        ],
        faq: [
          {
            q: "Do you supply HP laptops for businesses in Saudi Arabia?",
            a: "Yes. We supply HP business laptops, desktops, workstations and printers across Saudi Arabia.",
          },
          {
            q: "Can you prepare the devices before delivery?",
            a: "Yes. We can set up devices with your standard software and settings so they are ready for your staff.",
          },
        ],
      },
      ar: {
        metaTitle: "توريد أجهزة وطابعات HP في السعودية | بيت الأفكار",
        metaDescription:
          "توريد أجهزة HP EliteBook وProBook المحمولة وأجهزة Elite وPro المكتبية ومحطات Z وطابعات LaserJet في السعودية، مع التجهيز والتوزيع والدعم.",
        h1: "توريد أجهزة وطابعات HP في السعودية",
        summary:
          "يورّد بيت الأفكار أجهزة HP EliteBook وProBook المحمولة وأجهزة Elite وPro المكتبية ومحطات عمل Z وطابعات LaserJet للمنشآت في جميع مناطق المملكة، ويتولى التجهيز والتوزيع والدعم.",
        intro:
          "نساعدك في توحيد طرازات HP المناسبة لكل فريق، ونسلّمها جاهزة للاستخدام، ونحافظ على عملها.",
        linesTitle: AR_LINES_TITLE("HP"),
        lines: [
          {
            title: "أجهزة EliteBook وProBook المحمولة",
            text: "حواسيب محمولة للأعمال للمدراء وموظفي المكاتب والميدان.",
          },
          {
            title: "أجهزة Elite وPro المكتبية",
            text: "حواسيب مكتبية وأجهزة متكاملة للمكاتب والاستقبال.",
          },
          {
            title: "محطات عمل Z",
            text: "محطات عمل للهندسة والتصميم والأعمال كثيفة البيانات.",
          },
          {
            title: "طابعات LaserJet",
            text: "طابعات مكتبية وأجهزة متعددة الوظائف.",
          },
          {
            title: "الشاشات والملحقات",
            text: "شاشات ومحطات توصيل وملحقات لاستكمال كل محطة عمل.",
          },
        ],
        faq: [
          {
            q: "هل تورّدون أجهزة HP المحمولة للشركات في السعودية؟",
            a: "نعم. نورّد أجهزة HP المحمولة والمكتبية ومحطات العمل والطابعات للأعمال في جميع مناطق المملكة.",
          },
          {
            q: "هل يمكنكم تجهيز الأجهزة قبل التسليم؟",
            a: "نعم. يمكننا تجهيز الأجهزة ببرامجكم وإعداداتكم المعتمدة لتكون جاهزة للموظفين.",
          },
        ],
      },
    },
  },
  {
    slug: "lenovo",
    name: "Lenovo",
    services: ["it-supply", "it-support-amc"],
    content: {
      en: {
        metaTitle: "Lenovo ThinkPad & Servers Supplier in Saudi Arabia",
        metaDescription:
          "Supply of Lenovo ThinkPad laptops, ThinkCentre desktops, ThinkStation workstations and ThinkSystem servers in Saudi Arabia, with deployment and support.",
        h1: "Lenovo ThinkPad & Servers Supplier in Saudi Arabia",
        summary:
          "Thoughts House supplies Lenovo ThinkPad laptops, ThinkCentre desktops, ThinkStation workstations and ThinkSystem servers to organizations across Saudi Arabia, with deployment and ongoing support.",
        intro:
          "We match Lenovo's business range to each role in your organization and deliver devices that are ready for work.",
        linesTitle: EN_LINES_TITLE("Lenovo"),
        lines: [
          {
            title: "ThinkPad laptops",
            text: "Durable business laptops for office, travel and field work.",
          },
          {
            title: "ThinkCentre desktops",
            text: "Compact and tower desktops for offices and front desks.",
          },
          {
            title: "ThinkStation workstations",
            text: "Workstations for engineering, design and analysis.",
          },
          {
            title: "ThinkSystem servers",
            text: "Servers for virtualization and business applications.",
          },
          {
            title: "Docks and accessories",
            text: "Docking stations, monitors and accessories.",
          },
        ],
        faq: [
          {
            q: "Do you supply Lenovo ThinkPad laptops in Saudi Arabia?",
            a: "Yes. We supply Lenovo ThinkPad laptops and the wider Lenovo business range across Saudi Arabia.",
          },
          {
            q: "Do you also supply Lenovo servers?",
            a: "Yes. We supply Lenovo ThinkSystem servers and can install and configure them.",
          },
        ],
      },
      ar: {
        metaTitle: "توريد أجهزة Lenovo ThinkPad والسيرفرات في السعودية",
        metaDescription:
          "توريد أجهزة Lenovo ThinkPad المحمولة وThinkCentre المكتبية ومحطات ThinkStation وسيرفرات ThinkSystem في السعودية، مع التوزيع والدعم.",
        h1: "توريد أجهزة Lenovo ThinkPad وThinkCentre والسيرفرات في السعودية",
        summary:
          "يورّد بيت الأفكار أجهزة Lenovo ThinkPad المحمولة وThinkCentre المكتبية ومحطات عمل ThinkStation وسيرفرات ThinkSystem للمنشآت في جميع مناطق المملكة، مع التوزيع والدعم المستمر.",
        intro:
          "نطابق مجموعة Lenovo للأعمال مع كل دور في منشأتك، ونسلّم أجهزة جاهزة للعمل.",
        linesTitle: AR_LINES_TITLE("Lenovo"),
        lines: [
          {
            title: "أجهزة ThinkPad المحمولة",
            text: "حواسيب محمولة متينة للأعمال في المكتب والسفر والميدان.",
          },
          {
            title: "أجهزة ThinkCentre المكتبية",
            text: "حواسيب مكتبية صغيرة وبرجية للمكاتب والاستقبال.",
          },
          {
            title: "محطات عمل ThinkStation",
            text: "محطات عمل للهندسة والتصميم والتحليل.",
          },
          {
            title: "سيرفرات ThinkSystem",
            text: "سيرفرات للافتراضية وتطبيقات الأعمال.",
          },
          {
            title: "محطات التوصيل والملحقات",
            text: "محطات توصيل وشاشات وملحقات.",
          },
        ],
        faq: [
          {
            q: "هل تورّدون أجهزة Lenovo ThinkPad في السعودية؟",
            a: "نعم. نورّد أجهزة Lenovo ThinkPad ومجموعة Lenovo للأعمال في جميع مناطق المملكة.",
          },
          {
            q: "هل تورّدون سيرفرات Lenovo أيضاً؟",
            a: "نعم. نورّد سيرفرات Lenovo ThinkSystem ويمكننا تركيبها وإعدادها.",
          },
        ],
      },
    },
  },
  {
    slug: "cisco",
    name: "Cisco",
    services: ["network-infrastructure", "wifi-installation", "it-supply"],
    content: {
      en: {
        metaTitle:
          "Cisco Switch Supplier in Saudi Arabia | Catalyst & Meraki",
        metaDescription:
          "Plan Cisco switches, Wi-Fi and branch routers in Dammam and Al Khobar. Estimate ports and get a quote covering hardware, licences and installation.",
        h1: "Cisco switches and branch networks in Saudi Arabia",
        summary:
          "Count the ports your team uses today and reserve room for new desks, phones and access points. We supply and configure Cisco networks from Dammam for businesses across Saudi Arabia.",
        intro:
          "For an office in Al Khobar, we start with a floor plan and the devices in each cabinet. For a multi-site rollout, we also review how each branch connects, who manages changes and when support renews.",
        linesTitle: EN_LINES_TITLE("Cisco"),
        lines: [
          {
            title: "Catalyst switches",
            text: "Compare 24 and 48 access ports per cabinet. Check uplink capacity separately and match the switch power budget to the combined demand of phones, cameras and access points.",
          },
          {
            title: "Routers",
            text: "Branch and edge routing for internet and site-to-site connectivity.",
          },
          {
            title: "Wireless",
            text: "Catalyst and Meraki access points and controllers for enterprise Wi-Fi.",
          },
          {
            title: "Meraki cloud-managed networking",
            text: "Switches, wireless and security appliances managed from one cloud dashboard.",
          },
          {
            title: "Cisco Secure Firewall",
            text: "Next-generation firewalls for perimeter and branch security.",
          },
          {
            title: "Licensing and support",
            text: "Request separate prices for equipment, installation and recurring subscriptions. For renewals, share the product family, quantity and desired term without sending licence keys.",
          },
        ],
        faq: [
          {
            q: "What should a Cisco switch quote include beyond the switch?",
            a: "Ask for the exact model, available PoE budget, uplink modules and stacking cables where needed. List software subscriptions and support terms separately from configuration and on-site testing.",
          },
          {
            q: "How many switches do I need for 40 devices?",
            a: "With one port per device and 20% extra capacity, plan for 48 access ports. One 48-port switch may fit a single cabinet. Separate floors, redundancy, uplinks and PoE demand can change the design.",
          },
          {
            q: "Should we choose Catalyst or Meraki?",
            a: "If you need specific switching features, start with the Catalyst model and its management options. If one team runs several branches, compare Meraki dashboard workflows and subscription costs. Some Catalyst models also support cloud management.",
          },
          {
            q: "Do you supply and configure Cisco switches in Saudi Arabia?",
            a: "Yes. We supply Cisco Catalyst and Meraki switches across Saudi Arabia and configure VLANs, routing, PoE and security to your design.",
          },
          {
            q: "Can you maintain an existing Cisco network?",
            a: "Yes. We assess your current Cisco network and can cover it under a maintenance contract, including firmware updates and configuration changes.",
          },
        ],
      },
      ar: {
        metaTitle: "توريد سويتشات سيسكو في السعودية | Catalyst وMeraki",
        metaDescription:
          "خطّط لشبكة شركتك في الدمام والخبر، واحسب منافذ سويتشات Cisco واحتياج PoE. اطلب عرضًا يفصل تكلفة الأجهزة والتركيب والتراخيص والدعم.",
        h1: "توريد وتركيب سويتشات سيسكو وشبكات الفروع في السعودية",
        summary:
          "احسب منافذ الشبكة التي تحتاجها اليوم واترك مجالًا لمكاتب وهواتف ونقاط وصول جديدة. من الدمام نورّد أجهزة Cisco للشركات في أنحاء المملكة ونتولى إعدادها ودعمها.",
        intro:
          "في مكتب بالخبر، نبدأ بمخطط الأدوار والأجهزة المتصلة بكل خزانة شبكة. وإذا كان المشروع يشمل عدة فروع، نراجع خطوط الربط وطريقة إدارة الشبكة وتواريخ تجديد الدعم.",
        linesTitle: AR_LINES_TITLE("Cisco"),
        lines: [
          {
            title: "مبدّلات Catalyst",
            text: "قارن بين 24 و48 منفذًا لكل خزانة. احسب وصلات الربط الرئيسية بشكل مستقل، وتأكد أن قدرة السويتش الكهربائية تكفي لتشغيل الهواتف والكاميرات ونقاط الوصول معًا.",
          },
          {
            title: "الموجّهات",
            text: "توجيه للفروع والحافة للاتصال بالإنترنت وربط المواقع.",
          },
          {
            title: "الشبكات اللاسلكية",
            text: "نقاط وصول ووحدات تحكم Catalyst وMeraki لشبكات Wi-Fi المؤسسية.",
          },
          {
            title: "شبكات Meraki السحابية",
            text: "مبدّلات وشبكات لاسلكية وأجهزة حماية تُدار من لوحة سحابية واحدة.",
          },
          {
            title: "Cisco Secure Firewall",
            text: "جدران حماية من الجيل التالي لحماية حدود الشبكة والفروع.",
          },
          {
            title: "التراخيص والدعم",
            text: "اطلب تسعير الأجهزة والتركيب والاشتراكات الدورية في بنود منفصلة. للتجديد يكفي ذكر عائلة المنتج والعدد والمدة المطلوبة دون إرسال مفاتيح الترخيص.",
          },
        ],
        faq: [
          {
            q: "ماذا يشمل عرض سعر سويتشات سيسكو إلى جانب الجهاز؟",
            a: "اطلب رقم الطراز وميزانية طاقة PoE ووحدات الربط وكابلات التجميع عند الحاجة. افصل تراخيص البرامج ومدة الدعم عن رسوم الإعداد والاختبار في الموقع.",
          },
          {
            q: "كم سويتش أحتاج لتوصيل 40 جهازًا؟",
            a: "إذا احتاج كل جهاز منفذًا واحدًا وأضفت 20% للتوسع، فستحتاج إلى 48 منفذ وصول. قد يكفي سويتش واحد في خزانة واحدة. يتغير الاختيار حسب توزيع الأدوار ومتطلبات الاستمرارية ووصلات الربط وقدرة PoE.",
          },
          {
            q: "كيف أختار بين Catalyst وMeraki؟",
            a: "ابدأ بمواصفات طراز Catalyst وخيارات إدارته إذا احتجت خصائص تحويل محددة. إذا كان فريق واحد يدير فروعًا متعددة، فقارن سهولة الإدارة في لوحة Meraki وتكلفة الاشتراك. بعض طرازات Catalyst تدعم الإدارة السحابية أيضًا.",
          },
          {
            q: "هل تورّدون مبدّلات Cisco وتُعدّونها في السعودية؟",
            a: "نعم. نورّد مبدّلات Cisco Catalyst وMeraki في جميع مناطق المملكة ونُعدّ الشبكات الافتراضية والتوجيه وPoE والحماية حسب التصميم.",
          },
          {
            q: "هل يمكنكم صيانة شبكة Cisco قائمة؟",
            a: "نعم. نقيّم شبكة Cisco الحالية ويمكن تغطيتها بعقد صيانة يشمل تحديث البرامج الثابتة وتعديل الإعدادات.",
          },
        ],
      },
    },
  },
  {
    slug: "sophos",
    name: "Sophos",
    services: ["firewall-installation", "cybersecurity", "it-support-amc"],
    articles: [
      "fortinet-vs-sophos-firewall",
      "how-to-choose-a-firewall",
      "edr-vs-xdr-vs-mdr",
    ],
    content: {
      en: {
        metaTitle:
          "Sophos Licensing & License Renewal in Saudi Arabia | Thoughts House",
        metaDescription:
          "Sophos licensing, license renewal, XGS firewalls, Intercept X endpoint protection, MDR and support for businesses in Riyadh, Jeddah, Dammam and across Saudi Arabia.",
        h1: "Sophos Solutions in Saudi Arabia: Licensing, Firewalls and Endpoint Protection",
        summary:
          "Thoughts House is a Sophos solution provider in Saudi Arabia. We supply Sophos licenses and renewals, install and configure Sophos XGS firewalls, deploy Sophos Intercept X endpoint protection and Sophos MDR, and support them for businesses in Riyadh, Jeddah, Dammam and across the Kingdom.",
        intro:
          "Most Sophos problems we see are not product problems: an expired subscription nobody noticed, a firewall still running its default policy, or endpoint agents that stopped reporting months ago. We size the licenses correctly, deploy the firewall and endpoints as one system in Sophos Central, and track renewals so protection does not lapse.",
        linesTitle: EN_LINES_TITLE("Sophos"),
        lines: [
          {
            title: "Sophos licensing",
            text: "Firewall subscriptions (Standard and Xstream Protection) and endpoint licenses sized per user, device or server, for one to three years.",
          },
          {
            title: "Sophos license renewal",
            text: "We track expiry dates, quote renewals ahead of time and help you right-size the bundle so you pay only for what you use.",
          },
          {
            title: "Sophos XGS firewalls",
            text: "Next-generation firewalls with intrusion prevention, web filtering, TLS inspection, VPN and SD-WAN, sized for your bandwidth and users.",
          },
          {
            title: "Sophos Intercept X",
            text: "Endpoint protection with anti-ransomware and EDR/XDR for laptops, desktops and servers.",
          },
          {
            title: "Sophos MDR",
            text: "Managed detection and response, with threat hunting and response by Sophos analysts.",
          },
          {
            title: "Sophos support and health checks",
            text: "Remote and on-site support, policy reviews, firmware updates and a Sophos Central health check for existing deployments.",
          },
        ],
        faq: [
          {
            q: "Who provides Sophos solutions in Saudi Arabia?",
            a: "Sophos sells through partners in Saudi Arabia. Thoughts House supplies, installs and supports Sophos firewalls and endpoint protection for businesses across the Kingdom, including Sophos EDR supplied to a financial institution.",
          },
          {
            q: "How is Sophos licensed?",
            a: "Sophos firewalls need a subscription for protection features such as intrusion prevention, web filtering and sandboxing, usually bought as a Standard or Xstream Protection bundle for one to three years. Intercept X and MDR are licensed per user or per server. We size the licenses on your real number of users, devices and servers.",
          },
          {
            q: "What happens if our Sophos license expires?",
            a: "The protection features covered by the subscription stop updating or switch off, so the firewall or endpoint keeps running but no longer protects you properly. Renewing before the expiry date avoids that gap, which is why we track renewal dates for our customers.",
          },
          {
            q: "Can you renew a Sophos license that another company sold us?",
            a: "Yes. We can quote and process the renewal, review whether the current bundle still fits, and take over support if you want us to.",
          },
          {
            q: "Do you support Sophos customers in Riyadh and Jeddah?",
            a: "Yes. We are based in Dammam and support customers across Saudi Arabia, remotely through Sophos Central and on site when needed.",
          },
          {
            q: "Can you install and configure a Sophos firewall?",
            a: "Yes. We size, install and configure Sophos XGS firewalls, including security policies, VPN, high availability, migration from your old firewall and integration with Intercept X.",
          },
        ],
      },
      ar: {
        metaTitle:
          "تجديد تراخيص Sophos وحلول الحماية في السعودية | بيت الأفكار",
        metaDescription:
          "تراخيص Sophos وتجديدها، وجدران حماية Sophos XGS، وحماية الأجهزة Intercept X، وخدمة MDR والدعم للشركات في الرياض وجدة والدمام وجميع مناطق المملكة.",
        h1: "حلول Sophos في السعودية: التراخيص وجدران الحماية وحماية الأجهزة",
        summary:
          "بيت الأفكار مزوّد لحلول Sophos في المملكة. نورّد تراخيص Sophos وتجديدها، ونركّب جدران حماية Sophos XGS ونُعدّها، وننفذ حماية الأجهزة Sophos Intercept X وخدمة Sophos MDR وندعمها للشركات في الرياض وجدة والدمام وجميع مناطق المملكة.",
        intro:
          "أغلب مشكلات Sophos التي نراها ليست في المنتج نفسه، بل في اشتراك انتهى دون أن ينتبه أحد، أو جدار حماية ما زال يعمل بالسياسة الافتراضية، أو أجهزة توقفت عن الإبلاغ منذ أشهر. نحدد التراخيص بدقة، وننفذ جدار الحماية وحماية الأجهزة كنظام واحد في Sophos Central، ونتابع مواعيد التجديد حتى لا تتوقف الحماية.",
        linesTitle: AR_LINES_TITLE("Sophos"),
        lines: [
          {
            title: "تراخيص Sophos",
            text: "اشتراكات جدران الحماية (Standard وXstream Protection) وتراخيص حماية الأجهزة حسب المستخدم أو الجهاز أو الخادم، لمدة سنة إلى ثلاث سنوات.",
          },
          {
            title: "تجديد تراخيص Sophos",
            text: "نتابع تواريخ الانتهاء، ونرسل عرض التجديد مبكراً، ونساعدك على اختيار الباقة المناسبة حتى لا تدفع إلا لما تستخدمه.",
          },
          {
            title: "جدران حماية Sophos XGS",
            text: "جدران حماية من الجيل التالي مع منع الاختراق وتصفية الويب وفحص الاتصالات المشفرة وVPN وSD-WAN، بسعة تناسب سرعة الإنترنت وعدد المستخدمين.",
          },
          {
            title: "Sophos Intercept X",
            text: "حماية الأجهزة مع الحماية من برامج الفدية وEDR/XDR للحواسيب والخوادم.",
          },
          {
            title: "Sophos MDR",
            text: "خدمة الكشف والاستجابة المُدارة مع تتبع التهديدات والاستجابة من محللي Sophos.",
          },
          {
            title: "دعم Sophos وفحص الإعدادات",
            text: "دعم عن بُعد وفي الموقع، ومراجعة السياسات، وتحديث البرامج الثابتة، وفحص شامل لإعدادات Sophos Central في الأنظمة القائمة.",
          },
        ],
        faq: [
          {
            q: "من يوفر حلول Sophos في السعودية؟",
            a: "تُباع منتجات Sophos عبر الشركاء في المملكة. يورّد بيت الأفكار جدران حماية Sophos وحلول حماية الأجهزة ويركّبها ويدعمها للشركات في جميع مناطق المملكة، ومن ذلك توريد Sophos EDR لمؤسسة مالية.",
          },
          {
            q: "كيف تُرخَّص منتجات Sophos؟",
            a: "تحتاج جدران حماية Sophos إلى اشتراك لتفعيل ميزات الحماية مثل منع الاختراق وتصفية الويب والفحص في بيئة معزولة، ويُشترى عادةً كباقة Standard أو Xstream Protection لمدة سنة إلى ثلاث سنوات. أما Intercept X وMDR فتُرخَّص حسب المستخدم أو الخادم. نحدد التراخيص بناءً على العدد الفعلي للمستخدمين والأجهزة والخوادم.",
          },
          {
            q: "ماذا يحدث إذا انتهى ترخيص Sophos؟",
            a: "تتوقف ميزات الحماية المشمولة بالاشتراك عن التحديث أو تتعطل، فيبقى الجهاز يعمل لكنه لا يحميك كما يجب. التجديد قبل تاريخ الانتهاء يمنع هذه الفجوة، ولهذا نتابع مواعيد التجديد لعملائنا.",
          },
          {
            q: "هل تجددون ترخيص Sophos اشتريناه من شركة أخرى؟",
            a: "نعم. نرسل عرض التجديد وننفذه، ونراجع هل الباقة الحالية ما زالت مناسبة، ونتولى الدعم إن رغبت.",
          },
          {
            q: "هل تدعمون عملاء Sophos في الرياض وجدة؟",
            a: "نعم. مقرنا في الدمام وندعم العملاء في جميع مناطق المملكة، عن بُعد عبر Sophos Central وفي الموقع عند الحاجة.",
          },
          {
            q: "هل تركّبون جدار حماية Sophos وتُعدّونه؟",
            a: "نعم. نحدد سعة جدران Sophos XGS ونركّبها ونُعدّ السياسات الأمنية وVPN والجاهزية العالية، وننقل القواعد من الجهاز القديم، ونربطها مع Intercept X.",
          },
        ],
      },
    },
  },
  {
    slug: "microsoft",
    name: "Microsoft",
    services: ["it-supply", "cloud-backup"],
    content: {
      en: {
        metaTitle: "Microsoft 365 & Windows Server Licensing in Saudi Arabia",
        metaDescription:
          "Microsoft 365, Windows, Windows Server and SQL Server licensing in Saudi Arabia, plus Microsoft 365 setup, email migration and Azure services.",
        h1: "Microsoft 365 & Microsoft Licensing in Saudi Arabia",
        summary:
          "Thoughts House supplies Microsoft 365, Windows, Windows Server and SQL Server licenses to organizations across Saudi Arabia, and handles Microsoft 365 setup, email migration, security configuration and Azure services.",
        intro:
          "Microsoft licensing is easy to over- or under-buy. We help you choose the right plans for each user and server, set them up securely and track renewals.",
        linesTitle: "Microsoft products and services we provide",
        lines: [
          {
            title: "Microsoft 365",
            text: "Business and enterprise plans for email, Teams, OneDrive and Office apps.",
          },
          {
            title: "Dynamics 365 and Copilot",
            text: "Dynamics 365 business applications, Microsoft 365 Copilot, Power BI, Project and Visio licenses. See our Dynamics 365 page below.",
          },
          {
            title: "Windows and Windows Server",
            text: "Desktop and server operating system licensing, including client access licenses.",
          },
          {
            title: "SQL Server",
            text: "Database licensing sized for your servers and workloads.",
          },
          {
            title: "Microsoft 365 setup and migration",
            text: "Tenant setup, email migration, multi-factor authentication and security settings.",
          },
          {
            title: "Microsoft Azure",
            text: "Cloud servers, backup and migration of workloads to Azure.",
          },
        ],
        faq: [
          {
            q: "Can you supply Microsoft 365 licenses in Saudi Arabia?",
            a: "Yes. We supply Microsoft 365 plans and help you choose the right mix for your users.",
          },
          {
            q: "Do you migrate email to Microsoft 365?",
            a: "Yes. We plan and carry out email migration to Microsoft 365, and configure multi-factor authentication and security settings.",
          },
        ],
      },
      ar: {
        metaTitle: "تراخيص Microsoft 365 وWindows Server في السعودية",
        metaDescription:
          "تراخيص Microsoft 365 وWindows وWindows Server وSQL Server في السعودية، مع إعداد Microsoft 365 والترحيل وخدمات Azure والتجديد والدعم.",
        h1: "تراخيص Microsoft 365 ومنتجات Microsoft في السعودية",
        summary:
          "يورّد بيت الأفكار تراخيص Microsoft 365 وWindows وWindows Server وSQL Server للمنشآت في جميع مناطق المملكة، ويتولى إعداد Microsoft 365 وترحيل البريد وإعدادات الأمان وخدمات Azure.",
        intro:
          "من السهل شراء تراخيص Microsoft أكثر أو أقل من الحاجة. نساعدك في اختيار الخطط المناسبة لكل مستخدم وخادم، ونُعدّها بأمان ونتابع التجديد.",
        linesTitle: "منتجات وخدمات Microsoft التي نقدمها",
        lines: [
          {
            title: "Microsoft 365",
            text: "خطط الأعمال والمؤسسات للبريد وTeams وOneDrive وتطبيقات Office.",
          },
          {
            title: "Dynamics 365 وCopilot",
            text: "تراخيص تطبيقات الأعمال Dynamics 365 وMicrosoft 365 Copilot وPower BI وProject وVisio.",
          },
          {
            title: "Windows وWindows Server",
            text: "تراخيص أنظمة التشغيل المكتبية والخوادم، بما فيها تراخيص وصول العملاء.",
          },
          {
            title: "SQL Server",
            text: "تراخيص قواعد البيانات بحسب الخوادم وأحمال العمل.",
          },
          {
            title: "إعداد Microsoft 365 والترحيل",
            text: "إعداد الحساب وترحيل البريد والتحقق متعدد العوامل وإعدادات الأمان.",
          },
          {
            title: "Microsoft Azure",
            text: "الخوادم السحابية والنسخ الاحتياطي وترحيل الأنظمة إلى Azure.",
          },
        ],
        faq: [
          {
            q: "هل تورّدون تراخيص Microsoft 365 في السعودية؟",
            a: "نعم. نورّد خطط Microsoft 365 ونساعدك في اختيار المزيج المناسب لمستخدميك.",
          },
          {
            q: "هل تنقلون البريد إلى Microsoft 365؟",
            a: "نعم. نخطط لترحيل البريد إلى Microsoft 365 وننفذه، ونُعدّ التحقق متعدد العوامل وإعدادات الأمان.",
          },
        ],
      },
    },
  },
  {
    slug: "palo-alto-networks",
    name: "Palo Alto Networks",
    services: ["cybersecurity", "firewall-installation"],
    content: {
      en: {
        metaTitle: "Palo Alto Networks Firewall Supplier in Saudi Arabia",
        metaDescription:
          "Supply, installation and configuration of Palo Alto Networks next-generation firewalls and security subscriptions in Saudi Arabia, with migration and support.",
        h1: "Palo Alto Networks Firewall Supplier in Saudi Arabia",
        summary:
          "Thoughts House supplies, installs and configures Palo Alto Networks next-generation firewalls and their security subscriptions for organizations across Saudi Arabia, including migration from other firewalls and ongoing support.",
        intro:
          "Palo Alto Networks firewalls are widely used in larger and regulated environments. We size the right model, migrate your policies and configure the security services you need.",
        linesTitle: EN_LINES_TITLE("Palo Alto Networks"),
        lines: [
          {
            title: "Next-generation firewalls",
            text: "Hardware and virtual firewalls for headquarters, data centers and branches.",
          },
          {
            title: "Security subscriptions",
            text: "Threat prevention, URL filtering, DNS security and malware analysis services.",
          },
          {
            title: "Remote access",
            text: "Secure remote access for staff working outside the office.",
          },
          {
            title: "High availability",
            text: "Firewall pairs for critical sites to avoid a single point of failure.",
          },
          {
            title: "Policy migration",
            text: "Migration and cleanup of rules from your existing firewall.",
          },
        ],
        faq: [
          {
            q: "Do you supply Palo Alto Networks firewalls in Saudi Arabia?",
            a: "Yes. We supply and install Palo Alto Networks firewalls and subscriptions across Saudi Arabia.",
          },
          {
            q: "Can you migrate from another firewall to Palo Alto Networks?",
            a: "Yes. We review your existing rules, migrate and clean them up, and test before cut-over.",
          },
        ],
      },
      ar: {
        metaTitle: "توريد جدران حماية Palo Alto Networks في السعودية",
        metaDescription:
          "توريد وتركيب وإعداد جدران حماية Palo Alto Networks من الجيل التالي واشتراكات الحماية في السعودية، مع الترحيل والدعم.",
        h1: "توريد جدران حماية Palo Alto Networks في السعودية",
        summary:
          "يورّد بيت الأفكار جدران حماية Palo Alto Networks من الجيل التالي واشتراكات الحماية الخاصة بها ويركّبها ويُعدّها للمنشآت في جميع مناطق المملكة، بما يشمل الترحيل من جدران الحماية الأخرى والدعم المستمر.",
        intro:
          "تُستخدم جدران حماية Palo Alto Networks على نطاق واسع في البيئات الكبيرة والخاضعة للتنظيم. نحدد الطراز المناسب، وننقل السياسات، ونُعدّ خدمات الحماية التي تحتاجها.",
        linesTitle: AR_LINES_TITLE("Palo Alto Networks"),
        lines: [
          {
            title: "جدران الحماية من الجيل التالي",
            text: "جدران حماية مادية وافتراضية للمقرات ومراكز البيانات والفروع.",
          },
          {
            title: "اشتراكات الحماية",
            text: "منع التهديدات وتصفية الروابط وحماية DNS وتحليل البرمجيات الخبيثة.",
          },
          {
            title: "الوصول عن بُعد",
            text: "وصول آمن عن بُعد للموظفين خارج المكتب.",
          },
          {
            title: "الجاهزية العالية",
            text: "أزواج جدران حماية للمواقع الحرجة لتجنب نقطة الفشل الواحدة.",
          },
          {
            title: "ترحيل السياسات",
            text: "نقل القواعد من جدار الحماية الحالي وتنظيفها.",
          },
        ],
        faq: [
          {
            q: "هل تورّدون جدران حماية Palo Alto Networks في السعودية؟",
            a: "نعم. نورّد جدران حماية Palo Alto Networks واشتراكاتها ونركّبها في جميع مناطق المملكة.",
          },
          {
            q: "هل يمكنكم الترحيل من جدار حماية آخر إلى Palo Alto Networks؟",
            a: "نعم. نراجع القواعد الحالية وننقلها وننظفها ونختبر قبل الانتقال.",
          },
        ],
      },
    },
  },
  {
    slug: "veeam",
    name: "Veeam",
    services: ["cloud-backup", "it-support-amc"],
    content: {
      en: {
        metaTitle: "Veeam Backup Licensing & Implementation in Saudi Arabia",
        metaDescription:
          "Veeam backup licensing and implementation in Saudi Arabia: backup for servers, VMs and Microsoft 365, with immutable copies and restore testing.",
        h1: "Veeam Backup Licensing & Implementation in Saudi Arabia",
        summary:
          "Thoughts House supplies Veeam backup and recovery licenses and implements them for organizations across Saudi Arabia, protecting servers, virtual machines and Microsoft 365 with immutable copies, monitoring and restore testing.",
        intro:
          "A backup only matters when you need to restore. We design Veeam backup around your recovery targets, protect the backups against ransomware and test that restores work.",
        linesTitle: "Veeam solutions we provide",
        lines: [
          {
            title: "Backup for servers and VMs",
            text: "Backup and recovery for virtual machines and physical servers.",
          },
          {
            title: "Microsoft 365 backup",
            text: "Backup of email, OneDrive, SharePoint and Teams data.",
          },
          {
            title: "Immutable and offsite copies",
            text: "Copies that cannot be changed or deleted, kept offsite or in the cloud.",
          },
          {
            title: "Monitoring and alerts",
            text: "Job monitoring and alerts so failed backups are noticed and fixed.",
          },
          {
            title: "Restore testing",
            text: "Scheduled test restores to prove recovery within your target times.",
          },
        ],
        faq: [
          {
            q: "Do you supply Veeam licenses in Saudi Arabia?",
            a: "Yes. We supply Veeam licenses sized for your servers, virtual machines and Microsoft 365 users.",
          },
          {
            q: "Can you protect our backups from ransomware?",
            a: "Yes. We configure immutable or offline copies, separate credentials and monitoring, and test restores regularly.",
          },
        ],
      },
      ar: {
        metaTitle: "تراخيص وتنفيذ Veeam للنسخ الاحتياطي في السعودية",
        metaDescription:
          "تراخيص Veeam للنسخ الاحتياطي وتنفيذها في السعودية: نسخ الخوادم والأجهزة الافتراضية وMicrosoft 365 مع نسخ غير قابلة للتعديل واختبار الاستعادة.",
        h1: "تراخيص Veeam للنسخ الاحتياطي وتنفيذها في السعودية",
        summary:
          "يورّد بيت الأفكار تراخيص Veeam للنسخ الاحتياطي والاستعادة وينفذها للمنشآت في جميع مناطق المملكة، لحماية الخوادم والأجهزة الافتراضية وبيانات Microsoft 365 بنسخ غير قابلة للتعديل ومراقبة واختبار للاستعادة.",
        intro:
          "لا تظهر قيمة النسخة الاحتياطية إلا عند الحاجة للاستعادة. نصمم النسخ الاحتياطي بـ Veeam حسب أهداف الاستعادة لديك، ونحمي النسخ من برامج الفدية، ونختبر أن الاستعادة تعمل.",
        linesTitle: "حلول Veeam التي نقدمها",
        lines: [
          {
            title: "نسخ الخوادم والأجهزة الافتراضية",
            text: "نسخ احتياطي واستعادة للأجهزة الافتراضية والخوادم المادية.",
          },
          {
            title: "نسخ Microsoft 365",
            text: "نسخ بيانات البريد وOneDrive وSharePoint وTeams.",
          },
          {
            title: "نسخ غير قابلة للتعديل وخارج الموقع",
            text: "نسخ لا يمكن تغييرها أو حذفها، تُحفظ خارج الموقع أو في السحابة.",
          },
          {
            title: "المراقبة والتنبيهات",
            text: "مراقبة المهام وتنبيهات لاكتشاف النسخ الفاشلة ومعالجتها.",
          },
          {
            title: "اختبار الاستعادة",
            text: "اختبارات استعادة مجدولة لإثبات الاستعادة ضمن الأوقات المستهدفة.",
          },
        ],
        faq: [
          {
            q: "هل تورّدون تراخيص Veeam في السعودية؟",
            a: "نعم. نورّد تراخيص Veeam بحسب عدد الخوادم والأجهزة الافتراضية ومستخدمي Microsoft 365.",
          },
          {
            q: "هل يمكنكم حماية النسخ الاحتياطية من برامج الفدية؟",
            a: "نعم. نُعدّ نسخاً غير قابلة للتعديل أو منفصلة، وبيانات دخول منفصلة ومراقبة، ونختبر الاستعادة دورياً.",
          },
        ],
      },
    },
  },
  {
    slug: "dynamics-365",
    name: "Microsoft Dynamics 365",
    services: ["it-supply"],
    content: {
      en: {
        metaTitle: "Microsoft Dynamics 365 Licensing in Saudi Arabia",
        metaDescription:
          "Dynamics 365 Finance, Supply Chain, Customer Service and Human Resources licenses in Saudi Arabia, with Copilot, Power BI and Microsoft technical support.",
        h1: "Microsoft Dynamics 365 and Copilot Licensing in Saudi Arabia",
        summary:
          "Thoughts House supplies Microsoft Dynamics 365, Microsoft 365 Copilot, Copilot Studio and Power BI licenses to organizations in Saudi Arabia, alongside Microsoft 365 plans and technical support for Azure and on-premises Microsoft products.",
        intro:
          "Dynamics 365 is licensed by application and by user, and attach licenses can lower the cost when a user already holds a qualifying license. We review who needs which application, so you do not buy more than you use.",
        linesTitle: "Licenses we supply",
        lines: [
          {
            title: "Dynamics 365 Finance",
            text: "Financial management licenses for finance teams.",
          },
          {
            title: "Dynamics 365 Supply Chain Management",
            text: "Supply chain licenses, including attach licenses for qualifying users.",
          },
          {
            title: "Dynamics 365 Customer Service",
            text: "Customer service licenses for support teams.",
          },
          {
            title: "Dynamics 365 Human Resources",
            text: "Licenses for HR teams and related applications.",
          },
          {
            title: "Microsoft 365 Copilot and Copilot Studio",
            text: "Copilot for Microsoft 365 users, and Copilot Studio for building agents.",
          },
          {
            title: "Power BI, Project and Visio",
            text: "Reporting, project management and diagramming licenses.",
          },
        ],
        faq: [
          {
            q: "Can you supply Dynamics 365 licenses in Saudi Arabia?",
            a: "Yes. We supply Dynamics 365 licenses together with Microsoft 365, Copilot and Power BI, and we have delivered this kind of mixed Microsoft licensing for a technology company.",
          },
          {
            q: "What is a Dynamics 365 attach license?",
            a: "An attach license is a lower-cost license for a user who already holds a qualifying Dynamics 365 base license. Microsoft sets the rules for each application, so check eligibility before ordering.",
          },
          {
            q: "Do you provide support with Microsoft licenses?",
            a: "Yes. We can provide technical support for Azure and on-premises Microsoft products, including troubleshooting, configuration review and technical recommendations.",
          },
        ],
      },
      ar: {
        metaTitle: "تراخيص Microsoft Dynamics 365 في السعودية | بيت الأفكار",
        metaDescription:
          "تراخيص Dynamics 365 للمالية وسلاسل الإمداد وخدمة العملاء والموارد البشرية في السعودية، مع Copilot وPower BI والدعم الفني لمنتجات Microsoft.",
        h1: "تراخيص Microsoft Dynamics 365 وCopilot في السعودية",
        summary:
          "يورّد بيت الأفكار تراخيص Microsoft Dynamics 365 وMicrosoft 365 Copilot وCopilot Studio وPower BI للمنشآت في المملكة، إلى جانب باقات Microsoft 365 والدعم الفني لمنتجات Microsoft على Azure وفي البيئات المحلية.",
        intro:
          "تُرخَّص Dynamics 365 بحسب التطبيق والمستخدم، وقد تخفض تراخيص الإلحاق التكلفة عندما يملك المستخدم ترخيصاً مؤهلاً. نراجع من يحتاج إلى كل تطبيق، حتى لا تشتري أكثر مما تستخدم.",
        linesTitle: "التراخيص التي نورّدها",
        lines: [
          {
            title: "Dynamics 365 Finance",
            text: "تراخيص الإدارة المالية للفرق المالية.",
          },
          {
            title: "Dynamics 365 Supply Chain Management",
            text: "تراخيص سلاسل الإمداد، بما فيها تراخيص الإلحاق للمستخدمين المؤهلين.",
          },
          {
            title: "Dynamics 365 Customer Service",
            text: "تراخيص خدمة العملاء لفرق الدعم.",
          },
          {
            title: "Dynamics 365 Human Resources",
            text: "تراخيص فرق الموارد البشرية والتطبيقات المرتبطة بها.",
          },
          {
            title: "Microsoft 365 Copilot وCopilot Studio",
            text: "Copilot لمستخدمي Microsoft 365، وCopilot Studio لبناء الوكلاء.",
          },
          {
            title: "Power BI وProject وVisio",
            text: "تراخيص التقارير وإدارة المشاريع والرسوم التخطيطية.",
          },
        ],
        faq: [
          {
            q: "هل تورّدون تراخيص Dynamics 365 في السعودية؟",
            a: "نعم. نورّد تراخيص Dynamics 365 مع Microsoft 365 وCopilot وPower BI، وقد نفذنا هذا النوع من التراخيص المتنوعة لشركة تقنية.",
          },
          {
            q: "ما هو ترخيص الإلحاق في Dynamics 365؟",
            a: "ترخيص الإلحاق (Attach) ترخيص أقل تكلفة لمستخدم يملك ترخيص Dynamics 365 أساسياً مؤهلاً. وتحدد Microsoft قواعد كل تطبيق، لذلك تحقق من الأهلية قبل الطلب.",
          },
          {
            q: "هل تقدمون دعماً مع تراخيص Microsoft؟",
            a: "نعم. يمكننا تقديم الدعم الفني لمنتجات Microsoft على Azure وفي البيئات المحلية، ويشمل معالجة الأعطال ومراجعة الإعدادات والتوصيات التقنية.",
          },
        ],
      },
    },
  },
  {
    slug: "qnap",
    name: "QNAP",
    services: ["nas-storage", "cloud-backup", "it-supply"],
    content: {
      en: {
        metaTitle: "QNAP NAS Supplier in Saudi Arabia | Thoughts House",
        metaDescription:
          "QNAP NAS systems and SSD storage supplied across Saudi Arabia for backup, file sharing and large capacity projects, with supply-only or installation options.",
        h1: "QNAP NAS Storage for Businesses in Saudi Arabia",
        summary:
          "Thoughts House supplies QNAP network-attached storage (NAS) and SSD drives to organizations in Saudi Arabia, including a supply project equal to 600 TB of SSD storage for a Saudi cement company.",
        intro:
          "A NAS gives your team shared storage and a backup target without a full server. The right model depends on capacity, performance, the drives you choose and how you plan to protect the data.",
        linesTitle: "QNAP solutions we supply",
        lines: [
          {
            title: "Rack NAS systems",
            text: "Rackmount NAS for server rooms and data centers.",
          },
          {
            title: "Tower NAS systems",
            text: "Compact NAS for offices and branches.",
          },
          {
            title: "SSD and hard drives",
            text: "Drives sized to your capacity and performance needs.",
          },
          {
            title: "Backup targets",
            text: "NAS as a destination for backup software, with snapshots where the model supports them.",
          },
        ],
        faq: [
          {
            q: "Can you supply QNAP NAS in Saudi Arabia?",
            a: "Yes. We supply QNAP NAS systems and drives across Saudi Arabia, as supply only or with installation and configuration.",
          },
          {
            q: "Should we choose SSD or hard drives in a NAS?",
            a: "SSDs are faster and suit active workloads. Hard drives cost less per terabyte and suit large archives and backups. Many organizations use a mix of both.",
          },
          {
            q: "Is a NAS enough as a backup?",
            a: "A NAS is a good backup target, but it should not hold your only copy. Keep another copy offsite or in the cloud, and protect it from ransomware.",
          },
        ],
      },
      ar: {
        metaTitle: "حلول التخزين الشبكي QNAP NAS للشركات في السعودية | بيت الأفكار",
        metaDescription:
          "توريد أجهزة QNAP NAS وأقراص SSD في جميع مناطق المملكة للنسخ الاحتياطي ومشاركة الملفات والمشاريع كبيرة السعة، توريداً فقط أو مع التركيب.",
        h1: "توريد حلول التخزين الشبكي QNAP NAS للشركات في السعودية",
        summary:
          "يورّد بيت الأفكار أجهزة التخزين الشبكي QNAP NAS وأقراص SSD للمنشآت في المملكة، ومن ذلك مشروع توريد بسعة تعادل 600 تيرابايت من أقراص SSD لشركة إسمنت سعودية.",
        intro:
          "يوفر NAS لفريقك تخزيناً مشتركاً ووجهة للنسخ الاحتياطي دون سيرفر كامل. ويعتمد الطراز المناسب على السعة والأداء ونوع الأقراص وطريقة حماية البيانات.",
        linesTitle: "حلول QNAP التي نورّدها",
        lines: [
          {
            title: "أجهزة NAS للرف",
            text: "أجهزة NAS لغرف السيرفرات ومراكز البيانات.",
          },
          {
            title: "أجهزة NAS مكتبية",
            text: "أجهزة NAS صغيرة للمكاتب والفروع.",
          },
          {
            title: "أقراص SSD والأقراص الصلبة",
            text: "أقراص بحسب السعة والأداء المطلوبين.",
          },
          {
            title: "وجهات النسخ الاحتياطي",
            text: "استخدام NAS وجهةً لبرامج النسخ الاحتياطي، مع اللقطات عندما يدعمها الطراز.",
          },
        ],
        faq: [
          {
            q: "هل تورّدون أجهزة QNAP NAS في السعودية؟",
            a: "نعم. نورّد أجهزة QNAP NAS والأقراص في جميع مناطق المملكة، توريداً فقط أو مع التركيب والإعداد.",
          },
          {
            q: "هل نختار أقراص SSD أم أقراصاً صلبة في NAS؟",
            a: "أقراص SSD أسرع وتناسب الأعمال النشطة، والأقراص الصلبة أقل تكلفة لكل تيرابايت وتناسب الأرشيف الكبير والنسخ الاحتياطي. وتجمع منشآت كثيرة بين النوعين.",
          },
          {
            q: "هل يكفي NAS للنسخ الاحتياطي؟",
            a: "NAS وجهة جيدة للنسخ الاحتياطي، لكن لا ينبغي أن يحمل نسختك الوحيدة. احتفظ بنسخة أخرى خارج الموقع أو في السحابة، واحمها من برامج الفدية.",
          },
        ],
      },
    },
  },
  {
    slug: "veritas",
    name: "Veritas",
    services: ["cloud-backup"],
    content: {
      en: {
        metaTitle: "Veritas License Renewal in Saudi Arabia | Thoughts House",
        metaDescription:
          "Veritas backup license supply and renewal in Saudi Arabia. Confirm your product, current owner and renewal path before your support contract expires.",
        h1: "Veritas License Renewal in Saudi Arabia",
        summary:
          "Thoughts House supplies and renews Veritas licenses for organizations in Saudi Arabia, including a license renewal project for a contracting company.",
        intro:
          "Backup licenses are easy to forget until support expires. We help you confirm what you own, what you need to renew and when, so your backup environment stays supported.",
        linesTitle: "Veritas services we provide",
        lines: [
          {
            title: "License renewal",
            text: "Renewal of existing licenses and support before they expire.",
          },
          {
            title: "New licenses",
            text: "Additional licenses sized to your data and workloads.",
          },
          {
            title: "Renewal tracking",
            text: "Records of your licenses and reminders before renewal dates.",
          },
          {
            title: "Backup review",
            text: "A check that backups complete and that data can be restored.",
          },
        ],
        faq: [
          {
            q: "Can you renew Veritas licenses in Saudi Arabia?",
            a: "Yes. Send us your current license or contract details and we will prepare a renewal quotation.",
          },
          {
            q: "Who owns NetBackup and Backup Exec now?",
            a: "Veritas sold its data protection business to Cohesity, which now owns NetBackup, while Backup Exec moved to Arctera. Check the current owner of your product before renewing, as the renewal path can differ.",
          },
          {
            q: "What details do you need for a renewal quotation?",
            a: "We need the product name, license type, quantity or capacity, and the current expiry date.",
          },
        ],
      },
      ar: {
        metaTitle: "تجديد تراخيص Veritas في السعودية | بيت الأفكار",
        metaDescription:
          "توريد وتجديد تراخيص Veritas للنسخ الاحتياطي في السعودية. تأكد من منتجك والشركة المالكة له ومسار التجديد قبل انتهاء عقد الدعم.",
        h1: "تجديد تراخيص Veritas في السعودية",
        summary:
          "يورّد بيت الأفكار تراخيص Veritas ويجددها للمنشآت في المملكة، ومن ذلك مشروع تجديد تراخيص لشركة مقاولات.",
        intro:
          "من السهل نسيان تراخيص النسخ الاحتياطي حتى ينتهي الدعم. نساعدك في تحديد ما تملكه وما يجب تجديده وموعده، حتى تبقى بيئة النسخ الاحتياطي مدعومة.",
        linesTitle: "خدمات Veritas التي نقدمها",
        lines: [
          {
            title: "تجديد التراخيص",
            text: "تجديد التراخيص الحالية والدعم قبل انتهائها.",
          },
          {
            title: "تراخيص جديدة",
            text: "تراخيص إضافية بحسب حجم البيانات وأحمال العمل.",
          },
          {
            title: "متابعة التجديد",
            text: "سجل بالتراخيص وتنبيهات قبل مواعيد التجديد.",
          },
          {
            title: "مراجعة النسخ الاحتياطي",
            text: "التأكد من اكتمال النسخ وإمكانية استعادة البيانات.",
          },
        ],
        faq: [
          {
            q: "هل تجددون تراخيص Veritas في السعودية؟",
            a: "نعم. أرسل بيانات الترخيص أو العقد الحالي وسنجهز عرض سعر للتجديد.",
          },
          {
            q: "من يملك NetBackup وBackup Exec الآن؟",
            a: "باعت Veritas قطاع حماية البيانات إلى Cohesity التي أصبحت تملك NetBackup، بينما انتقل Backup Exec إلى Arctera. تأكد من الشركة المالكة لمنتجك قبل التجديد، فقد يختلف مسار التجديد.",
          },
          {
            q: "ما البيانات المطلوبة لعرض سعر التجديد؟",
            a: "نحتاج إلى اسم المنتج ونوع الترخيص والكمية أو السعة وتاريخ الانتهاء الحالي.",
          },
        ],
      },
    },
  },
  {
    slug: "fortinet",
    name: "Fortinet",
    services: ["firewall-installation", "cybersecurity", "it-support-amc"],
    articles: [
      "fortinet-vs-sophos-firewall",
      "how-to-choose-a-firewall",
      "office-wifi-planning",
    ],
    content: {
      en: {
        metaTitle:
          "FortiGate Firewall in Saudi Arabia: Models, Licensing & Support",
        metaDescription:
          "Fortinet FortiGate firewalls in Saudi Arabia: choosing between 40F, 60F, 100F and newer G-series models, FortiGuard licensing and renewal, installation and support.",
        h1: "Fortinet FortiGate Firewalls in Saudi Arabia: Models, Licensing and Support",
        summary:
          "Thoughts House supplies, installs and supports Fortinet FortiGate firewalls for government and private organizations in Dammam, Riyadh, Jeddah and across Saudi Arabia. We help you choose the right FortiGate model, size the FortiGuard license, configure the firewall and renew it on time.",
        intro:
          "Picking a FortiGate by its headline firewall speed is the most common mistake we see. Once web filtering, intrusion prevention and TLS inspection are switched on, the real throughput is much lower, so a model that looks generous on paper can slow your internet. We size the FortiGate on threat-protection throughput, your users and sites, and three to five years of growth.",
        linesTitle: "Fortinet solutions we supply",
        lines: [
          {
            title: "FortiGate 40F and 60F",
            text: "Desktop firewalls for small offices and branches, with SD-WAN and VPN built in. The 60F suits most small and medium offices.",
          },
          {
            title: "FortiGate 100F and larger",
            text: "Rack-mount firewalls for head offices and busier sites, with more ports and throughput, and high-availability pairs. Newer G-series models are replacing the F series over time.",
          },
          {
            title: "FortiGuard licensing and renewal",
            text: "Security bundles such as Advanced Threat Protection, Unified Threat Protection and Enterprise Protection, with FortiCare support, sized for one to five years and renewed before they expire.",
          },
          {
            title: "SD-WAN and branch VPN",
            text: "Site-to-site VPN and SD-WAN between head office and branches, and FortiClient remote access for staff.",
          },
          {
            title: "FortiSwitch and FortiAP",
            text: "Switches and Wi-Fi access points managed from the FortiGate, for one view of the whole network.",
          },
          {
            title: "Installation and support",
            text: "Configuration, rule migration from your old firewall, firmware updates and ongoing support under a maintenance contract.",
          },
        ],
        faq: [
          {
            q: "Can you supply Fortinet firewalls in Saudi Arabia?",
            a: "Yes. We supply FortiGate firewalls across Saudi Arabia, as supply only or with installation, configuration and support, for customers in Dammam, Riyadh, Jeddah and other cities.",
          },
          {
            q: "Which FortiGate model do we need: 40F, 60F or 100F?",
            a: "It depends on your internet speed with security features turned on, the number of users and the sites you connect. As a rough guide, the 40F fits a small branch, the 60F most small and medium offices, and the 100F a head office or a busier site. We confirm the model against Fortinet's published threat-protection figures before quoting.",
          },
          {
            q: "Does a FortiGate need a subscription?",
            a: "The firewall routes traffic without one, but web filtering, intrusion prevention, antivirus and other FortiGuard services need an active license, and FortiCare covers hardware replacement and vendor support. We size the bundle with the hardware and remind you before it expires.",
          },
          {
            q: "Can you renew a FortiGate license bought from another company?",
            a: "Yes. We can quote and process the renewal, check whether the bundle still fits your needs, and take over support if you want us to.",
          },
          {
            q: "Can you replace our old firewall with a FortiGate?",
            a: "Yes. We review and migrate the existing rules and VPNs, remove the ones no longer used, and switch over in a planned maintenance window.",
          },
          {
            q: "Fortinet or Sophos: which should we choose?",
            a: "Both are strong next-generation firewalls. FortiGate often suits multi-branch networks and SD-WAN, while Sophos suits teams that want the firewall and endpoint protection in one console. We can quote both for comparison; our Fortinet vs Sophos guide covers the differences.",
          },
        ],
      },
      ar: {
        metaTitle:
          "جدار حماية FortiGate في السعودية: الموديلات والتراخيص والدعم",
        metaDescription:
          "جدران حماية Fortinet FortiGate في السعودية: الاختيار بين 40F و60F و100F وموديلات G الأحدث، وتراخيص FortiGuard وتجديدها، والتركيب والدعم.",
        h1: "جدران حماية Fortinet FortiGate في السعودية: الموديلات والتراخيص والدعم",
        summary:
          "يورّد بيت الأفكار جدران الحماية Fortinet FortiGate ويركّبها ويدعمها للجهات الحكومية والشركات الخاصة في الدمام والرياض وجدة وجميع مناطق المملكة. نساعدك على اختيار الموديل المناسب، ونحدد ترخيص FortiGuard، ونُعدّ الجهاز، ونجدده في وقته.",
        intro:
          "أكثر خطأ نراه هو اختيار FortiGate حسب سرعة جدار الحماية المعلنة. فعند تفعيل تصفية المواقع ومنع الاختراق وفحص الاتصالات المشفرة تنخفض السرعة الفعلية كثيراً، فيصبح الموديل الذي يبدو كافياً على الورق سبباً في بطء الإنترنت. نحدد الموديل حسب سرعة الحماية الفعلية وعدد المستخدمين والفروع والنمو المتوقع لثلاث إلى خمس سنوات.",
        linesTitle: "حلول Fortinet التي نورّدها",
        lines: [
          {
            title: "FortiGate 40F و60F",
            text: "جدران حماية مكتبية للمكاتب الصغيرة والفروع، مع SD-WAN وVPN مدمجين. ويناسب 60F أغلب المكاتب الصغيرة والمتوسطة.",
          },
          {
            title: "FortiGate 100F وما فوقه",
            text: "جدران حماية للخزانة تناسب المقرات الرئيسية والمواقع الأكثر ضغطاً، بمنافذ وسرعة أعلى وإمكانية التركيب كزوج احتياطي. وتحل موديلات G الأحدث تدريجياً محل موديلات F.",
          },
          {
            title: "تراخيص FortiGuard وتجديدها",
            text: "باقات الحماية مثل Advanced Threat Protection وUnified Threat Protection وEnterprise Protection مع دعم FortiCare، لمدة سنة إلى خمس سنوات، وتجديدها قبل انتهائها.",
          },
          {
            title: "SD-WAN وربط الفروع",
            text: "ربط المقر الرئيسي بالفروع عبر VPN أو SD-WAN، واتصال آمن للموظفين عن بُعد عبر FortiClient.",
          },
          {
            title: "FortiSwitch وFortiAP",
            text: "سويتشات ونقاط وصول Wi-Fi تُدار من جهاز FortiGate نفسه، لرؤية الشبكة كاملة من مكان واحد.",
          },
          {
            title: "التركيب والدعم",
            text: "الإعداد، ونقل القواعد من الجهاز القديم، وتحديث البرامج الثابتة، والدعم المستمر ضمن عقد صيانة.",
          },
        ],
        faq: [
          {
            q: "هل تورّدون جدران حماية Fortinet في السعودية؟",
            a: "نعم. نورّد جدران FortiGate في جميع مناطق المملكة، توريداً فقط أو مع التركيب والإعداد والدعم، لعملائنا في الدمام والرياض وجدة وغيرها.",
          },
          {
            q: "أي موديل FortiGate نحتاج: 40F أم 60F أم 100F؟",
            a: "يعتمد ذلك على سرعة الإنترنت مع تفعيل ميزات الحماية، وعدد المستخدمين، والفروع التي تربطها. وبشكل تقريبي: يناسب 40F الفرع الصغير، و60F أغلب المكاتب الصغيرة والمتوسطة، و100F المقر الرئيسي أو الموقع الأكثر ضغطاً. ونتحقق من الموديل مقابل أرقام الحماية المنشورة من Fortinet قبل عرض السعر.",
          },
          {
            q: "هل يحتاج FortiGate إلى اشتراك؟",
            a: "يمرّر الجهاز الاتصال دون اشتراك، لكن تصفية المواقع ومنع الاختراق ومكافحة الفيروسات وبقية خدمات FortiGuard تحتاج إلى ترخيص فعّال، ويغطي FortiCare استبدال الجهاز ودعم الشركة المصنّعة. نحدد الباقة مع الجهاز وننبهك قبل انتهائها.",
          },
          {
            q: "هل تجددون ترخيص FortiGate اشتريناه من شركة أخرى؟",
            a: "نعم. نرسل عرض التجديد وننفذه، ونراجع هل الباقة ما زالت مناسبة، ونتولى الدعم إن رغبت.",
          },
          {
            q: "هل يمكنكم استبدال جدار الحماية القديم بجهاز FortiGate؟",
            a: "نعم. نراجع القواعد وشبكات VPN الحالية وننقلها، ونحذف غير المستخدم منها، وننفذ الانتقال في نافذة صيانة مخططة.",
          },
          {
            q: "Fortinet أم Sophos: أيهما نختار؟",
            a: "كلاهما جدار حماية قوي من الجيل التالي. يناسب FortiGate غالباً الشبكات متعددة الفروع وSD-WAN، بينما يناسب Sophos الفرق التي تريد جدار الحماية وحماية الأجهزة في لوحة واحدة. يمكننا تقديم عرض للاثنين، ودليلنا للمقارنة بين Fortinet وSophos يشرح الفروقات.",
          },
        ],
      },
    },
  },
  {
    slug: "huawei",
    name: "Huawei",
    services: ["network-infrastructure", "it-supply"],
    content: {
      en: {
        metaTitle:
          "Huawei Network Switches Supplier in Saudi Arabia | Thoughts House",
        metaDescription:
          "Huawei network switches and other Huawei products supplied, installed and configured for organizations in Dammam and across Saudi Arabia.",
        h1: "Huawei Switch Supply in Saudi Arabia",
        summary:
          "Thoughts House supplies, installs and configures Huawei network switches and other Huawei products for organizations in Dammam and across Saudi Arabia.",
        intro:
          "Switches connect every computer, phone, camera and access point in your building. Choosing the right Huawei models means matching port counts, speeds and PoE power to what you connect today and what you plan to add.",
        linesTitle: "Huawei products we supply",
        lines: [
          {
            title: "Access switches",
            text: "Switches for users, phones, cameras and access points, with PoE where needed.",
          },
          {
            title: "Core and aggregation switches",
            text: "Higher-capacity switches that connect floors, server rooms and buildings.",
          },
          {
            title: "Other Huawei products",
            text: "Send us the model or requirement and we will quote it.",
          },
          {
            title: "Installation and configuration",
            text: "Rack mounting, VLANs, uplinks and documentation of the setup.",
          },
        ],
        faq: [
          {
            q: "Can you supply Huawei switches in Saudi Arabia?",
            a: "Yes. We supply Huawei switches and other Huawei products across Saudi Arabia, as supply only or with installation and configuration.",
          },
          {
            q: "How do we choose the right switch?",
            a: "Count the devices you need to connect now and in the next few years, check which need PoE power, and decide the uplink speed to the core. We can survey the site and size the switches for you.",
          },
          {
            q: "Can Huawei switches work with our existing network?",
            a: "In most cases, yes. Standard protocols let Huawei switches work with equipment from other vendors. We check your current setup before recommending models.",
          },
        ],
      },
      ar: {
        metaTitle: "مورد سويتشات Huawei في السعودية | بيت الأفكار",
        metaDescription:
          "توريد سويتشات Huawei ومنتجات Huawei الأخرى وتركيبها وإعدادها للمنشآت في الدمام وجميع مناطق المملكة.",
        h1: "توريد سويتشات Huawei في السعودية",
        summary:
          "يورّد بيت الأفكار سويتشات الشبكات من Huawei ومنتجات Huawei الأخرى، ويركّبها ويُعدّها للمنشآت في الدمام وجميع مناطق المملكة.",
        intro:
          "تربط السويتشات كل جهاز كمبيوتر وهاتف وكاميرا ونقطة وصول في المبنى. واختيار طرازات Huawei المناسبة يعني مطابقة عدد المنافذ والسرعات وطاقة PoE لما تربطه اليوم وما تخطط لإضافته.",
        linesTitle: "منتجات Huawei التي نورّدها",
        lines: [
          {
            title: "سويتشات الوصول",
            text: "سويتشات للمستخدمين والهواتف والكاميرات ونقاط الوصول، مع PoE عند الحاجة.",
          },
          {
            title: "سويتشات المركز والتجميع",
            text: "سويتشات بسعة أعلى تربط الطوابق وغرف السيرفرات والمباني.",
          },
          {
            title: "منتجات Huawei الأخرى",
            text: "أرسل لنا الطراز أو المتطلبات ونقدم لك عرض سعر.",
          },
          {
            title: "التركيب والإعداد",
            text: "التركيب في الرف، وإعداد VLAN والوصلات، وتوثيق الإعدادات.",
          },
        ],
        faq: [
          {
            q: "هل تورّدون سويتشات Huawei في السعودية؟",
            a: "نعم. نورّد سويتشات Huawei ومنتجات Huawei الأخرى في جميع مناطق المملكة، توريداً فقط أو مع التركيب والإعداد.",
          },
          {
            q: "كيف نختار السويتش المناسب؟",
            a: "احسب الأجهزة التي تحتاج إلى ربطها الآن وفي السنوات القادمة، وحدد ما يحتاج منها إلى طاقة PoE، وسرعة الربط مع المركز. ويمكننا معاينة الموقع وتحديد السويتشات لك.",
          },
          {
            q: "هل تعمل سويتشات Huawei مع شبكتنا الحالية؟",
            a: "غالباً نعم، فالبروتوكولات القياسية تسمح لسويتشات Huawei بالعمل مع أجهزة الشركات الأخرى. ونراجع إعداداتك الحالية قبل اقتراح الطرازات.",
          },
        ],
      },
    },
  },
  {
    slug: "avaya",
    name: "Avaya",
    services: ["network-infrastructure", "it-supply"],
    content: {
      en: {
        metaTitle:
          "Avaya Communication Devices Supplier in Saudi Arabia | Thoughts House",
        metaDescription:
          "Avaya phones and communication devices supplied and installed for organizations in Dammam and across Saudi Arabia, including additions to existing Avaya systems.",
        h1: "Avaya Communication Devices in Saudi Arabia",
        summary:
          "Thoughts House supplies and installs Avaya phones and communication devices for organizations in Dammam and across Saudi Arabia.",
        intro:
          "Many organizations in Saudi Arabia run Avaya phone systems and need to add devices, replace old ones or expand to a new floor or branch. We help you choose devices that fit your system and get them installed.",
        linesTitle: "Avaya products we supply",
        lines: [
          {
            title: "Avaya IP phones",
            text: "Desk phones for offices, reception and meeting rooms.",
          },
          {
            title: "Communication devices",
            text: "Avaya devices for your phone system, matched to your current setup.",
          },
          {
            title: "Expansion of existing systems",
            text: "Additional devices for new staff, floors or branches.",
          },
          {
            title: "Installation and setup",
            text: "Installation, network readiness and handover to your team.",
          },
        ],
        faq: [
          {
            q: "Can you supply Avaya devices in Saudi Arabia?",
            a: "Yes. We supply and install Avaya phones and communication devices across Saudi Arabia.",
          },
          {
            q: "Can you add phones to our existing Avaya system?",
            a: "Usually, yes. Send us your current system details and we will confirm which devices are compatible before we quote.",
          },
          {
            q: "Does our network need changes for IP phones?",
            a: "IP phones need network ports, often PoE power and a voice VLAN for good call quality. We check your switches and cabling as part of the job.",
          },
        ],
      },
      ar: {
        metaTitle: "مورد أجهزة اتصالات Avaya في السعودية | بيت الأفكار",
        metaDescription:
          "توريد هواتف وأجهزة اتصالات Avaya وتركيبها للمنشآت في الدمام وجميع مناطق المملكة، ومنها إضافة أجهزة لأنظمة Avaya القائمة.",
        h1: "أجهزة اتصالات Avaya في السعودية",
        summary:
          "يورّد بيت الأفكار هواتف وأجهزة اتصالات Avaya ويركّبها للمنشآت في الدمام وجميع مناطق المملكة.",
        intro:
          "تعتمد منشآت كثيرة في المملكة على أنظمة هاتف Avaya، وتحتاج إلى إضافة أجهزة أو استبدال القديم منها أو التوسع إلى طابق أو فرع جديد. نساعدك على اختيار الأجهزة المتوافقة مع نظامك وتركيبها.",
        linesTitle: "منتجات Avaya التي نورّدها",
        lines: [
          {
            title: "هواتف Avaya IP",
            text: "هواتف مكتبية للمكاتب والاستقبال وغرف الاجتماعات.",
          },
          {
            title: "أجهزة الاتصالات",
            text: "أجهزة Avaya لنظام الهاتف لديك، متوافقة مع إعداداتك الحالية.",
          },
          {
            title: "توسعة الأنظمة القائمة",
            text: "أجهزة إضافية للموظفين الجدد أو الطوابق أو الفروع.",
          },
          {
            title: "التركيب والإعداد",
            text: "التركيب، وتجهيز الشبكة، والتسليم لفريقك.",
          },
        ],
        faq: [
          {
            q: "هل تورّدون أجهزة Avaya في السعودية؟",
            a: "نعم. نورّد هواتف وأجهزة اتصالات Avaya ونركّبها في جميع مناطق المملكة.",
          },
          {
            q: "هل يمكن إضافة هواتف إلى نظام Avaya القائم لدينا؟",
            a: "غالباً نعم. أرسل لنا بيانات نظامك الحالي، ونؤكد لك الأجهزة المتوافقة قبل تقديم العرض.",
          },
          {
            q: "هل تحتاج شبكتنا إلى تعديل من أجل هواتف IP؟",
            a: "تحتاج هواتف IP إلى منافذ شبكة، وغالباً إلى طاقة PoE وشبكة VLAN مخصصة للصوت لجودة المكالمات. ونراجع السويتشات والتمديدات ضمن العمل.",
          },
        ],
      },
    },
  },
];

export function getBrandPage(slug: BrandSlug) {
  return BRAND_PAGES.find(b => b.slug === slug)!;
}
