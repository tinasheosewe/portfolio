export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  liveUrl?: string;
  status: "live" | "ios" | "coming-soon";
  statusLabel: string;
  tags: string[];
  stats: { label: string; value: string }[];
  heroGradient: string;
  overview: string;
  problem: string;
  features: { title: string; body: string }[];
  techStack: { category: string; items: string[] }[];
  lessons: string;
}

export interface SecondaryProject {
  title: string;
  description: string;
  tags: string[];
  accent: string;
}

export const projects: Project[] = [
  {
    slug: "apthunt",
    title: "AptHunt",
    tagline: "Apartment intelligence for a more disciplined search.",
    description:
      "AptHunt evaluates New York rental listings across fifteen real-world signals, then surfaces the apartments most worth considering.",
    liveUrl: "https://apthunt-web.onrender.com/",
    status: "live",
    statusLabel: "Live",
    tags: ["FastAPI", "Next.js 16", "React 19", "Python", "SQLite", "Geospatial", "NYC Open Data"],
    stats: [
      { label: "Quality dimensions per listing", value: "15" },
      { label: "Full sync time", value: "~4 min" },
      { label: "Block-level precision", value: "153 m" },
    ],
    heroGradient: "from-amber-500/20 via-transparent to-transparent",
    overview:
      "Searching for an apartment in New York often rewards persistence more than judgment. AptHunt reframes the process as a decision tool. It brings public rental data into a single system, scores listings across fifteen practical quality signals, and narrows the field to the options most deserving of attention.",
    problem:
      "Most rental platforms are optimized for inventory and ad impressions, not for helping someone make a smart call. Listings go stale, pricing lacks context, and the burden of evaluation falls on the renter. AptHunt flips that model by doing the hard thinking up front and filtering out weak options before the user ever sees them.",
    features: [
      {
        title: "Automated data pipeline",
        body: "The data layer keeps itself current. Scheduled syncs pull from public NYC sources, recover cleanly from failures, and avoid reprocessing work that has already been done, so the platform stays fresh without turning maintenance into a full-time job.",
      },
      {
        title: "Multi-dimensional quality scoring",
        body: "Every listing is judged on the things renters actually care about: price relative to nearby comps, subway access, noise, crime, violations, parks, schools, flood risk, and more. The scoring engine is modular, so new signals can be added without rebuilding the system.",
      },
      {
        title: "Personalised ranking",
        body: "Different renters prioritize different tradeoffs. Users can weight the categories that matter most to them and see rankings update instantly. The expensive computation happens once, while personalization remains lightweight and fast at the point of use.",
      },
      {
        title: "Intelligent comparables",
        body: "AptHunt makes comparison easier and more strategic. It surfaces true comparables, then recommends nearby alternatives that match strongly on several dimensions while quietly beating the current option on another. That helps users discover better choices, not just similar ones.",
      },
      {
        title: "Neighbourhood quality index",
        body: "It also scores the city itself. Crime density, complaints, violations, flood risk, park access, and development activity are aggregated at roughly 153-meter resolution, giving renters a street-level feel for a neighborhood before they set foot there.",
      },
      {
        title: "Unified data model",
        body: "The platform only keeps data that earns its place. Listings from different sources are normalized into one canonical model, which keeps the intelligence layer clean, source-agnostic, and easy to extend.",
      },
    ],
    techStack: [
      { category: "Backend", items: ["FastAPI", "Uvicorn", "SQLite (WAL mode)", "Pydantic"] },
      { category: "Frontend", items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Zustand", "React-Leaflet", "Recharts", "Framer Motion"] },
      { category: "Data", items: ["NYC Open Data (Socrata SODA)", "MTA GTFS", "NYPD Complaints", "DOB/PLUTO", "NYC Parks"] },
      { category: "Geospatial", items: ["pygeohash (precision-7)", "Haversine distance", "Socrata radius queries"] },
      { category: "Infrastructure", items: ["Docker", "Render"] },
    ],
    lessons:
      "The real challenge was not scoring listings. It was earning trust in the score. A ranking system only becomes useful when users can feel that the tradeoffs are sensible and consistent, which meant spending as much effort on normalization and weighting logic as on data collection itself.",
  },
  {
    slug: "repolens",
    title: "RepoLens",
    tagline: "A repository intelligence workspace for navigating codebases with graph-backed analysis.",
    description:
      "RepoLens turns a codebase into a queryable graph so engineers can inspect architecture, trace change impact, surface hotspots, and ask grounded questions about how the system fits together.",
    liveUrl: "https://repolens-b7n2.onrender.com/",
    status: "live",
    statusLabel: "Live",
    tags: ["FastAPI", "React", "TypeScript", "Python", "Static Analysis", "Code Graph", "Render"],
    stats: [
      { label: "Analysis surfaces", value: "10+" },
      { label: "Repository sources", value: "Local + remote" },
      { label: "Supported stacks", value: "Python + TS" },
      { label: "Deployment", value: "Single service" },
    ],
    heroGradient: "from-violet-500/20 via-transparent to-transparent",
    overview:
      "Most codebase exploration still depends on grep, tribal knowledge, and slow manual tracing. RepoLens reframes that workflow as a proper product. It ingests a repository, builds a graph of analyzable source files and relationships, then exposes the structure through focused workflows for onboarding, dependency analysis, navigation, review, and architecture Q&A.",
    problem:
      "Even strong engineers lose time building a mental model of an unfamiliar repository. Traditional tooling is good at locating files, but weak at explaining how symbols connect, where risk concentrates, or what really changes when a component moves. RepoLens was built to answer those higher-level questions with structure instead of guesswork.",
    features: [
      {
        title: "Repository ingestion with automatic parser activation",
        body: "A repository can be loaded from a local path or a remote Git URL, optionally pinned to a specific ref. The backend inspects the source tree, detects supported languages automatically, ignores generated and dependency directories, and builds a graph only from analyzable files so the model stays grounded in real structure.",
      },
      {
        title: "Graph-backed code intelligence",
        body: "The core product is a navigable graph of files, symbols, and relationships. That foundation powers impact analysis, dependency tracing, usage lookup, dead-code detection, circular dependency discovery, hotspot ranking, and path finding between two code elements without forcing the user to jump between raw search results.",
      },
      {
        title: "Exploration workflows instead of one generic dashboard",
        body: "RepoLens breaks repository understanding into explicit workflows: onboarding for fast orientation, concept search for domain-level discovery, history drift for churn analysis, explorer paths between symbols, and workflow tools for PR review and refactor planning. That separation makes each analysis mode feel purposeful rather than overloaded.",
      },
      {
        title: "Grounded architecture Q&A",
        body: "The Ask Repo flow does not answer from a blank prompt. It uses repository-aware tools to fetch overviews, concept matches, critical symbols, entry flows, drift signals, and file inspections before composing a response. That produces explanations that are tied to actual repository evidence instead of generic architecture prose.",
      },
      {
        title: "Interactive analysis UI",
        body: "The frontend turns static analysis into something inspectable. Engineers can load repositories, filter graph views, inspect path results with source snippets, browse metrics, and move across analysis pages without losing the larger architectural picture.",
      },
      {
        title: "Deeper than simple GitHub Copilot",
        body: "RepoLens is better than Copilot when the problem is understanding a codebase, not writing the next line. It pre-parses the repo into a graph, so you can traverse relationships without repeated search, see clear entry points and execution flows, and answer architecture questions with far less context-window overhead.",
      },
    ],
    techStack: [
      { category: "Backend", items: ["FastAPI", "Uvicorn", "Typer CLI", "Pydantic", "Python"] },
      { category: "Analysis Engine", items: ["Static analysis", "Code graph modeling", "Dependency analysis", "Impact analysis", "Path finding"] },
      { category: "Frontend", items: ["React", "TypeScript", "Vite", "Interactive graph UI"] },
      { category: "AI Layer", items: ["OpenAI-compatible architecture Q&A", "Tool-calling", "Structured UI responses"] },
      { category: "Deployment", items: ["Render", "Single-service deploy", "Remote repo ingestion", "Session-scoped traces"] },
    ],
    lessons:
      "The key product lesson was that repository understanding is not a single question. Engineers alternate between orientation, risk analysis, navigation, and explanation. RepoLens became much stronger once the interface reflected those distinct jobs and let the graph power each one differently instead of forcing everything through a single search box.",
  },
  {
    slug: "concierge",
    title: "Concierge",
    tagline: "A restaurant booking agent that understands intent, not just filters.",
    description:
      "Concierge turns a nuanced dining request into a reservation strategy, using an AI agent that interprets preferences, handles constraints, and executes the search process.",
    liveUrl: "https://resy-polling-api.onrender.com/",
    status: "live",
    statusLabel: "Live",
    tags: ["LangChain", "LangGraph", "FastAPI", "GPT-4.1-mini", "ReAct Agent", "PostgreSQL", "SQLAlchemy"],
    stats: [
      { label: "Agent tool functions", value: "6+" },
      { label: "Scheduling constraint types", value: "5+" },
      { label: "AI model", value: "GPT-4.1-mini" },
      { label: "Architecture", value: "ReAct Agent" },
    ],
    heroGradient: "from-amber-500/20 via-transparent to-transparent",
    overview:
      "Reservation platforms are good at inventory management, but weak at interpreting intent. Concierge closes that gap. A user describes what they want in natural language, and the agent translates that into structured constraints, evaluates options, and works through the search process on their behalf.",
    problem:
      "Getting a table at a good restaurant is still strangely manual. Availability shifts fast, preferences are nuanced, and filters are a poor interface for real-world intent. Concierge replaces that friction with an agent that can understand ambiguity, ask follow-up questions, and act on what the user actually means.",
    features: [
      {
        title: "Conversational AI agent",
        body: "The agent keeps conversational context, handles follow-ups naturally, and asks clarifying questions when the request is underspecified. That makes the interaction feel less transactional and much closer to a real concierge exchange.",
      },
      {
        title: "Natural language scheduling",
        body: "Complex timing requests can be expressed in plain English and converted into structured constraints such as day preferences, date ranges, time windows, and exclusions. The user never has to translate their intent into rigid form fields.",
      },
      {
        title: "Autonomous tool use",
        body: "The agent chooses its own next action during a conversation, whether that means searching venues, checking availability, resolving conflicts, or refining the result set. The tool layer gives it room to act instead of just respond.",
      },
      {
        title: "Preference-aware recommendations",
        body: "Concierge does more than return availability. It weighs neighborhood, timing, party size, and stated preferences together so the suggestions feel curated rather than mechanically filtered.",
      },
      {
        title: "Production-grade backend",
        body: "Under the hood, the system uses FastAPI and SQLAlchemy for persistence, encrypted storage for sensitive information, and job management that survives restarts. It is built like a product, not just a demo.",
      },
    ],
    techStack: [
      { category: "AI Agent", items: ["LangChain", "LangGraph", "GPT-4.1-mini", "ReAct architecture", "StructuredTool"] },
      { category: "Backend", items: ["FastAPI", "Uvicorn", "SQLAlchemy", "SQLite / PostgreSQL", "python-dateutil"] },
      { category: "Security", items: ["Fernet symmetric encryption", "cryptography lib"] },
      { category: "Infrastructure", items: ["Docker", "Render", "render.yaml one-click deploy"] },
    ],
    lessons:
      "The important lesson was that users rarely arrive with fully specified preferences. The product became more useful once it treated ambiguity as part of the job rather than an error condition. In practice, asking the right follow-up question was often more valuable than returning more options.",
  },
  {
    slug: "pantrychef",
    title: "PantryChef",
    tagline: "The cooking app that starts with what you already have.",
    description:
      "PantryChef is a native iOS app that turns your actual ingredients into useful meal ideas, recipe suggestions, and shopping plans instead of another generic list of dishes.",
    status: "ios",
    statusLabel: "iOS App — TestFlight Coming Soon",
    tags: ["Swift", "SwiftUI", "GPT-4o", "Vision OCR", "SFSpeechRecognizer", "iOS 17", "Supabase"],
    stats: [
      { label: "Platform", value: "iOS 17+" },
      { label: "AI model", value: "GPT-4o" },
      { label: "Input methods", value: "4" },
      { label: "Architecture", value: "MVVM" },
    ],
    heroGradient: "from-emerald-500/20 via-transparent to-transparent",
    overview:
      "Most recipe apps begin with inspiration and end with a grocery run. PantryChef starts where real life starts: whatever is already in your kitchen. The app helps users capture ingredients through multiple input methods, turns that into a working pantry inventory, and then recommends what to cook, what to use up, and what to buy next.",
    problem:
      "People rarely need more recipe content. They need help making dinner with what they already have. PantryChef reframes the problem around pantry reality, ingredient expiry, and low-friction cooking support, which makes it much more practical than the average food app.",
    features: [
      {
        title: "Intelligent ingredient capture",
        body: "Users can build their pantry by typing, scanning barcodes, reading receipts, or snapping images. Expiry tracking and ingredient coverage on recipe cards make the app immediately useful instead of waiting for some perfect setup state.",
      },
      {
        title: "AI-powered recipe intelligence",
        body: "Users can ask natural questions like what they can cook tonight or how to use up ingredients that are about to expire. The AI responds with recipe ideas, substitution suggestions, and imports from recipe URLs when needed.",
      },
      {
        title: "Hands-free Cook Mode",
        body: "Cook Mode is designed for real kitchen conditions: large step-by-step guidance, per-step timers, voice readout, and voice commands such as next, repeat, and start timer. It is optimized for limited attention and hands-busy moments.",
      },
      {
        title: "Meal planning and waste reduction",
        body: "The planning layer helps users map meals across the week and auto-generate shopping lists that account for what is already in stock. That keeps the app anchored in utility, not just inspiration.",
      },
      {
        title: "Pantry-aware planning",
        body: "Meal planning is tied directly to what is already on hand, so shopping lists stay practical, recipes stay relevant, and the app helps reduce waste instead of generating more friction.",
      },
    ],
    techStack: [
      { category: "Platform", items: ["iOS 17.0+", "Swift 5.9", "SwiftUI", "MVVM"] },
      { category: "AI / ML", items: ["OpenAI GPT-4o", "Apple Vision (OCR)", "SFSpeechRecognizer", "AVSpeechSynthesizer"] },
      { category: "Data", items: ["Open Food Facts API (barcode)", "Supabase (ready)", "In-memory storage"] },
      { category: "Build", items: ["XcodeGen", "project.yml", "TestFlight"] },
    ],
    lessons:
      "The strongest product insight was that pantry data is never perfectly current, so the app could not depend on perfect inventory to be useful. It had to work well with partial, messy, constantly changing information. Designing for that reality made the experience far more practical.",
  },
];

export const secondaryProjects: SecondaryProject[] = [
  {
    title: "Persona",
    description: "A conversational AI persona that turns documents, records, and writing into structured memory, layered retrieval, and a more coherent long-term voice model.",
    tags: ["FastAPI", "RAG", "Knowledge Graph", "ChromaDB", "Neo4j"],
    accent: "#a78bfa",
  },
  {
    title: "Movie Recommender",
    description: "A recommendation engine that models films as rich vector representations, then uses nearest-neighbor search to find better matches across text, metadata, and filmography context.",
    tags: ["Python", "Embeddings", "Nearest-Neighbour Search", "Vector Similarity"],
    accent: "#f59e0b",
  },
  {
    title: "AI Writing Assistant",
    description: "A cloud writing tool that uses retrieval, embeddings, semantic search, and caching to deliver context-aware editing help without making the experience feel sluggish or over-engineered.",
    tags: ["RAG", "Semantic Search", "Embeddings", "Knowledge Graphs", "Caching"],
    accent: "#818cf8",
  },
  {
    title: "TravelAgent",
    description: "A flight search engine that resolves airport ambiguity, queries multiple providers, and ranks itineraries by value instead of dumping raw options on the user.",
    tags: ["Python", "FastAPI", "Pydantic", "Amadeus API", "Kiwi API"],
    accent: "#38bdf8",
  },
  {
    title: "BlindDuel",
    description: "An iOS spatial-audio game built around sound, haptics, and head-gesture input, creating competitive play without relying on visual cues.",
    tags: ["Swift", "iOS 15+", "Spatial Audio", "Core Haptics", "XcodeGen"],
    accent: "#f472b6",
  },
  {
    title: "Wavelength",
    description: "A Spotify-connected experience that analyzes listening behavior and turns it into a personality-driven aesthetic profile with color, mood, and soundtrack.",
    tags: ["Python", "FastAPI", "Spotify API", "NumPy", "OAuth 2.0"],
    accent: "#a3e635",
  },
];
