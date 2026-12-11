import { memo, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useJourney } from "@/hooks/use-journey";

const JourneyMarkup = memo(function JourneyMarkup() {
  return (
    <>
<section className="journey" id="journey">
  <div className="wrap">
    <div className="journey-intro reveal"><div><div className="eyebrow">How the code-review tool works</div><h2 className="section-title">A code change goes in.<br />Findings come out.</h2></div><p>I build two internal AI tools at Temenos: a RAG assistant over team documents and an AI code reviewer. Follow one sanitised pagination change from pull request to review note.</p></div>
    <div className="journey-grid">
      <aside className="route-sticky" aria-label="Live RAG pipeline animation">
        <div className="monitor-top"><span><i className="monitor-dot"></i> Code review</span><span className="monitor-live">Sanitised example</span></div>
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
                <div className="film-caption">Each chunk keeps one rule and the reason it exists.</div>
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
                <div className="film-caption">The model checks the diff against the retrieved rules and has no say in what the rules are.</div>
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
          <div className="stage-top"><span className="stage-no">The starting point</span><span className="stage-state">1 of 7</span></div><h3>Years of learning <span>where systems break.</span></h3><p>Trade Finance, Payments and Corporate Origination at Temenos taught me to respect API contracts, edge cases, permissions and what a wrong answer costs. Those habits come with me into every AI tool I build.</p><div className="stage-tags"><span>API contracts</span><span>Edge cases</span><span>Permissions</span></div><Link className="stage-link" to="/work">My work at Temenos ↗</Link>
        </article>
        <article className="stage-step" data-stage="1">
          <div className="stage-top"><span className="stage-no">Read the change</span><span className="stage-state">2 of 7</span></div><h3>The assistant reads the change <span>and its context.</span></h3><p>My internal code-review tool takes a pull-request diff. Team documentation, API contracts and approved implementation patterns supply the context around it.</p><div className="stage-tags"><span>PR diff</span><span>Team docs</span><span>API contract</span></div>
          <details className="contract-details"><summary>See the request shape: getCustomerAccounts</summary><pre><code>{String.raw`getCustomerAccounts({
  userId, legalEntityId, searchText,
  pageOffset, pageSize, sortAs, orderBy,
  accountPageOffset, accountPageSize,
  accountType, accountStatus
})`}</code></pre><p>The customer list and the accounts nested inside it page separately. Filter changes reset the main offset, totals come from the response, and expanding a row is UI-only.</p></details>
          <div className="stage-proof">A sanitised example. No company source code, customer data or internal documents appear here.</div><Link className="stage-link" to="/projects">The tools I build ↗</Link>
        </article>
        <article className="stage-step" data-stage="2">
          <div className="stage-top"><span className="stage-no">Split the rules</span><span className="stage-state">3 of 7</span></div><h3>Keep each rule with <span>the reason it exists.</span></h3><p>Team knowledge is split into pieces that carry one instruction and its context: when to reset a page offset, how search state maps to server filters, where totals come from, and which state belongs only to the UI.</p><div className="stage-tags"><span>Chunking</span><span>Source metadata</span><span>Versioning</span></div><div className="stage-proof">Searching "pagination" returns any sentence with the word. Searching a well-cut rule returns the convention that applies to this controller.</div>
        </article>
        <article className="stage-step" data-stage="3">
          <div className="stage-top"><span className="stage-no">Index them</span><span className="stage-state">4 of 7</span></div><h3>Give every piece <span>an address.</span></h3><p>Embeddings let the system search by meaning, and metadata keeps each piece tied to its source. I used the same idea with Supabase, Postgres and pgvector (HNSW) for semantic search in Wardrobe.</p><div className="stage-tags"><span>Embeddings</span><span>pgvector / HNSW</span><span>Source references</span></div><div className="stage-proof">The storage behind the internal assistant stays private. Wardrobe is where you can see the pgvector side.</div><Link className="stage-link" to="/projects">See Wardrobe ↗</Link>
        </article>
        <article className="stage-step" data-stage="4">
          <div className="stage-top"><span className="stage-no">Retrieve</span><span className="stage-state">5 of 7</span></div><h3>Find the convention <span>that applies.</span></h3><p>The question is specific: does this controller change keep the team's server-side pagination pattern? Retrieval returns the few rules and contracts that bear on it: reset the offset, sync serverFilter, take totals from the response, keep row expansion UI-only.</p><div className="stage-tags"><span>Top-K</span><span>Metadata filters</span><span>Reranking</span></div><div className="stage-proof">The assistant gets the handful of references that explain this change, and nothing else.</div>
        </article>
        <article className="stage-step" data-stage="5">
          <div className="stage-top"><span className="stage-no">Review</span><span className="stage-state">6 of 7</span></div><h3>The model checks <span>the work.</span></h3><p>The assistant compares the diff with the retrieved guidance and the API contract. I use the same pattern in my MCP builds: the model reasons over context, then calls defined tools to move a workflow forward.</p><div className="stage-tags"><span>LLM reasoning</span><span>MCP</span><span>Tool calls</span></div><Link className="stage-link" to="/projects">The MCP and agent builds ↗</Link>
        </article>
        <article className="stage-step" data-stage="6">
          <div className="stage-top"><span className="stage-no">The result</span><span className="stage-state">7 of 7</span></div><h3>A finding you can <span>check.</span></h3><p>Each result is a short finding, the reason it matters, and the team reference behind it. A developer reads it, checks the code and decides what ships. Nothing is auto-approved.</p><div className="stage-tags"><span>Source-linked</span><span>Human review</span></div><Link className="stage-link" to="/contact">Work with me ↗</Link>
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
