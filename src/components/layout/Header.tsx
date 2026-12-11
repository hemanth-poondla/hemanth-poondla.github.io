import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { THEMES, useTheme } from "@/contexts/ThemeContext";
import { onScroll } from "@/components/SmoothScroll";

const navItems = [
  { name: "Work", to: "/work" },
  { name: "Projects", to: "/projects" },
  { name: "About", to: "/about" },
  { name: "Contact", to: "/contact" },
];

const swatch: Record<string, string> = {
  graphite: "swatch-graphite",
  paper: "swatch-paper",
  terminal: "swatch-terminal",
};

export function Header() {
  const { theme, setTheme } = useTheme();
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const lastY = useRef(0);

  // Page progress and hide-on-scroll-down, both fed by the shared scroll stream.
  useEffect(
    () =>
      onScroll(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
        const dy = y - lastY.current;
        if (Math.abs(dy) > 6) {
          setHidden(dy > 0 && y > 160);
          lastY.current = y;
        }
      }),
    [],
  );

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

  useEffect(() => {
    setMenuOpen(false);
    setHidden(false);
  }, [pathname, hash]);

  const current = THEMES.find((t) => t.id === theme)!;
  const route = pathname === "/" ? "" : pathname.replace("/", "");
  const known = navItems.some((i) => i.to === pathname);

  return (
    <header className={"topbar" + (hidden && !menuOpen ? " is-hidden" : "")}>
      <div className="progress" aria-hidden="true">
        <span ref={progressRef} style={{ width: "100%", transform: "scaleX(0)", transformOrigin: "left" }} />
      </div>
      <nav className="nav" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="Hemanth Poondla, home">
          <span className="brand-mark">HP.</span>
          <span className="brand-name">{known ? route : "Hemanth Poondla"}</span>
        </Link>
        <div className={"hp-nav-links" + (menuOpen ? " mobile-open" : "")} id="navLinks">
          {navItems.map((item) => (
            <Link key={item.to} to={item.to} className={pathname === item.to ? "active" : ""} aria-current={pathname === item.to ? "page" : undefined}>
              {item.name}
            </Link>
          ))}
          <div className="nav-mobile-only nav-themes" role="group" aria-label="Colour themes">
            {THEMES.map((t) => (
              <button key={t.id} aria-pressed={t.id === theme} className={t.id === theme ? "active" : ""} onClick={() => setTheme(t.id)}>
                {t.name}
              </button>
            ))}
          </div>
        </div>
        <div className="nav-right">
          <button className="nav-ask" onClick={() => window.dispatchEvent(new Event("hp:ask"))}>
            Ask
          </button>
          <button className="palette-icon" aria-label="Open the jump menu" onClick={() => window.dispatchEvent(new Event("hp:palette"))}>
            ⌘K
          </button>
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
              <b>{current.name}</b>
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
          <button className="menu-btn" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </nav>
    </header>
  );
}
