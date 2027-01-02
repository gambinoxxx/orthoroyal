import { Routes, Route, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect, useRef } from "react";
import Preloader from "./layout/Preloader";
import { SERVICES } from "./sections/services";
import { PAGES, NOT_FOUND } from "./site";

const Home = lazy(() => import("./ui/Home"));
const Contact = lazy(() => import("./ui/Contact"));
const About = lazy(() => import("./ui/About"));
const Service = lazy(() => import("./ui/Service"));
const ServiceDetail = lazy(() => import("./ui/ServiceDetail"));
const NoPage = lazy(() => import("./layout/NoPage"));

// The router is supplied by index.js (browser) or entry-server.js (build time).
function App() {
  const { pathname, hash } = useLocation();
  const firstRender = useRef(true);

  useEffect(() => {
    const page = PAGES[pathname.replace(/\/+$/, "") || "/"] || NOT_FOUND;
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);

    if (firstRender.current) firstRender.current = false;
    else if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return (
    <>
      <Suspense fallback={<Preloader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Service />} />
          {SERVICES.map(({ slug }) => (
            <Route key={slug} path={`services/${slug}`} element={<ServiceDetail slug={slug} />} />
          ))}
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NoPage />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
