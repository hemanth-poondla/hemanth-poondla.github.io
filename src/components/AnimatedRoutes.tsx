import { useCallback, useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Index from "@/pages/Index";
import About from "@/pages/About";
import Projects from "@/pages/Projects";
import Work from "@/pages/Work";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { scrollToTarget } from "@/components/SmoothScroll";

const EASE = [0.22, 0.75, 0.18, 1] as const;

/** Wait (a few frames) for the target to exist, e.g. right after a route change. */
function scrollToHash(hash: string) {
  let frames = 0;
  const tick = () => {
    const el = hash.length > 1 ? document.querySelector(hash) : null;
    if (el) scrollToTarget(hash);
    else if (frames++ < 90) requestAnimationFrame(tick);
  };
  tick();
}

export function AnimatedRoutes() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Ctrl/Cmd + K opens the jump menu from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    const onOpen = () => setPaletteOpen(true);
    document.addEventListener("keydown", onKey);
    window.addEventListener("hp:palette", onOpen);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("hp:palette", onOpen);
    };
  }, []);

  // Hash links (/#builds): glide once the page they point at is on screen.
  useEffect(() => {
    if (location.hash) scrollToHash(location.hash);
  }, [location.key, location.hash]);

  // New route: reset to the top only after the old page has faded out.
  const onExitComplete = useCallback(() => scrollToTarget(0, { immediate: true }), []);

  const t = reduce ? 0 : 1;
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <Header />
      <main id="top" className="app-main">
        <AnimatePresence mode="wait" initial={false} onExitComplete={onExitComplete}>
          <motion.div
            id="main"
            tabIndex={-1}
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.25 * t, ease: EASE } }}
            exit={{ opacity: 0, transition: { duration: 0.12 * t, ease: "easeOut" } }}
          >
            <Routes location={location}>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/work" element={<Work />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
