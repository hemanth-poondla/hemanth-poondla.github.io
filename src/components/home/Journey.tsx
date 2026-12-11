import { memo, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useJourney } from "@/hooks/use-journey";

const JourneyMarkup = memo(function JourneyMarkup() {
  return (
    <>
<section className="journey" id="journey">
  <div className="wrap">
    <div className="journey-intro reveal"><div><div className="eyebrow">01 / An internal tool, made visible</div><h2 className="section-title">A code change enters.<br /><span className="orange">Evidence comes back.</span></h2></div><p>This route is based on the two internal AI tools I build: a team-document RAG assistant and an AI-assisted code reviewer. Follow a sanitised customer-accounts pagination change as it moves through team conventions, retrieval and grounded review. Each stop connects to a real part of my engineering work.</p></div>
    <div className="journey-grid">
      <aside className="route-sticky" aria-label="Live RAG pipeline animation">
        <div className="monitor-top"><span><i className="monitor-dot"></i> PIPELINE MONITOR</span><span className="monitor-live">HP—001 / CODE REVIEW</span></div>
        <div className="monitor-op"><div><small>CURRENT OPERATION</small><b id="monitorOpTitle">A change comes in</b></div><div className="monitor-count"><b id="monitorOpNo">01</b> / 07</div></div>
        <div className="route-map cinema-map" id="cinemaMap" aria-label="Scroll-controlled AI code-review RAG journey, from pull-request context to source-linked findings">
          <div className="cinema-meta"><span><i className="live-pip"></i> SANITISED CODE REVIEW TRACE</span><span id="cinemaMode">AWAITING INPUT</span></div>
          <div className="cinema-world" id="cinemaWorld" aria-label="A scroll-controlled story of an AI-assisted code review for customer-account pagination">
            <div className="film-ambient"></div>
            <div className="film-route" aria-hidden="true">
              <div className="film-route-track"></div><div className="film-route-fill" id="filmRouteFill"></div>
              <div className="film-route-stops"><i className="current"></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
            </div>
            <div className="film-heading"><span id="filmStageNumber">01 / 07</span><b id="filmStageTitle">A change comes in</b><span className="film-heading-right">CUSTOMER ACCOUNTS / REVIEW</span></div>
            <div className="film-canvas" id="filmCanvas">
              <section className="film-scene is-active" data-film-scene="0" aria-hidden="false">
                <div className="film-window pr-window">
                  <div className="film-window-head"><span className="window-dots"><i></i><i></i><i></i></span><b>pull request / 014</b><span className="window-state">READY TO REVIEW</span></div>
                  <div className="pr-fileline"><span>MODIFIED FILE</span><b>AccountsController.js</b><span className="pr-change">+ 8&nbsp; − 3</span></div>
                  <div className="pr-code">
                    <div className="code-line quiet"><em>118</em><code>function onFilterChange(value) {"{"}</code></div>
                    <div className="code-line minus"><em>119</em><code>  setSearchText(value);</code></div>
                    <div className="code-line plus"><em>119</em><code>  setServerFilter(value);</code></div>
                    <div className="code-line plus"><em>120</em><code>  setPageOffset(0);</code></div>
                    <div className="code-line quiet"><em>121</em><code>  fetchCustomerAccounts();</code></div>
                    <div className="code-line quiet"><em>122</em><code>{"}"}</code></div>
                  </div>
                  <div className="pr-window-foot"><span>SUPPLY CHAIN FINANCE / ADMIN CONSOLE</span><span>CHANGE SET 01 OF 01</span></div>
                </div>
                <div className="film-caption">A small controller change can touch more rules than the diff shows.</div>
              </section>

              <section className="film-scene" data-film-scene="1" aria-hidden="true">
                <div className="contract-window film-window">
                  <div className="film-window-head"><span className="window-dots"><i></i><i></i><i></i></span><b>API contract / getCustomerAccounts</b><span className="window-state">ONE ENDPOINT</span></div>
                  <div className="contract-scopes">
                    <div className="contract-scope primary-scope"><div className="scope-heading"><span>01</span><b>Customer list</b><small>PRIMARY PAGINATION</small></div><div className="field-cloud"><code>userId</code><code>legalEntityId</code><code>searchText</code><code>pageOffset</code><code>pageSize</code><code>sortAs</code><code>orderBy</code></div></div>
                    <div className="scope-join"><span>same response</span><i>↘</i></div>
                    <div className="contract-scope nested-scope"><div className="scope-heading"><span>02</span><b>Accounts inside each customer</b><small>NESTED PAGINATION</small></div><div className="field-cloud"><code>accountPageOffset</code><code>accountPageSize</code><code>accountType</code><code>accountStatus</code></div></div>
                  </div>
                  <div className="contract-foot"><b>getCustomerAccounts()</b><span>Two paging scopes. One API response.</span></div>
                </div>
                <div className="film-caption">The customer list and its nested accounts have separate pagination state.</div>
              </section>

              <section className="film-scene" data-film-scene="2" aria-hidden="true">
                <div className="chunk-board">
                  <div className="chunk-board-head"><span>TEAM KNOWLEDGE / BROKEN INTO USEFUL PIECES</span><b>04 RULES KEPT IN CONTEXT</b></div>
                  <div className="rule-chunks">
                    <div className="rule-chunk"><span>01 / FILTER STATE</span><b>Reset the main page offset</b><small>When search or filters change</small></div>
                    <div className="rule-chunk"><span>02 / SERVER STATE</span><b>Keep serverFilter in sync</b><small>Match the active search criteria</small></div>
                    <div className="rule-chunk"><span>03 / API RESPONSE</span><b>Trust totals from the response</b><small>Don't invent counts on the client</small></div>
                    <div className="rule-chunk"><span>04 / NESTED ACCOUNTS</span><b>Keep expand behaviour UI-only</b><small>Accounts are already in the response</small></div>
                  </div>
                </div>
                <div className="film-caption">Not random text fragments. Each chunk keeps one rule and the reason it exists.</div>
              </section>

              <section className="film-scene" data-film-scene="3" aria-hidden="true">
                <div className="vector-board">
                  <div className="vector-copy"><span className="vector-overline">SEMANTIC REPRESENTATION</span><b>Meaning gets an address.</b><p>The four pagination rules become searchable vectors, while their source and version stay attached.</p><div className="vector-ids"><span>RULE_001</span><span>RULE_002</span><span>API_014</span></div></div>
                  <div className="vector-visual"><div className="vector-orbit orbit-one"></div><div className="vector-orbit orbit-two"></div><div className="vector-dots" id="vectorDots"></div><div className="vector-cylinder"><i></i><i></i><i></i><b>TEAM MEMORY</b><small>VECTOR INDEX</small></div><div className="vector-index-tag">4 SOURCES STORED</div></div>
                </div>
                <div className="film-caption">Search by what a rule means, not only by the words it happens to contain.</div>
              </section>

              <section className="film-scene" data-film-scene="4" aria-hidden="true">
                <div className="retrieve-board">
                  <div className="review-query"><span>THE REVIEW QUESTION</span><b>Does this customer-accounts change follow our pagination conventions?</b><small>QUERY EMBEDDED · SEARCH STARTED</small></div>
                  <div className="retrieve-arrow"><i></i><span>TOP MATCHES</span><i></i></div>
                  <div className="retrieved-rules"><div className="retrieved-rule selected"><span>TEAM PATTERN / 01</span><b>Reset the main offset when filters change</b><small>BEST MATCH</small></div><div className="retrieved-rule selected"><span>API CONTRACT / 02</span><b>Keep nested account paging separate</b><small>BEST MATCH</small></div><div className="retrieved-rule"><span>CONTROLLER GUIDE / 03</span><b>Expansion is UI-only when data is present</b><small>RELATED</small></div></div>
                </div>
                <div className="film-caption">The assistant brings back the few rules that explain this exact change.</div>
              </section>

              <section className="film-scene" data-film-scene="5" aria-hidden="true">
                <div className="reason-board">
                  <div className="reason-evidence"><span>CONTEXT GIVEN TO THE MODEL</span><div><b>Pull request diff</b><small>AccountsController.js</small></div><div><b>Team pagination rules</b><small>4 traceable conventions</small></div><div><b>API contract</b><small>getCustomerAccounts()</small></div></div>
                  <div className="reason-connector"><i></i><i></i><i></i></div>
                  <div className="reason-core"><div className="reason-ring"></div><span>CODE REVIEW ASSISTANT</span><b>Review<br />the change.</b><small>COMPARE · EXPLAIN · CHECK</small></div>
                  <div className="reason-tools"><span>ENGINEERING CHECKS</span><b>Diff inspection</b><b>Team conventions</b><b>Response contract</b></div>
                </div>
                <div className="film-caption">The model checks the diff against the retrieved rules. It doesn't get to make up the rules.</div>
              </section>

              <section className="film-scene" data-film-scene="6" aria-hidden="true">
                <div className="review-result">
                  <div className="result-top"><span>REVIEW NOTE / ACCOUNTS CONTROLLER</span><b><i></i> READY FOR A HUMAN</b></div>
                  <h3>Four things worth checking before this ships.</h3>
                  <div className="result-checks"><div><i>01</i><b>Filter changes reset the primary page offset.</b><span>[ TEAM RULE ]</span></div><div><i>02</i><b>serverFilter follows the active search value.</b><span>[ CONTROLLER PATTERN ]</span></div><div><i>03</i><b>Totals come from the API response.</b><span>[ API CONTRACT ]</span></div><div><i>04</i><b>Nested accounts stay UI-only when already returned.</b><span>[ RESPONSE SHAPE ]</span></div></div>
                  <div className="result-footer"><span>Evidence attached · no auto-approval</span><b>YOU DECIDE WHAT SHIPS ↗</b></div>
                </div>
                <div className="film-caption">A useful review explains what to check, shows where it came from, and leaves the decision with the developer.</div>
              </section>
            </div>
            <div className="film-foot"><span>SCROLL TO FOLLOW THE CHANGE</span><span id="filmFootNote">FROM PULL REQUEST TO REVIEW</span></div>
          </div>
          <div className="cinema-steps" aria-hidden="true"><i className="active"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
          <div className="cinema-bottomline"><span>KEEP SCROLLING · THE SCENE FOLLOWS</span><span id="cinemaPercent">00% COMPLETE</span></div>
        </div>
        <div className="monitor-stops" role="tablist" aria-label="Jump to a stage">{Array.from({ length: 7 }, (_, i) => <button key={i} role="tab" data-stop={i} aria-label={`Go to stage ${i + 1}`}>{String(i + 1).padStart(2, "0")}</button>)}</div>
        <div className="telemetry">
          <div><div className="telemetry-label" id="telemetryLabel">Stage 01 / Source</div><div className="telemetry-title" id="telemetryTitle">Raw material</div><div className="telemetry-copy" id="telemetryCopy">A code change arrives with the team documentation and API contracts that explain how it should behave.</div></div>
          <div className="telemetry-data"><div className="data-row"><span>TRACE ID</span><b>HP-PR-014</b></div><div className="data-row"><span>PIPELINE</span><b id="telemetryState">INGESTING</b></div><div className="data-row"><span>COMPLETION</span><b id="telemetryPercent">08%</b></div><div className="telemetry-bar"><span id="telemetryBar" style={{ "--bar": "8%" } as CSSProperties}></span></div></div>
        </div>
      </aside>
      <div className="stage-list" id="stageList">
        <article className="stage-step active" data-stage="0">
          <div className="stage-top"><span className="stage-no">STOP 01 — THE ENGINEERING CONTEXT</span><span className="stage-state">01 / 07</span></div><h3>I've spent years learning <span className="orange">where systems break.</span></h3><p>My starting point is not an AI prompt. It is seven years of enterprise banking engineering at Temenos across <strong>Trade Finance, Payments and Corporate Origination</strong>. That is where I learned to respect API contracts, edge cases, permissions and the cost of an incorrect answer.</p><div className="stage-tags"><span>Temenos</span><span>Enterprise banking</span><span>API contracts</span><span>Production workflows</span></div><div className="stage-proof">That background shapes the AI tools I build now: the model must understand the codebase and the rules around it, not just the code in front of it.</div><a className="stage-link" href="#proof">The foundation behind the work ↗</a>
        </article>
        <article className="stage-step" data-stage="1">
          <div className="stage-top"><span className="stage-no">STOP 02 — READ THE CHANGE</span><span className="stage-state">02 / 07</span></div><h3>The assistant reads the <span className="orange">change and its context.</span></h3><p>For my internal AI-assisted code-review tool, the input is a pull-request diff. The supporting knowledge comes from team documentation, API contracts and previously approved implementation patterns. The document assistant makes that knowledge searchable; the reviewer brings the current change.</p><div className="stage-tags"><span>PR diff</span><span>Team documentation</span><span>API contract</span><span>Approved patterns</span></div>
          <details className="contract-details"><summary>Inspect the real request shape / getCustomerAccounts</summary><pre><code>{String.raw`getCustomerAccounts({
  userId, legalEntityId, searchText,
  pageOffset, pageSize, sortAs, orderBy,
  accountPageOffset, accountPageSize,
  accountType, accountStatus
})`}</code></pre><p><b>Why it matters:</b> the main customer list and nested account paging have separate offsets. Filter changes reset the primary offset; response totals stay authoritative; expansion remains UI-only when nested accounts already arrive.</p></details>
          <div className="stage-proof">This is a sanitised example from the kind of controller work I do — no company source code, customer data or internal documents are exposed.</div><a className="stage-link" href="#lab">The AI tools built around this work ↗</a>
        </article>
        <article className="stage-step" data-stage="2">
          <div className="stage-top"><span className="stage-no">STOP 03 — CHUNK BY MEANING</span><span className="stage-state">03 / 07</span></div><h3>Preserve the rule, not just the <span className="orange">paragraph.</span></h3><p>Team knowledge is split into useful, traceable pieces: when to reset a page offset, how search state maps to server filters, where totals come from, and which state belongs only to the UI. Chunk boundaries should preserve the instruction and its surrounding context.</p><div className="stage-tags"><span>Semantic chunking</span><span>Source metadata</span><span>Code-aware context</span><span>Versioning</span></div><div className="stage-proof">This is the difference between retrieving a sentence that contains the word “pagination” and retrieving the exact convention that applies to the changed controller.</div><a className="stage-link" href="#lab">How the document assistant fits ↗</a>
        </article>
        <article className="stage-step" data-stage="3">
          <div className="stage-top"><span className="stage-no">STOP 04 — BUILD RETRIEVABLE MEMORY</span><span className="stage-state">04 / 07</span></div><h3>Give every useful piece <span className="orange">an address.</span></h3><p>Embeddings let the system search for meaning; metadata keeps that meaning attached to its source. In my product work, I have also used <strong>Supabase, Postgres and pgvector with HNSW</strong> for semantic wardrobe discovery — a concrete application of the same retrieval principle.</p><div className="stage-tags"><span>Embeddings</span><span>Postgres</span><span>pgvector / HNSW</span><span>Source references</span></div><div className="stage-proof">The internal assistant's storage implementation is deliberately not claimed here. The visual explains the retrieval pattern; the Wardrobe build is where the pgvector stack is part of my product work.</div><a className="stage-link" href="#builds">See the product using vector search ↗</a>
        </article>
        <article className="stage-step" data-stage="4">
          <div className="stage-top"><span className="stage-no">STOP 05 — RETRIEVE THE RIGHT RULE</span><span className="stage-state">05 / 07</span></div><h3>Find the convention that <span className="orange">actually applies.</span></h3><p>The review question is specific: does this controller change preserve the team's server-side pagination pattern? Retrieval looks for the relevant rules and contracts — resetting the offset after a filter change, syncing serverFilter, updating totals from the response and keeping row expansion UI-only.</p><div className="stage-tags"><span>Query understanding</span><span>Top-K evidence</span><span>Metadata filters</span><span>Reranking</span></div><div className="stage-proof">Less context, better chosen. The assistant needs the few references that explain this exact change — not every document that happens to mention accounts.</div><a className="stage-link" href="#lab">The AI-assisted reviewer ↗</a>
        </article>
        <article className="stage-step" data-stage="5">
          <div className="stage-top"><span className="stage-no">STOP 06 — REASON WITH THE EVIDENCE</span><span className="stage-state">06 / 07</span></div><h3>Now the model can <span className="orange">review the work.</span></h3><p>The code-review assistant compares the current diff with retrieved team guidance and the API contract. The same tool-first thinking appears in my MCP and agentic builds: the model reasons over context, then uses defined capabilities to move a workflow forward.</p><div className="stage-tags"><span>LLM reasoning</span><span>Diff analysis</span><span>MCP</span><span>Tool orchestration</span></div><div className="stage-proof">I am interested in AI that participates in real work — code review, travel planning and knowledge retrieval — while keeping the person using it in control.</div><a className="stage-link" href="#lab">Explore the MCP and agent work ↗</a>
        </article>
        <article className="stage-step" data-stage="6">
          <div className="stage-top"><span className="stage-no">STOP 07 — RETURN A REVIEWABLE RESULT</span><span className="stage-state">07 / 07</span></div><h3>The output should be <span className="orange">easy to challenge.</span></h3><p>The useful result is not “the AI says so”. It is a concise finding, the reason it matters, and the team reference that supports it. A developer reviews the suggestion, checks the code and decides what ships.</p><div className="stage-tags"><span>Source-linked findings</span><span>Human review</span><span>Explainability</span><span>Engineering quality</span></div><div className="stage-proof">The principle came from banking: a confident wrong answer is still wrong. I build AI with the same respect for evidence, failure paths and accountability.</div><Link className="stage-link" to="/contact">Build something dependable with me ↗</Link>
        </article>
      </div>
    </div>
  </div>
</section>
    </>
  );
});

/** Markup is static (memoised); useJourney() animates it imperatively from scroll. */
export function Journey() {
  useJourney();
  return <JourneyMarkup />;
}
