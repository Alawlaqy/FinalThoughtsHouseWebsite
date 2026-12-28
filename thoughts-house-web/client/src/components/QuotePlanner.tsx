import { useSolution, ScopeLinks, ScopeFields } from "./SolutionScope";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Calculator, FileText } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { trackEvent } from "@/lib/leads";
import { articlePath } from "@/seo";
import { PROJECTS } from "@/content/projects";

const kinds = {
  cisco: "cisco",
  cybersecurity: "security",
  "cybersecurity-dammam": "security",
  "nas-storage": "nas",
  qnap: "nas",
  "it-support-amc": "amc",
  "firewall-installation": "firewall",
  sophos: "sophos",
  fortinet: "fortinet",
} as const;
export function QuotePlanner({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const ar = lang === "ar";
  const tr = (en: string, arabic: string) => (ar ? arabic : en);
  const Arrow = ar ? ArrowLeft : ArrowRight;
  const kind = kinds[slug as keyof typeof kinds];
  const [values, setValues] = useState<string[]>(["", "", ""]);
  const [product, setProduct] = useState("");
  const [growth, setGrowth] = useState(20);
  const [priority, setPriority] = useState(0);
  const [reserve, setReserve] = useState(20);
  const [inspection, setInspection] = useState(false);
  const [failover, setFailover] = useState(false);
  const [city, setCity] = useState("");
  const scope = useSolution(slug);
  const started = useRef(false);
  const planner = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = planner.current;
    if (!section || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      section.toggleAttribute("data-in-view", entry.isIntersecting);
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, [kind]);
  if (!kind) return null;
  const nas = kind === "nas",
    amc = kind === "amc",
    fw = kind === "firewall";
  const vendor = kind === "sophos" ? "Sophos" : "FortiGate";
  const title = scope?.labels
    ? scope.title
    : nas
      ? tr(
          "How much NAS storage will you need?",
          "كم سعة تخزين NAS تحتاج منشأتك؟"
        )
      : amc
        ? tr(
            "Plan your annual IT maintenance contract",
            "حدّد نطاق عقد الصيانة السنوي"
          )
        : fw
          ? tr("Plan a firewall installation", "جهّز طلب تركيب جدار حماية")
          : tr(
              "Request a " + vendor + " license renewal",
              "اطلب تجديد ترخيص " + vendor
            );
  const labels =
    scope?.labels ??
    (nas
      ? [
          tr("Current data (TB)", "البيانات الحالية (تيرابايت)"),
          tr("Annual growth (%)", "النمو السنوي (%)"),
          tr("Years (1–15)", "عدد السنوات (1–15)"),
        ]
      : amc
        ? [
            tr("Sites", "المواقع"),
            tr("Computers", "أجهزة الكمبيوتر"),
            tr("Servers", "الخوادم"),
          ]
        : fw
          ? [
              tr("Sites", "المواقع"),
              tr("Users", "المستخدمون"),
              tr("Internet speed (Mbps)", "سرعة الإنترنت (ميجابت/ث)"),
            ]
          : [
              tr("Devices or users", "الأجهزة أو المستخدمون"),
              tr("Term (months)", "مدة التجديد (شهر)"),
            ]);
  const [a, b, c] = values.map(Number);
  const capacity = Math.ceil(a * Math.pow(1 + b / 100, c) * 100 - 1e-9) / 100;
  const localNAS = slug === "nas-storage";
  const target = Math.ceil(capacity * 10000 / (100 - reserve) - 1e-8) / 100;
  const cisco = kind === "cisco";
  const security = kind === "security";
  const switching = cisco && scope?.choice === 0;
  const choice = scope?.choice ?? 0;
  const options = security ? [
    [tr("Endpoint detection (EDR)", "الكشف والاستجابة EDR"), tr("Cross-system detection (XDR)", "ربط تنبيهات الأنظمة XDR"), tr("Managed response (MDR)", "استجابة مُدارة MDR")],
    ["Microsoft 365", "Google Workspace", tr("Other platform", "منصة أخرى")],
    [tr("Recovery readiness", "جاهزية الاستعادة"), tr("Network security", "أمن الشبكة"), tr("Access review", "مراجعة الصلاحيات")]
  ][choice] : cisco && !switching ? [
    tr("New deployment", "تأسيس جديد"), tr("Expansion", "توسعة"), tr("Replacement", "استبدال")
  ] : [];
  const extra = Math.ceil(b * growth / 100);
  const ports = b + extra;
  const plan = switching
    ? tr(
        `${ports} access ports including ${extra} spare (+${growth}%). Check PoE wattage, uplinks and cabinet layout separately.`,
        `${ports} منفذ وصول، منها ${extra} للتوسّع (+${growth}%). راجع قدرة PoE ووصلات الربط وتوزيع الخزائن بشكل مستقل.`
      )
    : cisco || security ? [
        options[priority],
        ...(security ? [
          [tr("Separate server and workstation licences.", "افصل تراخيص الخوادم عن أجهزة الموظفين."), tr("Identify email and firewall integrations.", "حدّد تكامل البريد وجدار الحماية."), tr("Specify monitoring hours and escalation contacts.", "حدّد ساعات المراقبة ومسؤولي التصعيد.")][priority],
          tr("Check shared mailbox coverage and phishing protection.", "راجع تغطية الصناديق المشتركة والحماية من التصيّد."),
          [tr("Include a restore test.", "أدرج اختبار استعادة."), tr("Include a firewall policy review.", "أدرج مراجعة سياسات جدار الحماية."), tr("Review administrator roles.", "راجع صلاحيات المسؤولين.")][priority]
        ].slice(choice, choice+1) : [choice === 1
          ? tr("Confirm coverage with a floor plan and site survey.", "تحقق من التغطية بمخطط الأدوار والمعاينة الميدانية.")
          : tr("Check failover and encrypted link capacity.", "راجع الاتصال الاحتياطي وسعة الربط المشفّر.")])
      ].join(" · ")
    : localNAS
    ? tr(`Plan for ${target} TB usable with ${reserve}% free, before snapshots and separate backups.`,
         `السعة القابلة للاستخدام ${target} تيرابايت لإبقاء ${reserve}% فارغة، قبل اللقطات والنسخ المستقلة.`)
    : fw ? [
        tr(`Check protection throughput at ${c} Mbps on the busiest link.`,
           `نراجع أداء الحماية عند سرعة ${c} ميجابت/ث على الخط الأكثر استخدامًا.`),
        inspection && tr("Include encrypted traffic inspection in sizing.", "يشمل التقدير فحص حركة البيانات المشفّرة."),
        failover && tr("Quote a standby firewall separately.", "أضف تكلفة جهاز احتياطي في بند مستقل."),
        a > 1 && tr("Review VPN capacity per branch.", "راجع سعة اتصال VPN لكل فرع.")
      ].filter(Boolean).join(" ") : "";
  const allowZero = scope?.choice === 0 && !!scope.labels;
  const over =
    values[1] !== "" && kind === "cisco" && scope?.choice === 0 && c > b;
  const result = allowZero
    ? kind === "cisco"
      ? tr(
          c + " PoE ports and " + (b - c) + " other ports",
          c + " منافذ PoE و" + (b - c) + " منافذ أخرى"
        )
      : tr(b + c + " devices in scope", "إجمالي الأجهزة المشمولة " + (b + c))
    : scope?.labels
      ? labels.map((label, i) => label + " " + values[i]).join(" · ")
      : nas
        ? tr(
            capacity + " TB of data after " + c + " years",
            "حجم البيانات المتوقع بنهاية المدة " + capacity + " تيرابايت"
          )
        : amc
          ? tr(
              b + c + " computers and servers across " + a + " sites",
              "إجمالي أجهزة الكمبيوتر والخوادم " +
                (b + c) +
                " · عدد المواقع " +
                a
            )
          : fw
            ? tr(
                a + " sites · " + b + " users · " + c + " Mbps",
                "المواقع " +
                  a +
                  " · المستخدمون " +
                  b +
                  " · السرعة " +
                  c +
                  " ميجابت/ث"
              )
            : "";
  const ready =
    labels.every(
      (_, i) =>
        values[i] !== "" &&
        Number.isFinite(+values[i]) &&
        +values[i] >= 0 &&
        +values[i] <= 1000000 &&
        ((nas && i < 2) || Number.isInteger(+values[i]))
    ) &&
    a > 0 &&
    !over &&
    (nas || (amc ? b + c > 0 : b > 0 && (allowZero || c > 0)));
  const note = scope?.labels
    ? tr(
        "Choose a priority, then review your brief before sending. Use counts only. Keep passwords, IP addresses and customer data out of the form.",
        "اختر الأولوية وراجع ملخص الطلب قبل إرساله. اكتفِ بالأعداد ولا تُدخل كلمات مرور أو عناوين شبكات أو بيانات عملاء."
      )
    : nas
      ? tr(
          "Compound growth estimate. Allow extra space for snapshots, disk redundancy and backups.",
          "نقدّر حجم البيانات بالنمو المركّب. أضف مساحة للقطات والتكرار والنسخ الاحتياطية."
        )
      : amc
        ? tr(
            "Add cities, visit frequency and required response times in the message for a tailored quote.",
            "أضف في الرسالة المدن وعدد الزيارات وزمن الاستجابة المطلوب لتسعير العقد."
          )
        : fw
          ? tr(
              "Include your current model and preferred installation window in the message. An engineer will review sizing.",
              "أضف الطراز الحالي وموعد التركيب المناسب في الرسالة ليُراجع المهندس متطلباتك."
            )
          : tr(
              "Use the model or product name only. Never include license keys or passwords.",
              "اكتب اسم المنتج أو الطراز فقط. لا ترسل مفاتيح التراخيص أو كلمات المرور."
            );
  const study = PROJECTS.find(p => p.brand === (nas ? "qnap" : slug));
  return (
    <section
      id="plan"
      ref={planner}
      className="scroll-mt-20 bg-slate-50 border-b border-slate-200 pt-12 pb-24 md:pb-12"
    >
      <div className="container grid lg:grid-cols-[2fr_3fr] gap-8 items-center">
        <div>
          <div className="flex items-center gap-2 text-blue-700 text-sm font-bold mb-3">
            {scope ? (
              <scope.Icon size={20} aria-hidden />
            ) : nas ? (
              <Calculator size={19} />
            ) : (
              <FileText size={19} />
            )}
            {tr("Quote planner", "تجهيز عرض السعر")}
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 leading-snug">
            {title}
          </h2>
          <p className="mt-3 text-slate-600 leading-7">{note}</p>
          {study?.study && (
            <a
              className="inline-block mt-4 font-semibold text-blue-700 hover:underline"
              href={articlePath(study.study, lang)}
            >
              {tr("Project", "من مشاريعنا")} · {study.content[lang].title}
            </a>
          )}
          {scope && <ScopeLinks scope={scope} />}
        </div>
        <form
          className="bg-white rounded-2xl border border-slate-200 p-5 md:p-7 shadow-sm"
          onChange={() => {
            if (!started.current) {
              started.current = true;
              trackEvent("quote_started", { topic: slug, mode: "detailed", origin: "planner", language: lang });
            }
          }}
          onSubmit={e => {
            e.preventDefault();
            if (over) return;
            const message = [
              title,
              slug === "qnap" ? "QNAP" : "",
              scope?.detail,
              product.trim(),
              ...labels.map((label, i) => label + " = " + values[i]),
              nas || allowZero ? result : "",
              plan,
              city && tr("Location · ", "الموقع · ") + city,
            ]
              .filter(Boolean)
              .join("\n");
            const service =
              kind === "security"
                ? "cybersecurity"
                : kind === "cisco"
                  ? "network-infrastructure"
                  : nas
                    ? "nas-storage"
                    : amc
                      ? "it-support-amc"
                      : kind === "sophos"
                        ? "cybersecurity"
                        : "firewall-installation";
            window.dispatchEvent(
              new CustomEvent("quote-ready", { detail: { message, service, topic: slug, origin: "planner", mode: "detailed" } })
            );
            trackEvent("quote_prepared", { tool: kind, topic: slug, mode: "detailed", origin: "planner", language: lang });
          }}
        >
          {scope && (
            <ScopeFields scope={scope} reset={() => { setValues(["", "", ""]); setPriority(0); }} />
          )}
          <div className="grid sm:grid-cols-3 gap-4">
            {labels.length === 2 && (
              <label className="text-sm font-semibold text-slate-800">
                {tr("Product or model", "المنتج أو الطراز")}
                <input
                  required
                  pattern=".*\S.*"
                  maxLength={60}
                  className="mt-2 block w-full rounded-lg border border-slate-300 p-3"
                  value={product}
                  onChange={e => setProduct(e.target.value)}
                />
              </label>
            )}
            {labels.map((label, i) => (
              <label
                key={label}
                className="flex flex-col justify-between text-sm font-semibold text-slate-800"
              >
                {label}
                <input
                  className="mt-2 block w-full rounded-lg border border-slate-300 p-3 text-base"
                  type="number"
                  required
                  min={
                    allowZero && i === 2
                      ? 0
                      : amc && i === 2 && b === 0
                        ? 1
                        : nas && i === 0
                          ? 0.01
                          : (amc && i > 0) || (nas && i === 1)
                            ? 0
                            : 1
                  }
                  max={
                    kind === "cisco" && scope?.choice === 0 && i === 2 && b > 0
                      ? b
                      : nas && i === 2
                        ? 15
                        : nas && i === 1
                          ? 100
                          : 1000000
                  }
                  step={nas && i < 2 ? 0.01 : 1}
                  placeholder={
                    (scope?.labels
                      ? ["1", "25", "5"]
                      : nas
                        ? ["10", "20", "3"]
                        : amc
                          ? ["2", "50", "3"]
                          : fw
                            ? ["2", "50", "500"]
                            : ["25", "12"])[i]
                  }
                  value={values[i]}
                  onChange={e => {
                    const next = [...values];
                    next[i] = e.target.value;
                    setValues(next);
                  }}
                />
              </label>
            ))}
          </div>
          {(localNAS || fw || cisco || security) && (
            <div className="mt-5 border-t border-slate-200 pt-4 grid sm:grid-cols-2 gap-4 text-sm text-slate-800">
              <label className="font-semibold">
                {tr("Service area", "منطقة الخدمة")}
                <select className="mt-2 block w-full rounded-lg bg-white border border-slate-300 p-3 text-base" value={city} onChange={e => setCity(e.target.value)}>
                  <option value="">{tr("Optional", "اختياري")}</option>
                  {["Dammam", "Al Khobar", "Dhahran", "Jubail", "Other"].map((name,i) =>
                    <option value={ar && (security || cisco) ? ["الدمام","الخبر","الظهران","الجبيل","أخرى"][i] : name} key={name}>{tr(name, ["الدمام","الخبر","الظهران","الجبيل","أخرى"][i])}</option>)}
                </select>
              </label>
              {switching ? <label className="font-semibold">
                {tr("Extra ports for growth", "منافذ إضافية للتوسّع")}
                <select className="mt-2 block w-full rounded-lg bg-white border border-slate-300 p-3 text-base" value={growth} onChange={e => setGrowth(Number(e.target.value))}>
                  {[0,10,20,30].map(n => <option key={n} value={n}>{n}%</option>)}
                </select>
              </label> : (security || cisco) ? <label className="font-semibold min-w-0">
                {security ? [tr("Coverage", "نوع الحماية"), tr("Mail platform", "منصة البريد"), tr("Review priority", "أولوية المراجعة")][choice] : tr("Project type", "نوع المشروع")}
                <select className="mt-2 block w-full rounded-lg bg-white border border-slate-300 p-3 text-base" value={priority} onChange={e => setPriority(Number(e.target.value))}>
                  {options.map((name,i) => <option key={i} value={i}>{name}</option>)}
                </select>
              </label> : localNAS ? <label className="font-semibold">
                {tr("Free space after growth", "المساحة الفارغة بعد النمو")}
                <select className="mt-2 block w-full rounded-lg bg-white border border-slate-300 p-3 text-base" value={reserve} onChange={e => setReserve(Number(e.target.value))}>
                  {[10,20,30].map(n => <option key={n} value={n}>{n}%</option>)}
                </select>
              </label> : <fieldset className="space-y-2">
                <legend className="font-semibold">{tr("Optional requirements", "متطلبات إضافية")}</legend>
                <label className="flex gap-2 items-center"><input className="size-4 accent-blue-600" type="checkbox" checked={inspection} onChange={e=>setInspection(e.target.checked)} />{tr("TLS inspection", "فحص الاتصال المشفّر")}</label>
                <label className="flex gap-2 items-center"><input className="size-4 accent-blue-600" type="checkbox" checked={failover} onChange={e=>setFailover(e.target.checked)} />{tr("Standby firewall", "جهاز احتياطي")}</label>
              </fieldset>}
            </div>
          )}
          {result && (
            <output
              className="block mt-5 text-blue-800 font-bold"
              aria-live="polite"
            >
              {over
                ? tr(
                    "PoE ports cannot exceed total ports.",
                    "عدد منافذ PoE يتجاوز إجمالي المنافذ."
                  )
                : ready &&
                    (!nas || (c <= 15 && b <= 100 && b >= 0 && a > 0 && c > 0))
                  ? <>{result}{plan && <span className="block mt-2 rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-900">{plan}</span>}</>
                  : tr(
                      "Complete the fields for a summary",
                      "أكمل الحقول لعرض الملخص"
                    )}
            </output>
          )}
          <button className="mt-5 inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl px-5 py-3">
            {tr("Review in contact form", "راجع الطلب في نموذج التواصل")}
            <Arrow size={17} />
          </button>
        </form>
      </div>
    </section>
  );
}
