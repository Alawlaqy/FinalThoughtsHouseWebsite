import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { provideArticleBodies } from "./content/articleBodyStore";
import { resolveRoute } from "./seo";
import { loadAnalytics, trackContactClicks } from "./lib/leads";
import "./index.css";

async function start() {
  const path = window.location.pathname;
  if (location.hostname.endsWith(".vercel.app")) {
    const previewNotice = () =>
      alert(path.startsWith("/ar/")
        ? "هذه نسخة معاينة. لم يُرسل أي طلب."
        : "Preview only. No request was sent.");
    document.addEventListener("submit", event => {
      if (!(event.target as Element).closest("#contact")) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      previewNotice();
    }, true);
    document.addEventListener("click", event => {
      if (!(event.target as Element).closest('a[href*="wa.me/"], a[href^="mailto:"], a[href^="tel:"]')) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      previewNotice();
    }, true);
  }
  trackContactClicks();
  loadAnalytics();
  // Reuse production GA4 only. Do not send DOM text, selectors or visitor identifiers.
  if (location.hostname === "www.thoughtshouse.com" && window.gtag) {
    void import("./lib/web-vitals.js").then(({onCLS,onLCP,onINP})=>{
      for (const observe of [onCLS,onLCP,onINP]) {
        observe(({name,value,rating})=>window.gtag?.("event","web_vital",{
          metric_name:name,metric_value:Number(value.toFixed(4)),metric_rating:rating,
          page_path:path.split(/[?#]/)[0],non_interaction:true
        }))
      }
    }).catch(()=>{})
  }

  // Article text is a separate chunk, only fetched on article pages (before hydrating, so the
  // client render matches the prerendered HTML).
  const route = resolveRoute(path);
  if (route?.page === "article") {
    const entry = document.getElementById("article-data")?.textContent;
    if (entry) provideArticleBodies(JSON.parse(entry));
    else provideArticleBodies((await import("./content/articleBodies")).ARTICLE_BODIES);
  }
  const Labs = route?.page === "lab" ? (await import("./labs/LabsPage")).default : undefined;

  const root = document.getElementById("root")!;
  const app = <App path={path} Labs={Labs} />;

  // Production pages are prerendered (scripts/prerender.mjs) — hydrate them; dev renders from scratch.
  if (root.firstElementChild) {
    hydrateRoot(root, app);
  } else {
    createRoot(root).render(app);
  }
}

start();
