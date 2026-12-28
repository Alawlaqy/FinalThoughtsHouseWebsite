import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, MessageCircle, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { trackEvent, whatsappUrl } from "@/lib/leads";

const topics = {
  "nas-storage": {
    service: "nas-storage",
    name: ["Business storage", "تخزين بيانات الشركات"],
    needs: [
      ["Shared files and permissions", "مشاركة الملفات وإدارة الصلاحيات"],
      ["Backup and recovery", "النسخ الاحتياطي والاستعادة"],
      ["Expand or replace an existing NAS", "توسعة جهاز NAS أو استبداله"],
    ],
  },
  "firewall-installation": {
    service: "firewall-installation",
    name: ["FortiGate or Sophos firewall", "جدار حماية FortiGate أو Sophos"],
    needs: [
      ["Compare both options", "مقارنة الخيارين لمنشأتي"],
      ["New firewall and installation", "توريد وتركيب جهاز جديد"],
      ["Replace an existing firewall", "استبدال الجهاز ونقل السياسات"],
      ["Renew a subscription", "تجديد الاشتراك"],
    ],
  },
  cisco: {
    service: "network-infrastructure",
    name: ["Cisco networks", "شبكات سيسكو"],
    needs: [
      ["Catalyst switches", "سويتشات Catalyst"],
      ["Meraki Wi-Fi", "شبكة واي فاي Meraki"],
      ["Connect branches", "ربط الفروع"],
    ],
  },
  cybersecurity: {
    service: "cybersecurity",
    name: ["Business cybersecurity", "الأمن السيبراني للشركات"],
    needs: [
      ["Endpoint protection", "حماية أجهزة الموظفين"],
      ["Business email security", "حماية البريد الإلكتروني"],
      ["Review existing controls", "مراجعة إجراءات الحماية الحالية"],
    ],
  },
} as const;

type Topic = keyof typeof topics;
export function QuickQuote({ topic, origin = "hero" }: { topic: Topic; origin?: "hero" | "guide" }) {
  const { lang } = useLanguage();
  const ar = lang === "ar";
  const item = topics[topic];
  const index = ar ? 1 : 0;
  const [need, setNeed] = useState(0);
  const [city, setCity] = useState(0);
  const [time, setTime] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const Arrow = ar ? ArrowLeft : ArrowRight;
  const needs = [ar ? "أحتاج توصية من الفريق" : "Help me choose", ...item.needs.map(n => n[index])];
  const cities = ar ? ["أحدّدها لاحقًا", "الدمام", "الخبر", "الظهران", "الجبيل", "الرياض", "جدة", "مدينة أخرى"]
    : ["Decide later", "Dammam", "Al Khobar", "Dhahran", "Jubail", "Riyadh", "Jeddah", "Other city"];
  const times = ar ? ["لم يتحدّد بعد", "خلال أسبوعين", "خلال شهر", "خلال ثلاثة أشهر", "لإعداد الميزانية"]
    : ["Not decided", "Within two weeks", "Within a month", "Within three months", "Budget planning"];
  const message = [
    (ar ? "أرغب في عرض سعر لخدمة " : "Please quote for ") + item.name[index],
    needs[need],
    city ? (ar ? "المدينة · " : "City · ") + cities[city] : "",
    time ? (ar ? "الموعد · " : "Timing · ") + times[time] : "",
  ].filter(Boolean).join("\n");
  const event = { topic, origin, language: lang, mode: "quick" };
  // A tap before hydration leaves a fragment. Resume it when React is ready.
  useEffect(() => {
    if (window.location.hash !== "#quick-quote") return;
    window.history.replaceState(window.history.state, "", location.pathname + location.search);
    setOpen(true);
    trackEvent("quote_started", { topic, origin, language: lang, mode: "quick" });
  }, [topic, origin, lang]);
  const field = (label: string, options: string[], value: number, change: (n: number) => void) => (
    <label className="block text-sm font-bold text-slate-800">
      {label}
      <select value={value} onChange={e => change(Number(e.target.value))}
        className="block w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-3 mt-1.5 font-normal text-base focus:outline-blue-600">
        {options.map((option, i) => <option key={option} value={i}>{option}</option>)}
      </select>
    </label>
  );
  return <>
    <a href="#quick-quote" data-quick-quote={topic} aria-haspopup="dialog"
      className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-300 bg-white/85 px-5 py-3 font-bold text-blue-800 hover:bg-blue-50 focus-visible:outline-blue-600"
      onClick={e => { e.preventDefault(); setOpen(true); trackEvent("quote_started", event); }}>
      {ar ? "اطلب عرض سعر مختصر" : "Get a quick quote"}
      <Arrow size={17} aria-hidden />
    </a>
    {open && createPortal(
      <dialog dir={ar ? "rtl" : "ltr"} aria-labelledby="quick-title" ref={node => {
        dialog.current = node;
        if (node && !node.open) node.showModal();
      }} onClose={() => setOpen(false)}
        className="m-auto w-[min(94vw,30rem)] max-h-[90dvh] overflow-y-auto overscroll-contain rounded-3xl bg-white text-slate-900 shadow-2xl backdrop:bg-slate-950/50 backdrop:backdrop-blur-sm">
        <div className="p-5 sm:p-7 bg-gradient-to-b from-sky-50 to-white">
          <div className="flex items-center justify-between gap-3 text-sm text-blue-700 font-bold">
            {ar ? "طلب عرض سعر" : "Request a quote"}
            <button type="button" className="p-2 rounded-full hover:bg-white" aria-label={ar ? "إغلاق" : "Close"} onClick={() => dialog.current?.close()}><X size={20}/></button>
          </div>
          <h2 className="text-xl font-bold mt-1" id="quick-title">{item.name[index]}</h2>
          <p className="mt-2 mb-5 text-sm leading-6 text-slate-600">{ar ? "اختر ما تعرفه الآن. يمكنك مراجعة الطلب وتعديله قبل الإرسال." : "Choose what you know. Review and edit your request before sending."}</p>
          <div className="space-y-4">
            {field(ar ? "ما احتياجك؟" : "What do you need?", needs, need, setNeed)}
            {field(ar ? "مدينة المشروع" : "Project city", cities, city, setCity)}
            {field(ar ? "متى تحتاج التنفيذ؟" : "When do you need it?", times, time, setTime)}
          </div>
          <div className="mt-6 grid gap-2">
            <button type="button" data-review-quote="" className="rounded-xl bg-blue-700 hover:bg-blue-800 text-white px-4 py-3 font-bold"
              onClick={() => {
                dialog.current?.close();
                window.dispatchEvent(new CustomEvent("quote-ready", { detail: { message, service: item.service, topic, origin, mode: "quick" } }));
                trackEvent("quote_prepared", event);
              }}>
              {ar ? "مراجعة الطلب وإضافة بيانات التواصل" : "Review and add contact details"}
            </button>
            <a href={whatsappUrl(lang, message)} target="_blank" rel="noopener noreferrer"
              onClick={() => trackEvent("quote_whatsapp_click", event)}
              className="inline-flex justify-center items-center gap-2 py-3 text-emerald-800 font-bold rounded-xl hover:bg-emerald-50">
              <MessageCircle size={18} aria-hidden />{ar ? "فتح الطلب في واتساب" : "Open request in WhatsApp"}
            </a>
          </div>
        </div>
      </dialog>, document.body)}
  </>;
}
