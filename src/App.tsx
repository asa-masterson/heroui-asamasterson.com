import type { RouteRecord } from "vite-react-ssg";

import { useEffect, useState } from "react";
import { Outlet, useLocation, useRoutes } from "react-router-dom";

import IndexPage from "@/pages/index";
import AboutPage from "@/pages/about";
import ProjectsPage from "@/pages/projects";
import PongPage from "@/pages/pong";
import Game2048Page from "@/pages/game2048";
import PacmanPage from "@/pages/pacman";
import BattleshipsPage from "@/pages/battleships";
import DotsBoxesPage from "@/pages/dotsboxes";
import BlockDashPage from "@/pages/blockdash";
import NotFoundPage from "@/pages/not-found";
import PrivacyPage from "@/pages/privacy";
import TermsPage from "@/pages/terms";
import { Provider } from "@/provider";
import CookieConsent from "@/components/CookieConsent";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const tryScroll = (attempts: number) => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (attempts > 0) {
          setTimeout(() => tryScroll(attempts - 1), 80);
        }
      };
      tryScroll(5);
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  return (
    <Provider>
      <ScrollToTop />
      <Outlet />
      <CookieConsent />
    </Provider>
  );
}

function LoaderScreen() {
  return (
    <div aria-live="polite" className="loader-overlay" role="status">
      <div className="loader-text">ASA MASTERSON</div>
    </div>
  );
}

export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <IndexPage /> },
      { path: "about", element: <AboutPage /> },
      { path: "projects", element: <ProjectsPage /> },
      { path: "projects/pong", element: <PongPage /> },
      { path: "projects/2048", element: <Game2048Page /> },
      { path: "projects/pacman", element: <PacmanPage /> },
      { path: "projects/battleships", element: <BattleshipsPage /> },
      { path: "projects/dots-and-boxes", element: <DotsBoxesPage /> },
      { path: "projects/block-dash", element: <BlockDashPage /> },
      { path: "privacy", element: <PrivacyPage /> },
      { path: "terms", element: <TermsPage /> },
      { path: "404", element: <NotFoundPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];

function App() {
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const loaderTimeout = window.setTimeout(() => setShowLoader(false), 900);

    return () => window.clearTimeout(loaderTimeout);
  }, []);

  return (
    <>
      {showLoader && <LoaderScreen />}
      {useRoutes(routes)}
    </>
  );
}

export default App;
