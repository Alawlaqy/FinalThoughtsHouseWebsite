/*
 * Design: Precision Shield — Corporate-Minimal
 * City landing page (Dammam and other cities): local services, how we serve the city,
 * office details and links to the nationwide service pages.
 */
import { QuotePlanner } from "@/components/QuotePlanner";
import Navbar from "@/components/Navbar";
import QuickContact from "@/components/QuickContact";
import ContactSection from "@/components/ContactSection";
import ProjectsHighlight from "@/components/ProjectsHighlight";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import Chatbot from "@/components/Chatbot";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  LOCAL_PAGES,
  NEARBY,
  getLocalPage,
  type LocalSlug,
} from "@/content/local";
import { SERVICES, imageSrcSet } from "@/content/services";
import { COMPANY } from "@/content/about";
import { brandPagePath, localPath, projectsPath, servicePath } from "@/seo";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  MapPin,
} from "lucide-react";

export default function LocalPage({ slug }: { slug: LocalSlug }) {
  const { lang, homeHref } = useLanguage();
  const page = getLocalPage(slug);
  const c = page.content[lang];
  const cityLanding = ["it-company-dammam", "it-company-khobar", "it-company-dhahran", "network-solutions-dammam"].includes(slug);
  const image = SERVICES[page.service].image;
  const Chevron = lang === "ar" ? ChevronLeft : ChevronRight;
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main data-city-landing={cityLanding ? "" : undefined}>
        <section id="home" className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={image}
              srcSet={imageSrcSet(image)}
              sizes="(max-width: 760px) 50vw, 65vw" decoding={cityLanding ? (lang === "ar" ? "sync" : "auto") : "async"}
              alt=""
              width={1280}
              height={715}
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/90 via-[#0F172A]/85 to-[#1E293B]/90" />
          </div>
          <div className="container relative z-10 pt-32 pb-16 md:pt-40 md:pb-20">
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
                <li aria-current="page" className="text-white/90">
                  {c.name}
                </li>
              </ol>
            </nav>
            <h1 className="max-w-3xl text-3xl sm:text-5xl font-bold text-white leading-[1.15] mb-6">
              {c.h1}
            </h1>
            <p className="max-w-2xl text-lg text-white/80 leading-relaxed mb-6">
              {c.summary}
            </p>
            <a
              href={slug === "cybersecurity-dammam" ? "#plan" : "#contact"}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#2563EB] text-white font-semibold rounded-lg hover:bg-[#1D4ED8] transition-colors"
            >
              {lang === "ar" ? "اطلب عرض سعر" : "Request a quotation"}
              <Arrow className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </section>
        {(slug==="it-hardware-supplier-dammam"||slug==="network-solutions-dammam")&&<div className="container pt-6"><a className="inline-flex rounded-xl px-6 py-3 text-white bg-[#07558d]" href={homeHref+"labs/"+(slug==="it-hardware-supplier-dammam"?"smart-rfq":"branch-designer")+"/"}>{slug==="it-hardware-supplier-dammam"?(lang==="ar"?"أدخل قائمة مشترياتك أو استورد ملفًا":"Build an RFQ or import a parts list"):(lang==="ar"?"صمّم ربط فروعك":"Plan a branch network")} ↗</a></div>}
        {slug === "cybersecurity-dammam" && (
          <QuotePlanner key={slug} slug={slug} />
        )}

        <section className="py-16 bg-white">
          <div className="container">
            <p className="max-w-3xl text-lg text-[#334155] leading-relaxed mb-12">
              {c.intro}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1E293B] mb-8">
              {c.offersTitle}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {c.offers.map(o => (
                <a
                  key={o.title}
                  href={servicePath(o.service, lang)}
                  className="group p-6 bg-[#F8FAFC] rounded-2xl border border-gray-100 hover:border-[#2563EB] transition-colors"
                >
                  <h3 className="text-lg font-bold text-[#1E293B] mb-2 group-hover:text-[#2563EB] transition-colors">
                    {o.title}
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    {o.text}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {["it-company-dammam", "it-company-khobar", "it-company-dhahran"].includes(slug) && (
          <section className="py-12 bg-[#F8FAFC]" aria-labelledby="local-plans" data-local-plans="">
            <div className="container">
              <h2 id="local-plans" className="text-2xl font-bold text-[#1E293B] mb-6">
                {lang === "ar" ? "جهّز طلب عرض السعر لموقعك في " : "Plan a quote for your site in "}{page.city[lang]}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    path: brandPagePath("cisco", lang),
                    title: lang === "ar" ? "شبكات سيسكو" : "Cisco networks",
                    note: lang === "ar" ? "احسب منافذ المكاتب ونقاط الواي فاي والكاميرات التي تحتاج تغذية عبر الشبكة." : "Count desk ports, access points and cameras that need power over Ethernet.",
                  },
                  {
                    path: servicePath("nas-storage", lang),
                    title: lang === "ar" ? "التخزين الشبكي QNAP" : "QNAP NAS storage",
                    note: lang === "ar" ? "قدّر حجم الملفات الحالي ونموّه السنوي ومدة الاحتفاظ بالنسخ." : "Estimate current file size, annual growth and how long to keep backups.",
                  },
                  {
                    path: servicePath("firewall-installation", lang),
                    title: lang === "ar" ? "جدران الحماية" : "Firewalls",
                    note: lang === "ar" ? "حدّد سرعة الإنترنت وعدد الفروع ومستخدمي الاتصال عن بُعد." : "List connection speeds, branch locations and remote users.",
                  },
                  {
                    path: slug === "it-company-dammam" ? localPath("cybersecurity-dammam", lang) : servicePath("cybersecurity", lang),
                    title: lang === "ar" ? "الأمن السيبراني" : "Cybersecurity",
                    note: lang === "ar" ? "احصر الأجهزة والحسابات والأنظمة التي يتوقف عليها العمل." : "Identify devices, accounts and systems critical to daily operations.",
                  },
                ].map(item => (
                  <a key={item.path} href={item.path + "#plan"} className="rounded-xl border border-slate-200 bg-white p-5 hover:border-blue-600 focus-visible:outline-blue-600">
                    <strong className="flex items-center justify-between gap-2 mb-2 text-blue-700">
                      {item.title}<Arrow aria-hidden="true" className="w-4 h-4 shrink-0" />
                    </strong>
                    <span className="text-sm leading-relaxed text-slate-600">{item.note}</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="py-16 bg-[#F8FAFC]">
          <div className="container grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-[#1E293B] mb-5">
                {c.whyTitle}
              </h2>
              <ul className="space-y-3">
                {c.why.map(w => (
                  <li key={w} className="flex gap-3 text-[#334155]">
                    <CheckCircle2
                      className="w-5 h-5 text-[#2563EB] flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-gray-100 self-start">
              <h2 className="flex items-center gap-2 text-xl font-bold text-[#1E293B] mb-4">
                <MapPin className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />
                {lang === "ar" ? "مقرّنا في الدمام" : "Based in Dammam"}
              </h2>
              <p className="text-[#334155] mb-1">
                {lang === "ar"
                  ? "الدمام، المنطقة الشرقية، المملكة العربية السعودية. نعمل ميدانياً في موقعكم وعن بُعد، والاجتماعات بموعد مسبق."
                  : "Dammam, Eastern Province, Saudi Arabia. We work on-site at your premises and remotely; meetings by appointment."}
              </p>
              <p className="text-[#334155] mb-4" dir="ltr">
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="hover:text-[#2563EB]"
                >
                  {COMPANY.phoneDisplay}
                </a>
                {" · "}
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="hover:text-[#2563EB]"
                >
                  {COMPANY.email}
                </a>
              </p>
              <p className="text-sm text-[#64748B] mb-4">
                {page.group === "dammam"
                  ? lang === "ar"
                    ? `نخدم ${NEARBY.ar}، وجميع مناطق المملكة.`
                    : `Serving ${NEARBY.en}, and all of Saudi Arabia.`
                  : page.remote
                    ? lang === "ar"
                      ? `نخدم ${page.city.ar} من الدمام: دعم عن بُعد وزيارات ميدانية مجدولة مسبقاً.`
                      : `We serve ${page.city.en} from Dammam: remote support and on-site visits scheduled in advance.`
                    : lang === "ar"
                      ? `نخدم ${page.city.ar} من الدمام، بزيارات ميدانية من فريقنا في المنطقة الشرقية.`
                      : `We serve ${page.city.en} from Dammam, with on-site visits by our Eastern Province team.`}
              </p>
              <a
                href={COMPANY.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#2563EB] hover:underline"
              >
                {lang === "ar"
                  ? "الموقع على خرائط Google"
                  : "View on Google Maps"}
              </a>
              <a
                href={projectsPath(lang)}
                className="block mt-2 text-sm font-semibold text-[#2563EB] hover:underline"
              >
                {lang === "ar"
                  ? "نماذج من أعمالنا"
                  : "See examples of our work"}
              </a>
            </div>
          </div>
        </section>

        {c.guide && (
          <section className="py-16 bg-white">
            <div className="container max-w-3xl space-y-10">
              {c.guide.map(g => (
                <div key={g.title}>
                  <h2 className="text-2xl font-bold text-[#1E293B] mb-3">
                    {g.title}
                  </h2>
                  <p className="text-[#334155] leading-relaxed mb-3">
                    {g.text}
                  </p>
                  {g.points && (
                    <ul className="space-y-2">
                      {g.points.map(point => (
                        <li key={point} className="flex gap-3 text-[#334155]">
                          <CheckCircle2
                            className="w-5 h-5 text-[#2563EB] flex-shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="py-16 bg-white">
          <div className="container max-w-3xl">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-6 text-center">
              {lang === "ar" ? "الأسئلة الشائعة" : "Frequently asked questions"}
            </h2>
            <div className="space-y-5 mb-12">
              {c.faq.map(f => (
                <div
                  key={f.q}
                  className="p-5 bg-[#F8FAFC] rounded-xl border border-gray-100"
                >
                  <h3 className="font-bold text-[#1E293B] mb-2">{f.q}</h3>
                  <p className="text-[#64748B] leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
            <h2 className="text-xl font-bold text-[#1E293B] mb-4 text-center">
              {page.group === "dammam"
                ? lang === "ar"
                  ? "خدماتنا في الدمام"
                  : "More IT services in Dammam"
                : lang === "ar"
                  ? "مدن أخرى نخدمها"
                  : "Other cities we serve"}
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {LOCAL_PAGES.filter(
                p =>
                  p.slug !== slug &&
                  (p.group === page.group || p.slug === "it-company-dammam")
              ).map(p => (
                <a
                  key={p.slug}
                  href={localPath(p.slug, lang)}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-semibold text-[#2563EB] hover:border-[#2563EB] transition-colors"
                >
                  {p.content[lang].name}
                </a>
              ))}
            </div>
          </div>
        </section>

        {slug === "it-hardware-supplier-dammam" && (
          <section className="container py-12 max-w-4xl">
            <h2 className="text-2xl font-bold text-slate-800 mb-5">
              {lang === "ar" ? "تجهيز طلب توريد الشبكات والتخزين" : "Prepare a network and storage quotation"}
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              <a className="rounded-xl border border-slate-200 p-5 hover:border-blue-600" href={brandPagePath("cisco", lang) + "#plan"}>
                <strong className="block mb-2 text-blue-700">{lang === "ar" ? "توريد وتركيب سويتشات سيسكو" : "Cisco switch supply and installation"}</strong>
                {lang === "ar" ? "احسب المنافذ لكل موقع وحدّد عدد الكاميرات ونقاط الوصول التي تحتاج تغذية عبر الشبكة." : "Count ports per site and identify cameras and access points that need power over Ethernet."}
              </a>
              <a className="rounded-xl border border-slate-200 p-5 hover:border-blue-600" href={brandPagePath("qnap", lang) + "#plan"}>
                <strong className="block mb-2 text-blue-700">{lang === "ar" ? "حلول التخزين الشبكي QNAP للشركات" : "QNAP network storage for businesses"}</strong>
                {lang === "ar" ? "قدّر السعة المطلوبة من حجم الملفات الحالي ومعدل نموها ومدة الاحتفاظ بالنسخ." : "Estimate capacity from your current data volume, expected growth and backup retention period."}
              </a>
            </div>
          </section>
        )}
        {page.group === "dammam" && <ProjectsHighlight />}

        <QuickContact />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppWidget />
      <Chatbot />
    </div>
  );
}
