import { useEffect } from "react";
import { onScroll, scrollToTarget } from "@/components/SmoothScroll";
import { sceneNames, sceneNotes, telemetryDetails, vectorDotPositions } from "@/data/journey";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/**
 * Drives the sticky "code review" scene on the home page. Scroll position is
 * read once per frame from the shared Lenis stream, eased, and written straight
 * to the DOM (transform / opacity / filter only). React never re-renders per
 * frame; text only changes when the stage changes.
 */
export function useJourney() {
  useEffect(() => {
    const root = document.getElementById("journey");
    const list = document.getElementById("stageList");
    if (!root || !list) return;
    const q = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel);
    const qa = (sel: string) => Array.from(root.querySelectorAll<HTMLElement>(sel));

    const scenes = qa(".film-scene");
    const stops = qa(".film-route-stops i");
    const stages = qa(".stage-step");
    const fill = q("#filmRouteFill")!;
    const stageNumber = q("#filmStageNumber")!;
    const stageTitle = q("#filmStageTitle")!;
    const footNote = q("#filmFootNote")!;
    const tLabel = q("#telemetryLabel")!;
    const tTitle = q("#telemetryTitle")!;
    const tCopy = q("#telemetryCopy")!;
    const tState = q("#telemetryState")!;
    const tPercent = q("#telemetryPercent")!;
    const tBar = q("#telemetryBar")!;
    const cPercent = q("#cinemaPercent")!;
    const cMode = q("#cinemaMode")!;
    const opTitle = q("#monitorOpTitle")!;
    const opNo = q("#monitorOpNo")!;
    const tabs = qa(".monitor-stops button");
    const count = scenes.length;
    const tabHandlers = tabs.map((b, i) => {
      const h = () => scrollToTarget(stages[i], { immediate: false });
      b.addEventListener("click", h);
      return h;
    });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Points drifting around the vector index (built once, pure CSS animation).
    const dots = q("#vectorDots");
    if (dots && !dots.childElementCount) {
      vectorDotPositions.forEach(([x, y], i) => {
        const d = document.createElement("i");
        if (i % 7 === 0) d.className = "hot";
        d.style.left = x + "%";
        d.style.top = y + "%";
        d.style.setProperty("--delay", (i % 6) * -0.31 + "s");
        dots.appendChild(d);
      });
    }

    let target = 0;
    let value = 0;
    let raf = 0;
    let last = 0;
    let lastIdx = -1;
    let lastPercent = -1;
    let visible = true;

    const progress = () => {
      const r = list.getBoundingClientRect();
      const span = Math.max(1, r.height - window.innerHeight * 0.24);
      return clamp((window.innerHeight * 0.54 - r.top) / span);
    };

    const render = (p: number) => {
      const position = clamp(p * count - 0.5, 0, count - 1);
      const from = Math.min(count - 1, Math.floor(position));
      const to = Math.min(count - 1, from + 1);
      // Outgoing scene fades out first, incoming fades in after, so the two never overlap into a muddle.
      const t = position - from;
      const out = 1 - smooth(0.2, 0.5, t);
      const inc = smooth(0.5, 0.8, t);
      scenes.forEach((scene, i) => {
        let a = 0;
        if (i === from) a = out;
        if (i === to && to !== from) a = inc;
        const s = scene.style;
        s.opacity = a.toFixed(3);
        s.transform = `translate3d(0,${((1 - a) * 15).toFixed(2)}px,0) scale(${(0.985 + a * 0.015).toFixed(4)})`;
        s.pointerEvents = a > 0.55 ? "auto" : "none";
        scene.setAttribute("aria-hidden", String(a < 0.5));
      });
      fill.style.width = clamp(p) * 100 + "%";

      const idx = Math.min(count - 1, Math.floor(clamp(p) * count));
      if (idx !== lastIdx) {
        stageNumber.textContent = String(idx + 1).padStart(2, "0") + " / " + String(count).padStart(2, "0");
        stageTitle.textContent = sceneNames[idx];
        footNote.textContent = sceneNotes[idx];
        const [label, title, copy, state] = telemetryDetails[idx];
        tLabel.textContent = label;
        tTitle.textContent = title;
        tCopy.textContent = copy;
        tState.textContent = state;
        cMode.textContent = state;
        opTitle.textContent = sceneNames[idx];
        opNo.textContent = String(idx + 1).padStart(2, "0");
        tabs.forEach((el, i) => {
          el.classList.toggle("active", i === idx);
          el.setAttribute("aria-selected", String(i === idx));
        });
        stages.forEach((el, i) => el.classList.toggle("active", i === idx));
        stops.forEach((el, i) => {
          el.classList.toggle("current", i === idx);
          el.classList.toggle("passed", i < idx);
        });
        lastIdx = idx;
      }
      const percent = Math.round(clamp(p) * 100);
      if (percent !== lastPercent) {
        const txt = String(percent).padStart(2, "0");
        tPercent.textContent = txt + "%";
        cPercent.textContent = txt + "% COMPLETE";
        tBar.style.setProperty("--bar", percent + "%");
        lastPercent = percent;
      }
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(48, now - last) : 16;
      last = now;
      value += (target - value) * (reduced ? 1 : 1 - Math.exp(-dt / 38));
      if (Math.abs(target - value) < 0.0004) {
        value = target;
        last = 0;
      }
      render(value);
      if (value !== target) raf = requestAnimationFrame(frame);
    };

    const update = () => {
      if (!visible) return;
      target = progress();
      if (!raf) raf = requestAnimationFrame(frame);
    };

    // Skip all work while the section is far off screen.
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) update();
    }, { rootMargin: "120% 0px" });
    io.observe(root);

    const off = onScroll(update);
    window.addEventListener("resize", update);
    target = value = progress();
    render(value);

    return () => {
      off();
      tabs.forEach((b, i) => b.removeEventListener("click", tabHandlers[i]));
      io.disconnect();
      window.removeEventListener("resize", update);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
}
