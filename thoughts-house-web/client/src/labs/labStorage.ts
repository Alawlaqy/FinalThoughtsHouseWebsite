import type { LabTool } from "./labTypes";

// Decimal units throughout. Round up only when displaying a capacity to provision.
function volume(tb: number, provision = false) {
  const value = tb < 1 ? tb * 1000 : tb;
  const n = provision ? Math.ceil(value * 100 - 1e-7) / 100 : value;
  return n.toLocaleString("en-US", { maximumFractionDigits: 2 }) + (tb < 1 ? " GB" : " TB");
}

function invalid(ar: boolean, en = "Check the values and their allowed ranges.", arabic = "راجع القيم المدخلة والحدود المسموحة.") {
  return { metrics: [] as [string, string][], note: "", error: ar ? arabic : en };
}

function valid(n: number, min: number, max: number, whole = false) {
  return Number.isFinite(n) && n >= min && n <= max && (!whole || Number.isInteger(n));
}

export const storageTools: LabTool[] = [
  {
    id: "storage",
    title: ["NAS capacity planner", "حاسبة سعة التخزين NAS"],
    intro: [
      "Estimate usable space for your files after annual growth, with room left for daily work.",
      "احسب السعة المطلوبة لملفاتك بعد نموّها سنويًا، مع ترك مساحة فارغة للعمل اليومي.",
    ],
    service: "nas-storage",
    fields: [
      { key: "data", label: ["Current file size", "حجم الملفات الحالي"], initial: 10, min: 0.01, max: 100000, step: 0.01, unit: "TB" },
      { key: "growth", label: ["Annual growth", "النمو السنوي"], initial: 20, min: 0, max: 100, step: 1, unit: "%" },
      { key: "years", label: ["Years to plan for", "عدد سنوات التخطيط"], initial: 3, min: 1, max: 15, step: 1 },
      { key: "free", label: ["Space to keep free", "المساحة المراد إبقاؤها فارغة"], initial: 20, min: 0, max: 80, step: 1, unit: "%" },
    ],
    calc({ data, growth, years, free }, ar) {
      if (!valid(data, 0.01, 100000) || !valid(growth, 0, 100) || !valid(years, 1, 15, true) || !valid(free, 0, 80)) return invalid(ar);
      const files = data * (1 + growth / 100) ** years;
      const capacity = files / (1 - free / 100);
      return {
        metrics: [
          [ar ? "السعة المطلوبة بعد حماية الأقراص" : "Usable capacity needed", volume(capacity, true)],
          [ar ? "حجم الملفات المتوقع" : "Projected files", volume(files)],
          [ar ? "المساحة الفارغة" : "Free space", volume(capacity - files)],
        ],
        note: ar
          ? "نفترض نموًا مركبًا سنويًا. قارن النتيجة بالسعة المتاحة في حاسبة RAID. احسب مساحة اللقطات والنسخ الاحتياطية المستقلة بشكل منفصل."
          : "Growth compounds annually. Compare the target with usable space in the RAID calculator. Allow separately for snapshots and independent backups.",
      };
    },
  },
  {
    id: "raid",
    title: ["RAID calculator", "حاسبة الأقراص RAID"],
    intro: [
      "Compare drive layouts to see how much space remains for files and how many drive failures the array can tolerate.",
      "قارن طرق توزيع البيانات على الأقراص لتعرف السعة المتاحة للملفات وعدد الأعطال التي تتحملها المصفوفة.",
    ],
    service: "nas-storage",
    fields: [
      { key: "level", label: ["RAID layout", "نوع المصفوفة"], initial: 2, options: [
        ["RAID 1", "RAID 1"], ["RAID 5", "RAID 5"], ["RAID 6", "RAID 6"], ["RAID 10", "RAID 10"],
      ] },
      { key: "drives", label: ["Total drives including spares", "إجمالي الأقراص مع الاحتياطي"], initial: 6, min: 2, max: 128, step: 1 },
      { key: "size", label: ["Capacity per drive", "سعة القرص الواحد"], initial: 8, min: 0.01, max: 100, step: 0.01, unit: "TB" },
      { key: "spares", label: ["Hot spares", "أقراص احتياطية جاهزة"], initial: 0, min: 0, max: 126, step: 1 },
    ],
    calc({ level, drives, size, spares }, ar) {
      if (!valid(level, 0, 3, true) || !valid(drives, 2, 128, true) || !valid(size, 0.01, 100) || !valid(spares, 0, 126, true)) return invalid(ar);
      const active = drives - spares;
      if (level === 0 && active !== 2) return invalid(ar, "This RAID 1 mirror needs exactly two active drives, excluding spares.", "تحتاج هذه المرآة من نوع RAID 1 إلى قرصين نشطين بالضبط بعد استبعاد الاحتياطي.");
      if (level === 1 && active < 3) return invalid(ar, "RAID 5 needs at least three active drives, excluding spares.", "يتطلب RAID 5 ثلاثة أقراص نشطة على الأقل بعد استبعاد الاحتياطي.");
      if (level === 2 && active < 4) return invalid(ar, "RAID 6 needs at least four active drives, excluding spares.", "يتطلب RAID 6 أربعة أقراص نشطة على الأقل بعد استبعاد الاحتياطي.");
      if (level === 3 && (active < 4 || active % 2)) return invalid(ar, "RAID 10 needs an even number of active drives, at least four, excluding spares.", "يتطلب RAID 10 عددًا زوجيًا من الأقراص النشطة لا يقل عن أربعة بعد استبعاد الاحتياطي.");
      const usable = (level === 0 || level === 3 ? active / 2 : active - level) * size;
      const tolerance = level === 3 ? (ar ? "قرص واحد من كل زوج" : "One per mirror pair")
        : level === 2 ? (ar ? "أي قرصين" : "Any two drives") : (ar ? "أي قرص واحد" : "Any one drive");
      return {
        metrics: [
          [ar ? "السعة المتاحة قبل التهيئة" : "Usable before formatting", volume(usable)],
          [ar ? "إجمالي السعة المركّبة" : "Installed capacity", volume(size * drives)],
          [ar ? "تحمّل أعطال الأقراص" : "Drive fault tolerance", tolerance],
        ],
        note: ar
          ? "نفترض مصفوفة واحدة بأقراص متساوية. تقل السعة بعد التهيئة. لا تزيد الأقراص الاحتياطية تحمّل الأعطال المتزامنة، وتظل بحاجة إلى نسخة احتياطية مستقلة."
          : "Assumes one array with equal drives. Formatting reduces usable space. Hot spares do not increase simultaneous fault tolerance. Keep a separate backup.",
      };
    },
  },
  {
    id: "cctv",
    title: ["CCTV recording storage", "حاسبة تخزين الكاميرات"],
    intro: [
      "Use the recorder’s average bitrate per camera to estimate storage for the retention period.",
      "أدخل متوسط معدل البث لكل كاميرا من جهاز التسجيل لحساب المساحة المطلوبة طوال مدة الاحتفاظ.",
    ],
    service: "cctv-installation",
    fields: [
      { key: "cameras", label: ["Camera count", "عدد الكاميرات"], initial: 16, min: 1, max: 10000, step: 1 },
      { key: "rate", label: ["Average bitrate per camera", "متوسط معدل البث لكل كاميرا"], initial: 4, min: 0.1, max: 200, step: 0.1, unit: "Mbps" },
      { key: "hours", label: ["Recording hours per day", "ساعات التسجيل يوميًا"], initial: 24, min: 0.5, max: 24, step: 0.5 },
      { key: "days", label: ["Days to retain", "أيام الاحتفاظ بالتسجيلات"], initial: 30, min: 1, max: 3650, step: 1 },
      { key: "margin", label: ["Extra capacity for variation", "هامش إضافي لتغيّر معدل البث"], initial: 15, min: 0, max: 100, step: 1, unit: "%" },
    ],
    calc({ cameras, rate, hours, days, margin }, ar) {
      if (!valid(cameras, 1, 10000, true) || !valid(rate, 0.1, 200) || !valid(hours, 0.5, 24) || !valid(days, 1, 3650, true) || !valid(margin, 0, 100)) return invalid(ar);
      const dailyTB = cameras * rate * hours * 3600 / 8_000_000;
      const total = dailyTB * days;
      return {
        metrics: [
          [ar ? "السعة المطلوبة مع الهامش" : "Capacity with margin", volume(total * (1 + margin / 100), true)],
          [ar ? "حجم التسجيل اليومي" : "Daily recordings", volume(dailyTB)],
          [ar ? "قبل إضافة الهامش" : "Before margin", volume(total)],
        ],
        note: ar
          ? "للتسجيل بالحركة، استخدم متوسط ساعات التسجيل الفعلية. تشمل الحسابات الصوت إذا كان ضمن معدل البث المدخل. خصّص مساحة إضافية للنظام وحماية الأقراص."
          : "For motion recording, use actual average recording hours. Include audio in the bitrate if recorded. Allow separately for system files and RAID overhead.",
      };
    },
  },
];

