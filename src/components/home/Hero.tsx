/** A real artifact instead of decoration: the sanitised diff from the code-review walkthrough and one finding. */
function HeroArt() {
  return (
    <figure className="fx-art fx-rise d4 hero-code" aria-label="A sanitised code-review example">
      <div className="fx-art-bar fx-label"><span>AccountsController.js</span><span>+8 −3</span></div>
      <pre className="hero-diff"><code>
        <span className="q">  function onFilterChange(value) {"{"}</span>
        <span className="m">-   setSearchText(value);</span>
        <span className="a">+   setServerFilter(value);</span>
        <span className="a">+   setPageOffset(0);</span>
        <span className="q">    fetchCustomerAccounts();</span>
        <span className="q">  {"}"}</span>
      </code></pre>
      <div className="hero-note">
        <b>Review note</b>
        <p>Filter changes reset the primary page offset. Source: team pagination rule.</p>
      </div>
      <figcaption className="fx-cap">A sanitised example from my code-review tool. A person decides what ships.</figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <>
      <section className="fx fx-hero" id="top-hero">
        <div className="fx-wrap fx-hero-grid">
          <div>
            <p className="fx-label fx-rise" style={{ animationDelay: ".08s" }}>Hemanth Poondla · Hyderabad</p>
            <h1 className="fx-h1">
              <span className="fx-mask"><span className="fx-line d1">I build AI</span></span>
              <span className="fx-mask"><span className="fx-line d2">for banking</span></span>
              <span className="fx-mask"><span className="fx-line d3">teams.</span></span>
            </h1>
            <p className="fx-lead fx-rise d4">Six years in Trade Finance and Payments at Temenos. I now build an AI code reviewer and a document assistant there, and ship my own products on the side.</p>
            <div className="fx-cta fx-rise d5">
              <a className="fx-btn p" href="#journey">See how the code-review tool works</a>
              <a className="fx-btn s" href="#builds">My products</a>
            </div>
          </div>
          <HeroArt />
        </div>
      </section>
    </>
  );
}
