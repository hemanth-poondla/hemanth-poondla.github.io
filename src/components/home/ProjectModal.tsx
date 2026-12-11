import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { startScroll, stopScroll } from "@/components/SmoothScroll";
import type { Build } from "@/data/builds";

const sections = [
  ["01 / The problem", "problem"],
  ["02 / The architecture", "architecture"],
  ["03 / The important decision", "decision"],
  ["04 / The product", "outcome"],
] as const;

export function ProjectModal({ build, onClose }: { build: Build | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!build) return;
    const opener = document.activeElement as HTMLElement | null;
    stopScroll();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      startScroll();
      document.body.style.overflow = "";
      opener?.focus?.();
    };
  }, [build]);

  // Esc closes; Tab stays inside the dialog.
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") return onClose();
    if (e.key !== "Tab") return;
    const f = dialogRef.current?.querySelectorAll<HTMLElement>("button, a[href]");
    if (!f?.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <AnimatePresence>
      {build && (
        <motion.div
          className="modal-backdrop open"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
          onKeyDown={onKeyDown}
        >
          <motion.div
            ref={dialogRef}
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modalTitle"
            data-lenis-prevent
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: 0.34, ease: [0.22, 0.75, 0.18, 1] }}
          >
            <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Close dialog">
              ×
            </button>
            <div className="modal-kicker">{build.category}</div>
            <h3 id="modalTitle">{build.title}</h3>
            <p>{build.lead}</p>
            <div className="modal-route-label">THE DATA JOURNEY</div>
            <div className="modal-flow">
              {build.flow.map((step, i) => (
                <span key={step} style={{ display: "contents" }}>
                  {i > 0 && <span className="modal-flow-arrow">→</span>}
                  <span className="modal-flow-step">{step}</span>
                </span>
              ))}
            </div>
            <div className="modal-meta">
              {build.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="modal-sections">
              {sections.map(([label, field]) => (
                <div key={field}>
                  <h4>{label}</h4>
                  <p>{build[field]}</p>
                </div>
              ))}
            </div>
            {build.url && (
              <a className="modal-link" href={build.url} target="_blank" rel="noreferrer">
                Open {build.title} ↗
              </a>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
