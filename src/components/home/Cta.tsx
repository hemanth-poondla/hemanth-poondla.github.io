import { Link } from "react-router-dom";

export function Cta() {
  return (
    <section className="contact" id="contact">
      <div className="wrap cta-grid">
        <div>
          <h2>Let's build<br />something useful.</h2>
          <p>I'm looking for a team building AI products with real users. Send a note and I'll reply.</p>
        </div>
        <Link className="contact-action" to="/contact"><span>Get in touch</span><span>↗</span></Link>
      </div>
    </section>
  );
}
