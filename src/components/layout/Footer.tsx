import { Link } from "react-router-dom";

const pages = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Work", path: "/work" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

export function Footer() {
  return (
    <footer className="fx fx-foot">
      <div className="fx-wrap fx-foot-row">
        <p className="fx-cap">© {new Date().getFullYear()} Hemanth Poondla / made with intent</p>
        <nav className="fx-foot-nav" aria-label="Footer">
          {pages.map((p) => (
            <Link key={p.path} to={p.path} className="fx-label">{p.name}</Link>
          ))}
          <a className="fx-label" href="/resume.pdf" download="Hemanth_Poondla_Resume.pdf">Résumé ↓</a>
          <a className="fx-label" href="https://github.com/hemanth-poondla" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a className="fx-label" href="https://linkedin.com/in/hemanth-poondla" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a className="fx-label" href="mailto:poondlahemanth1@gmail.com">Email ↗</a>
          <a className="fx-label" href="#top">Back to top ↑</a>
        </nav>
      </div>
    </footer>
  );
}
