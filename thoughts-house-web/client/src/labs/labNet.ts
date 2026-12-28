import type { LabTool } from "./labTypes";

const whole = (n: number, min: number, max: number) =>
  Number.isInteger(n) && n >= min && n <= max;
const expanded = (n: number, pct: number) => Math.ceil((n * (100 + pct)) / 100);
const invalid = (ar: boolean, en = "Check the input limits.", arabic = "تحقق من حدود القيم المدخلة.") =>
  ({ metrics: [], note: "", error: ar ? arabic : en });

export const networkTools: LabTool[] = [
  {
    id: "cisco",
    service: "network-infrastructure",
    title: ["Cisco switch planner", "تخطيط سويتشات سيسكو"],
    intro: [
      "Count one port per wired connection, including devices powered by PoE.",
      "احسب منفذًا لكل اتصال سلكي، بما فيه الأجهزة التي تتغذى عبر الشبكة."
    ],
    fields: [
      { key: "ports", label: ["Wired connections", "إجمالي التوصيلات السلكية"], initial: 40, min: 1, max: 100000, step: 1 },
      { key: "powered", label: ["Of these, PoE devices", "منها أجهزة PoE"], initial: 12, min: 0, max: 100000, step: 1 },
      { key: "growth", label: ["Expected growth", "النمو المتوقع"], initial: 20, min: 0, max: 200, step: 1, unit: "%" },
      { key: "size", label: ["Ports per switch", "المنافذ لكل سويتش"], initial: 1, options: [["24 ports", "24 منفذًا"], ["48 ports", "48 منفذًا"]] },
      { key: "reserved", label: ["Ports used for uplinks per switch", "منافذ الربط المحجوزة لكل سويتش"], initial: 0, min: 0, max: 8, step: 1 }
    ],
    calc: ({ ports, powered, growth, size, reserved }, ar) => {
      if (!whole(ports, 1, 100000) || !whole(powered, 0, 100000) || !whole(growth, 0, 200) ||
          !whole(size, 0, 1) || !whole(reserved, 0, 8)) return invalid(ar);
      if (powered > ports) return invalid(ar, "PoE devices cannot exceed wired connections.", "عدد أجهزة PoE يتجاوز إجمالي التوصيلات السلكية.");
      const usable = (size === 0 ? 24 : 48) - reserved;
      const needed = expanded(ports, growth);
      const count = Math.ceil(needed / usable);
      return {
        metrics: [
          [ar ? "عدد السويتشات" : "Switches needed", String(count)],
          [ar ? "المنافذ بعد النمو" : "Ports after growth", String(needed)],
          [ar ? "منها منافذ PoE" : "Of which PoE", String(expanded(powered, growth))],
          [ar ? "المنافذ المتبقية" : "Unused ports", String(count * usable - needed)]
        ],
        note: ar
          ? "التقدير لمجموعة سويتشات واحدة وبنسبة نمو موحّدة. اختر صفرًا إذا كانت منافذ الربط مستقلة. راجع قدرة PoE لكل سويتش قبل الاختيار."
          : "Assumes one switch group and equal growth rates. Reserve zero ports for dedicated uplinks. Check the PoE budget on each switch separately."
      };
    }
  },
  {
    id: "poe",
    service: "network-infrastructure",
    title: ["PoE power budget", "حساب طاقة PoE"],
    intro: [
      "Check one switch. Use the maximum power allocated at the switch port for each device.",
      "تحقّق من سويتش واحد. استخدم أقصى طاقة مخصّصة لكل جهاز عند منفذ السويتش."
    ],
    fields: [
      { key: "cams", label: ["Cameras", "عدد الكاميرات"], initial: 8, min: 0, max: 1000, step: 1 },
      { key: "camW", label: ["Power per camera", "الطاقة لكل كاميرا"], initial: 15.4, min: 0, max: 90, step: 0.1, unit: "W" },
      { key: "aps", label: ["Access points", "عدد نقاط الوصول"], initial: 4, min: 0, max: 1000, step: 1 },
      { key: "apW", label: ["Power per access point", "الطاقة لكل نقطة وصول"], initial: 30, min: 0, max: 90, step: 0.1, unit: "W" },
      { key: "margin", label: ["Extra power allowance", "هامش طاقة إضافي"], initial: 20, min: 0, max: 100, step: 1, unit: "%" },
      { key: "budget", label: ["Switch PoE budget", "قدرة PoE المتاحة بالسويتش"], initial: 370, min: 1, max: 100000, step: 1, unit: "W" }
    ],
    calc: ({ cams, camW, aps, apW, margin, budget }, ar) => {
      const watts = (v: number) => v >= 0 && v <= 90 && Math.abs(v * 10 - Math.round(v * 10)) < 1e-7;
      if (!whole(cams, 0, 1000) || !whole(aps, 0, 1000) || !watts(camW) || !watts(apW) ||
          !whole(margin, 0, 100) || !whole(budget, 1, 100000)) return invalid(ar);
      if (!cams && !aps) return invalid(ar, "Add at least one device.", "أضف جهازًا واحدًا على الأقل.");
      if ((cams && !camW) || (aps && !apW)) return invalid(ar, "Enter the power for each device in use.", "أدخل طاقة كل جهاز مستخدم.");
      const tenths = cams * Math.round(camW * 10) + aps * Math.round(apW * 10);
      const required = Math.ceil((tenths * (100 + margin)) / 1000);
      const diff = budget - required;
      return {
        metrics: [
          [ar ? "القدرة مع الهامش" : "Budget with margin", required + " W"],
          [ar ? "الحمل الأساسي" : "Base load", tenths / 10 + " W"],
          [ar ? "منافذ PoE المطلوبة" : "PoE ports needed", String(cams + aps)],
          [diff < 0 ? (ar ? "عجز الطاقة" : "Shortfall") : (ar ? "القدرة المتبقية" : "Power left"), Math.abs(diff) + " W"]
        ],
        note: ar
          ? "نقرّب الاحتياج لأعلى واط كامل. تحقّق من عدد المنافذ ومعيار PoE لكل منفذ. استخدم قدرة PoE المتاحة بعد خصم استهلاك بقية الأجهزة."
          : "Rounded up to whole watts. Verify port count and the PoE standard per port. Deduct any other devices from the available PoE budget first."
      };
    }
  },
  {
    id: "firewall",
    service: "firewall-installation",
    title: ["Firewall requirements", "متطلبات جدار الحماية"],
    intro: [
      "Estimate inspection capacity from peak traffic across both directions for one network.",
      "قدّر قدرة الفحص لشبكة واحدة من مجموع حركة البيانات في الاتجاهين وقت الذروة."
    ],
    fields: [
      { key: "peak", label: ["Peak traffic", "حركة البيانات وقت الذروة"], initial: 500, min: 1, max: 1000000, step: 1, unit: "Mbps" },
      { key: "growth", label: ["Expected growth", "النمو المتوقع"], initial: 25, min: 0, max: 200, step: 1, unit: "%" },
      { key: "tls", label: ["Share requiring TLS inspection", "نسبة الحركة التي تتطلب فحص TLS"], initial: 60, min: 0, max: 100, step: 1, unit: "%" },
      { key: "vpn", label: ["Concurrent VPN users", "مستخدمو VPN المتزامنون"], initial: 20, min: 0, max: 100000, step: 1 },
      { key: "ha", label: ["Availability", "التوافر"], initial: 0, options: [["Single appliance", "جهاز واحد"], ["Active and standby", "جهاز رئيسي وآخر احتياطي"]] }
    ],
    calc: ({ peak, growth, tls, vpn, ha }, ar) => {
      if (!whole(peak, 1, 1000000) || !whole(growth, 0, 200) || !whole(tls, 0, 100) ||
          !whole(vpn, 0, 100000) || !whole(ha, 0, 1)) return invalid(ar);
      return {
        metrics: [
          [ar ? "الفحص لكل جهاز" : "Inspection per appliance", expanded(peak, growth) + " Mbps"],
          [ar ? "منها فحص TLS" : "Of which TLS", Math.ceil(peak * (100 + growth) * tls / 10000) + " Mbps"],
          [ar ? "مستخدمو VPN بعد النمو" : "Future VPN users", String(expanded(vpn, growth))],
          [ar ? "عدد الأجهزة" : "Appliances", String(ha + 1)]
        ],
        note: ar
          ? "نطبّق النمو على الحركة والمستخدمين. كل جهاز يتحمّل الحمل كاملًا. تحقّق من الأداء مع تشغيل خدمات الحماية معًا ومن حدود الجلسات والتراخيص قبل اختيار الطراز."
          : "Growth applies to traffic and users. Each appliance must handle the full load. Check performance with all required protections enabled together, session limits and licences before choosing a model."
      };
    }
  }
];

