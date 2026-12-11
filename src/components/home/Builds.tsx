import { useCallback, useEffect, useRef, useState } from "react";
import { builds, type Build } from "@/data/builds";
import { ProjectModal } from "./ProjectModal";

/** The colour-blocked artwork on each card. Colours come from the active theme. */
function TileArt({ k }: { k: Build["key"] }) {
  if (k === "finx")
    return (
      <div className="tile-art tile-art-finx">
        <div className="tile-big">₹ 42,810</div>
        <div className="tile-sub">MONTHLY SPEND · 12% BELOW LAST MONTH</div>
        <svg viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 55 L40 46 L80 52 L120 30 L160 36 L200 18 L240 24 L300 6" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M0 55 L40 46 L80 52 L120 30 L160 36 L200 18 L240 24 L300 6 L300 70 L0 70Z" fill="currentColor" opacity=".08" />
        </svg>
      </div>
    );
  if (k === "settle")
    return (
      <div className="tile-art tile-art-settle">
        <div className="ledger-row"><span>Aanya paid</span><b>+ ₹1,200</b></div>
        <div className="ledger-row"><span>Rohan owes</span><b>− ₹800</b></div>
        <div className="ledger-row done"><span>Net balance</span><b>SETTLED ✓</b></div>
      </div>
    );
  if (k === "myway")
    return (
      <div className="tile-art tile-art-myway">
        <svg viewBox="0 0 300 120" aria-hidden="true">
          <path d="M-10 90 C60 10 130 120 200 50 S280 20 310 30" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" />
          <circle cx="200" cy="50" r="7" fill="var(--orange)" stroke="var(--panel)" strokeWidth="3" />
          <circle cx="60" cy="48" r="4" fill="currentColor" opacity=".5" />
          <circle cx="262" cy="26" r="4" fill="currentColor" opacity=".5" />
        </svg>
        <div className="tile-sub">81 PLACES · 6 COUNTRIES</div>
      </div>
    );
  if (k === "trip")
    return (
      <div className="tile-art tile-art-trip">
        <div className="tile-sub">DAY 03 · 27°C · CLEAR</div>
        <div className="tile-big">5 stops</div>
        <div className="tile-sub">₹ 18,400 OF ₹ 22,000 BUDGET</div>
      </div>
    );
  return (
    <div className="tile-art tile-art-wardrobe">
      <span className="garment" /><span className="garment g2" /><span className="garment g3" />
    </div>
  );
}

export function Builds() {
  const railRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(1);
  const [open, setOpen] = useState<Build | null>(null);
  const drag = useRef({ down: false, x: 0, start: 0, moved: false, v: 0, lastX: 0, raf: 0 });

  const cardWidth = () => (railRef.current?.firstElementChild as HTMLElement | undefined)?.offsetWidth ?? 480;
  const move = (dir: number) => railRef.current?.scrollBy({ left: dir * (cardWidth() + 30), behavior: "smooth" });

  const onScroll = useCallback(() => {
    const r = railRef.current;
    if (!r) return;
    const p = Math.min(builds.length, Math.max(1, Math.round(r.scrollLeft / (cardWidth() + 30)) + 1));
    setPosition((prev) => (prev === p ? prev : p));
  }, []);

  useEffect(() => () => cancelAnimationFrame(drag.current.raf), []);

  // Mouse drag with a little inertia. Touch keeps the browser's native swipe.
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const r = railRef.current!;
    cancelAnimationFrame(drag.current.raf);
    Object.assign(drag.current, { down: true, x: e.clientX, lastX: e.clientX, start: r.scrollLeft, moved: false, v: 0 });
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const r = railRef.current!;
    if (!d.down) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      r.classList.add("dragging");
      r.setPointerCapture(e.pointerId);
    }
    if (d.moved) {
      r.scrollLeft = d.start - dx;
      d.v = d.lastX - e.clientX;
      d.lastX = e.clientX;
    }
  };
  const endDrag = () => {
    const d = drag.current;
    const r = railRef.current!;
    if (!d.down) return;
    d.down = false;
    if (!d.moved) return;
    const glide = () => {
      r.scrollLeft += d.v;
      d.v *= 0.93;
      if (Math.abs(d.v) > 0.4) d.raf = requestAnimationFrame(glide);
      else r.classList.remove("dragging");
    };
    glide();
    // a click right after a drag must not open a card
    setTimeout(() => (d.moved = false), 0);
  };

  return (
    <section className="builds" id="builds">
      <div className="wrap">
        <div className="builds-top">
          <div>
            <div className="eyebrow">02 / Five product routes</div>
            <h2 className="section-title">Different problems.<br /><span className="orange">Distinct systems.</span></h2>
            <p className="section-intro">Every product starts with a real-world mess — inboxes, shared expenses, travel knowledge, group constraints or a crowded wardrobe — and turns it into a useful experience.</p>
          </div>
          <div className="builds-controls">
            <span className="builds-count" aria-live="polite">{String(position).padStart(2, "0")} — {String(builds.length).padStart(2, "0")}</span>
            <button className="rail-btn" onClick={() => move(-1)} aria-label="Scroll projects left">←</button>
            <button className="rail-btn" onClick={() => move(1)} aria-label="Scroll projects right">→</button>
          </div>
        </div>
        <div className="manifest-meta"><span>Five builds / five data journeys</span><span>Drag sideways · open a case study <b>↔</b></span></div>
        <div
          className="project-rail"
          ref={railRef}
          tabIndex={0}
          role="region"
          aria-label="Horizontally scrollable project list"
          onScroll={onScroll}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
              e.preventDefault();
              move(e.key === "ArrowRight" ? 1 : -1);
            }
          }}
        >
          {builds.map((b) => (
            <article className="project" key={b.key} data-project={b.key}>
              <button
                className="project-open"
                aria-label={`Open ${b.title} case study`}
                onClick={() => !drag.current.moved && setOpen(b)}
              />
              <div className="project-num">{b.num}</div>
              <div className={`project-visual tile tile-${b.key}`}>
                <div className="mock-bar"><span>{b.bar}</span><span>0{builds.indexOf(b) + 1}—05</span></div>
                <TileArt k={b.key} />
                <div className="tile-chips">
                  {b.chips.map((c, i) => (
                    <span key={c} className="tile-chip-wrap">{i > 0 && <i>→</i>}<span>{c}</span></span>
                  ))}
                </div>
                <div className="tile-caption">{b.caption}</div>
              </div>
              <h3>{b.title}</h3>
              <p>{b.blurb}</p>
              <div className="project-foot"><span>{b.foot}</span><span>Open the route ↗</span></div>
            </article>
          ))}
        </div>
      </div>
      <ProjectModal build={open} onClose={() => setOpen(null)} />
    </section>
  );
}
