import { Link } from "react-router-dom";

export function Cta() {
  return (
    <>
<section className="contact" id="contact"><div className="wrap cta-grid"><div><div className="eyebrow">07 / Your problem is the next route</div><h2>Let's build<br />something useful.</h2><p>I'm interested in AI products with real users, hard engineering problems and teams that care about the details. Tell me what you are trying to make work.</p></div><Link className="contact-action" to="/contact"><span>Start a conversation</span><span>↗</span></Link></div></section>
    </>
  );
}
