/*
 * Prerender: turns the client-only SPA into static HTML for every route so search engines
 * and AI crawlers see the full content without running JavaScript.
 *
 *   /                       → dist/public/index.html
 *   /ar/                    → dist/public/ar/index.html
 *   /services/<slug>/       → dist/public/services/<slug>/index.html
 *   /ar/services/<slug>/    → dist/public/ar/services/<slug>/index.html
 *   (unknown URLs)          → dist/public/404.html
 *
 * Also writes sitemap.xml for all routes. Runs after `vite build` (client) and
 * `vite build --ssr` (server entry).
 *
 * Sitemap dates: scripts/page-dates.json stores a hash and date for each page. A page keeps its
 * stored date until its own text changes; a changed or new page gets the build date. Run with
 * UPDATE_PAGE_DATES=1 and commit the file to record the new dates.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const publicDir = path.join(root, "dist", "public");
const serverEntry = path.join(root, "dist", "server", "entry-server.js");

const { getArticleBody, render, renderHead, renderNotFoundHead, renderSitemap, renderLlmsTxt, ROUTES } = await import(pathToFileURL(serverEntry).href);
// Make the pre-rendered content paint independently of the application bundle.
const built = fs.readFileSync(path.join(publicDir, "index.html"), "utf-8");
const template = built
  .replace(/<link rel="stylesheet" crossorigin href="(\/assets\/[\w.-]+\.css)">/g,
    (_, url) => {
      const css = fs.readFileSync(path.join(publicDir, url), "utf-8");
      if (/<\/style/i.test(css)) throw new Error("Unsafe inline stylesheet");
      return '<style>' + css + '</style>';
    })
  .replace(/<script type="module" crossorigin src="(\/assets\/[\w.-]+\.js)"><\/script>/,
    (_, url) => `<link rel="modulepreload" fetchpriority="low" crossorigin href="${url}">
    <script type="module">
      let loaded = false;
      function boot() {
        if (loaded) return;
        loaded = true;
        import("${url}");
      }
      // Allow first paint, but start immediately on intent or in background tabs.
      for (const event of ["pointerdown","keydown","focusin"])
        addEventListener(event, boot, {once:true, capture:true});
      if (document.hidden || location.hash) boot();
      else {
        if (window.PerformanceObserver?.supportedEntryTypes?.includes("paint")) {
          const observer = new PerformanceObserver(list => {
            if (!list.getEntriesByName("first-contentful-paint").length) return;
            observer.disconnect();
            boot();
          });
          observer.observe({type:"paint", buffered:true});
        } else {
          requestAnimationFrame(() => requestAnimationFrame(boot));
        }
        setTimeout(boot, 1200);
      }
    </script>`);
const datesFile = path.join(root, "scripts", "page-dates.json");
const storedDates = fs.existsSync(datesFile) ? JSON.parse(fs.readFileSync(datesFile, "utf-8")) : {};
const today = new Date().toISOString().slice(0, 10);
const pageDates = {};

/** Hash of the page's own text: title, description and main content, without the shared contact section. */
function pageHash(head, body) {
  const meta = head.match(/<title>[\s\S]*?<\/title>|<meta name="description"[^>]*>/g) ?? [];
  const main = (body.match(/<main[\s\S]*<\/main>/)?.[0] ?? body).split('id="contact"')[0];
  return crypto.createHash("sha256").update(meta.join("") + main).digest("hex").slice(0, 16);
}

// On Arabic article and city routes, make Cairo available during initial layout.
const cairoPath = "/fonts/cairo-arabic-wght-normal.woff2";
const cairoData = fs.readFileSync(path.join(publicDir, cairoPath)).toString("base64");
// Critical bilingual text faces. Read only once per build, embed on the
// pages where mixed-script headings otherwise wait for a second font.
const latinFonts = ["cairo", "montserrat"].map(family => {
  const url = "/fonts/" + family + "-latin-wght-normal.woff2";
  return {url, data: fs.readFileSync(path.join(publicDir, url)).toString("base64")};
});
for (const route of ROUTES) {
  const head = renderHead(route);
  const body = render(route.path);
  const hash = pageHash(head, body);
  const stored = storedDates[route.path];
  pageDates[route.path] = { hash, date: stored?.hash === hash ? stored.date : today };

  const hero = body.match(/<img [^>]*srcSet="([^"]+)" sizes="([^"]+)"[^>]*fetchPriority="high"/i);
  const imageHint = hero ? `<link rel="preload" as="image" imagesrcset="${hero[1]}" imagesizes="${hero[2]}" fetchpriority="high">` : "";
  const reading = route.page === "article" || route.page === "lab";
  // These landing pages share the same static hero and mobile first-paint path.
  const commercial = /^\/(?:ar\/)?(?:services(?:\/[^/]+)?|brands\/[^/]+|it-hardware-supplier-dammam)\/?$/.test(route.path);
  // Limit embedded fonts to pages that benefited in the paired mobile test.
  // Keep the remaining fonts cacheable across service and brand navigation.
  const fastHero = commercial && route.lang === "ar" &&
    /^\/ar\/(?:brands\/cisco|services\/(?:firewall-installation|network-infrastructure))\/?$/.test(route.path);
  // Keep mixed Latin text cacheable, inline only the primary Arabic face.
  const priorityService = /^\/(?:ar\/)?services\/(?:nas-storage|cybersecurity|managed-network-services)\/?$/.test(route.path);
  const embedFaces = reading || fastHero;
  const cityLanding = embedFaces || /^\/(?:ar\/)?(?:it-company-(?:dammam|khobar|dhahran)|network-solutions-dammam)\/?$/.test(route.path);
  // Keep mobile bandwidth for the hero and the primary script's font.
  // The existing boot handler still imports JS on first paint or input.
  const pageTemplate = commercial || cityLanding
    ? template.replace('<link rel="modulepreload" fetchpriority="low"', '<link rel="modulepreload" media="(min-width: 761px)" fetchpriority="low"')
    : template;
  const fonts = route.lang === 'ar' ? (cityLanding ? ['cairo-arabic'] : ['cairo-arabic','cairo-latin']) : ['montserrat-latin'];
  const fontHints = fonts.map(name => `<link rel="preload" as="font" href="/fonts/${name}-wght-normal.woff2" type="font/woff2" crossorigin>`).join("");
  const inlineArabic = (cityLanding || priorityService) && route.lang === "ar";
  const templateForFont = inlineArabic
    ? pageTemplate.replace("url(" + cairoPath + ")", "url(data:font/woff2;base64," + cairoData + ")")
    : pageTemplate;
  if (inlineArabic && templateForFont === pageTemplate) throw new Error("Missing Cairo font face");
  // Reuse the current localized article for hydration instead of downloading the whole library.
  const serialized = route.page === "article"
    ? JSON.stringify({[route.slug]: {[route.lang]:getArticleBody(route.slug,route.lang)}}).replace(/</g, "\\u003c")
    : "";
  let shell = templateForFont;
  if (embedFaces || commercial) {
    if (embedFaces) {
      const {url, data} = latinFonts[inlineArabic ? 0 : 1];
      shell = shell.replace("url(" + url + ")", "url(data:font/woff2;base64," + data + ")");
      if (shell === templateForFont) throw new Error("Missing Latin face " + url);
    }
    // modulepreload media support varies. Only hint on desktop; don't
    // compete with the first mobile layout. Boot is still triggered by FCP or intent.
    shell = shell.replace(/<link rel="modulepreload" media="[^"]+" fetchpriority="low" crossorigin href="([^"]+)">/,
      (_, src) => `<script>if(matchMedia("(min-width:761px)").matches){const hint=document.createElement("link");hint.rel="modulepreload";hint.crossOrigin="anonymous";hint.fetchPriority="low";hint.href="${src}";document.head.append(hint)}</script>`);
  }
  if (commercial && !fastHero && !priorityService) {
    shell = shell.replace(/<meta name="viewport"[^>]*>/, tag => tag + imageHint + fontHints);
  }
  if (fastHero || priorityService) {
    const primaryHints = !priorityService ? "" : inlineArabic
      ? '<link rel="preload" as="font" href="' + latinFonts[0].url + '" type="font/woff2" crossorigin>'
      : fontHints;
    // Batch the masthead and the opening section into a single initial layout
    // when the browser supports expect. Never wait on a missing target.
    const heroReady = body.includes('id="home"')
      ? '<link rel="expect" href="#home" blocking="render" media="(max-width:760px)">'
      : '';
    // Discover the image before parsing the embedded fonts. Avoid rebalancing
    // Arabic text during font resolution; keep native anchors and focus intact.
    shell = shell.replace(/<meta name="viewport"[^>]*>/, tag => tag + imageHint + primaryHints + heroReady)
      .replace('</head>', `<style>
        @media screen and (max-width:760px) {
          html:not(:has(:target)) .networkSite main #home + section:not(:focus-within):not(:has(:target,[data-quote-float])) {
            content-visibility:auto;
            contain-intrinsic-block-size:auto 780px;
          }
          .networkSite main #home { contain: layout paint }
          .networkSite main #home :is(h1,p,ol,li,span) { text-wrap:wrap }
          html:not(:has(:target)) .networkSite main > #home + section .grid > :is(a,article,div):not(:focus-within):not(:has([data-quote-float])) {
            content-visibility:auto;
            contain-intrinsic-block-size:auto 180px;
          }
        }
      </style></head>`);
  }
  if (commercial && !shell.includes(imageHint)) throw new Error("Missing early hero hint");
  const html = shell
    .replace("</body>", () => serialized ? '<script type="application/json" id="article-data">' + serialized + '</script></body>' : "</body>")
    .replace('<!--seo-head-->', () => (commercial ? "" : inlineArabic || embedFaces ? imageHint : cityLanding ? imageHint + fontHints.replace('as="font"', 'as="font" fetchpriority="high"') : fontHints + imageHint) + '<!--seo-head-->')
    .replace(/<html lang="en" dir="ltr">/, `<html lang="${route.lang}" dir="${route.lang === "ar" ? "rtl" : "ltr"}">`)
    // function replacers so "$" in content is never treated as a replacement pattern
    .replace(/<!--seo-head-->[\s\S]*?<!--\/seo-head-->/, () => head)
    .replace("<!--app-html-->", () => body);

  const outDir = path.join(publicDir, route.path);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html);
  console.log(`prerendered ${route.path}`);
}

// 404.html — served by the host for any unknown URL
fs.writeFileSync(
  path.join(publicDir, "404.html"),
  template
    .replace(/<!--seo-head-->[\s\S]*?<!--\/seo-head-->/, () => renderNotFoundHead())
    .replace("<!--app-html-->", () => render("/404")),
);
console.log("prerendered 404.html");

fs.writeFileSync(path.join(publicDir, "sitemap.xml"), renderSitemap(p => pageDates[p].date));
if (process.env.UPDATE_PAGE_DATES) fs.writeFileSync(datesFile, `${JSON.stringify(pageDates, null, 1)}\n`);
console.log(`sitemap.xml → ${ROUTES.length} URLs`);

fs.writeFileSync(path.join(publicDir, "llms.txt"), renderLlmsTxt());
console.log("llms.txt");

fs.rmSync(path.join(root, "dist", "server"), { recursive: true, force: true });
