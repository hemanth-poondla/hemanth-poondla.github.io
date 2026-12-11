import { useState, useRef, useEffect, useCallback } from "react";
import { Layout } from "@/components/layout/Layout";
import { building } from "@/data/roadmap";
import { useReveal } from "@/hooks/use-reveal";
import finxShot from "@/assets/projects/finx.webp";
import tripCaptainShot from "@/assets/projects/tripcaptain.webp";
import settleShot from "@/assets/projects/settle.webp";
import mywayaroundShot from "@/assets/projects/mywayaround.webp";


interface Project {
  title: string;
  subtitle: string;
  endpoint: string;
  slotId: string;
  description: string;
  features: string[];
  tech: string[];
  liveUrl: string;
  /** Short capability signals so cards don't all read the same. */
  signals: string[];
  /** Screenshot shown by default; the frame scrolls for full-page captures. */
  screenshot?: string;
  /** True when the site blocks iframe embedding (X-Frame-Options), so no live preview. */
  noEmbed?: boolean;
}

const projects: Project[] = [
  {
    title: "FinX", subtitle: "AI-powered personal finance", endpoint: "finx.werde.app", slotId: "p-finx",
    description: "My flagship applied-AI product. Track expenses, investments, budgets and trips in one place, with an LLM that auto-categorizes transactions straight from your Gmail and SMS — real users, real data.",
    features: ["LLM auto-categorization from Gmail & SMS", "Unified expenses, investments, budgets & trips", "The base for a fine-tuned text classifier", "AI-assisted insights and summaries"],
    signals: ["LLM auto-categorization", "Gmail + SMS ingestion", "Real users"],
    tech: ["React", "TypeScript", "Supabase", "LLM", "Framer Motion"], liveUrl: "https://finx.werde.app/", screenshot: finxShot,
  },
  {
    title: "Settle", subtitle: "Group expenses, sorted — and agent-accessible", endpoint: "settle.werde.app", slotId: "p-settle",
    description: "A Splitwise alternative with more of the features people actually ask for — and the first of my products to ship its own MCP server, so Claude and ChatGPT can read balances and log expenses on your behalf.",
    features: ["MCP server live in Claude & ChatGPT", "14 read tools, 3 deliberately narrow write tools", "OAuth-scoped to only the groups you're in", "Guided add-expense that previews before it writes", "Flexible bill splitting (equal, shares, exact)", "Automatic balance calculations and settle-up flow"],
    signals: ["MCP server + OAuth", "Multi-party balances", "Settle-up flow"],
    tech: ["React", "TypeScript", "Supabase", "MCP", "OAuth", "Edge Functions"], liveUrl: "https://settle.werde.app/", screenshot: settleShot,
  },
  {
    title: "mywayaround", subtitle: "Full-stack travel journal", endpoint: "mywayaround.blog", slotId: "p-mwa",
    description: "A complete, live travel-journal product — auth, newsletter, a content Studio and a '5 questions to your matched trip' planning quiz, all on a Supabase backend. A strong end-to-end full-stack proof point.",
    features: ["Auth, newsletter and a content Studio", "“5 questions → matched trip” planning quiz", "Supabase backend with real content", "Its own MCP server is in progress"],
    signals: ["Full-stack + auth", "Content Studio", "Trip-matching quiz"],
    tech: ["React", "Supabase", "Auth", "TypeScript"], liveUrl: "https://mywayaround.blog/", noEmbed: true, screenshot: mywayaroundShot,
  },
  {
    title: "Trip Captain", subtitle: "OpenAI-powered trip planning", endpoint: "tripcaptain.werde.app", slotId: "p-trip",
    description: "An intelligent travel-planning platform built directly on the OpenAI API. Enter your preferences, budget and dates to get a comprehensive itinerary — accommodations, activities and local gems included.",
    features: ["AI itinerary generation via the OpenAI API", "Real-time collaboration for group trips", "Smart budget optimization", "Weather-aware planning & local recommendations"],
    signals: ["OpenAI API", "Group collaboration", "Weather-aware"],
    tech: ["React", "TypeScript", "Supabase", "OpenAI API", "Framer Motion"], liveUrl: "https://tripcaptain.werde.app/", screenshot: tripCaptainShot,
  },
  {
    title: "Wardrobe", subtitle: "AI styling assistant", endpoint: "wardrobe.werde.app", slotId: "p-wardrobe",
    description: "A styling app that digitizes your wardrobe and generates AI outfit recommendations by weather, occasion and personal taste — learning from your choices to get more personal over time.",
    features: ["Digital wardrobe organization", "AI/ML outfit recommendations", "Weather & occasion-based styling", "Style analytics and insights"],
    signals: ["AI/ML recommendations", "Learns your taste", "Image-heavy UI"],
    tech: ["React", "TypeScript", "Supabase", "AI/ML", "Framer Motion"], liveUrl: "https://wardrobe.werde.app/",
  },
];

/** Virtual desktop viewport the live preview is rendered at, then scaled to fit. */
const VIEWPORT_W = 1280;
const VIEWPORT_H = Math.round((VIEWPORT_W * 9) / 16); // 720 — matches the 16/9 frame

function ProjectMedia({ p, on, onToggle }: { p: Project; on: boolean; onToggle: () => void }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);
  const [canScroll, setCanScroll] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // The frame has a fixed aspect-ratio, so a ResizeObserver alone never fires
  // when the lazy image loads — measure() is also called from the img's onLoad.
  const measure = useCallback(() => {
    const el = frameRef.current;
    if (!el) return;
    setScale(el.clientWidth / VIEWPORT_W);
    setCanScroll(el.scrollHeight > el.clientHeight + 4);
  }, []);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure, on, p.screenshot]);

  const canPreview = !p.noEmbed;
  // Only hint at scrolling while there is still something below the fold.
  const showScrollHint = !on && canScroll && !scrolled;

  return (
    <div className="proj-media" style={{ position: "relative", overflow: "hidden", border: "1px solid var(--border)", borderRadius: 20, background: "var(--solid)", boxShadow: "0 30px 70px -40px rgba(0,0,0,0.9)" }}>
      {/* Browser chrome */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "11px 14px", borderBottom: "1px solid var(--border)", background: "var(--surface)" }}>
        <span style={{ width: 9, height: 9, borderRadius: 999, background: "#3a3a42" }} />
        <span style={{ width: 9, height: 9, borderRadius: 999, background: "#3a3a42" }} />
        <span style={{ width: 9, height: 9, borderRadius: 999, background: "#3a3a42" }} />
        <span className="mono" style={{ marginLeft: 6, flex: 1, fontSize: 11.5, color: "var(--faint)", background: "var(--surface)", borderRadius: 6, padding: "4px 10px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.endpoint}</span>
        {canPreview && (
          <button onClick={onToggle} className="mono" style={{ display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer", border: `1px solid ${on ? "var(--border)" : "var(--border-strong)"}`, background: on ? "var(--surface2)" : "color-mix(in srgb,var(--accent) 14%,transparent)", color: on ? "var(--dim)" : "var(--accent)", fontSize: 11, borderRadius: 999, padding: "5px 10px", whiteSpace: "nowrap" }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: "#4ade80", animation: "livePulse 2.4s ease-in-out infinite" }} />
            {on ? "screenshot" : "live preview"}
          </button>
        )}
      </div>

      {/* Viewport */}
      <div
        ref={frameRef}
        className={on ? undefined : "proj-scroll"}
        onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 8)}
        style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", background: "var(--solid)", overflowX: "hidden", overflowY: on ? "hidden" : "auto" }}
      >
        {on ? (
          <iframe
            src={p.liveUrl}
            title={`${p.title} live preview`}
            loading="lazy"
            style={{ position: "absolute", top: 0, left: 0, width: VIEWPORT_W, height: VIEWPORT_H, border: 0, display: "block", background: "#fff", transform: `scale(${scale})`, transformOrigin: "top left" }}
          />
        ) : p.screenshot ? (
          // Full-page captures are taller than the frame — the panel scrolls.
          <img src={p.screenshot} alt={`${p.title} screenshot`} loading="lazy" decoding="async" onLoad={measure} style={{ width: "100%", height: "auto", display: "block" }} />
        ) : p.noEmbed ? (
          <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, background: "linear-gradient(160deg,var(--surface2),transparent)", color: "var(--text)" }}>
            <div style={{ width: 46, height: 46, borderRadius: 12, background: "color-mix(in srgb,var(--accent) 14%,transparent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.8"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><path d="M15 3h6v6M10 14 21 3" /></svg>
            </div>
            <p className="mono" style={{ fontSize: 12, color: "var(--faint)", margin: 0, textAlign: "center", padding: "0 20px", lineHeight: 1.5 }}>
              This site opens in its own tab —<br />embedded preview is blocked. <span style={{ color: "var(--accent)" }}>Open {p.endpoint} →</span>
            </p>
          </a>
        ) : (
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, background: "linear-gradient(160deg,var(--surface2),transparent)" }}>
            <div style={{ width: 46, height: 46, borderRadius: 12, background: "color-mix(in srgb,var(--accent) 14%,transparent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" /></svg>
            </div>
            <p className="mono" style={{ fontSize: 12, color: "var(--faint)", margin: 0, textAlign: "center", padding: "0 16px" }}>Click <span style={{ color: "var(--accent)" }}>live preview</span> to load {p.title}</p>
          </div>
        )}

      </div>

      {/* Affordances: visitors can't discover scroll or the live preview on their own */}
      {(showScrollHint || (canPreview && p.screenshot && !on)) && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "10px 12px", pointerEvents: "none", background: "linear-gradient(0deg, var(--solid) 55%, transparent)" }}>
          <span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 10.5, color: "var(--mute)", opacity: showScrollHint ? 1 : 0, transition: "opacity 0.3s ease" }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={{ animation: "typingBounce 1.6s ease-in-out infinite" }} aria-hidden="true">
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
            scroll to see the full page
          </span>

          {canPreview && p.screenshot && !on && (
            <button
              onClick={onToggle}
              className="mono preview-cta"
              aria-label={`Load live preview of ${p.title}`}
              style={{ pointerEvents: "auto", display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer", border: "1px solid var(--border-strong)", background: "color-mix(in srgb,var(--accent) 14%,transparent)", color: "var(--accent)", borderRadius: 999, padding: "7px 13px", fontSize: 11, fontWeight: 500, whiteSpace: "nowrap" }}
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              click for live preview
            </button>
          )}
        </div>
      )}
    </div>
  );
}

const Projects = () => {
  useReveal();
  const [preview, setPreview] = useState<Record<string, boolean>>({});
  const toggle = (id: string) => setPreview((p) => ({ ...p, [id]: !p[id] }));

  return (
    <Layout>
      <div className="wrap">
        <section className="pg-hero reveal">
          <div className="eyebrow">Projects / {projects.length} live</div>
          <h1 className="section-title">Real products, <span className="orange">in real hands.</span></h1>
          <p className="pg-lede">Each one is live and used. Hit <strong>live preview</strong> to see any of them running right here.</p>
        </section>

        <section className="proj-list">
          {projects.map((p, i) => {
            const on = !!preview[p.slotId];
            return (
              <article key={p.slotId} className={"proj-item reveal" + (i % 2 === 1 ? " flip" : "")}>
                <div className="proj-media-col">
                  <ProjectMedia p={p} on={on} onToggle={() => toggle(p.slotId)} />
                </div>
                <div className="proj-text">
                  <span className="proj-num">{String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
                  <h2>{p.title}</h2>
                  <p className="proj-sub">{p.subtitle}</p>
                  <div className="proj-signals">{p.signals.map((sg) => <span key={sg}>{sg}</span>)}</div>
                  <p>{p.description}</p>
                  <ul className="proj-feats">{p.features.map((ft) => <li key={ft}>{ft}</li>)}</ul>
                  <div className="tag-row" style={{ marginBottom: 26 }}>{p.tech.map((t) => <b key={t}>{t}</b>)}</div>
                  <a className="pg-btn solid" href={p.liveUrl} target="_blank" rel="noopener noreferrer">Visit live site <span>↗</span></a>
                </div>
              </article>
            );
          })}
        </section>

        <section className="pg-sec reveal">
          <div className="pg-head"><div><div className="eyebrow">On the workbench</div><h2>What I'm building next.</h2></div></div>
          <div className="cell-grid c3" style={{ border: 0, gap: 16 }}>
            {building.map((b) => (
              <div key={b.title} className="next-card" style={{ padding: 28 }}>
                <div className="top"><span><i />{b.status}</span><span>{b.eta}</span></div>
                <h3>{b.title}</h3>
                <p>{b.description}</p>
                <div className="tag-row">{b.tech.map((t) => <b key={t}>{t}</b>)}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Projects;
