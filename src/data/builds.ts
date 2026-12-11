export type BuildKey = "finx" | "settle" | "myway" | "trip" | "wardrobe";

export interface Build {
  key: BuildKey;
  /** Card header, e.g. "001 / FINANCIAL INTELLIGENCE". */
  num: string;
  title: string;
  /** One-line card description. */
  blurb: string;
  /** Left label of the little title bar on the coloured tile. */
  bar: string;
  /** Short chips shown on the tile (the data journey in four steps). */
  chips: [string, string, string, string];
  caption: string;
  foot: string;
  /** Case-study dialog. */
  category: string;
  lead: string;
  flow: string[];
  tags: string[];
  problem: string;
  architecture: string;
  decision: string;
  outcome: string;
  url?: string;
}

export const builds: Build[] = [
  {
    key: "finx",
    num: "001 / FINANCIAL INTELLIGENCE",
    title: "FinX",
    blurb: "Turn scattered transaction signals into a useful financial picture: spending, budgets, investments and categories that make sense.",
    bar: "FINX / TRANSACTION ROUTE",
    chips: ["INBOX", "PARSE", "DEDUP", "INSIGHT"],
    caption: "GMAIL + SMS SIGNALS / ONE FINANCIAL PICTURE",
    foot: "EMAIL PARSING · LLM · FINANCE",
    category: "AI FINANCE / END-TO-END PRODUCT",
    lead: "Transactions appear across Gmail notifications, statements and messages; some are duplicated or are not transactions at all. FinX is one calm workspace for expenses, budgets and investments, with LLM-assisted extraction and categorisation.",
    flow: ["Gmail / SMS signals", "Parse transaction", "Filter noise + duplicates", "Categorise", "Budgets + insights"],
    tags: ["Gmail parsing", "LLM categorisation", "Duplicate handling", "OTP / noise filtering", "Budgets", "Personal finance"],
    problem: "Money lives in too many places: bank messages, card emails, investments and trip budgets. Manual tracking means most of it never gets tracked.",
    architecture: "Gmail and SMS ingestion → LLM categorisation → Supabase for data and authentication → React and TypeScript client.",
    decision: "The model labels; it doesn’t do the maths. Merchant, amount and date are normalised before categorisation, the same event is never counted twice across sources, and confidence scores make uncertain categories visible for review.",
    outcome: "One home for expenses, investments, budgets and trips. A full product built around making financial context useful.",
  },
  {
    key: "settle",
    num: "002 / GROUP EXPENSES",
    title: "Settle",
    blurb: "A mobile-first group expense product that turns shared spending into clear balances and a practical settle-up path.",
    bar: "SETTLE / GROUP LEDGER",
    chips: ["EXPENSE", "SPLIT", "NET", "SETTLE"],
    caption: "ONE SHARED LEDGER / CLEAR WHO OWES WHAT",
    foot: "PWA · GROUP FLOWS · UPI HANDOFF",
    category: "SHARED EXPENSES / MCP TOOLS",
    lead: "Shared spending creates a small but persistent coordination problem: who paid, who owes, what is the net balance, and how do we close it out? Settle is a mobile-first group expense product built around a clean ledger and a low-friction settle-up.",
    flow: ["Capture expense", "Choose participants", "Split shares", "Net balances", "Settle up"],
    tags: ["PWA", "Group ledger", "Balance simplification", "UPI handoff", "MCP"],
    problem: "Shared trips and flats leave a trail of who paid for what. Nobody wants to reconcile it by hand.",
    architecture: "A product for groups, expenses and balances, plus an MCP server that exposes those capabilities to AI agents.",
    decision: "Net positions are calculated from the ledger, and payment intent is handed off to the receiving UPI app. The product never pretends a payment has completed. MCP tools are OAuth-scoped, and read tools never write.",
    outcome: "Split expenses yourself or ask your assistant to log dinner and check balances. One product, multiple interfaces.",
    url: "https://settle.verde.app",
  },
  {
    key: "myway",
    num: "003 / TRAVEL JOURNAL",
    title: "mywayaround",
    blurb: "A living travel journal for trips, stories, stays and recommendations, with the knowledge structured so an assistant can use it.",
    bar: "MYWAYAROUND / FIELD NOTES",
    chips: ["TRIPS", "STORIES", "STAYS", "TOOLS"],
    caption: "TRAVEL MEMORY → STRUCTURED, DISCOVERABLE CONTEXT",
    foot: "TRAVEL DATA · MCP · DISCOVERY",
    category: "TRAVEL JOURNAL / FIRST-HAND CONTEXT",
    lead: "A travel journal and discovery product built around real trips, stories, stays, recommendations and upcoming journeys. The interesting shift is from a personal archive to structured knowledge an AI assistant can use too.",
    flow: ["Trips + stories", "Structure places", "Connect stays", "Expose agent tools", "Discover / plan"],
    tags: ["Full-stack travel journal", "Trip stories", "Stay recommendations", "Upcoming trips", "MCP"],
    problem: "Stories from 81 places were scattered across camera rolls and conversations, without a home of their own.",
    architecture: "A travel journal that gives first-hand stories, places and practical experience a structured home.",
    decision: "Keep the personal perspective. Trips, stays and stories get enough structure for a person to browse and an agent to retrieve the right context, without flattening the human details.",
    outcome: "A living collection of journeys across six countries, and the foundation for the read-only Blog MCP Server.",
    url: "https://mywayaround.blog",
  },
  {
    key: "trip",
    num: "004 / AGENTIC PLANNING",
    title: "Trip Captain",
    blurb: "An AI trip planner that coordinates preferences, budget, local context and group collaboration into a usable itinerary.",
    bar: "TRIP CAPTAIN / PLANNING ENGINE",
    chips: ["BRIEF", "RESEARCH", "OPTIMISE", "PLAN"],
    caption: "PREFERENCES + BUDGET + GROUP DECISIONS",
    foot: "OPENAI API · TOOLS · ORCHESTRATION",
    category: "AI TRAVEL / COLLABORATIVE PLANNING",
    lead: "Trip planning is a multi-constraint problem, not a text-generation task. Trip Captain uses the OpenAI API to coordinate preferences, budget, pacing, local context and group collaboration into an itinerary people can actually use.",
    flow: ["Trip brief", "Preferences + budget", "Research / tools", "Route optimisation", "Shared itinerary"],
    tags: ["OpenAI API", "Agentic workflow", "Group collaboration", "Budget optimisation", "Day-by-day plans"],
    problem: "Planning a group trip means juggling everyone’s preferences, a budget and a set of dates.",
    architecture: "An OpenAI-powered planner that takes preferences, budget and dates as structured input, with weather and local context in the loop.",
    decision: "An itinerary should not be generated once and abandoned. Trade-offs stay visible: a cheaper route, a slower day or a must-see stop is a decision the group can understand and change.",
    outcome: "A shared itinerary the group can shape together, and groundwork for the Agentic Trip Planner on the workbench.",
  },
  {
    key: "wardrobe",
    num: "005 / PERSONALISATION",
    title: "Wardrobe / Style Sync",
    blurb: "A digital wardrobe that turns closet data and personal choices into context-aware outfit discovery.",
    bar: "WARDROBE / STYLE SYNC",
    chips: ["CLOSET", "EMBED", "MATCH", "LEARN"],
    caption: "PERSONAL STYLE / SEARCH + FEEDBACK LOOP",
    foot: "SUPABASE · PGVECTOR · HNSW",
    category: "AI STYLING / VECTOR SEARCH",
    lead: "A digital wardrobe that understands the items someone owns and learns from the outfits they choose. Recommendations take style, occasion and weather into account instead of repeating generic combinations.",
    flow: ["Closet items", "Metadata + embeddings", "Vector retrieval", "Outfit candidates", "Choice feedback"],
    tags: ["Supabase", "Postgres", "pgvector", "HNSW / ANN", "Visual discovery", "Feedback loop"],
    problem: "Deciding what to wear is a small daily decision that quietly eats time.",
    architecture: "Supabase and Postgres with pgvector and an HNSW index: closet items are embedded alongside useful metadata, so search finds semantically close pieces.",
    decision: "Wardrobe search needs metadata as well as vectors. ANN retrieval finds close items; real choice feedback makes recommendations more personal over time.",
    outcome: "Outfit suggestions built around clothes you actually own, making the everyday decision a little easier.",
  },
];
