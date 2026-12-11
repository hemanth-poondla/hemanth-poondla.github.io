import { useEffect, useRef, useState } from "react";
import { builds, type Build } from "@/data/builds";
import { ProjectModal } from "./ProjectModal";

const GARMENT = "fx-garm fx-center";

/** The artwork on each card. Colours come from the active theme tokens. */
function CardArt({ b, index }: { b: Build; index: number }) {
  const bar = b.bar;
  const foot = b.chips.join(" → ");
  const label = <span className="fx-cap t">{bar}</span>;
  const caption = <p className="fx-cap foot">{foot}</p>;

  if (b.key === "finx")
    return (
      <div className="fx-art2 dark">
        <div style={{ display: "flex", justifyContent: "space-between" }}>{label}<span className="fx-cap t">0{index + 1}—05</span></div>
        <p className="fx-amt">₹ 48,210<small>THIS MONTH</small></p>
        <div className="fx-bars"><span /><span /><span /></div>
        {caption}
      </div>
    );
  if (b.key === "settle")
    return (
      <div className="fx-art2 card fx-center">
        <span className="fx-cap t" style={{ position: "absolute", left: 16, top: 16 }}>{bar}</span>
        <div className="fx-abc"><span className="n">A</span><i /><span className="n">B</span><i /><span className="n f">C</span></div>
        {caption}
      </div>
    );
  if (b.key === "myway")
    return (
      <div className="fx-art2 tint">
        <span className="fx-cap t">{bar}</span>
        <svg className="fx-myw" viewBox="0 0 400 180" aria-hidden="true">
          <path d="M10 150 C90 60 150 170 220 90 S330 30 390 60" fill="none" className="fx-dash" stroke="var(--fx-afg)" strokeWidth="1.5" />
          <circle cx="220" cy="90" r="9" fill="var(--fx-primary)" stroke="var(--fx-card)" strokeWidth="3" />
          <circle cx="80" cy="104" r="4" fill="var(--fx-afg)" /><circle cx="340" cy="42" r="4" fill="var(--fx-afg)" />
        </svg>
        {caption}
      </div>
    );
  if (b.key === "trip")
    return (
      <div className="fx-art2 dark fx-center">
        <span className="fx-cap t" style={{ position: "absolute", left: 16, top: 16 }}>{bar}</span>
        <div className="fx-flow">
          <span>BRIEF</span><i /><span>RESEARCH</span><i /><span className="o">OPTIMISE</span><i /><span className="g">PLAN ✓</span>
        </div>
        <p className="fx-cap foot">Preferences + budget + group decisions</p>
      </div>
    );
  return (
    <div className={"fx-art2 card " + GARMENT}>
      <span className="fx-cap t" style={{ position: "absolute", left: 16, top: 16 }}>{bar}</span>
      <span style={{ height: 120, width: 60, background: "var(--fx-fg)" }} />
      <span style={{ height: 136, width: 64, background: "var(--fx-primary)" }} />
      <span style={{ height: 120, width: 60, background: "var(--fx-muted)" }} />
      {caption}
    </div>
  );
}

export function Builds() {
  const railRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Build | null>(null);
  const drag = useRef({ down: false, x: 0, start: 0, moved: false, v: 0, lastX: 0, raf: 0 });

  const cardWidth = () => (railRef.current?.firstElementChild as HTMLElement | undefined)?.offsetWidth ?? 480;
  const move = (dir: number) => railRef.current?.scrollBy({ left: dir * (cardWidth() + 32), behavior: "smooth" });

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
    <section className="fx fx-builds" id="builds">
      <div className="fx-wrap">
        <div className="fx-bhead reveal">
          <div>
            <p className="fx-label fx-eyebrow">02 / Five product routes</p>
            <h2 className="fx-h2">Different problems.<br /><span className="p">Distinct systems.</span></h2>
          </div>
          <div className="fx-bside">
            <p>Every product starts with a real-world mess — inboxes, shared expenses, travel knowledge, group constraints or a crowded wardrobe — and turns it into a useful experience.</p>
            <div className="fx-arrows">
              <button type="button" onClick={() => move(-1)} aria-label="Scroll projects left">←</button>
              <button type="button" onClick={() => move(1)} aria-label="Scroll projects right">→</button>
            </div>
          </div>
        </div>
        <div className="fx-manifest fx-label">
          <span>Manifest / five builds · five data journeys</span>
          <span>Drag sideways · open a case study <b>↔</b></span>
        </div>
        <div
          className="fx-rail"
          ref={railRef}
          tabIndex={0}
          role="region"
          aria-label="Horizontally scrollable project list"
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
          {builds.map((b, i) => (
            <article className="fx-card" key={b.key} data-project={b.key}>
              <button className="fx-open" aria-label={`Open ${b.title} case study`} onClick={() => !drag.current.moved && setOpen(b)} />
              <p className="fx-label fx-num">{b.num}</p>
              <CardArt b={b} index={i} />
              <h3>{b.title}</h3>
              <p className="d">{b.blurb}</p>
              <div className="fx-cfoot fx-cap"><span>{b.foot}</span><span className="fx-label">Open the route ↗</span></div>
            </article>
          ))}
        </div>
      </div>
      <ProjectModal build={open} onClose={() => setOpen(null)} />
    </section>
  );
}

