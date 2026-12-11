import { useEffect } from "react";
import Lenis from "lenis";

/**
 * One scroll engine for the whole site. Lenis drives inertial scrolling from a
 * single rAF loop and everything that reacts to scroll (progress bar, journey
 * scene, nav highlight) subscribes to the same stream via onScroll(), so no
 * component adds its own scroll listener.
 */
let lenis: Lenis | null = null;
const listeners = new Set<(y: number) => void>();

const emit = () => listeners.forEach((cb) => cb(lenis ? lenis.scroll : window.scrollY));

export function onScroll(cb: (y: number) => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function scrollToTarget(target: string | number | HTMLElement, opts: { immediate?: boolean } = {}) {
  const isTop = target === 0 || target === "#top";
  const dest: number | HTMLElement | null = isTop
    ? 0
    : typeof target === "string"
      ? document.querySelector<HTMLElement>(target)
      : target;
  if (dest === null) return;
  const instant = opts.immediate || prefersReduced();
  const offset = isTop || typeof dest === "number" ? 0 : -84;
  if (lenis) {
    lenis.scrollTo(dest, { offset, duration: 1.4, immediate: instant });
  } else {
    const top = typeof dest === "number" ? dest : dest.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: instant ? "auto" : "smooth" });
  }
}

/** Freeze page scroll while a dialog is open. */
export const stopScroll = () => lenis?.stop();
export const startScroll = () => lenis?.start();

export function SmoothScroll() {
  useEffect(() => {
    const reduced = prefersReduced();
    let instance: Lenis | null = null;
    if (!reduced) {
      instance = new Lenis({ autoRaf: true, lerp: 0.085, wheelMultiplier: 0.95, allowNestedScroll: true });
      lenis = instance;
      instance.on("scroll", emit);
    } else {
      window.addEventListener("scroll", emit, { passive: true });
    }
    window.addEventListener("resize", emit);

    // In-page anchors (#journey, #top...) glide instead of jumping.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a[href^='#']") as HTMLAnchorElement | null;
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      if (id !== "#top" && !document.querySelector(id)) return;
      e.preventDefault();
      scrollToTarget(id);
    };
    document.addEventListener("click", onClick);
    emit();

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("resize", emit);
      window.removeEventListener("scroll", emit);
      instance?.destroy();
      lenis = null;
    };
  }, []);
  return null;
}
