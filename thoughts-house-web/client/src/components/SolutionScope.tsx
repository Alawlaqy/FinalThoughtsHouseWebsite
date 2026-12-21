import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Network,
  ShieldCheck,
  HardDrive,
  BrickWall,
  Check,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  articlePath,
  brandPagePath,
  servicePath,
  projectsPath,
  testsPath,
} from "@/seo";

export function useSolution(slug: string) {
  const { lang } = useLanguage();
  const ar = lang === "ar";
  const t = (en: string, arabic: string) => (ar ? arabic : en);
  const [choice, setChoice] = useState(0);
  const [preference, setPreference] = useState("");
  const storage = slug === "nas-storage" || slug === "qnap";
  const firewall = slug === "firewall-installation";
  const cisco = slug === "cisco";
  const security = slug === "cybersecurity" || slug === "cybersecurity-dammam";
  if (!storage && !firewall && !cisco && !security) return null;
  const choices = storage
    ? [
        [
          t("Shared files", "ملفات مشتركة"),
          t(
            "Count active users and the largest files they edit together. Include the network connection to the storage system.",
            "حدّد عدد المستخدمين المتزامنين وأحجام الملفات التي يعدّلونها معًا وسرعة الاتصال بوحدة التخزين."
          ),
        ],
        [
          t("Backup archive", "أرشيف النسخ الاحتياطية"),
          t(
            "Use the size of the entire retained archive as your starting point. Include a separate copy and a restore test in the quote.",
            "ابدأ بحجم الأرشيف كاملًا خلال مدة الاحتفاظ. اطلب نسخة مستقلة واختبار استعادة ضمن العرض."
          ),
        ],
        [
          t("Expand an existing NAS", "توسعة جهاز NAS"),
          t(
            "Enter the total data in use today. Add the current model and free drive bays in the message so we can check expansion options.",
            "أدخل إجمالي البيانات المستخدمة اليوم. أضف الطراز وعدد الفتحات الشاغرة في الرسالة لمراجعة خيارات التوسعة."
          ),
        ],
      ]
    : firewall
      ? [
          [
            t("New installation", "تركيب جديد"),
            t(
              "Include the busiest site's connection speed. We will review capacity with security features enabled.",
              "أدخل سرعة اتصال الموقع الأكثر استخدامًا. نراجع الأداء المطلوب مع تشغيل خصائص الحماية."
            ),
          ],
          [
            t("Replace a firewall", "استبدال جهاز"),
            t(
              "Include your current model and a suitable time for the change. Ask for a migration plan and a way to restore service.",
              "أضف الطراز الحالي والوقت المناسب للتبديل. اطلب خطة انتقال وآلية للعودة إلى الوضع السابق عند الحاجة."
            ),
          ],
          [
            t("Connect branches", "ربط الفروع"),
            t(
              "Count the head office as a site. Add the number of remote workers and whether branches need a backup connection.",
              "احسب المقر ضمن المواقع، وأضف عدد العاملين عن بُعد وحاجة الفروع إلى اتصال احتياطي."
            ),
          ],
        ]
      : cisco
        ? [
            [
              "Cisco Catalyst",
              t(
                "For wired networks, include computers, printers and access points in the port count. Count devices powered through the network separately.",
                "للشبكات السلكية احسب منافذ الحواسيب والطابعات ونقاط الوصول، وحدد كم جهازًا منها يحتاج تغذية عبر الشبكة."
              ),
            ],
            [
              "Cisco Meraki",
              t(
                "For centrally managed Wi-Fi, estimate peak simultaneous users per site. Add floor plans later through an agreed channel for a coverage review.",
                "لشبكات واي فاي المُدارة مركزيًا قدّر عدد المتصلين وقت الذروة. يمكن مشاركة مخططات الأدوار لاحقًا عبر قناة متفق عليها لدراسة التغطية."
              ),
            ],
            [
              t("Branch routers", "موجّهات الفروع"),
              t(
                "Include the main office and the fastest internet circuit. Mention any sites that need a second provider.",
                "أدرج المقر الرئيسي وأعلى سرعة اتصال، وحدّد المواقع التي تحتاج مزوّد اتصال إضافيًا."
              ),
            ],
          ]
        : [
            [
              t("Endpoint protection", "حماية الأجهزة"),
              t(
                "Count workstations and servers separately to scope endpoint protection and detection (EDR).",
                "افصل عدد أجهزة المستخدمين عن الخوادم لتحديد نطاق الحماية والكشف والاستجابة على الأجهزة (EDR)."
              ),
            ],
            [
              t("Email protection", "حماية البريد"),
              t(
                "Include shared mailboxes in the total. Mention your email platform without sharing addresses or message content.",
                "احسب الصناديق المشتركة ضمن الإجمالي واذكر منصة البريد دون مشاركة عناوين أو محتوى الرسائل."
              ),
            ],
            [
              t("Security review", "تقييم أمني"),
              t(
                "Identify the business systems to review and the outcome you need, such as a prioritized improvement plan.",
                "حدّد أنظمة العمل المشمولة بالتقييم والنتيجة المطلوبة، مثل خطة تحسين مرتبة حسب الأولوية."
              ),
            ],
          ];
  const sites = t("Sites", "المواقع"),
    users = t("Users", "المستخدمون"),
    devices = t("Workstations", "أجهزة المستخدمين");
  const labels = cisco
    ? [
        [
          sites,
          t("Total ports", "إجمالي المنافذ"),
          t("PoE ports", "منافذ PoE"),
        ],
        [
          sites,
          t("Floors in total", "إجمالي الأدوار"),
          t("Peak users per site", "المتصلون في ذروة الموقع"),
        ],
        [sites, users, t("Fastest link (Mbps)", "أعلى سرعة (ميجابت/ث)")],
      ][choice]
    : security
      ? [
          [sites, devices, t("Servers", "الخوادم")],
          [sites, t("Mailboxes", "صناديق البريد"), t("Domains", "النطاقات")],
          [sites, users, t("Systems", "الأنظمة")],
        ][choice]
      : null;
  const vendors = firewall
    ? [
        "Fortinet FortiGate",
        "Sophos Firewall",
        "Cisco Secure Firewall",
        t("Other", "أخرى"),
      ]
    : storage && slug !== "qnap"
      ? ["QNAP", "Synology", "Dell"]
      : null;
  const links = storage
    ? [
        [
          t("NAS, SAN or cloud?", "تخزين NAS أم SAN أم سحابي؟"),
          articlePath("nas-vs-san-vs-cloud-storage", lang),
        ],
        [t("Cloud backup", "النسخ السحابي"), servicePath("cloud-backup", lang)],
      ]
    : firewall
      ? [
          [
            t("Fortinet vs Sophos", "مقارنة Fortinet وSophos"),
            articlePath("fortinet-vs-sophos-firewall", lang),
          ],
          [
            t("Renew FortiGate", "تجديد FortiGate"),
            brandPagePath("fortinet", lang) + "#plan",
          ],
          [
            t("Renew Sophos", "تجديد Sophos"),
            brandPagePath("sophos", lang) + "#plan",
          ],
        ]
      : cisco
        ? [
            [
              t("Cisco supply project", "مشروع توريد سيسكو"),
              projectsPath(lang),
            ],
            [
              t("Wi-Fi planning", "تخطيط الواي فاي"),
              articlePath("office-wifi-planning", lang),
            ],
            [
              t("Firewall installation", "تركيب جدار حماية"),
              servicePath("firewall-installation", lang),
            ],
          ]
        : [
            [
              t("Sophos EDR project", "مشروع Sophos EDR"),
              articlePath("sophos-edr-finance", lang),
            ],
            [
              t("Email security guide", "دليل حماية البريد"),
              articlePath("protect-business-email-phishing-bec", lang),
            ],
            [t("Self-assessments", "اختبارات ذاتية"), testsPath(lang)],
          ];
  return {
    example: storage
      ? t("With 10 TB today and 20% annual growth, files reach 17.28 TB in three years. Add room for snapshots and disk redundancy before choosing drives.",
          "إذا كان حجم ملفاتك اليوم 10 تيرابايت وتنمو بنسبة 20٪ سنويًا، فستبلغ 17.28 تيرابايت بعد ثلاث سنوات. خصّص مساحة إضافية للقطات وحماية البيانات من تعطل الأقراص قبل اختيارها.")
      : firewall
        ? t("For a branch with a 500 Mbps connection, compare throughput with the security features you plan to enable. Ask for a separate price for subscriptions and renewal.",
            "لفرع بسرعة اتصال 500 ميجابت في الثانية، قارن أداء جدران الحماية عند تفعيل خصائص الفحص المطلوبة. اطلب تسعيرًا منفصلًا للاشتراكات وتجديدها.")
        : cisco
          ? t("A floor with 24 desks, 6 IP phones and 4 access points needs 34 ports if each device has its own cable. Check the PoE power budget for the 10 powered devices and reserve uplinks.",
              "طابق فيه 24 مكتبًا و6 هواتف شبكية و4 نقاط وصول يحتاج إلى 34 منفذًا إذا كان لكل جهاز كابل مستقل. راجع قدرة سويتش سيسكو على تغذية الأجهزة العشرة عبر PoE واترك منافذ للربط بالشبكة الرئيسية.")
          : t("For 80 laptops and 5 servers, ask for separate EDR pricing for each group. Agree who reviews alerts outside working hours and who can authorize isolation.",
              "لحماية 80 حاسبًا محمولًا و5 خوادم، اطلب تسعير تراخيص EDR لكل فئة على حدة. حدّد من يراجع التنبيهات خارج الدوام ومن يملك صلاحية عزل الجهاز."),
    choices,
    choice,
    setChoice,
    labels,
    vendors,
    preference,
    setPreference,
    links,
    Icon: storage
      ? HardDrive
      : firewall
        ? BrickWall
        : cisco
          ? Network
          : ShieldCheck,
    title: cisco
      ? t("Plan your Cisco network", "خطّط لشبكة سيسكو Cisco")
      : slug === "cybersecurity-dammam"
        ? t(
            "Plan security for your Dammam sites",
            "حدّد احتياجات الحماية في الدمام"
          )
        : t("What do you need to protect?", "ما الذي تحتاج إلى حمايته؟"),
    detail: [
      choices[choice][0],
      vendors
        ? preference || t("Recommend a brand", "أحتاج ترشيح العلامة المناسبة")
        : "",
    ]
      .filter(Boolean)
      .join(" · "),
  };
}

type Scope = NonNullable<ReturnType<typeof useSolution>>;
export function ScopeLinks({ scope }: { scope: Scope }) {
  const { lang } = useLanguage();
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  return (
    <div className="mt-5 border-t border-slate-200 pt-4 flex flex-wrap gap-x-5 gap-y-3">
      <p className="w-full text-sm leading-7 text-slate-700">
        <strong>{lang === "ar" ? "مثال للتقدير" : "Planning example"}</strong>{" — "}
        {scope.example}
      </p>
      {scope.links.map(([label, url]) => (
        <a
          key={url}
          href={url}
          className="flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline"
        >
          {label}
          <Arrow size={15} aria-hidden />
        </a>
      ))}
    </div>
  );
}
export function ScopeFields({
  scope,
  reset,
}: {
  scope: Scope;
  reset: () => void;
}) {
  const ar = useLanguage().lang === "ar";
  return (
    <>
      <fieldset className="mb-5">
        <legend className="text-sm font-semibold text-slate-800 mb-2">
          {ar ? "نطاق المشروع" : "Project scope"}
        </legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {scope.choices.map(([name], i) => (
            <label key={i} className="relative cursor-pointer">
              <input
                className="peer sr-only"
                type="radio"
                name="scope"
                checked={i === scope.choice}
                onChange={() => {
                  scope.setChoice(i);
                  if (scope.labels) reset();
                }}
              />
              <span className="h-full flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-3 text-sm font-semibold text-slate-700 peer-checked:bg-blue-50 peer-checked:text-blue-800 peer-checked:border-blue-600 peer-focus-visible:ring-2 ring-blue-500 ring-offset-2">
                <span
                  className={
                    i === scope.choice
                      ? "rounded-full bg-blue-600 text-white p-0.5"
                      : "rounded-full border border-slate-300 p-0.5 text-transparent"
                  }
                >
                  <Check size={12} aria-hidden />
                </span>
                {name}
              </span>
            </label>
          ))}
        </div>
        <p aria-live="polite" className="mt-3 text-sm leading-6 text-slate-600">
          {scope.choices[scope.choice][1]}
        </p>
      </fieldset>
      {scope.vendors && (
        <label className="mb-4 block text-sm font-semibold text-slate-800">
          {ar ? "العلامة المفضلة" : "Preferred brand"}
          <select
            className="mt-2 block w-full rounded-lg border border-slate-300 p-3 bg-white"
            value={scope.preference}
            onChange={e => scope.setPreference(e.target.value)}
          >
            <option value="">
              {ar ? "أحتاج ترشيحًا" : "Recommend a brand"}
            </option>
            {scope.vendors.map(v => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
      )}
    </>
  );
}
