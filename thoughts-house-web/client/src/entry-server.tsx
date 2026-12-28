/*
 * Server entry used only at build time by scripts/prerender.mjs
 * to render static HTML for each language URL.
 */
import { renderToString } from "react-dom/server";
import Labs from "./labs/LabsPage";
export { getArticleBody } from "./content/articleBodyStore";
import App from "./App";
import { ARTICLE_BODIES } from "./content/articleBodies";
import { provideArticleBodies } from "./content/articleBodyStore";

provideArticleBodies(ARTICLE_BODIES);

export {
  renderHead,
  renderNotFoundHead,
  renderSitemap,
  renderLlmsTxt,
  ROUTES,
} from "./seo";

export function render(path: string) {
  return renderToString(<App path={path} Labs={Labs} />);
}
