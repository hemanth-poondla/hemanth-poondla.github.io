import { Link } from "react-router-dom";

export function Cta() {
  return (
    <section className="contact" id="contact">
      <div className="wrap cta-grid">
        <div>
          <h2>Let's build<br />something useful.</h2>
          <p>I'm looking for AI products with real users and teams that care about the details. Tell me what you're trying to make work.</p>
        </div>
        <Link className="contact-action" to="/contact"><span>Get in touch</span><span>↗</span></Link>
      </div>
    </section>
  );
}
