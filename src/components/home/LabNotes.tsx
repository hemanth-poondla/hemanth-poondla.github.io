import { Link } from "react-router-dom";

export function LabNotes() {
  return (
    <>
<section className="lab-notes" id="lab">
  <div className="wrap notes-grid">
    <div className="notes-intro reveal"><div className="eyebrow">03 / The engineering workbench</div><h2 className="section-title">Three builds.<br /><span className="orange">One connected workflow.</span></h2><p>A knowledge source, a retrieval layer and an agent that can act on what it finds. Alongside that progression, I bring the same evidence-first approach into AI-assisted code review.</p><Link className="stage-link" to="/contact">Talk architecture with me</Link></div>
    <div className="notes-list reveal">
      <article className="note"><div className="note-num">01 /</div><div><h3>Blog MCP Server</h3><p>Makes long-form travel and project writing available through structured MCP tools, so an assistant can discover and use the right content instead of treating every page as an undifferentiated blob.</p></div><div className="note-tag">MCP / KNOWLEDGE SOURCE</div></article>
      <article className="note"><div className="note-num">02 /</div><div><h3>Document RAG Assistant</h3><p>Turns team documentation into a searchable knowledge layer. The important part is not just an answer — it is finding the passage that supports it and keeping the source attached.</p></div><div className="note-tag">INTERNAL RAG</div></article>
      <article className="note"><div className="note-num">03 /</div><div><h3>Agentic Trip Planner</h3><p>Uses the OpenAI API and a tool-enabled workflow to work through preferences, budget, itinerary choices and group collaboration — not just generate a list.</p></div><div className="note-tag">AGENT ORCHESTRATION</div></article>
      <article className="note"><div className="note-num">04 /</div><div><h3>AI-assisted Code Review</h3><p>Pairs a pull-request diff with team conventions and API context to surface potential issues earlier. Reviewers stay accountable for the final decision.</p></div><div className="note-tag">LLM + RETRIEVAL</div></article>
    </div>
  </div>
</section>
    </>
  );
}
