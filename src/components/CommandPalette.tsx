import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { startScroll, stopScroll } from "@/components/SmoothScroll";

const items = [
  { label: "Home", to: "/" },
  { label: "The code-review walkthrough", to: "/#journey" },
  { label: "Things I have built", to: "/#builds" },
  { label: "Work", to: "/work" },
  { label: "Projects", to: "/projects" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const results = useMemo(() => items.filter((i) => i.label.toLowerCase().includes(query.toLowerCase())), [query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setIndex(0);
    stopScroll();
    requestAnimationFrame(() => inputRef.current?.focus());
    return () => startScroll();
  }, [open]);

  const go = (to: string) => {
    onClose();
    navigate(to);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="command-backdrop open"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            className="command"
            role="dialog"
            aria-modal="true"
            aria-label="Jump to a chapter"
            data-lenis-prevent
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 0.75, 0.18, 1] }}
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setIndex((i) => Math.min(results.length - 1, i + 1));
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setIndex((i) => Math.max(0, i - 1));
              }
              if (e.key === "Enter" && results[index]) go(results[index].to);
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIndex(0);
              }}
              placeholder="Jump to a chapter…"
              aria-label="Search sections"
            />
            <div className="command-list">
              {results.map((r, i) => (
                <button key={r.to} className={i === index ? "hot" : ""} onMouseEnter={() => setIndex(i)} onClick={() => go(r.to)}>
                  {r.label}
                </button>
              ))}
              {!results.length && <div className="command-hint">Nothing matches. Try “work” or “route”.</div>}
            </div>
            <div className="command-hint">ESC TO CLOSE · ↑↓ TO MOVE · ENTER TO JUMP · CTRL / ⌘ + K TO OPEN</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
