import { useState } from "react";
import { loadCal, currentTheme } from "@/lib/cal";

/**
 * Booking buttons for the Contact sidebar.
 *
 * Clicking opens Cal.com in a modal over the site. If the embed can't load —
 * blocked, offline, timed out — the click opens the hosted booking page in a
 * new tab instead, so the button never dead-ends.
 */

/** Your cal.com username. The two event slugs below must exist on that account. */
const CAL_HANDLE = "hemanth-poondla";

const MEETINGS = [
  { slug: `${CAL_HANDLE}/15min`, duration: "15 minutes", kind: "quick chat" },
  { slug: `${CAL_HANDLE}/45min`, duration: "45 minutes", kind: "deep dive" },
] as const;

export function BookingCard() {
  const [busy, setBusy] = useState<string | null>(null);

  const open = async (slug: string) => {
    if (busy) return;
    setBusy(slug);
    try {
      const cal = await loadCal();
      cal("modal", { calLink: slug, config: { theme: currentTheme() } });
    } catch (err) {
      console.error("Cal embed unavailable, opening the hosted page instead:", err);
      window.open(`https://cal.com/${slug}`, "_blank", "noopener,noreferrer");
    } finally {
      setBusy(null);
    }
  };

  return (
    <p className="book-line">
      Prefer a call? Book{" "}
      {MEETINGS.map((m, k) => (
        <span key={m.slug}>
          {k > 0 && " or "}
          <button onClick={() => open(m.slug)} disabled={busy === m.slug} aria-label={`Book a ${m.duration} ${m.kind} with Hemanth`}>
            {m.duration}
          </button>
        </span>
      ))}
      .
    </p>
  );
}
