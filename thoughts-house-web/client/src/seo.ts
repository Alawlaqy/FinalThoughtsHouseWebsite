import {desk,isDesk} from "./labs/desk";
/*
 * Routes + SEO metadata — single source of truth for every page and its <head> tags.
 * Used by the app to pick a page, and by the prerender step (scripts/prerender.mjs)
 * to generate static HTML for every route.
 */
import { SERVICES, SERVICE_SLUGS, type ServiceSlug } from "./content/services";
import { ARTICLES, getArticle, type ArticleSlug } from "./content/articles";
import { HOME_FAQ } from "./content/homeFaq";
import { ABOUT, COMPANY } from "./content/about";
import { COVERAGE, SERVED_PLACES } from "./content/coverage";
import { BRAND_GROUPS, BRANDS_COPY } from "./content/brands";
import { PRIVACY } from "./content/privacy";
import { PROJECTS, PROJECTS_COPY } from "./content/projects";
import { CONTACT_PAGE, SERVICES_HUB } from "./content/hubs";
import { QUIZ_COPY } from "./content/quiz";
import {
  ASSESSMENTS,
  TESTS_HUB,
  getAssessment,
  type AssessmentSlug,
} from "./content/assessments";
import {
  INDUSTRIES,
  getIndustry,
  type IndustrySlug,
} from "./content/industries";
import {
  BRAND_PAGES,
  getBrandPage,
  type BrandSlug,
} from "./content/brandPages";
import { getArticleBody } from "./content/articleBodyStore";
import { LOCAL_PAGES, getLocalPage, type LocalSlug } from "./content/local";

export type Language = "en" | "ar";

export const SITE_URL = "https://www.thoughtshouse.com";
export const LOGO_URL = `${SITE_URL}/images/logo-192.png`;
/** 1200x630 JPG share images (JPG for widest social-platform support) */
export const OG_IMAGE = `${SITE_URL}/images/og-home.jpg`;
const ogImage = (route: Route) =>
  route.page === "service"
    ? `${SITE_URL}/images/og-${route.slug==="managed-network-services"?"network-infrastructure":route.slug}.jpg`
    : route.page === "article"
      ? `${SITE_URL}/images/og-${getArticle(route.slug).service}.jpg`
      : route.page === "brands" || route.page === "brand"
        ? `${SITE_URL}/images/og-it-supply.jpg`
        : route.page === "industry"
          ? `${SITE_URL}/images/og-it-support-amc.jpg`
          : route.page === "local"
            ? `${SITE_URL}/images/og-${getLocalPage(route.slug).service}.jpg`
            : OG_IMAGE;

const ORG_ID = `${SITE_URL}/#organization`;

export const LABS = {
  ...desk,
  "": ["IT planning tools", "الأدوات الذكية"],
  storage: ["NAS storage calculator", "حاسبة سعة التخزين NAS"],
  raid: ["RAID capacity calculator", "حاسبة مصفوفات RAID"],
  cctv: ["CCTV storage calculator", "حاسبة تخزين الكاميرات"],
  cisco: ["Cisco switch calculator", "حاسبة سويتشات سيسكو"],
  poe: ["PoE budget calculator", "حاسبة طاقة PoE"],
  firewall: ["Firewall requirements", "محدد متطلبات جدار الحماية"],
  "fortigate-vs-sophos": ["FortiGate vs Sophos", "مقارنة FortiGate وSophos"],
  "qnap-vs-synology": ["QNAP vs Synology", "مقارنة QNAP وSynology"],
} as const;
export type LabId = keyof typeof LABS;
export const labPath = (slug: LabId, lang: Language) =>
  HOME_PATHS[lang] + "labs/" + (slug ? slug + "/" : "");

export type Route =
  | {page: "lab"; lang: Language; path: string; slug: LabId}
  | { page: "home"; lang: Language; path: string }
  | { page: "service"; lang: Language; path: string; slug: ServiceSlug }
  | { page: "about"; lang: Language; path: string }
  | { page: "coverage"; lang: Language; path: string }
  | { page: "brands"; lang: Language; path: string }
  | { page: "projects"; lang: Language; path: string }
  | { page: "servicesHub"; lang: Language; path: string }
  | { page: "contact"; lang: Language; path: string }
  | { page: "quiz"; lang: Language; path: string }
  | { page: "tests"; lang: Language; path: string }
  | { page: "assessment"; lang: Language; path: string; slug: AssessmentSlug }
  | { page: "privacy"; lang: Language; path: string }
  | { page: "industry"; lang: Language; path: string; slug: IndustrySlug }
  | { page: "brand"; lang: Language; path: string; slug: BrandSlug }
  | { page: "local"; lang: Language; path: string; slug: LocalSlug }
  | { page: "insights"; lang: Language; path: string }
  | { page: "article"; lang: Language; path: string; slug: ArticleSlug };

export const HOME_PATHS: Record<Language, string> = { en: "/", ar: "/ar/" };

export function servicePath(slug: ServiceSlug, lang: Language) {
  return `${lang === "ar" ? "/ar" : ""}/services/${slug}/`;
}

export function coveragePath(lang: Language) {
  return `${lang === "ar" ? "/ar" : ""}/saudi-arabia/`;
}

export function brandsPath(lang: Language) {
  return `${lang === "ar" ? "/ar" : ""}/brands/`;
}

export function servicesHubPath(lang: Language) {
  return `${lang === "ar" ? "/ar" : ""}/services/`;
}

export function contactPath(lang: Language) {
  return `${lang === "ar" ? "/ar" : ""}/contact/`;
}

export function testsPath(lang: Language) {
  return `${lang === "ar" ? "/ar" : ""}/tests/`;
}

export function assessmentPath(slug: AssessmentSlug, lang: Language) {
  return `${lang === "ar" ? "/ar" : ""}/tests/${slug}/`;
}

export function quizPath(lang: Language) {
  return `${lang === "ar" ? "/ar" : ""}/phishing-test/`;
}

export function projectsPath(lang: Language) {
  return `${lang === "ar" ? "/ar" : ""}/projects/`;
}

export function industryPath(slug: IndustrySlug, lang: Language) {
  return `${servicePath("it-support-amc", lang)}${slug}/`;
}

export function brandPagePath(slug: BrandSlug, lang: Language) {
  return `${brandsPath(lang)}${slug}/`;
}

export function localPath(slug: LocalSlug, lang: Language) {
  return `${lang === "ar" ? "/ar" : ""}/${slug}/`;
}

export function privacyPath(lang: Language) {
  return `${lang === "ar" ? "/ar" : ""}/privacy/`;
}

export function aboutPath(lang: Language) {
  return `${lang === "ar" ? "/ar" : ""}/about/`;
}

export function insightsPath(lang: Language) {
  return `${lang === "ar" ? "/ar" : ""}/insights/`;
}

export function articlePath(slug: ArticleSlug, lang: Language) {
  return `${insightsPath(lang)}${slug}/`;
}

/** Every prerendered page. */
export const ROUTES: Route[] = (["en", "ar"] as Language[]).flatMap(lang => [
  { page: "home" as const, lang, path: HOME_PATHS[lang] },
  ...(Object.keys(LABS) as LabId[]).map(slug => ({ page: "lab" as const, slug, lang, path: labPath(slug,lang) })),
  ...SERVICE_SLUGS.map(slug => ({
    page: "service" as const,
    lang,
    slug,
    path: servicePath(slug, lang),
  })),
  { page: "about" as const, lang, path: aboutPath(lang) },
  { page: "coverage" as const, lang, path: coveragePath(lang) },
  { page: "brands" as const, lang, path: brandsPath(lang) },
  { page: "projects" as const, lang, path: projectsPath(lang) },
  { page: "servicesHub" as const, lang, path: servicesHubPath(lang) },
  { page: "contact" as const, lang, path: contactPath(lang) },
  { page: "quiz" as const, lang, path: quizPath(lang) },
  { page: "tests" as const, lang, path: testsPath(lang) },
  ...ASSESSMENTS.map(a => ({
    page: "assessment" as const,
    lang,
    slug: a.slug,
    path: assessmentPath(a.slug, lang),
  })),
  { page: "privacy" as const, lang, path: privacyPath(lang) },
  ...LOCAL_PAGES.map(p => ({
    page: "local" as const,
    lang,
    slug: p.slug,
    path: localPath(p.slug, lang),
  })),
  ...INDUSTRIES.map(i => ({
    page: "industry" as const,
    lang,
    slug: i.slug,
    path: industryPath(i.slug, lang),
  })),
  ...BRAND_PAGES.map(b => ({
    page: "brand" as const,
    lang,
    slug: b.slug,
    path: brandPagePath(b.slug, lang),
  })),
  { page: "insights" as const, lang, path: insightsPath(lang) },
  ...ARTICLES.map(a => ({
    page: "article" as const,
    lang,
    slug: a.slug,
    path: articlePath(a.slug, lang),
  })),
]);

/** Matches a URL path (with or without trailing slash) to a route. */
export function resolveRoute(pathname: string): Route | undefined {
  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return ROUTES.find(r => r.path === normalized);
}

export function langFromPath(pathname: string): Language {
  return pathname === "/ar" || pathname.startsWith("/ar/") ? "ar" : "en";
}

/** Same page in the other language. */
export function alternatePath(route: Route): string {
  const other: Language = route.lang === "en" ? "ar" : "en";
  switch (route.page) {
    case "home":
      return HOME_PATHS[other];
    case "service":
      return servicePath(route.slug, other);
    case "about":
      return aboutPath(other);
    case "coverage":
      return coveragePath(other);
    case "brands":
      return brandsPath(other);
    case "projects":
      return projectsPath(other);
    case "servicesHub":
      return servicesHubPath(other);
    case "contact":
      return contactPath(other);
    case "quiz":
      return quizPath(other);
    case "tests":
      return testsPath(other);
    case "assessment":
      return assessmentPath(route.slug, other);
    case "privacy":
      return privacyPath(other);
    case "industry":
      return industryPath(route.slug, other);
    case "brand":
      return brandPagePath(route.slug, other);
    case "local":
      return localPath(route.slug, other);
    case "lab":
      return labPath(route.slug,other);
    case "insights":
      return insightsPath(other);
    case "article":
      return articlePath(route.slug, other);
  }
}

const HOME_META: Record<Language, { title: string; description: string }> = {
  en: {
    title: "Thoughts House: IT Company in Saudi Arabia, Based in Dammam",
    description:
      "IT company in Dammam serving businesses across Saudi Arabia: cybersecurity, networks, servers, IT support contracts and Dell, HP, Cisco & Microsoft supply.",
  },
  ar: {
    title: "بيت الأفكار | شركة تقنية معلومات في الدمام والسعودية",
    description:
      "شركة تقنية معلومات في الدمام تخدم الشركات في جميع مناطق المملكة: أمن سيبراني، شبكات، سيرفرات، عقود صيانة، وتوريد أجهزة وتراخيص Dell وHP وCisco وMicrosoft.",
  },
};

const LOCALE: Record<Language, string> = { en: "en_US", ar: "ar_SA" };

export const INSIGHTS_META: Record<
  Language,
  { title: string; description: string; h1: string; intro: string }
> = {
  en: {
    title: "IT & Cybersecurity Insights for Saudi Businesses",
    description:
      "Practical guides on cybersecurity compliance, firewalls, backup, Wi-Fi and IT infrastructure for organizations in Saudi Arabia.",
    h1: "Insights",
    intro:
      "Practical guides for IT decision makers in Saudi Arabia — from cybersecurity compliance to backup and networking.",
  },
  ar: {
    title: "مقالات تقنية المعلومات والأمن السيبراني | بيت الأفكار",
    description:
      "أدلة عملية حول الالتزام بالأمن السيبراني وجدران الحماية والنسخ الاحتياطي وشبكات Wi-Fi والبنية التحتية للمنشآت في المملكة.",
    h1: "مقالات ومعرفة",
    intro:
      "أدلة عملية لمتخذي قرارات تقنية المعلومات في المملكة، من الالتزام بالأمن السيبراني إلى النسخ الاحتياطي والشبكات.",
  },
};

export function getMeta(route: Route) {
  switch (route.page) {
    case "home":
      return HOME_META[route.lang];
    case "service": {
      const c = SERVICES[route.slug].content[route.lang];
      return { title: c.metaTitle, description: c.metaDescription };
    }
    case "about":
      return {
        title: ABOUT[route.lang].metaTitle,
        description: ABOUT[route.lang].metaDescription,
      };
    case "coverage":
      return {
        title: COVERAGE[route.lang].metaTitle,
        description: COVERAGE[route.lang].metaDescription,
      };
    case "brands":
      return {
        title: BRANDS_COPY[route.lang].metaTitle,
        description: BRANDS_COPY[route.lang].metaDescription,
      };
    case "servicesHub":
      return {
        title: SERVICES_HUB[route.lang].metaTitle,
        description: SERVICES_HUB[route.lang].metaDescription,
      };
    case "contact":
      return {
        title: CONTACT_PAGE[route.lang].metaTitle,
        description: CONTACT_PAGE[route.lang].metaDescription,
      };
    case "quiz":
      return {
        title: QUIZ_COPY[route.lang].metaTitle,
        description: QUIZ_COPY[route.lang].metaDescription,
      };
    case "tests":
      return {
        title: TESTS_HUB[route.lang].metaTitle,
        description: TESTS_HUB[route.lang].metaDescription,
      };
    case "assessment": {
      const c = getAssessment(route.slug).content[route.lang];
      return { title: c.metaTitle, description: c.metaDescription };
    }
    case "projects":
      return {
        title: PROJECTS_COPY[route.lang].metaTitle,
        description: PROJECTS_COPY[route.lang].metaDescription,
      };
    case "privacy":
      return {
        title: PRIVACY[route.lang].metaTitle,
        description: PRIVACY[route.lang].metaDescription,
      };
    case "industry": {
      const c = getIndustry(route.slug).content[route.lang];
      return { title: c.metaTitle, description: c.metaDescription };
    }
    case "brand": {
      const c = getBrandPage(route.slug).content[route.lang];
      return { title: c.metaTitle, description: c.metaDescription };
    }
    case "local": {
      const c = getLocalPage(route.slug).content[route.lang];
      return { title: c.metaTitle, description: c.metaDescription };
    }
    case "lab": {
      if(isDesk(route.slug)){
        const ar=route.lang==="ar", row=desk[route.slug];
        const title=route.slug==="branch-designer"?(ar?"أداة تصميم شبكة الفروع وتنزيل مخطط PDF":"Branch Network Designer & PDF Planner"):row[ar?1:0]
        return {title:title+(ar?" | بيت الأفكار":" | Thoughts House"),description:row[ar?3:2]}
      }
      const name = LABS[route.slug][route.lang === "ar" ? 1 : 0];
      return {
        title: name + (route.lang === "ar" ? " | مختبر بيت الأفكار" : " | Thoughts House Labs"),
        description: route.lang === "ar"
          ? name + " لتخطيط احتياجات شركتك. راجع الافتراضات والنتائج، وحمّل تقرير PDF أو أرفق ملخصك بطلب عرض سعر."
          : name + " for business IT planning. Review assumptions and results, download a PDF or include the brief in a quote request.",
      };
    }
    case "insights":
      return INSIGHTS_META[route.lang];
    case "article": {
      const c = getArticle(route.slug).content[route.lang];
      return { title: c.metaTitle, description: c.description };
    }
  }
}

export function getTitle(route: Route) {
  return getMeta(route).title;
}

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

const organization = {
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: "Thoughts House",
  alternateName: ["بيت الأفكار", "ثوتس هاوس"],
  description: [
    { "@value": HOME_META.en.description, "@language": "en" },
    { "@value": HOME_META.ar.description, "@language": "ar" },
  ],
  url: `${SITE_URL}/`,
  logo: LOGO_URL,
  image: OG_IMAGE,
  email: COMPANY.email,
  telephone: COMPANY.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: COMPANY.locality,
    addressRegion: COMPANY.region,
    addressCountry: COMPANY.country,
  },
  hasMap: COMPANY.mapUrl,
  sameAs: [COMPANY.mapUrl, ...COMPANY.profiles],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
    opens: "09:00",
    closes: "17:00",
  },
  slogan: [
    { "@value": "We Build & Protect Your Network", "@language": "en" },
    { "@value": "نبني ونحمي شبكتك", "@language": "ar" },
  ],
  knowsLanguage: ["ar", "en"],
  areaServed: [
    { "@type": "Country", name: "Saudi Arabia" },
    ...SERVED_PLACES.map(name => ({ "@type": "City", name })),
  ],
  knowsAbout: [
    "Cybersecurity",
    "Endpoint Protection",
    "Next-Generation Firewalls",
    "Network Infrastructure",
    "Wireless Solutions",
    "Cloud Migration",
    "Disaster Recovery",
    "Backup Solutions",
    "Data Center Solutions",
    "Microsoft 365 Licensing",
    "Microsoft Dynamics 365 Licensing",
    "Network Attached Storage",
    "IT Annual Maintenance Contracts",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "IT Services",
    itemListElement: SERVICE_SLUGS.map(slug => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        "@id": `${SITE_URL}${servicePath(slug, "en")}#service`,
        name: SERVICES[slug].content.en.name,
        url: SITE_URL + servicePath(slug, "en"),
      },
    })),
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+966541022995",
    email: "sales@thoughtshouse.com",
    contactType: "sales",
    availableLanguage: ["English", "Arabic"],
  },
};

/** Short reference for pages that are not about the company itself; the full entity stays on home, about and contact. */
const organizationRef = {
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: organization.name,
  url: organization.url,
};

function structuredData(route: Route) {
  const url = SITE_URL + route.path;
  const isEntityPage = ["home", "about", "contact"].includes(route.page);
  const graph: object[] = [isEntityPage ? organization : organizationRef];

  const home = HOME_PATHS[route.lang];
  const homeCrumb = {
    "@type": "ListItem",
    position: 1,
    name: route.lang === "ar" ? "الرئيسية" : "Home",
    item: SITE_URL + home,
  };

  if (route.page === "home") {
    graph.push(
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "Thoughts House",
        inLanguage: ["en", "ar"],
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "FAQPage",
        inLanguage: route.lang,
        mainEntity: HOME_FAQ[route.lang].items.map(f => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    );
  } else if (route.page === "lab") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        {"@type":"ListItem",position:1,name:route.lang==="ar"?"الرئيسية":"Home",item:SITE_URL+home},
        {"@type":"ListItem",position:2,name:"TH Labs",item:SITE_URL+labPath("",route.lang)},
        ...(route.slug ? [{"@type":"ListItem",position:3,name:LABS[route.slug][route.lang==="ar"?1:0],item:url}] : [])
      ],
    });
  } else if (route.page === "insights") {
    graph.push(
      {
        "@type": "CollectionPage",
        name: INSIGHTS_META[route.lang].h1,
        url,
        inLanguage: route.lang,
        hasPart: ARTICLES.map(a => ({
          "@type": "Article",
          "@id": `${SITE_URL}${articlePath(a.slug, route.lang)}#article`,
          headline: a.content[route.lang].title,
          url: SITE_URL + articlePath(a.slug, route.lang),
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          homeCrumb,
          {
            "@type": "ListItem",
            position: 2,
            name: INSIGHTS_META[route.lang].h1,
            item: url,
          },
        ],
      }
    );
  } else if (route.page === "coverage") {
    const c = COVERAGE[route.lang];
    graph.push(
      {
        "@type": "WebPage",
        name: c.h1,
        description: c.summary,
        url,
        inLanguage: route.lang,
        about: { "@id": ORG_ID },
      },
      {
        "@type": "FAQPage",
        inLanguage: route.lang,
        mainEntity: c.faq.map(f => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          homeCrumb,
          { "@type": "ListItem", position: 2, name: c.h1, item: url },
        ],
      }
    );
  } else if (route.page === "servicesHub") {
    const c = SERVICES_HUB[route.lang];
    graph.push(
      {
        "@type": "CollectionPage",
        name: c.h1,
        description: c.summary,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: SERVICE_SLUGS.map((slug, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: SERVICES[slug].content[route.lang].name,
            url: SITE_URL + servicePath(slug, route.lang),
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          homeCrumb,
          { "@type": "ListItem", position: 2, name: c.h1, item: url },
        ],
      }
    );
  } else if (route.page === "tests") {
    const c = TESTS_HUB[route.lang];
    graph.push(
      {
        "@type": "CollectionPage",
        name: c.h1,
        description: c.summary,
        url,
        inLanguage: route.lang,
        hasPart: [
          {
            "@type": "WebPage",
            name: QUIZ_COPY[route.lang].name,
            url: SITE_URL + quizPath(route.lang),
          },
          ...ASSESSMENTS.map(a => ({
            "@type": "WebPage",
            name: a.content[route.lang].name,
            url: SITE_URL + assessmentPath(a.slug, route.lang),
          })),
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          homeCrumb,
          { "@type": "ListItem", position: 2, name: c.name, item: url },
        ],
      }
    );
  } else if (route.page === "assessment") {
    const c = getAssessment(route.slug).content[route.lang];
    graph.push(
      {
        "@type": "WebPage",
        name: c.h1,
        description: c.summary,
        url,
        inLanguage: route.lang,
        isAccessibleForFree: true,
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "FAQPage",
        inLanguage: route.lang,
        mainEntity: c.faq.map(f => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          homeCrumb,
          {
            "@type": "ListItem",
            position: 2,
            name: TESTS_HUB[route.lang].name,
            item: SITE_URL + testsPath(route.lang),
          },
          { "@type": "ListItem", position: 3, name: c.name, item: url },
        ],
      }
    );
  } else if (route.page === "quiz") {
    const c = QUIZ_COPY[route.lang];
    graph.push(
      {
        "@type": "WebPage",
        name: c.h1,
        description: c.summary,
        url,
        inLanguage: route.lang,
        isAccessibleForFree: true,
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "FAQPage",
        inLanguage: route.lang,
        mainEntity: c.faq.map(f => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          homeCrumb,
          { "@type": "ListItem", position: 2, name: c.name, item: url },
        ],
      }
    );
  } else if (route.page === "contact") {
    const c = CONTACT_PAGE[route.lang];
    graph.push(
      { "@type": "ContactPage", name: c.h1, description: c.summary },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          homeCrumb,
          { "@type": "ListItem", position: 2, name: c.h1, item: url },
        ],
      }
    );
  } else if (route.page === "projects") {
    const c = PROJECTS_COPY[route.lang];
    graph.push(
      {
        "@type": "CollectionPage",
        name: c.h1,
        description: c.summary,
        url,
        inLanguage: route.lang,
        about: { "@id": ORG_ID },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: PROJECTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.content[route.lang].title,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          homeCrumb,
          { "@type": "ListItem", position: 2, name: c.h1, item: url },
        ],
      }
    );
  } else if (route.page === "brands") {
    const c = BRANDS_COPY[route.lang];
    graph.push(
      {
        "@type": "CollectionPage",
        name: c.h1,
        description: c.summary,
        url,
        inLanguage: route.lang,
        about: { "@id": ORG_ID },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: BRAND_GROUPS.flatMap(g => g.brands).map((b, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Brand",
              name: b.name,
              description: b.products[route.lang],
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          homeCrumb,
          { "@type": "ListItem", position: 2, name: c.h1, item: url },
        ],
      }
    );
  } else if (route.page === "about") {
    graph.push(
      {
        "@type": "AboutPage",
        name: ABOUT[route.lang].h1,
        description: ABOUT[route.lang].summary,
        url,
        inLanguage: route.lang,
        mainEntity: { "@id": ORG_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          homeCrumb,
          {
            "@type": "ListItem",
            position: 2,
            name: ABOUT[route.lang].h1,
            item: url,
          },
        ],
      }
    );
  } else if (route.page === "article") {
    const a = getArticle(route.slug);
    const c = a.content[route.lang];
    // Bodies are provided at build time (entry-server), so the FAQ is available when prerendering.
    const body = getArticleBody(route.slug, route.lang);
    if (body?.faq.length) {
      graph.push({
        "@type": "FAQPage",
        inLanguage: route.lang,
        mainEntity: body.faq.map(f => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      });
    }
    graph.push(
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: c.title,
        description: c.description,
        ...(body?.summary.length ? { abstract: body.summary.join(" ") } : {}),
        url,
        mainEntityOfPage: url,
        image: `${SITE_URL}/images/og-${a.service}.jpg`,
        inLanguage: route.lang,
        datePublished: `${a.published}T09:00:00+03:00`,
        dateModified: `${a.published}T09:00:00+03:00`,
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          homeCrumb,
          {
            "@type": "ListItem",
            position: 2,
            name: INSIGHTS_META[route.lang].h1,
            item: SITE_URL + insightsPath(route.lang),
          },
          { "@type": "ListItem", position: 3, name: c.title, item: url },
        ],
      }
    );
  } else if (route.page === "industry") {
    const ind = getIndustry(route.slug);
    const c = ind.content[route.lang];
    const amc = SERVICES["it-support-amc"].content[route.lang];
    graph.push(
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: c.h1,
        serviceType: "IT annual maintenance contract (AMC)",
        description: c.summary,
        url,
        image: SITE_URL + ind.image,
        inLanguage: route.lang,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "Country", name: "Saudi Arabia" },
        audience: { "@type": "BusinessAudience", name: c.name },
        isRelatedTo: {
          "@id": `${SITE_URL}${servicePath("it-support-amc", route.lang)}#service`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          homeCrumb,
          {
            "@type": "ListItem",
            position: 2,
            name: amc.name,
            item: SITE_URL + servicePath("it-support-amc", route.lang),
          },
          { "@type": "ListItem", position: 3, name: c.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        inLanguage: route.lang,
        mainEntity: c.faq.map(f => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    );
  } else if (route.page === "brand") {
    const b = getBrandPage(route.slug);
    const c = b.content[route.lang];
    graph.push(
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: c.h1,
        serviceType: "IT hardware and software supply",
        description: c.summary,
        url,
        inLanguage: route.lang,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "Country", name: "Saudi Arabia" },
        brand: { "@type": "Brand", name: b.name },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: c.linesTitle,
          // Product lines are categories, not priced products. Typing them as
          // Product makes Google demand offers/review/aggregateRating (GSC
          // "Product snippets" error), so list them as plain ListItems.
          itemListElement: c.lines.map((l, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: l.title,
            description: l.text,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          homeCrumb,
          {
            "@type": "ListItem",
            position: 2,
            name: route.lang === "ar" ? "العلامات التجارية" : "Brands",
            item: SITE_URL + brandsPath(route.lang),
          },
          { "@type": "ListItem", position: 3, name: b.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        inLanguage: route.lang,
        mainEntity: c.faq.map(f => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    );
  } else if (route.page === "local") {
    const p = getLocalPage(route.slug);
    const c = p.content[route.lang];
    graph.push(
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: c.h1,
        serviceType: p.serviceType,
        description: c.summary,
        url,
        inLanguage: route.lang,
        provider: { "@id": ORG_ID },
        areaServed: p.areaServed.map(name => ({ "@type": "City", name })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: c.offersTitle,
          itemListElement: c.offers.map(o => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: o.title,
              description: o.text,
              url: SITE_URL + servicePath(o.service, route.lang),
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          homeCrumb,
          { "@type": "ListItem", position: 2, name: c.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        inLanguage: route.lang,
        mainEntity: c.faq.map(f => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    );
  } else if (route.page === "privacy") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        homeCrumb,
        {
          "@type": "ListItem",
          position: 2,
          name: PRIVACY[route.lang].h1,
          item: url,
        },
      ],
    });
  } else {
    const service = SERVICES[route.slug];
    const c = service.content[route.lang];
    graph.push(
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: c.name,
        serviceType: SERVICES[route.slug].content.en.name,
        description: c.metaDescription,
        url,
        image: SITE_URL + service.image,
        inLanguage: route.lang,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "Country", name: "Saudi Arabia" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: c.offeringsTitle,
          itemListElement: c.offerings.map(o => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: o.title,
              description: o.text,
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          homeCrumb,
          { "@type": "ListItem", position: 2, name: c.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        inLanguage: route.lang,
        mainEntity: c.faq.map(f => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    );
  }

  // Shared page layer: WebSite + WebPage with @ids, linked to the breadcrumb and main entity.
  const WEBSITE_ID = `${SITE_URL}/#website`;
  const pageId = `${url}#webpage`;
  const nodes = graph as Record<string, unknown>[];
  if (!nodes.some(n => n["@type"] === "WebSite")) {
    nodes.push({
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: "Thoughts House",
      inLanguage: ["en", "ar"],
      publisher: { "@id": ORG_ID },
    });
  }
  const breadcrumb = nodes.find(n => n["@type"] === "BreadcrumbList");
  if (breadcrumb) breadcrumb["@id"] = `${url}#breadcrumb`;
  const mainEntity = nodes.find(
    n => n["@type"] === "Service" || n["@type"] === "Article"
  );
  const pageNode =
    nodes.find(n =>
      ["WebPage", "AboutPage", "CollectionPage", "ContactPage"].includes(
        n["@type"] as string
      )
    ) ??
    (nodes[nodes.push({ "@type": "WebPage" }) - 1] as Record<string, unknown>);
  Object.assign(pageNode, {
    "@id": pageId,
    url,
    name: getMeta(route).title,
    inLanguage: route.lang,
    isPartOf: { "@id": WEBSITE_ID },
    ...(pageNode.about ? {} : { about: { "@id": ORG_ID } }),
    ...(breadcrumb ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
    ...(mainEntity?.["@id"]
      ? { mainEntity: { "@id": mainEntity["@id"] } }
      : {}),
  });
  if (mainEntity && mainEntity["@type"] === "Article")
    mainEntity.mainEntityOfPage = { "@id": pageId };

  return { "@context": "https://schema.org", "@graph": graph };
}

export function renderHead(route: Route): string {
  const m = getMeta(route);
  const url = SITE_URL + route.path;
  const enPath = route.lang === "en" ? route.path : alternatePath(route);
  const arPath = route.lang === "ar" ? route.path : alternatePath(route);
  const image = ogImage(route);
  const other: Language = route.lang === "en" ? "ar" : "en";

  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="en" href="${SITE_URL}${enPath}" />`,
    `<link rel="alternate" hreflang="ar" href="${SITE_URL}${arPath}" />`,
    `<link rel="alternate" hreflang="x-default" href="${SITE_URL}${enPath}" />`,
    `<meta property="og:type" content="${route.page === "article" ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="Thoughts House" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="${LOCALE[route.lang]}" />`,
    `<meta property="og:locale:alternate" content="${LOCALE[other]}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${JSON.stringify(structuredData(route)).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
}

/** sitemap.xml covering every route, with hreflang alternates. */
export function renderSitemap(lastmod: (path: string) => string): string {
  const urls = ROUTES.map(route => {
    const enPath = route.lang === "en" ? route.path : alternatePath(route);
    const arPath = route.lang === "ar" ? route.path : alternatePath(route);
    return [
      "  <url>",
      `    <loc>${SITE_URL}${route.path}</loc>`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}${enPath}" />`,
      `    <xhtml:link rel="alternate" hreflang="ar" href="${SITE_URL}${arPath}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${enPath}" />`,
      `    <lastmod>${lastmod(route.path)}</lastmod>`,
      "  </url>",
    ].join("\n");
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}

/** <head> for the 404 page (served for any unknown URL; never indexed). */
export function renderNotFoundHead(): string {
  return [
    `<title>Page not found | Thoughts House</title>`,
    `<meta name="robots" content="noindex" />`,
  ].join("\n    ");
}

/** llms.txt — a plain summary of the company and its key pages for AI assistants. */
export function renderLlmsTxt(): string {
  const lines = [
    "# Thoughts House (بيت الأفكار)",
    "",
    `> ${ABOUT.en.summary}`,
    "",
    "## Company facts",
    ...ABOUT.en.facts.map(f => `- ${f.label}: ${f.value}`),
    `- About page: ${SITE_URL}${aboutPath("en")}`,
    "",
    "## Services",
    ...SERVICE_SLUGS.map(slug => {
      const c = SERVICES[slug].content.en;
      return `- [${c.name}](${SITE_URL}${servicePath(slug, "en")}): ${c.summary}`;
    }),
    "",
    "## Coverage",
    `- [${COVERAGE.en.h1}](${SITE_URL}${coveragePath("en")}): ${COVERAGE.en.summary}`,
    "",
    "## Contact",
    `- [${CONTACT_PAGE.en.h1}](${SITE_URL}${contactPath("en")}): ${CONTACT_PAGE.en.address}. ${CONTACT_PAGE.en.appointment}`,
    "",
    "## Free tools",
    `- [${QUIZ_COPY.en.h1}](${SITE_URL}${quizPath("en")}): ${QUIZ_COPY.en.summary}`,
    ...ASSESSMENTS.map(
      a =>
        `- [${a.content.en.h1}](${SITE_URL}${assessmentPath(a.slug, "en")}): ${a.content.en.summary}`
    ),
    "",
    "## Our work",
    `- [${PROJECTS_COPY.en.h1}](${SITE_URL}${projectsPath("en")}): ${PROJECTS_COPY.en.summary} ${PROJECTS_COPY.en.privacyNote}`,
    ...PROJECTS.map(p => `- ${p.content.en.title}: ${p.content.en.text}`),
    "",
    "## Dammam and other cities",
    ...LOCAL_PAGES.map(
      p =>
        `- [${p.content.en.h1}](${SITE_URL}${localPath(p.slug, "en")}): ${p.content.en.summary}`
    ),
    "",
    "## Brands supplied",
    `- [${BRANDS_COPY.en.h1}](${SITE_URL}${brandsPath("en")}): ${BRANDS_COPY.en.summary}`,
    ...BRAND_GROUPS.map(
      g => `- ${g.title.en}: ${g.brands.map(b => b.name).join(", ")}`
    ),
    "",
    "## IT maintenance contracts by industry",
    ...INDUSTRIES.map(
      i =>
        `- [${i.content.en.h1}](${SITE_URL}${industryPath(i.slug, "en")}): ${i.content.en.summary}`
    ),
    "",
    "## Brand supply pages",
    ...BRAND_PAGES.map(
      b =>
        `- [${b.content.en.h1}](${SITE_URL}${brandPagePath(b.slug, "en")}): ${b.content.en.summary}`
    ),
    "",
    "## TH Labs",
    ...ROUTES.filter(r => r.page === "lab").map(r => `- [${getTitle(r)}](${SITE_URL}${r.path})`),
    "",
    "## Insights",
    ...ARTICLES.map(
      a =>
        `- [${a.content.en.title}](${SITE_URL}${articlePath(a.slug, "en")}): ${a.content.en.description}`
    ),
    "",
    "## Arabic",
    `- [الصفحة الرئيسية](${SITE_URL}/ar/)`,
    `- [${ABOUT.ar.h1}](${SITE_URL}${aboutPath("ar")}): ${ABOUT.ar.summary}`,
    ...SERVICE_SLUGS.map(
      slug =>
        `- [${SERVICES[slug].content.ar.name}](${SITE_URL}${servicePath(slug, "ar")})`
    ),
    `- [${COVERAGE.ar.h1}](${SITE_URL}${coveragePath("ar")})`,
    ...LOCAL_PAGES.map(
      p => `- [${p.content.ar.h1}](${SITE_URL}${localPath(p.slug, "ar")})`
    ),
    `- [${PROJECTS_COPY.ar.h1}](${SITE_URL}${projectsPath("ar")})`,
    `- [${BRANDS_COPY.ar.h1}](${SITE_URL}${brandsPath("ar")})`,
    `- [${INSIGHTS_META.ar.h1}](${SITE_URL}${insightsPath("ar")})`,
    "",
  ];
  return lines.join("\n");
}
