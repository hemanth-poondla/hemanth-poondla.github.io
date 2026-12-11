import { useState, useRef, useEffect, useCallback } from "react";
import { MessageCircle, X, Send } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  /** Rejected by the Worker — stays in the transcript, never replayed upstream. */
  excluded?: boolean;
  /** A fresh model reply is shown a line at a time instead of all at once. */
  fresh?: boolean;
}

/**
 * Cloudflare Worker that holds the Groq API key server-side.
 * The key must never live in this bundle — see worker/README.md.
 */
const CHAT_API_URL = "https://hp-chat.poondlahemanth1.workers.dev";

// The system prompt lives in the Worker, not here, so a caller can't replace it.

const SUGGESTIONS = [
  "Walk me through his projects",
  "What did he build at Temenos?",
  "Can I get his résumé?",
];

const RESUME_URL = "/resume.pdf";

// Turn markdown links and bare URLs in a reply into clickable links — so the
// résumé link the assistant shares is actually downloadable.
const LINK_RE = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s)]+)/g;
function RichText({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  let last = 0;
  let key = 0;
  let m: RegExpExecArray | null;
  LINK_RE.lastIndex = 0;
  while ((m = LINK_RE.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    const isMd = m[1] != null;
    let url = isMd ? m[2] : m[3];
    let trail = "";
    if (!isMd) {
      // Don't swallow trailing sentence punctuation into the URL.
      const t = url.match(/[.,;:!?)]+$/);
      if (t) { trail = t[0]; url = url.slice(0, url.length - trail.length); }
    }
    const label = isMd ? m[1] : url;
    const isPdf = /\.pdf($|[?#])/i.test(url);
    nodes.push(
      <a key={key++} href={url} target="_blank" rel="noopener noreferrer" download={isPdf ? "" : undefined}
        style={{ color: "var(--accent)", fontWeight: 600, textDecoration: "underline", wordBreak: "break-word" }}>
        {label}
      </a>
    );
    if (trail) nodes.push(trail);
    last = LINK_RE.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

/** Split a reply into the pieces that appear one by one: its lines, or sentences for one long block. */
function toLines(text: string): string[] {
  const lines = text.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  if (lines.length > 1) return lines;
  const sentences = text.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g)?.map((x) => x.trim()).filter(Boolean) ?? [text];
  return sentences.length > 1 ? sentences : lines;
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Shows a reply one line at a time, each line fading in; calls onTick so the chat stays scrolled to the end. */
function LineReveal({ text, onTick }: { text: string; onTick: () => void }) {
  const lines = toLines(text);
  const [shown, setShown] = useState(prefersReducedMotion() ? lines.length : 1);

  useEffect(() => {
    onTick();
    if (shown >= lines.length) return;
    const t = window.setTimeout(() => setShown((n) => n + 1), 420);
    return () => window.clearTimeout(t);
  }, [shown, lines.length, onTick]);

  return (
    <>
      {lines.slice(0, shown).map((line, i) => (
        <div key={i} className="chat-line" style={{ marginTop: i ? 8 : 0 }}>
          <RichText text={line} />
        </div>
      ))}
    </>
  );
}

/** Small HP monogram avatar — branded, not a generic robot. */
function Avatar({ size = 36 }: { size?: number }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: 0,
        background: "var(--accent)",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <span className="mono" style={{ fontSize: size * 0.36, fontWeight: 700, color: "#111310", letterSpacing: "0.02em" }}>HP</span>
    </span>
  );
}

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(() => {
    const hasBeenClosed = localStorage.getItem("chatbot-closed");
    const isDesktop = typeof window !== "undefined" && window.innerWidth > 820;
    // Don't auto-open on mobile (covers the page) or on /contact (competes with the form).
    const onContact = typeof window !== "undefined" && window.location.pathname.startsWith("/contact");
    return !hasBeenClosed && isDesktop && !onContact;
  });
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi — I'm Hemanth's portfolio assistant. Ask me about his GenAI work, any of his projects, his experience at Temenos — or grab his résumé." },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem("chatbot-closed", "true");
  };

  const scrollToEnd = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  useEffect(scrollToEnd, [messages, isLoading, scrollToEnd]);

  const send = async (text: string) => {
    const userMessage = text.trim();
    if (!userMessage || isLoading) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      // No API key here by design — the Worker adds it server-side.
      const response = await fetch(CHAT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            ...messages.filter((m) => !m.excluded).map((m) => ({ role: m.role, content: m.content })),
            { role: "user", content: userMessage },
          ],
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.reply) {
        console.error("Chat proxy error:", { status: response.status, data });
        // The Worker owns this copy — only fall back if there was no JSON body at all.
        const fallback = data?.error || "That one got away from me. Try again?";
        // A 400 means the Worker rejected the content of that turn, so drop it from
        // the replayed history — left in, it re-trips the filter on every later send
        // and traps the session. A 429/500/502 is a service failure and the question
        // itself was fine, so that turn stays for context on retry.
        const dropTurn = response.status === 400;
        setMessages((prev) => {
          const last = prev.map((m) => m.role).lastIndexOf("user");
          const kept =
            dropTurn && last !== -1
              ? prev.map((m, i) => (i === last ? { ...m, excluded: true } : m))
              : prev;
          return [...kept, { role: "assistant", content: fallback, excluded: true }];
        });
        return;
      }

      setMessages((prev) => [...prev, { role: "assistant", content: data.reply, fresh: true }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Can't reach me from here. Check your connection?", excluded: true },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  /** Bounce an attachment attempt with a reply in the assistant's voice. */
  const refuseAttachment = () => {
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: "Nice try, mate — no files or screenshots here. Words only.", excluded: true },
    ]);
  };

  // This is a text assistant: there's no file input, but a clipboard image or a
  // dragged file are the two ways one arrives anyway. Pasted *text* still works.
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const items = Array.from(e.clipboardData?.items ?? []);
    if (items.some((item) => item.kind === "file")) {
      e.preventDefault();
      refuseAttachment();
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    if (e.dataTransfer?.types?.includes("Files")) {
      e.preventDefault();
      refuseAttachment();
    }
  };

  const showSuggestions = messages.length === 1 && !isLoading;

  return (
    <>
      {/* Floating launcher */}
      <button
        onClick={() => (isOpen ? handleClose() : setIsOpen(true))}
        aria-label={isOpen ? "Close assistant" : "Open assistant"}
        className="chat-fab"
        style={{
          position: "fixed",
          bottom: "max(24px, env(safe-area-inset-bottom))",
          right: "max(24px, env(safe-area-inset-right))",
          zIndex: 60,
          width: 54,
          height: 54,
          borderRadius: 0,
          border: "none",
          background: isOpen ? "var(--solid)" : "var(--accent)",
          color: isOpen ? "var(--text)" : "#111310",
          boxShadow: isOpen ? "var(--shadow)" : "0 16px 40px -12px color-mix(in srgb,var(--accent) 70%,transparent)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          outline: isOpen ? "1px solid var(--border)" : "none",
          transition: "transform 0.2s ease",
        }}
      >
        {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {/* Panel */}
      {isOpen && (
        <div
          className="chatwin"
          onDragOver={(e) => { if (e.dataTransfer?.types?.includes("Files")) e.preventDefault(); }}
          onDrop={handleDrop}
          style={{
            position: "fixed",
            bottom: "calc(max(24px, env(safe-area-inset-bottom)) + 66px)",
            right: "max(24px, env(safe-area-inset-right))",
            zIndex: 60,
            width: 372,
            maxWidth: "calc(100vw - 32px)",
            background: "var(--solid)",
            border: "1px solid var(--border)",
            borderRadius: 0,
            boxShadow: "var(--shadow)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            animation: "fadeUp 0.28s cubic-bezier(0.2,0.7,0.2,1) both",
          }}
        >
          {/* Header */}
          <div style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)", padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}>
            <Avatar size={38} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.03em", margin: 0, color: "var(--text)" }}>Ask about Hemanth</h3>
              <p className="mono" style={{ fontSize: 9.5, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--mute)", margin: "4px 0 0", display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 6, height: 6, borderRadius: 999, background: "var(--signal)", animation: "livePulse 2.4s ease-in-out infinite" }} />
                trained on his real work
              </p>
            </div>
            {/* Always-available résumé, regardless of how the assistant phrases things */}
            <a
              href={RESUME_URL}
              download="Hemanth_Poondla_Resume.pdf"
              className="mono"
              aria-label="Download Hemanth's résumé (PDF)"
              style={{ flexShrink: 0, display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 11px", borderRadius: 0, border: "1px solid var(--border-strong)", background: "transparent", color: "var(--accent)", fontSize: 10, letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 500, textDecoration: "none" }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M12 3v13M7 11l5 5 5-5M5 21h14" /></svg>
              Résumé
            </a>
          </div>

          {/* Messages */}
          <div ref={scrollRef} style={{ height: 330, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 14 }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ display: "flex", gap: 8, justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
                {msg.role === "assistant" && <Avatar size={26} />}
                <div
                  style={{
                    maxWidth: "80%",
                    padding: "10px 13px",
                    borderRadius: 0,
                    fontSize: 13.5,
                    lineHeight: 1.55,
                    whiteSpace: "pre-wrap",
                    background: msg.role === "user" ? "var(--accent)" : "var(--surface2)",
                    color: msg.role === "user" ? "#111310" : "var(--text)",
                    borderLeft: msg.role === "assistant" ? "2px solid var(--accent)" : "none",
                  }}
                >
                  {msg.role === "assistant" ? (msg.fresh ? <LineReveal text={msg.content} onTick={scrollToEnd} /> : <RichText text={msg.content} />) : msg.content}
                </div>
              </div>
            ))}

            {isLoading && (
              <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
                <Avatar size={26} />
                <div style={{ background: "var(--surface2)", padding: "12px 14px", borderRadius: 0, borderLeft: "2px solid var(--accent)", display: "flex", gap: 5 }}>
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: 999,
                        background: "var(--mute)",
                        animation: "typingBounce 1.2s ease-in-out infinite",
                        animationDelay: `${i * 0.15}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Suggested prompts */}
            {showSuggestions && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7, paddingLeft: 34 }}>
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="mono"
                    style={{
                      cursor: "pointer",
                      fontSize: 11,
                      padding: "7px 11px",
                      borderRadius: 0,
                      border: "1px solid var(--border-strong)",
                      background: "transparent",
                      color: "var(--accent)",
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => { e.preventDefault(); send(input); }}
            style={{ padding: 12, borderTop: "1px solid var(--border)", display: "flex", gap: 8 }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onPaste={handlePaste}
              placeholder="Ask anything about his work..."
              disabled={isLoading}
              style={{ flex: 1, height: 42, padding: "0 14px", background: "var(--field)", border: "1px solid var(--border)", borderRadius: 0, color: "var(--text)", fontSize: 13.5, fontFamily: "inherit", boxSizing: "border-box" }}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send"
              style={{ width: 42, height: 42, flexShrink: 0, borderRadius: 0, border: "none", background: "var(--accent)", color: "#111310", cursor: isLoading || !input.trim() ? "default" : "pointer", opacity: isLoading || !input.trim() ? 0.55 : 1, display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
