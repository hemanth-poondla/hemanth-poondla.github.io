import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { THEMES, useTheme } from "@/contexts/ThemeContext";
import { onScroll } from "@/components/SmoothScroll";

const navItems = [
  { name: "The route", to: "/#journey", section: "journey" },
  { name: "Things I make", to: "/#builds", section: "builds" },
  { name: "Work", to: "/work", section: "" },
  { name: "Projects", to: "/projects", section: "" },
  { name: "About", to: "/about", section: "" },
];

const swatch: Record<string, string> = {
  graphite: "swatch-graphite",
  paper: "swatch-paper",
  terminal: "swatch-terminal",
};

export function Header({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { theme, setTheme } = useTheme();
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [section, setSection] = useState("");
  const pickerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  // Page progress: a transform on one element, fed by the shared scroll stream.
  useEffect(
    () =>
      onScroll(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      }),
    [],
  );

  // Which home section is on screen (only meaningful on "/").
  useEffect(() => {
    if (pathname !== "/") {
      setSection("");
      return;
    }
    const ids = ["journey", "builds", "lab", "trajectory", "proof", "beyond"];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setSection(e.target.id)),
      { rootMargin: "-35% 0px -55% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!themeOpen) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !pickerRef.current?.contains(e.target as Node)) setThemeOpen(false);
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, [themeOpen]);

  useEffect(() => setMenuOpen(false), [pathname, hash]);

  const isActive = (item: (typeof navItems)[number]) =>
    item.section ? pathname === "/" && section === item.section : pathname === item.to;
  const current = THEMES.find((t) => t.id === theme)!;

  return (
    <header className="topbar">
      <div className="progress" aria-hidden="true">
        <span ref={progressRef} style={{ width: "100%", transform: "scaleX(0)", transformOrigin: "left" }} />
      </div>
      <nav className="nav" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="Hemanth Poondla home">
          <span className="brand-mark">HP.</span>
          <span>
            <span className="brand-name">Hemanth Poondla</span>
            <span className="brand-sub">Developer · builder · forever curious</span>
          </span>
        </Link>
        <div className={"hp-nav-links" + (menuOpen ? " mobile-open" : "")} id="navLinks">
          {navItems.map((item) => (
            <Link key={item.to} to={item.to} className={isActive(item) ? "active" : ""} aria-current={isActive(item) ? "page" : undefined}>
              {item.name}
            </Link>
          ))}
          <Link to="/contact" className="nav-mobile-only">Contact</Link>
        </div>
        <div className="nav-right">
          <div className={"theme-picker" + (themeOpen ? " open" : "")} ref={pickerRef}>
            <button
              className="theme-trigger"
              aria-haspopup="true"
              aria-expanded={themeOpen}
              aria-label="Choose colour theme"
              onClick={(e) => {
                e.stopPropagation();
                setThemeOpen((v) => !v);
              }}
            >
              <span className="theme-orbit">◐</span>
              <span className="theme-trigger-label">Theme</span>
              <b>{current.name}</b>
              <span className="theme-chevron">⌄</span>
            </button>
            <div className="theme-menu" role="group" aria-label="Colour themes">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  className={"theme-option" + (t.id === theme ? " active" : "")}
                  aria-pressed={t.id === theme}
                  onClick={() => {
                    setTheme(t.id);
                    setThemeOpen(false);
                  }}
                >
                  <i className={"theme-swatch " + swatch[t.id]} />
                  <span>
                    <b>{t.name}</b>
                    <small>{t.note}</small>
                  </span>
                  <span className="theme-check">✓</span>
                </button>
              ))}
            </div>
          </div>
          <button className="palette-btn" onClick={onOpenPalette} aria-label="Open the jump menu (Ctrl or Command K)">
            ⌘K
          </button>
          <span className="nav-status">
            <i></i> Always up for a good problem
          </span>
          <Link className="nav-contact" to="/contact">
            Start a conversation ↗
          </Link>
          <button className="menu-btn" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>
            {menuOpen ? "Close ×" : "Menu +"}
          </button>
        </div>
      </nav>
    </header>
  );
}
