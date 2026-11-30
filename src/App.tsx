import { lazy, Suspense, useLayoutEffect, useRef } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation, useNavigationType } from "react-router-dom";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import ScrollReveal from "./components/common/ScrollReveal";
import Home from "./components/sections/Home";
import { CONTACT } from "./data/Home";
import { glideToSection } from "./scrollNavigation";

const BlogDetail = lazy(() => import("./components/sections/Blog").then(module => ({ default: module.BlogDetail })));
const ProjectDetail = lazy(() => import("./components/sections/ProjectDetail"));

const navigation = [
  { label: "Work", to: "/#works" },
  { label: "About", to: "/#about" },
  { label: "Experience", to: "/#experience" },
  { label: "Toolkit", to: "/#services" },
  { label: "Writing", to: "/#blog" },
  { label: "Contact", to: "/#contact" },
];

const homeTitle = "Naitik Bhavsar | Full-Stack Software Engineer";

function RouteArrival() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef<string>();

  useLayoutEffect(() => {
    const main = document.getElementById("main");
    const heading = main?.querySelector("h1");
    const samePage = previousPath.current === location.pathname;
    const smooth = samePage
      && navigationType !== "POP"
      && location.hash !== "#main"
      && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const changedPage = previousPath.current !== undefined && !samePage;
    previousPath.current = location.pathname;
    document.title = location.pathname === "/" || !heading
      ? homeTitle
      : `${heading.textContent} | Naitik Bhavsar`;

    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (!target) return;

      const labelId = target.getAttribute("aria-labelledby");
      const focusTarget = (labelId && document.getElementById(labelId)) || target;
      const focusSection = () => {
        focusTarget.tabIndex = -1;
        focusTarget.focus({ preventScroll: true });
      };

      if (smooth) return glideToSection(target, focusSection);

      target.scrollIntoView({ behavior: "instant" });
      focusSection();
      return;
    }

    if (smooth) return glideToSection(null);
    if (changedPage) main?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [location, navigationType]);

  return null;
}

function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const location = useLocation();

  useLayoutEffect(() => {
    const desktop = window.matchMedia("(min-width: 861px)");
    const closeWhenDesktop = () => {
      if (desktop.matches && menu.current?.open) menu.current.close();
    };
    desktop.addEventListener("change", closeWhenDesktop);
    return () => desktop.removeEventListener("change", closeWhenDesktop);
  }, []);
  return (
    <header className={location.pathname === "/" ? "masthead-home" : undefined}>
      <div className="masthead frame">
        <Link className="wordmark" to="/" aria-label="NB, Naitik Bhavsar home">NB<span>.</span></Link>
        <button className="menu-toggle" type="button" aria-haspopup="dialog" aria-controls="portfolio-menu" onClick={() => menu.current?.showModal()}>Menu</button>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(item => <Link key={item.to} to={item.to} aria-current={`/${location.hash}` === item.to && location.pathname === "/" ? "location" : undefined}>{item.label}</Link>)}
        </nav>
        <dialog id="portfolio-menu" className="menu-dialog" ref={menu} aria-label="Portfolio menu">
          <form method="dialog"><button className="menu-toggle" type="submit">Close</button></form>
          <nav aria-label="Mobile navigation">
            {navigation.map(item => <Link key={item.to} to={item.to} onClick={() => menu.current?.close()}>{item.label}</Link>)}
          </nav>
        </dialog>
      </div>
    </header>
  );
}

function ActiveScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div className="scroll-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />;
}

function App() {
  const reducedMotion = useReducedMotion();
  const location = useLocation();
  return (
    <>
      <Link className="skip-link" to={{ pathname: location.pathname, hash: "#main" }}>Skip to content</Link>
      {!reducedMotion && <ActiveScrollProgress />}
      <Header />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<p className="frame section" role="status">Loading…</p>}>
          <RouteArrival />
          <div key={location.pathname} className="route-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/work/:slug" element={<ProjectDetail />} />
              <Route path="/blog/:slug" element={<BlogDetail />} />
              <Route path="*" element={<section className="frame section"><h1>Page not found</h1><Link to="/">Back to portfolio</Link></section>} />
            </Routes>
          </div>
        </Suspense>
      </main>

      <footer id="contact" className="contact" aria-labelledby="contact-title">
        <div className="frame contact-inner">
          <ScrollReveal range={[.02, .22]}>
            <p className="label">Contact</p>
            <h2 id="contact-title">Let’s talk.</h2>
            <a className="contact-email" href={CONTACT.email}>{CONTACT.email.slice(7)}</a>
          </ScrollReveal>
          <ScrollReveal className="contact-links" range={[.02, .2]}>
            <a href={CONTACT.github}>GitHub</a>
            <a href={CONTACT.linkedin}>LinkedIn</a>
          </ScrollReveal>
        </div>
      </footer>
    </>
  );
}

export default function Portfolio() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </BrowserRouter>
  );
}
