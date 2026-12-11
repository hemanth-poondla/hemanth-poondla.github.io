import { createContext, useContext, useState, useCallback, ReactNode } from "react";

export type Theme = "graphite" | "paper" | "terminal";

export const THEMES: { id: Theme; name: string; note: string; color: string }[] = [
  { id: "graphite", name: "Graphite", note: "Dark, warm and understated", color: "#111310" },
  { id: "paper", name: "Paper", note: "Warm, calm and editorial", color: "#eee9dd" },
  { id: "terminal", name: "Terminal", note: "Deep green with soft highlights", color: "#071812" },
];

interface ThemeContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

/** Accepts the three current ids plus the old "dark"/"light" values saved by earlier versions. */
function normalise(value: string | null | undefined): Theme {
  if (value === "paper" || value === "light") return "paper";
  if (value === "terminal") return "terminal";
  return "graphite";
}

function readInitialTheme(): Theme {
  if (typeof document === "undefined") return "graphite";
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr) return normalise(attr);
  try {
    return normalise(localStorage.getItem("hp-theme"));
  } catch (e) {
    return "graphite";
  }
}

function apply(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  const t = THEMES.find((x) => x.id === theme);
  if (meta && t) meta.setAttribute("content", t.color);
  try {
    localStorage.setItem("hp-theme", theme);
  } catch (e) {
    /* storage unavailable */
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readInitialTheme);

  const setTheme = useCallback((t: Theme) => {
    apply(t);
    setThemeState(t);
  }, []);

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}
