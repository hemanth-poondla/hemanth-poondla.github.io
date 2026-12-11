const PATH = "M22 380 C125 380 106 265 218 265 S320 380 410 280 S470 110 586 112";

function HeroArt() {
  return (
    <div className="fx-art fx-rise d4" aria-label="Illustration of a data payload moving through an AI system">
      <div className="fx-art-bar fx-label"><span>Fig 001 — Raw data to a trusted decision</span><span>HP-PR-014</span></div>
      <svg viewBox="0 0 620 500" aria-hidden="true">
        <path d={PATH} fill="none" className="fx-dash" stroke="var(--fx-fg)" strokeOpacity=".25" strokeWidth="1.5" />
        <path d={PATH} fill="none" pathLength={1} className="fx-draw" stroke="var(--fx-primary)" strokeWidth="2.5" strokeLinecap="round" />
        <g fill="var(--fx-card)" stroke="var(--fx-fg)" strokeOpacity=".5" strokeWidth="1.3">
          <circle cx="22" cy="380" r="6" /><circle cx="218" cy="265" r="6" /><circle cx="410" cy="280" r="6" />
        </g>
        <circle cx="586" cy="112" r="7" fill="var(--fx-success)" stroke="var(--fx-fg)" strokeWidth="1.3" />
        <g fill="var(--fx-mfg)" fontSize="10" letterSpacing="1.5">
          <text x="12" y="408">SOURCE</text><text x="190" y="240">INDEX</text><text x="382" y="312">REASON</text><text x="546" y="88">VERIFIED</text>
        </g>
        <g transform="translate(247 180)">
          <g className="fx-float">
            <ellipse cx="90" cy="170" rx="88" ry="14" fill="var(--fx-fg)" fillOpacity=".15" />
            <polygon points="15,42 84,4 164,39 92,79" fill="var(--fx-primary)" stroke="var(--fx-card)" strokeWidth="1.3" />
            <polygon points="15,42 92,79 92,157 15,119" fill="var(--fx-ring)" stroke="var(--fx-card)" strokeWidth="1.3" />
            <polygon points="92,79 164,39 164,117 92,157" fill="var(--fx-afg)" stroke="var(--fx-card)" strokeWidth="1.3" />
            <g stroke="var(--fx-afg)" strokeWidth="2" opacity=".6"><path d="M26 48v64M38 54v64M50 60v64M62 66v64M74 72v64" /></g>
            <g stroke="var(--fx-ring)" strokeWidth="2" opacity=".7"><path d="M105 72v78M118 65v78M131 58v78M144 51v78" /></g>
            <rect x="24" y="86" width="58" height="18" transform="rotate(26 24 86)" fill="var(--fx-card)" />
            <text x="30" y="99" transform="rotate(26 30 99)" fill="var(--fx-fg)" fontSize="9">PR / 014</text>
            <circle cx="92" cy="79" r="4" fill="var(--fx-success)" stroke="var(--fx-fg)" />
          </g>
        </g>
        <g className="fx-spin"><circle cx="520" cy="300" r="54" fill="none" stroke="var(--fx-primary)" strokeDasharray="2 6" /></g>
        <g fill="var(--fx-ring)" letterSpacing="1.8">
          <text x="484" y="292" fontSize="9">BUILT FOR</text>
          <text x="478" y="312" fontSize="16" fontWeight="700" letterSpacing="0">REAL USE</text>
        </g>
        <g fill="var(--fx-mfg)" fontSize="9" letterSpacing="1">
          <text x="22" y="462">PAYLOAD: CODE_REVIEW_CONTEXT</text><text x="22" y="478">STATUS: MOVING THROUGH PIPELINE</text>
          <text x="440" y="462">INGEST → RETRIEVE</text><text x="440" y="478">REASON → VERIFY</text>
        </g>
      </svg>
    </div>
  );
}

export function Hero() {
  return (
    <>
      <section className="fx fx-hero" id="top-hero">
        <div className="fx-wrap fx-hero-grid">
          <div>
            <div className="fx-kick fx-rise" style={{ animationDelay: ".08s" }}>
              <span className="fx-label fx-pill">Hello, I'm Hemanth</span>
              <span className="fx-cap">Banking software, AI &amp; things I make</span>
            </div>
            <h1 className="fx-h1">
              <span className="fx-mask"><span className="fx-line d1">I like making</span></span>
              <span className="fx-mask"><span className="fx-line d2 fx-outline">complicated</span></span>
              <span className="fx-mask"><span className="fx-line d3"><span className="p">things</span> work.</span></span>
            </h1>
            <p className="fx-lead fx-rise d4">For six years, I worked on banking software at Temenos, where the small details matter. These days, I'm bringing that same care to <strong>AI tools and products of my own.</strong> I like untangling messy problems, making useful things, and figuring out how they hold up once real people use them.</p>
            <div className="fx-cta fx-rise d5">
              <a className="fx-btn p" href="#journey">Come see how it works <span aria-hidden="true">↘</span></a>
              <a className="fx-btn s" href="#builds">Things I've been making ↗</a>
            </div>
            <dl className="fx-stats fx-rise d6">
              <div><dt>years in banking software</dt><dd>6</dd></div>
              <div><dt>products I've been building</dt><dd>5</dd></div>
              <div><dt>AI tools at work</dt><dd className="p">2</dd></div>
            </dl>
          </div>
          <HeroArt />
        </div>
        <a className="fx-cue fx-label" href="#journey">Scroll to move the payload <i aria-hidden="true" /></a>
      </section>
      <div className="ticker" aria-label="Technologies"><div className="ticker-track">
        <div className="ticker-group"><b>Temenos</b><i>✳</i> LANGCHAIN <i>✳</i> LANGGRAPH <i>✳</i> RAG <i>✳</i> MCP <i>✳</i> PINECONE <i>✳</i> PGVECTOR <i>✳</i> PYTORCH <i>✳</i> FASTAPI <i>✳</i> OPENAI <i>✳</i> ENTERPRISE BANKING <i>✳</i> AI CODE REVIEW <i>✳</i></div>
        <div className="ticker-group" aria-hidden="true"><b>Temenos</b><i>✳</i> LANGCHAIN <i>✳</i> LANGGRAPH <i>✳</i> RAG <i>✳</i> MCP <i>✳</i> PINECONE <i>✳</i> PGVECTOR <i>✳</i> PYTORCH <i>✳</i> FASTAPI <i>✳</i> OPENAI <i>✳</i> ENTERPRISE BANKING <i>✳</i> AI CODE REVIEW <i>✳</i></div>
      </div></div>
    </>
  );
}
