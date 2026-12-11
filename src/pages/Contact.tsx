import { useRef, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { BookingCard } from "@/components/BookingCard";
import { useReveal } from "@/hooks/use-reveal";
import { useToast } from "@/hooks/use-toast";

const WEB3FORMS_ACCESS_KEY = "733101df-ea65-4f6f-8e6f-fa0d6a1fa8c0";

const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const fieldStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "0 14px",
  background: "var(--field)",
  border: "1px solid var(--line2)",
  borderRadius: 10,
  color: "var(--text)",
  fontSize: 14,
  fontFamily: "var(--sans)",
};
const labelStyle: React.CSSProperties = { display: "block", fontSize: 14, fontWeight: 500, color: "var(--dim)", marginBottom: 7 };

const Contact = () => {
  useReveal();
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [message, setMessage] = useState("");
  const reduced = useRef(prefersReduced());
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const startedAt = Date.now();
    setStatus("sending");

    const formData = new FormData(form);
    const senderEmail = String(formData.get("email") || "");
    const senderName = String(formData.get("name") || "");

    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("from_name", "Portfolio Contact Form");
    // So replying in Gmail goes back to the sender, not to Web3Forms.
    formData.append("replyTo", senderEmail);
    if (!String(formData.get("subject") || "").trim()) {
      formData.set("subject", `Portfolio enquiry from ${senderName || "a visitor"}`);
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
      const data = await response.json();

      // Only ever show the confirmation when the API genuinely accepted it —
      // a silent false success is what hid an earlier delivery problem.
      if (!response.ok || !data?.success) {
        console.error("Web3Forms rejected the submission:", { status: response.status, data });
        setStatus("idle");
        toast({
          title: "Message not sent",
          description: data?.message || `The form service returned an error (${response.status}). Please email me directly.`,
          variant: "destructive",
        });
        return;
      }

      // Let the packet finish its flight before the landing, even on a fast
      // network — otherwise the animation is over before it's seen.
      const flightRemaining = reduced.current ? 0 : Math.max(0, 1500 - (Date.now() - startedAt));
      window.setTimeout(() => {
        setStatus("sent");
        form.reset();
        setMessage("");
      }, flightRemaining);
    } catch (error) {
      console.error("Contact form network error:", error);
      setStatus("idle");
      toast({
        title: "Couldn't reach the form service",
        description: "Please check your connection, or email me directly at poondlahemanth1@gmail.com.",
        variant: "destructive",
      });
    }
  };

  return (
    <Layout>
      <div className="wrap">
        <section className="pg-hero reveal">
          <div className="eyebrow">Contact</div>
          <h1 className="section-title">Let's build something.</h1>
          <p className="pg-lede">A role, a project or an idea? Send a message and I'll usually reply within a day or two.</p>
        </section>

        <section className="contact-wrap">
        {/* Form */}
        <div className="cpanel">
          {/* ambient accent glow */}
          <div style={{ position: "absolute", top: -80, right: -60, width: 240, height: 240, borderRadius: "50%", background: "radial-gradient(circle, var(--glow1), transparent 65%)", filter: "blur(30px)", pointerEvents: "none" }} />

          {status === "sending" ? (
            <div style={{ position: "relative", minHeight: 320, display: "flex", alignItems: "center", justifyContent: "center" }} role="status" aria-live="polite">
              <p style={{ fontSize: 17, margin: 0, color: "var(--dim)" }}>Sending your message…</p>
            </div>
          ) : status === "sent" ? (
            <div style={{ position: "relative", minHeight: 320, display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 10 }} role="status" aria-live="polite">
              <h2 style={{ fontSize: 34, margin: 0 }}>Message sent.</h2>
              <p style={{ fontSize: 16, color: "var(--dim)", margin: "0 0 14px", lineHeight: 1.6, maxWidth: 380 }}>Thanks for writing. I'll reply within a day or two.</p>
              <button onClick={() => setStatus("idle")} className="pg-btn" style={{ cursor: "pointer" }}>Send another</button>
            </div>
          ) : (
            <div style={{ position: "relative" }}>
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {/* honeypot — bots fill this, humans never see it */}
                <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", width: 1, height: 1, opacity: 0, pointerEvents: "none" }} />

                <div className="form-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div>
                    <label htmlFor="cf-name" style={labelStyle}>Name</label>
                    <input id="cf-name" name="name" autoComplete="name" required placeholder="Your name" className="cf-field" style={{ ...fieldStyle, height: 46 }} />
                  </div>
                  <div>
                    <label htmlFor="cf-email" style={labelStyle}>Email</label>
                    <input id="cf-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className="cf-field" style={{ ...fieldStyle, height: 46 }} />
                  </div>
                </div>
                <div>
                  <label htmlFor="cf-subject" style={labelStyle}>Subject</label>
                  <input id="cf-subject" name="subject" required placeholder="What's on your mind?" className="cf-field" style={{ ...fieldStyle, height: 46 }} />
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                    <label htmlFor="cf-message" style={labelStyle}>Message</label>
                    <span style={{ fontSize: 13, color: message.length > 0 ? "var(--mute)" : "var(--faint)" }}>{message.length} characters</span>
                  </div>
                  <textarea id="cf-message" name="message" required rows={5} placeholder="Tell me about it…" value={message} onChange={(e) => setMessage(e.target.value)} className="cf-field" style={{ ...fieldStyle, padding: "12px 14px", resize: "none" }} />
                </div>

                <button type="submit" className="cf-send" style={{ height: 50, border: "none", borderRadius: 12, background: "var(--accent)", color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 9, boxShadow: "0 12px 30px -14px color-mix(in srgb,var(--accent) 14%,transparent)" }}>
                  Send message
                  <svg className="cf-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m22 2-7 20-4-9-9-4 20-7Z" /></svg>
                </button>

                {/* fallback so an enquiry is never lost if the form service fails */}
                <p style={{ fontSize: 14, color: "var(--mute)", margin: 0 }}>
                  Or email <a href="mailto:poondlahemanth1@gmail.com" style={{ color: "var(--accent)" }}>poondlahemanth1@gmail.com</a>
                </p>
              </form>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="cinfo">
          <div className="cinfo-row"><span className="pg-mono">Email</span><a href="mailto:poondlahemanth1@gmail.com">poondlahemanth1@gmail.com</a></div>
          <div className="cinfo-row"><span className="pg-mono">Location</span><p>Hyderabad, India</p></div>
          <div className="cinfo-row">
            <span className="pg-mono">Elsewhere</span>
            <p><a href="https://github.com/hemanth-poondla" target="_blank" rel="noopener noreferrer">GitHub ↗</a></p>
            <p><a href="https://linkedin.com/in/hemanth-poondla" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></p>
          </div>
          <div className="cinfo-row">
            <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: 999, background: "var(--signal)", animation: "livePulse 2.4s ease-in-out infinite" }} />
              <span style={{ fontSize: 15, fontWeight: 600 }}>Open to work</span>
            </div>
            <p style={{ fontSize: 14, color: "var(--muted)" }}>GenAI engineering roles, remote or in Hyderabad.</p>
            <BookingCard />
          </div>
        </div>
        </section>
      </div>
    </Layout>
  );
};

export default Contact;
