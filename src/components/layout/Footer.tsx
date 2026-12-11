import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const pages = [
  { name: "Home", path: "/" },
  { name: "Work", path: "/work" },
  { name: "Projects", path: "/projects" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const timeFmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" });

/** Hyderabad local time, so the footer shows something that is actually true right now. */
function useHyderabadTime() {
  const [now, setNow] = useState(() => timeFmt.format(new Date()));
  useEffect(() => {
    const id = window.setInterval(() => setNow(timeFmt.format(new Date())), 30000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

export function Footer() {
  const time = useHyderabadTime();
  return (
    <footer className="fx fx-foot">
      <div className="fx-wrap fx-foot-grid">
        <div>
          <p className="fx-label">Pages</p>
          <nav className="fx-foot-nav" aria-label="Footer pages">
            {pages.map((p) => (
              <Link key={p.path} to={p.path}>{p.name}</Link>
            ))}
          </nav>
        </div>
        <div>
          <p className="fx-label">Elsewhere</p>
          <nav className="fx-foot-nav" aria-label="Footer links">
            <a href="/resume.pdf" download="Hemanth_Poondla_Resume.pdf">Résumé (PDF)</a>
            <a href="https://github.com/hemanth-poondla" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="https://linkedin.com/in/hemanth-poondla" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href="mailto:poondlahemanth1@gmail.com">Email</a>
          </nav>
        </div>
        <p className="fx-cap fx-foot-note">
          © {new Date().getFullYear()} Hemanth Poondla
          <br />
          Hyderabad, <span className="mono">{time}</span> local time
          <br />
          <a href="#top">Back to top ↑</a>
        </p>
      </div>
    </footer>
  );
}
