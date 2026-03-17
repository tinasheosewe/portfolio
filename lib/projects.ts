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
      "The hardest part was not collecting data. It was making wildly different signals feel comparable enough to drive a trustworthy ranking. Once everything could be normalized onto a shared scale, the product clicked. Good data architecture ended up being the real differentiator, not just data volume.",
  },
  {
    slug: "persona",
    title: "Persona",
    tagline: "A conversational AI persona grounded in memory, structure, and voice.",
    description:
      "Persona turns someone's documents, writing, and records into a conversational AI that carries their knowledge, patterns, and voice with surprising fidelity.",
    liveUrl: "https://chatbot-ui-rn18.onrender.com/",
    status: "live",
    statusLabel: "Live",
    tags: ["FastAPI", "LangChain", "ChromaDB", "Next.js", "PostgreSQL", "Neo4j", "RAG", "BM25"],
    stats: [
      { label: "AI providers supported", value: "4+" },
      { label: "Memory tiers", value: "4" },
      { label: "Retrieval passes", value: "2" },
      { label: "Storage backends", value: "Postgres + Neo4j" },
    ],
    heroGradient: "from-violet-500/20 via-transparent to-transparent",
    overview:
      "Many AI personas lose credibility after a few turns because they rely on prompts rather than durable memory. Persona was built to go further. It turns writing, notes, records, and conversations into structured memory, relationships, and patterns the model can use consistently, producing responses that feel grounded rather than generic.",
    problem:
      "There is a big gap between an assistant that can quote facts about someone and one that feels like it understands them. Off-the-shelf chatbots tend to flatten personality into generic prose. Persona closes that gap with structured ingestion, layered memory, and retrieval that is designed to preserve continuity rather than just surface related text.",
    features: [
      {
        title: "Provider-independent AI layer",
        body: "The AI layer is abstracted behind a shared interface, so OpenAI, Anthropic, Gemini, and Ollama can be swapped without rewiring the product. Retrieval and response generation can also use different models, which makes cost and quality tuning much more flexible.",
      },
      {
        title: "Hybrid memory retrieval",
        body: "Past context is retrieved through both semantic similarity and exact-match keyword search, then blended into a stronger result set. In practice, that hybrid approach was far more reliable than relying on either strategy alone.",
      },
      {
        title: "Four-tier contextual memory",
        body: "Memory operates in four layers: the recent exchange buffer, keyword recall over prior chats, semantic search across broader history, and graph-based retrieval from ingested source material. Together they create much better continuity than a simple sliding-window chat setup.",
      },
      {
        title: "Structured knowledge ingestion",
        body: "Documents are turned into more than chunks. The system extracts people, events, concepts, and relationships into a knowledge graph that becomes the persona's long-term memory. Processing is concurrent and idempotent, which makes it easy to keep enriching the profile over time.",
      },
      {
        title: "Self-correcting retrieval",
        body: "Before the model answers, a separate reasoning step checks whether the retrieved context is actually good enough. If not, the system queries again with a refined search, which cuts down on polished but wrong responses.",
      },
      {
        title: "Real-time streaming interface",
        body: "Responses stream in real time over server-sent events, which makes the interaction feel alive instead of delayed. The platform also includes document management tools for uploading, deleting, re-indexing, and browsing source material with metadata.",
      },
    ],
    techStack: [
      { category: "Backend", items: ["FastAPI", "Uvicorn", "LangChain", "ChromaDB", "HuggingFace sentence-transformers", "BM25"] },
      { category: "Knowledge Graph", items: ["PostgreSQL", "SQLAlchemy", "Neo4j / Memgraph", "psycopg2", "GPT-4o-mini (JSON mode)"] },
      { category: "Frontend", items: ["Next.js 16", "React 19", "Tailwind CSS 4", "SSE streaming", "pnpm"] },
      { category: "AI Adapters", items: ["OpenAI", "Anthropic", "Ollama", "Google Gemini"] },
      { category: "Infrastructure", items: ["Docker", "Render", "Multi-stage build"] },
    ],
    lessons:
      "The key lesson was that more context does not automatically mean better answers. Early versions overfed the model and it became vague. The real quality issue was often bad retrieval, not weak generation. Separating those two problems made the system noticeably smarter.",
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
        title: "Conversation reliability",
        body: "Long conversations stay stable because a sanitization layer repairs broken message sequences before each inference call. That reliability work matters more than it sounds when you want an agent to feel dependable under real usage.",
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
      "The interesting lesson here was that capability and trust are different problems. The agent could reason about scheduling early on, but getting it to behave reliably over longer conversations took much more engineering. Another big takeaway: phrases like 'not too late' only work if the system knows when to ask instead of pretending it knows.",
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
        title: "Production-grade architecture",
        body: "Underneath the UI is a clean MVVM architecture with centralized state and a storage layer designed to swap implementations cleanly. It is set up for growth, with migrations prepared, automated builds via XcodeGen, and a path to TestFlight already in place.",
      },
    ],
    techStack: [
      { category: "Platform", items: ["iOS 17.0+", "Swift 5.9", "SwiftUI", "MVVM"] },
      { category: "AI / ML", items: ["OpenAI GPT-4o", "Apple Vision (OCR)", "SFSpeechRecognizer", "AVSpeechSynthesizer"] },
      { category: "Data", items: ["Open Food Facts API (barcode)", "Supabase (ready)", "In-memory storage"] },
      { category: "Build", items: ["XcodeGen", "project.yml", "TestFlight"] },
    ],
    lessons:
      "The most important insight was that each input method belongs to a different moment: barcode when unpacking groceries, OCR for receipts or recipe cards, and voice when hands are occupied. Designing around those moments made the product feel intentional rather than overloaded.",
  },
];

export const secondaryProjects: SecondaryProject[] = [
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
