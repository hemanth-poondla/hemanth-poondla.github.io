/** Copy for the scroll-driven code-review story on the home page (one entry per scene). */
export const sceneNames = [
  "A change comes in",
  "The API has two page scopes",
  "The rules are separated",
  "The knowledge gets indexed",
  "The right evidence comes back",
  "The assistant checks the change",
  "The review is ready for you",
];

export const sceneNotes = [
  "FROM PULL REQUEST TO CONTEXT",
  "ONE ENDPOINT · TWO PAGING SCOPES",
  "FOUR RULES · FOUR SOURCES",
  "MEANING + SOURCE METADATA",
  "QUESTION IN · EVIDENCE OUT",
  "DIFF + GUIDANCE + CONTRACT",
  "SOURCE-LINKED · HUMAN DECISION",
];

/** [label, title, copy, state] shown in the telemetry strip. */
export const telemetryDetails: [string, string, string, string][] = [
  ["01 / The foundation", "Seven years in banking software", "The same care starts here: understand the contract, the edge cases and the consequences before trusting a model.", "FOUNDATION"],
  ["02 / The live change", "getCustomerAccounts()", "One API response serves the customer list and nested account views, with separate pagination parameters for each.", "API CONTRACT"],
  ["03 / Team conventions", "Four rules, kept intact", "Filter resets, serverFilter, response totals and UI-only expansion become focused pieces of reusable guidance.", "CHUNKED"],
  ["04 / Searchable memory", "Meaning with its source attached", "The internal assistant stays private. The related Supabase, Postgres and pgvector/HNSW work is visible in Wardrobe.", "INDEXED"],
  ["05 / Retrieve evidence", "Only what applies", "The review question brings back the conventions that map to this exact customer-accounts change.", "RETRIEVED"],
  ["06 / Model + engineering checks", "Review with context", "The model compares the pull request with team rules and the API contract, with the developer still in control.", "REASONING"],
  ["07 / The human decision", "A review you can challenge", "The result carries its supporting references. It is a suggestion to inspect, not an automatic approval.", "READY FOR REVIEW"],
];

/** Positions (% x, % y) of the points drifting around the vector index. */
export const vectorDotPositions: [number, number][] = [
  [13, 25], [25, 15], [38, 30], [52, 18], [67, 31], [80, 17], [20, 48], [34, 57],
  [49, 44], [63, 58], [78, 48], [89, 63], [12, 73], [29, 82], [45, 72], [61, 85],
  [75, 75], [88, 88], [43, 12], [57, 35], [71, 18], [19, 62], [54, 96], [96, 38],
];
