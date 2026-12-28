import { useEffect, useRef, useState } from "react";
import {
  ArrowUpLeft,
  ArrowUpRight,
  ChevronDown,
  Globe,
  Menu,
  X,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { SERVICES, SERVICE_SLUGS } from "@/content/services";

export default function Navbar({ home = false }: { home?: boolean }) {
  const { lang, altHref, homeHref: h, dir } = useLanguage(),
    ar = lang === "ar";
  const t = (a: string, e: string) => (ar ? a : e),
    Out = ar ? ArrowUpLeft : ArrowUpRight;
  const [menu, toggle] = useState(false),
    [mega, expand] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const nav = [
    [t("الأدوات الذكية", "TH Labs"), "labs/"],
    [t("مشاريعنا", "Projects"), "projects/"],
    [t("مركز المعرفة", "Insights"), "insights/"],
    [t("من نحن", "About"), "about/"],
  ];
  const quote = t("اطلب عرض سعر", "Get a quote");
  const close = () => {
    expand(false);
    toggle(false);
  };
  useEffect(() => {
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const outside = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  return (
    <div ref={root} dir={dir} className="th sa atlas siteMast">
      <header className="mast">
        <div className="wrap flex items-center">
          <a href={h} className="mark">
            <img
              src="/images/logo-96.webp"
              alt={t("بيت الأفكار", "Thoughts House")}
              width="52"
              height="52"
            />
            <span>
              {t("بيت الأفكار", "Thoughts House")}
              <small>{t("THOUGHTS HOUSE", "بيت الأفكار")}</small>
            </span>
          </a>
          <nav
            className={menu ? "opened" : ""}
            aria-label={t("الرئيسية", "Main")}
          >
            <button onClick={() => expand(!mega)} aria-expanded={mega}>
              {t("الحلول", "Solutions")} <ChevronDown size={15} />
            </button>
            {nav.map(([name, path]) => (
              <a key={path} href={h + path}>
                {name}
              </a>
            ))}
            <a href={home ? "#directory" : h + "#directory"} onClick={close}>
              {t("خريطة الموقع", "Site map")}
            </a>
            <a
              className="mobQuote"
              href={home ? "#contact" : h + "contact/"}
              onClick={close}
            >
              {quote}
            </a>
            {mega && (
              <div className="mega">
                {SERVICE_SLUGS.map((k) => (
                  <a key={k} href={h + "services/" + k + "/"}>
                    {SERVICES[k].content[lang].name}
                    <Out size={16} />
                  </a>
                ))}
              </div>
            )}
          </nav>
          <a className="locale" href={altHref}>
            <Globe size={17} />
            {ar ? "EN" : "عربي"}
          </a>
          <a
            className="action topquote"
            href={home ? "#contact" : h + "contact/"}
            onClick={close}
          >
            {quote}
            <Out size={17} />
          </a>
          <button
            className="hamb"
            aria-label={t("القائمة", "Menu")}
            aria-expanded={menu}
            onClick={() => {
              toggle(!menu);
              expand(false);
            }}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </div>
  );
}
