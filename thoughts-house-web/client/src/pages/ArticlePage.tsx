/*
 * Design: Precision Shield — Corporate-Minimal
 * Article page: knowledge-base guide with breadcrumb, readable body, sources,
 * a call-to-action for the related service, and links to other articles.
 */
import { QuickQuote } from "@/components/QuickQuote";
import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import Chatbot from "@/components/Chatbot";
import { useLanguage } from "@/contexts/LanguageContext";
import { ARTICLES, getArticle, type ArticleSlug } from "@/content/articles";
import { getArticleBody } from "@/content/articleBodyStore";
import { SERVICES } from "@/content/services";
import {
  articlePath,
  INSIGHTS_META,
  insightsPath,
  localPath,
  brandPagePath,
  servicePath,
} from "@/seo";
import {
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

const MONTHS = {
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  ar: [
    "يناير",
    "فبراير",
    "مارس",
    "أبريل",
    "مايو",
    "يونيو",
    "يوليو",
    "أغسطس",
    "سبتمبر",
    "أكتوبر",
    "نوفمبر",
    "ديسمبر",
  ],
};

/** Deterministic date format (identical at prerender time and in the browser, so hydration matches). */
export function formatDate(iso: string, lang: "en" | "ar") {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[lang][m - 1]} ${y}`;
}

export default function ArticlePage({ slug }: { slug: ArticleSlug }) {
  const { lang, homeHref } = useLanguage();
  const article = getArticle(slug);
  const topic = ["fortinet-vs-sophos-firewall", "how-to-choose-a-firewall"].includes(slug)
    ? "firewall-installation"
    : ["how-to-choose-a-nas-for-business", "nas-vs-san-vs-cloud-storage", "immutable-backup", "3-2-1-backup-ransomware"].includes(slug)
      ? "nas-storage"
      : ["wifi-6-vs-6e-vs-7-business", "office-wifi-planning", "connect-branch-offices-vpn-sd-wan-mpls"].includes(slug)
        ? "cisco"
        : ["edr-vs-xdr-vs-mdr", "sme-cybersecurity-checklist-saudi-arabia", "protect-business-email-phishing-bec"].includes(slug)
          ? "cybersecurity" : null;
  const c = article.content[lang];
  const body = getArticleBody(slug, lang);
  const service = SERVICES[article.service].content[lang];
  const Chevron = lang === "ar" ? ChevronLeft : ChevronRight;
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  // The next three articles in order (wrapping), so every article is linked from others.
  const index = ARTICLES.findIndex(a => a.slug === slug);
  const others = [1, 2, 3].map(n => ARTICLES[(index + n) % ARTICLES.length]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main data-guide="">
        {/* Header */}
        <section id="home" className="bg-[#0F172A]">
          <div className="container pt-32 pb-14 md:pt-40 md:pb-16">
            <nav
              aria-label={lang === "ar" ? "مسار التنقل" : "Breadcrumb"}
              className="mb-6"
            >
              <ol className="flex flex-wrap items-center gap-2 text-sm text-white/60">
                <li>
                  <a
                    href={homeHref}
                    className="hover:text-white transition-colors"
                  >
                    {lang === "ar" ? "الرئيسية" : "Home"}
                  </a>
                </li>
                <li aria-hidden="true">
                  <Chevron className="w-4 h-4" />
                </li>
                <li>
                  <a
                    href={insightsPath(lang)}
                    className="hover:text-white transition-colors"
                  >
                    {INSIGHTS_META[lang].h1}
                  </a>
                </li>
              </ol>
            </nav>
            <h1 className="max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.2] mb-5">
              {c.title}
            </h1>
            <p className="max-w-3xl text-lg text-white/70 leading-relaxed mb-6">
              {c.description}
            </p>
            <p className="text-sm text-white/50">
              <time dateTime={article.published}>
                {formatDate(article.published, lang)}
              </time>
              {" · "}
              {lang === "ar" ? "بيت الأفكار" : "Thoughts House"}
            </p>
          </div>
        </section>

        {slug==="connect-branch-offices-vpn-sd-wan-mpls"&&<div className="container pt-6 flex gap-3 flex-wrap"><a className="inline-flex rounded-xl bg-[#075690] px-5 py-3 text-white" href={homeHref+"services/managed-network-services/"}>{lang==="ar"?"اطلب عرض ربط الفروع وإدارة الشبكة":"Request a managed network proposal"} ↗</a><a href={homeHref+"labs/branch-designer/"} className="inline-flex rounded-xl border border-[#075690] px-5 py-3 text-[#075690]">{lang==="ar"?"صمّم ربط فروعك واحصل على مخطط أولي":"Design your branch network and download a planning brief"} ↗</a></div>}
        {/* Body */}
        <article className="py-16 bg-white">
          <div className="container max-w-3xl text-[#334155] text-[17px] leading-[1.85]">
            {body?.summary.length ? (
              <div className="mb-10 p-6 rounded-2xl bg-[#EFF4FF] border border-[#2563EB]/15">
                <h2 className="text-sm font-bold text-[#2563EB] mb-3">
                  {lang === "ar" ? "الخلاصة" : "Key takeaways"}
                </h2>
                <ul className="space-y-2 list-disc ps-6 marker:text-[#2563EB]">
                  {body.summary.map(s => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {topic && (
              <aside className="mb-10 rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50/90 to-white/70 p-5 sm:p-6">
                <h2 className="font-bold text-lg text-slate-900">{{
                  "firewall-installation": lang === "ar" ? "هل تقارن تكلفة FortiGate وSophos؟" : "Comparing FortiGate and Sophos costs?",
                  "nas-storage": lang === "ar" ? "ما السعة المناسبة لملفات شركتك؟" : "How much usable storage will your team need?",
                  cisco: lang === "ar" ? "هل تجهّز شبكة سيسكو لموقع جديد؟" : "Planning a Cisco network for a new site?",
                  cybersecurity: lang === "ar" ? "ما الذي يحتاج إلى الحماية أولًا؟" : "Which systems need protection first?",
                }[topic]}</h2>
                <p className="mt-2 mb-4 text-base leading-7">{{
                  "firewall-installation": lang === "ar" ? "اطلب تسعير الجهاز والاشتراك والتركيب كلًّا على حدة. قارن الخيارين لنفس مدة الترخيص وخدمات الفحص ونقل السياسات." : "Ask for separate prices for the appliance, subscription and setup. Compare the same licence term, inspection features and policy migration.",
                  "nas-storage": lang === "ar" ? "اطلب توضيح السعة المتاحة بعد حماية الأقراص وتكلفة نقل الملفات والنسخ الاحتياطي." : "Ask for usable capacity after disk redundancy, plus migration and backup costs.",
                  cisco: lang === "ar" ? "حدّد نوع الشبكة، وأضف عدد المكاتب ونقاط الوصول إن كان متاحًا لمراجعة المنافذ وطاقة PoE." : "Choose a network type. If available, include desk and access point counts to check ports and PoE budgets.",
                  cybersecurity: lang === "ar" ? "ابدأ بالأجهزة أو البريد أو مراجعة الحماية الحالية. يكفي تقدير عدد المستخدمين دون مشاركة بيانات دخول." : "Choose devices, email or a review. An approximate user count helps. Keep credentials out of the request.",
                }[topic]}</p>
                <div className="flex flex-wrap items-center gap-4">
                  <QuickQuote topic={topic} origin="guide" />
                  <a className="font-bold text-blue-800 underline underline-offset-4" href={homeHref + "labs/" + (topic === "nas-storage" ? "storage/" : topic === "firewall-installation" ? "fortigate-vs-sophos/" : topic === "cisco" ? "cisco/" : "firewall/")}>
                    {lang === "ar" ? "جرّب أدوات التخطيط" : "Explore planning tools"}
                  </a>
                </div>
              </aside>
            )}
            {body?.blocks.map((b, i) =>
              "h2" in b ? (
                <h2
                  key={i}
                  className="text-2xl font-bold text-[#1E293B] mt-12 mb-4"
                >
                  {b.h2}
                </h2>
              ) : "p" in b ? (
                <p key={i} className="mb-5">
                  {b.p}
                </p>
              ) : (
                <ul
                  key={i}
                  className="mb-6 space-y-3 list-disc ps-6 marker:text-[#2563EB]"
                >
                  {b.ul.map(li => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )
            )}

            {body?.faq.length ? (
              <div className="mt-12">
                <h2 className="text-2xl font-bold text-[#1E293B] mb-4">
                  {lang === "ar" ? "أسئلة شائعة" : "Frequently asked questions"}
                </h2>
                <div className="space-y-5">
                  {body.faq.map(f => (
                    <div key={f.q}>
                      <h3 className="font-bold text-[#1E293B] mb-1">{f.q}</h3>
                      <p>{f.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {body?.sources && (
              <div className="mt-12 pt-6 border-t border-gray-100">
                <h2 className="text-sm font-bold text-[#64748B] mb-3">
                  {lang === "ar" ? "المصادر" : "Sources"}
                </h2>
                <ul className="space-y-2 text-base">
                  {body.sources.map(s => (
                    <li key={s.url}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#2563EB] hover:underline"
                      >
                        {s.label}
                        <ExternalLink
                          className="w-3.5 h-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(slug === "sophos-edr-finance" ||
              slug === "microsoft-365-technology-company" ||
              slug === "microsoft-365-e3-vs-e5-vs-e7" ||
              slug === "qnap-600tb-cement") && (
              <a
                className="mt-6 block font-semibold text-blue-700 underline"
                href={brandPagePath(
                  slug === "sophos-edr-finance"
                    ? "sophos"
                    : slug === "qnap-600tb-cement"
                      ? "qnap"
                      : "microsoft",
                  lang
                )}
              >
                {slug === "sophos-edr-finance"
                  ? lang === "ar"
                    ? "تراخيص Sophos وتجديدها"
                    : "Sophos licenses and renewals"
                  : slug === "qnap-600tb-cement"
                    ? lang === "ar"
                      ? "حلول QNAP للتخزين"
                      : "QNAP storage solutions"
                    : lang === "ar"
                      ? "توريد تراخيص Microsoft 365"
                      : "Microsoft 365 licensing"}
              </a>
            )}
            {["connect-branch-offices-vpn-sd-wan-mpls", "wifi-6-vs-6e-vs-7-business", "office-wifi-planning"].includes(slug) && (
              <a className="block mt-6 font-semibold text-[#1D4ED8] underline underline-offset-4" href={brandPagePath("cisco", lang) + "#plan"}>
                {lang === "ar" ? "حدّد احتياجات فروعك من سويتشات سيسكو ونقاط الوصول" : "Plan Cisco switches and wireless access points for your sites"}
              </a>
            )}
            {["immutable-backup", "3-2-1-backup-ransomware", "cloud-disaster-recovery-saudi-arabia"].includes(slug) && (
              <a className="block mt-6 font-semibold text-[#1D4ED8] underline underline-offset-4" href={servicePath("nas-storage", lang) + "#plan"}>
                {lang === "ar" ? "قدّر سعة التخزين الشبكي NAS لأرشيف النسخ الاحتياطية" : "Estimate NAS capacity for your backup archive"}
              </a>
            )}
            {["how-to-choose-a-firewall", "connect-branch-offices-vpn-sd-wan-mpls"].includes(slug) && (
              <a className="block mt-6 font-semibold text-[#1D4ED8] underline underline-offset-4" href={servicePath("firewall-installation", lang) + "#plan"}>
                {lang === "ar" ? "حدّد متطلبات تركيب جدار الحماية وربط الفروع" : "Scope firewall installation and branch connectivity"}
              </a>
            )}
            {["how-to-choose-a-nas-for-business", "nas-vs-san-vs-cloud-storage"].includes(slug) && (
              <a className="block mt-6 font-semibold text-[#1D4ED8] underline underline-offset-4" href={brandPagePath("qnap", lang) + "#plan"}>
                {lang === "ar" ? "احسب السعة المطلوبة لنظام تخزين QNAP" : "Estimate capacity for a QNAP storage system"}
              </a>
            )}
            {["edr-vs-xdr-vs-mdr", "sme-cybersecurity-checklist-saudi-arabia", "protect-business-email-phishing-bec"].includes(slug) && (
              <a className="block mt-6 font-semibold text-[#1D4ED8] underline underline-offset-4" href={servicePath("cybersecurity", lang) + "#plan"}>
                {lang === "ar" ? "حدّد نطاق حماية الأجهزة والبريد الإلكتروني" : "Plan endpoint and email protection"}
              </a>
            )}
            {/* Related service */}
            <aside className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#F8FAFC] border border-gray-100">
              <p className="text-sm font-semibold text-[#2563EB] mb-2">
                {lang === "ar" ? "خدمة ذات صلة" : "Related service"}
              </p>
              <p className="text-xl font-bold text-[#1E293B] mb-4">
                {service.name}
              </p>
              <a
                href={
                  servicePath(article.service, lang) +
                  (article.service === "it-support-amc" ? "#plan" : "")
                }
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#2563EB] text-white font-semibold rounded-lg hover:bg-[#1D4ED8] transition-colors"
              >
                {article.service === "it-support-amc"
                  ? lang === "ar"
                    ? "جهّز طلب عقد الصيانة"
                    : "Plan your maintenance contract"
                  : lang === "ar"
                    ? "اعرف المزيد"
                    : "Learn more"}
                <Arrow className="w-4 h-4" aria-hidden="true" />
              </a>
              {article.linkDammam && (
                <p className="mt-5 text-[#475569]">
                  {lang === "ar" ? "تقارن بين " : "Comparing "}
                  <a
                    href={localPath("it-company-dammam", lang)}
                    className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]"
                  >
                    {lang === "ar"
                      ? "شركات تقنية المعلومات في الدمام"
                      : "IT companies in Dammam"}
                  </a>
                  {lang === "ar"
                    ? "؟ اعرف لماذا تختار الشركات بيت الأفكار."
                    : "? See why businesses choose Thoughts House."}
                </p>
              )}
            </aside>
          </div>
        </article>

        {/* More articles */}
        <section className="py-16 bg-[#F8FAFC]">
          <div className="container">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-8 text-center">
              {lang === "ar" ? "مقالات أخرى" : "More insights"}
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {others.map(a => (
                <a
                  key={a.slug}
                  href={articlePath(a.slug, lang)}
                  className="group p-6 bg-white rounded-2xl border border-gray-100 hover:border-[#2563EB]/30 hover:shadow-md transition"
                >
                  <h3 className="font-bold text-[#1E293B] group-hover:text-[#2563EB] transition-colors mb-2">
                    {a.content[lang].title}
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed line-clamp-3">
                    {a.content[lang].description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>
      <Footer />
      <WhatsAppWidget />
      <Chatbot />
    </div>
  );
}
