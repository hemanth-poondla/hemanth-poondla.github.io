export function Hero() {
  return (
    <>
<section className="hp-hero">
  <div className="wrap hero-grid">
    <div className="hero-copy">
      <div className="hero-kicker"><span className="kicker-pill">Hello, I'm Hemanth</span><span className="kicker-text">Banking software, AI & things I make</span></div>
      <h1><span className="line">I like making</span><span className="line outline">complicated</span><span className="line"><span className="orange">things</span> work.</span></h1>
      <p className="hero-desc">For seven years, I worked on banking software at Temenos, where the small details matter. These days, I'm bringing that same care to <strong>AI tools and products of my own.</strong> I like untangling messy problems, making useful things, and figuring out how they hold up once real people use them.</p>
      <div className="hero-cta-row"><a className="btn-primary" href="#journey">Come see how it works <span className="arrow">↘</span></a><a className="text-link" href="#builds">Things I've been making ↗</a></div>
      <div className="hero-foot"><span><b>7</b> years in banking software</span><i className="dot"></i><span><b>5</b> products I have been building</span><i className="dot"></i><span><b>2</b> AI tools at work</span></div>
    </div>
    <div className="hero-art" aria-label="Illustration of a data payload moving through an AI system">
      <div className="art-grid"></div><div className="hero-route-label">FIG 001 — FROM RAW DATA TO A TRUSTED DECISION</div>
      <div className="stamp">BUILT FOR<br /><strong>REAL</strong> WORLD<br />DEPLOYMENT</div>
      <svg className="hero-svg" viewBox="0 0 620 500" role="img" aria-hidden="true">
        <defs><linearGradient id="cargoTop" x1="0" x2="1"><stop stopColor="#ff9b72"/><stop offset="1" stopColor="#ff6038"/></linearGradient><linearGradient id="routeGlow"><stop stopColor="#ff6038" stopOpacity=".05"/><stop offset=".5" stopColor="#d9f56b"/><stop offset="1" stopColor="#ff6038" stopOpacity=".1"/></linearGradient></defs>
        <path d="M22 370 C125 370 106 255 218 255 S320 370 410 270 S470 100 586 102" fill="none" stroke="#666d5f" strokeWidth="1.5" strokeDasharray="4 10" className="route-dash"/>
        <path d="M22 370 C125 370 106 255 218 255 S320 370 410 270 S470 100 586 102" fill="none" stroke="url(#routeGlow)" strokeWidth="5" opacity=".25"/>
        <g fill="#151812" stroke="#8b9382" strokeWidth="1.2"><circle cx="22" cy="370" r="6"/><circle cx="218" cy="255" r="6"/><circle cx="410" cy="270" r="6"/><circle cx="586" cy="102" r="6"/></g>
        <g fill="#a3a99a" fontFamily="DM Mono" fontSize="9" letterSpacing="1.5"><text x="15" y="397">SOURCE</text><text x="183" y="229">INDEX</text><text x="380" y="302">REASON</text><text x="540" y="78">OUTPUT</text></g>
        <g className="hero-cargo" transform="translate(247 190)">
          <ellipse cx="58" cy="112" rx="92" ry="17" fill="#000" opacity=".34"/>
          <polygon points="15,42 84,4 164,39 92,79" fill="url(#cargoTop)" stroke="#ffb59c" strokeWidth="1.3"/>
          <polygon points="15,42 92,79 92,157 15,119" fill="#d84927" stroke="#ff9b72" strokeWidth="1.3"/>
          <polygon points="92,79 164,39 164,117 92,157" fill="#a9351d" stroke="#ff9b72" strokeWidth="1.3"/>
          <g stroke="#7e2c1c" strokeWidth="2" opacity=".72"><path d="M26 48v64M38 54v64M50 60v64M62 66v64M74 72v64"/><path d="M105 72l0 78M118 65l0 78M131 58l0 78M144 51l0 78"/></g>
          <path d="M25 92l55 27" stroke="#f4a78e" strokeWidth="1.4"/><text x="37" y="104" fill="#191b15" fontFamily="DM Mono" fontSize="8" transform="rotate(26 37 104)">PR / 014</text>
          <circle cx="92" cy="79" r="4" fill="#d9f56b" className="art-scan"/>
        </g>
        <g className="art-scan" fill="none" stroke="#d9f56b" opacity=".7"><path d="M420 110h46m-46 7h26m-26 7h37" strokeWidth="1.5"/><circle cx="483" cy="123" r="13" strokeDasharray="2 4"/></g>
        <g fill="#d9f56b"><circle cx="123" cy="327" r="2"/><circle cx="143" cy="316" r="2"/><circle cx="162" cy="301" r="2"/><circle cx="492" cy="187" r="2"/><circle cx="512" cy="160" r="2"/><circle cx="527" cy="142" r="2"/></g>
        <g fill="#8c9284" fontFamily="DM Mono" fontSize="8"><text x="28" y="455">PAYLOAD: CODE_REVIEW_CONTEXT</text><text x="28" y="470">STATUS: MOVING THROUGH PIPELINE</text></g>
      </svg>
      <div className="hero-coords">INGEST → UNDERSTAND → RETRIEVE<br />REASON → VERIFY → SHIP</div>
    </div>
  </div>
  <div className="scroll-cue">Scroll to move the payload</div>
</section>
<div className="ticker" aria-label="Technologies"><div className="ticker-track">
  <div className="ticker-group"><b>Temenos</b><i>✳</i> LANGCHAIN <i>✳</i> LANGGRAPH <i>✳</i> RAG <i>✳</i> MCP <i>✳</i> PINECONE <i>✳</i> PGVECTOR <i>✳</i> PYTORCH <i>✳</i> FASTAPI <i>✳</i> OPENAI <i>✳</i> ENTERPRISE BANKING <i>✳</i> AI CODE REVIEW <i>✳</i></div>
  <div className="ticker-group" aria-hidden="true"><b>Temenos</b><i>✳</i> LANGCHAIN <i>✳</i> LANGGRAPH <i>✳</i> RAG <i>✳</i> MCP <i>✳</i> PINECONE <i>✳</i> PGVECTOR <i>✳</i> PYTORCH <i>✳</i> FASTAPI <i>✳</i> OPENAI <i>✳</i> ENTERPRISE BANKING <i>✳</i> AI CODE REVIEW <i>✳</i></div>
</div></div>

    </>
  );
}
