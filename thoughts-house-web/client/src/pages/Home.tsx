import Fabric from "./Fabric";
import { ROUTES, getTitle } from "@/seo";
import { useState, useRef } from "react";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ArrowUpLeft,
  X,
  ChevronDown,
  Plus,
  Minus,
  HardDrive,
  BrickWall,
  Network,
  ShieldCheck,
  Search,
  Waypoints,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import { PROJECTS } from "@/content/projects";
import { partners as logos } from "@/components/PartnersSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FaqSection from "@/components/FaqSection";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import Chatbot from "@/components/Chatbot";
import "./concept.css";

const paths = [
  "services/nas-storage/",
  "services/firewall-installation/",
  "brands/cisco/",
  "services/cybersecurity/",
  "services/cloud-backup/",
  "services/it-support-amc/",
];
const studies = PROJECTS.filter((p) => p.study).sort(
  (p, q) => Number(q.brand === "qnap") - Number(p.brand === "qnap"),
);
export default function Home() {
  const { lang, homeHref: h, dir } = useLanguage(),
    ar = lang === "ar";
  const t = (a: string, e: string) => (ar ? a : e),
    Next = ar ? ArrowLeft : ArrowRight,
    Out = ar ? ArrowUpLeft : ArrowUpRight;
  const [study, pick] = useState(0),
    [solution, show] = useState(0);
  const dlg = useRef<HTMLDialogElement>(null);
  const [filter, search] = useState("");
  const groups = [
    [
      t("الشركة والتواصل", "Company and contact"),
      ["home", "about", "contact", "privacy"],
    ],
    [
      t("الحلول والخدمات", "Solutions and services"),
      ["servicesHub", "service"],
    ],
    [t("القطاعات", "Industries"), ["industry"]],
    [t("العلامات التجارية", "Technology brands"), ["brands", "brand"]],
    [t("المشاريع", "Projects"), ["projects"]],
    [t("المدن والتغطية", "Locations"), ["coverage", "local"]],
    [t("الأدوات الذكية", "TH Labs"), ["lab"]],
    [t("الاختبارات", "Assessments"), ["tests", "assessment", "quiz"]],
    [t("مركز المعرفة", "Knowledge center"), ["insights", "article"]],
  ] as const;
  const clean = (s: string) =>
    s
      .toLowerCase()
      .replace(/[\u064B-\u065F]/g, "")
      .replace(/[أإآ]/g, "ا");
  const pages = ROUTES.filter((r) => r.lang === lang).map((r) => ({
    ...r,
    label: getTitle(r).split(" | ")[0],
  }));
  const shown = pages.filter((r) =>
    clean(
      r.label +
        " " +
        r.path
          .replace("cisco", "cisco سيسكو")
          .replace("qnap", "qnap كيوناب")
          .replace("fortinet", "fortinet فورتينت")
          .replace("sophos", "sophos سوفوس"),
    ).includes(clean(filter.trim())),
  );
  const Icon = [HardDrive, BrickWall, Network, ShieldCheck][solution];
  const labels = ar
    ? [
        "حلول التخزين",
        "جدران الحماية",
        "شبكات سيسكو",
        "الأمن السيبراني",
        "النسخ السحابي",
        "الدعم الفني",
      ]
    : [
        "NAS storage",
        "Firewalls",
        "Cisco networking",
        "Cybersecurity",
        "Cloud backup",
        "IT support",
      ];
  const details = ar
    ? [
        "خطّط للسعة المطلوبة واختر وحدات التخزين المناسبة لبياناتك.",
        "قارن بين Fortinet وSophos وحدّد متطلبات الفروع.",
        "احسب عدد المنافذ والطاقة اللازمة لتجهيز شبكة مؤسستك.",
        "حدّد احتياجات حماية الأجهزة والبريد الإلكتروني.",
        "ضع خطة للنسخ والاستعادة تحمي استمرارية عملك.",
        "اختر عقد الصيانة المناسب لمواقعك وأجهزتك.",
      ]
    : [
        "Size a storage system for your data and future growth.",
        "Compare Fortinet and Sophos for your sites.",
        "Plan switch ports and power for your network.",
        "Scope protection for endpoints and email.",
        "Plan backup and recovery for critical workloads.",
        "Choose maintenance coverage for your sites and devices.",
      ];
  const current = studies[study],
    p = current.content[lang];
  const tools = ar
    ? [
        "احسب سعة التخزين",
        "حدّد متطلبات الحماية",
        "خطّط لشبكة سيسكو",
        "خطّط لحماية الأجهزة",
      ]
    : [
        "Size your storage",
        "Plan a firewall",
        "Plan Cisco ports",
        "Scope endpoint security",
      ];
  return (
    <div dir={dir} className="th sa atlas" id="home">
      <Navbar home />
      <main>
        <Fabric ar={ar} />
        <section className="kinetic">
          <div className="statement">
            <div className="origin">
              <svg
                width="24"
                height="13"
                viewBox="0 0 24 13"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M0 6.5L5 1v11zm24 0L19 1v11zM12 0l6 6.5-6 6.5-6-6.5zm0 3L9 6.5l3 3.5 3-3.5z"
                  fillRule="evenodd"
                />
              </svg>
              {t("من الدمام، المملكة العربية السعودية", "Dammam, Saudi Arabia")}
            </div>
            <h1>
              {t("نبني ونحمي", "We build and protect")}{" "}
              <span>{t("شبكتك", "your network")}</span>
            </h1>
            <p>
              {t(
                "شركة تقنية معلومات في الدمام نخدم الشركات في أنحاء السعودية. نصمّم شبكات سيسكو ونوفّر حلول التخزين وجدران الحماية والأمن السيبراني.",
                "Based in Dammam, we provide Cisco networking, storage, firewalls and cybersecurity for businesses across Saudi Arabia.",
              )}
            </p>
            <div className="buttons">
              <a className="action" href="#directory">
                <Waypoints size={20} />
                {t("استكشف الموقع", "Explore the site")}
              </a>
              <a className="workLink" href={h+"labs/engineer/"}>
                {t("استشر المساعد التقني", "Ask TH AI Engineer")}
                <Out size={17} />
              </a>
            </div>
          </div>
          <div id="services" className="network">
            {[HardDrive, BrickWall, Network, ShieldCheck].map((Symbol, i) => (
              <button
                className={"pin pin" + i}
                key={i}
                aria-haspopup="dialog"
                onClick={() => {
                  show(i);
                  dlg.current?.showModal();
                }}
              >
                <Symbol strokeWidth={1.7} size={20} />
                {labels[i]}
                <Plus size={15} />
              </button>
            ))}
          </div>
          <dialog
            className="detail"
            aria-labelledby="topic"
            ref={dlg}
            onClick={(e) => {
              if (e.target === dlg.current) dlg.current.close();
            }}
          >
            <div>
              <button
                aria-label={t("إغلاق", "Close")}
                className="dismiss"
                onClick={() => dlg.current?.close()}
              >
                <X />
              </button>
              <Icon size={42} strokeWidth={1.5} />
              <h2 id="topic">{labels[solution]}</h2>
              <p>{details[solution]}</p>
              <a className="action" href={h + paths[solution] + "#plan"}>
                {tools[solution]} <Next size={17} />
              </a>
              <a className="workLink" href={h + paths[solution]}>
                {t("تفاصيل الحل", "Solution details")} <Out size={16} />
              </a>
            </div>
          </dialog>
        </section>
        <div id="partners" className="makers">
          <div className="wrap">
            <a href={h + "brands/"}>
              {t("علامات نورّدها", "Brands we supply")}
              <Out size={15} />
            </a>
            <div className="rail" dir="ltr">
              <div className="train">
                {[0, 1].map((copy) => (
                  <div
                    className="fleet"
                    key={copy}
                    aria-hidden={copy === 1 || undefined}
                  >
                    {logos.map(({ name, logo }, index) => {
                      const slug = name.toLowerCase().replaceAll(" ", "-");
                      const url = h + "brands/" + slug + "/";
                      return (
                        <a
                          href={
                            pages.some((p) => p.path === url)
                              ? url
                              : h + "brands/"
                          }
                          key={name}
                          tabIndex={copy ? -1 : 0}
                        >
                          <img
                            width="116"
                            height="52"
                            decoding="async" loading={copy || index>7 ? "lazy":"eager"} fetchPriority="low" src={logo}
                            alt={copy ? "" : name}
                          />
                        </a>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <section className="directory" id="directory">
          <div className="wrap">
            <div className="dirHead">
              <div>
                <h2>{t("خريطة الموقع", "Site map")}</h2>
                <p>
                  {t(
                    "اختر قسمًا أو ابحث عن خدمة أو منتج أو مقال.",
                    "Choose a section or search for a service, product or guide.",
                  )}
                </p>
              </div>
              <label className="findTH">
                <Search size={19} />
                <input
                  type="search"
                  aria-label={t("بحث في الموقع", "Search the site")}
                  placeholder={t(
                    "ابحث عن سيسكو، تخزين، حماية…",
                    "Search Cisco, storage, security…",
                  )}
                  value={filter}
                  onChange={(e) => search(e.target.value)}
                />
                <span aria-live="polite">{shown.length}</span>
              </label>
            </div>
            <div className="treeRoot">
              <Waypoints /> {t("بيت الأفكار", "Thoughts House")}
            </div>
            <div className="branches" key={filter ? "filtered" : "all"}>
              {groups.map(([name, kinds]) => {
                const items = shown.filter((r) =>
                  (kinds as readonly string[]).includes(r.page),
                );
                return items.length ? (
                  <details key={name} open={filter.trim() ? true : undefined}>
                    <summary>
                      {name}
                      <b>{items.length}</b>
                      <ChevronDown size={16} />
                    </summary>
                    <div>
                      {items.map((r) => (
                        <a href={r.path} key={r.path}>
                          {r.label}
                          <Out size={15} />
                        </a>
                      ))}
                    </div>
                  </details>
                ) : null;
              })}
            </div>
            {!shown.length && (
              <button className="resetTH" onClick={() => search("")}>
                {t(
                  "ما وجدنا نتائج. اعرض كل الأقسام",
                  "No results. Show all sections",
                )}
              </button>
            )}
          </div>
        </section>
        <section className="stories" id="projects">
          <div className="wrap">
            <div className="chapters">
              <div className="signature">
                {t("قصص من الميدان", "FIELD NOTES")}
              </div>
              <h2>{t("من مشاريعنا", "Selected projects")}</h2>
              {studies.map((pr, i) => (
                <button
                  key={i}
                  aria-pressed={study === i}
                  onClick={() => pick(i)}
                >
                  <small>0{i + 1}</small>
                  <b dir="ltr">
                    {pr.brand === "qnap"
                      ? "QNAP"
                      : pr.brand === "microsoft"
                        ? "Microsoft 365"
                        : pr.brand === "sophos"
                          ? "Sophos EDR"
                          : "Dell"}
                  </b>
                  {study === i ? <Minus size={18} /> : <Plus size={18} />}
                </button>
              ))}
            </div>
            <article aria-live="polite" key={study}>
              <small>{p.type}</small>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <a href={h + "insights/" + current.study + "/"}>
                {t("اقرأ دراسة الحالة", "Read the case study")}
                <Next size={19} />
              </a>
            </article>
          </div>
        </section>
        <div className="tailTH">
          <FaqSection />
          <ContactSection />
        </div>
      </main>
      <Footer />
      <WhatsAppWidget />
      <Chatbot />
    </div>
  );
}
