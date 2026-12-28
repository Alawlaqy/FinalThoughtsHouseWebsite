import Fabric from "./pages/Fabric";
import type { ReactNode } from "react";
import NotFound from "@/pages/NotFound";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import Home from "./pages/Home";
import "./pages/glass.css";
import ServicePage from "./pages/ServicePage";
import InsightsPage from "./pages/InsightsPage";
import AboutPage from "./pages/AboutPage";
import CoveragePage from "./pages/CoveragePage";
import BrandsPage from "./pages/BrandsPage";
import ProjectsPage from "./pages/ProjectsPage";
import ServicesHubPage from "./pages/ServicesHubPage";
import ContactPage from "./pages/ContactPage";
import QuizPage from "./pages/QuizPage";
import TestsPage from "./pages/TestsPage";
import AssessmentPage from "./pages/AssessmentPage";
import PrivacyPage from "./pages/PrivacyPage";
import IndustryPage from "./pages/IndustryPage";
import BrandPage from "./pages/BrandPage";
import ArticlePage from "./pages/ArticlePage";
import LocalPage from "./pages/LocalPage";
import { alternatePath, HOME_PATHS, langFromPath, resolveRoute } from "./seo";

function PageSurface({
  home,
  ar,
  children,
}: {
  home: boolean;
  ar: boolean;
  children: ReactNode;
}) {
  if (home) return <>{children}</>;
  return (
    <div className="networkSite" dir={ar ? "rtl" : "ltr"}>
      <Fabric ar={ar} />
      {children}
    </div>
  );
}

/** `path` is the request path — passed explicitly during prerendering, read from the URL in the browser. */
function App({ path, Labs }: { path: string; Labs?: typeof import("./labs/LabsPage").default }) {
  // Every page is a real URL (prerendered to static HTML), so routing is a simple lookup;
  // navigation between pages is a normal full-page link.
  const route = resolveRoute(path);
  const lang = route?.lang ?? langFromPath(path);

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <LanguageProvider
          lang={lang}
          altHref={
            route
              ? alternatePath(route)
              : HOME_PATHS[lang === "en" ? "ar" : "en"]
          }
        >
          <PageSurface home={route?.page === "home"} ar={lang === "ar"}>
            {!route ? (
              <NotFound />
            ) : route.page === "home" ? (
              <Home />
            ) : route.page === "lab" ? (
              Labs ? <Labs slug={route.slug} /> : <NotFound />
            ) : route.page === "service" ? (
              <ServicePage slug={route.slug} />
            ) : route.page === "about" ? (
              <AboutPage />
            ) : route.page === "coverage" ? (
              <CoveragePage />
            ) : route.page === "brands" ? (
              <BrandsPage />
            ) : route.page === "projects" ? (
              <ProjectsPage />
            ) : route.page === "servicesHub" ? (
              <ServicesHubPage />
            ) : route.page === "contact" ? (
              <ContactPage />
            ) : route.page === "quiz" ? (
              <QuizPage />
            ) : route.page === "tests" ? (
              <TestsPage />
            ) : route.page === "assessment" ? (
              <AssessmentPage slug={route.slug} />
            ) : route.page === "privacy" ? (
              <PrivacyPage />
            ) : route.page === "industry" ? (
              <IndustryPage slug={route.slug} />
            ) : route.page === "brand" ? (
              <BrandPage slug={route.slug} />
            ) : route.page === "local" ? (
              <LocalPage slug={route.slug} />
            ) : route.page === "insights" ? (
              <InsightsPage />
            ) : (
              <ArticlePage slug={route.slug} />
            )}
          </PageSurface>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
