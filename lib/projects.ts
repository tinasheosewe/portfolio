export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  audience: string;
  scale: string;
  impact: string;
  liveUrl?: string;
  status: "live" | "ios" | "coming-soon";
  statusLabel: string;
  tags: string[];
  stats: { label: string; value: string }[];
  heroGradient: string;
  overview: string;
  problem: string;
  tensionPoints: string[];
  resultSummary: { label: string; value: string }[];
  keyDecisions: { title: string; rationale: string; tradeoff: string }[];
  architecture: {
    title: string;
    description: string;
    diagram: string;
    caption: string;
  };
  inflectionPoint: { title: string; body: string };
  features: { title: string; body: string }[];
  techStack: { category: string; items: string[] }[];
  lessons: string;
  outcomes: string[];
  proof: string;
  closingClaim: string;
}

export interface SecondaryProject {
  title: string;
  description: string;
  tags: string[];
  accent: string;
}

export const projects: Project[] = [
  {
    slug: "concierge",
    title: "Concierge",
    tagline: "A restaurant booking agent that understands intent, not just filters.",
    description:
      "Concierge turns a nuanced dining request into a reservation strategy, using an AI agent that interprets preferences, handles constraints, and executes the search process.",
    category: "AI reservation workflow",
    audience: "Diners who know what they want but do not want to fight booking filters",
    scale: "6+ tool functions coordinating preference capture, venue search, and scheduling resolution",
    impact: "Turns a multi-step reservation hunt into one conversational workflow that can narrow options, resolve ambiguity, and act on user intent",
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
      "Reservation platforms are optimized for inventory, not for the messy way people actually decide where to eat. Concierge closes that gap. A user describes a nuanced dining request in natural language, and the system translates it into constraints, asks for missing context, and drives the search process until the shortlist is genuinely usable.",
    problem:
      "Getting a table at a good restaurant is still strangely manual. Availability shifts fast, preferences are nuanced, and traditional filters break the moment a request becomes even slightly human: not too loud, somewhere downtown, this week but not Friday, good for a date, and preferably not impossible to book. That gap makes existing tools feel brittle at the exact moment a user needs judgment.",
    tensionPoints: [
      "Static filters fail as soon as a request contains tradeoffs, exclusions, or implied preferences.",
      "Users waste time reformulating intent into rigid inputs instead of getting closer to a decision.",
      "A search flow that cannot ask clarifying questions either returns weak options or forces the user to start over.",
    ],
    resultSummary: [
      { label: "What it is", value: "An AI concierge for restaurant discovery and reservation planning" },
      { label: "Who it helps", value: "Users with nuanced requests that do not fit traditional booking filters" },
      { label: "Scale proxy", value: "6+ tool actions across search, refinement, conflict handling, and scheduling" },
      { label: "Why it matters", value: "Moves the job from manual filter tweaking to guided decision support" },
    ],
    keyDecisions: [
      {
        title: "Used an agent workflow instead of a single prompt chain",
        rationale: "The job required iterative clarification, tool selection, and stateful reasoning across multiple steps. A fixed pipeline would have been too brittle once user intent changed mid-conversation.",
        tradeoff: "More orchestration complexity, but much better behavior when requests are underspecified or shift during the flow.",
      },
      {
        title: "Converted natural language into explicit scheduling constraints",
        rationale: "Free-form preferences are useful for conversation but unreliable for search. Structuring the request created a stable interface between language understanding and execution.",
        tradeoff: "Extra parsing and validation work, but far cleaner downstream tool behavior and easier debugging.",
      },
      {
        title: "Optimized for follow-up questions, not first-pass completeness",
        rationale: "Users rarely arrive with a perfect prompt. Asking one precise clarifying question produced better outcomes than pretending the initial input was complete.",
        tradeoff: "Slightly longer interactions, but significantly stronger recommendations and less silent failure.",
      },
    ],
    architecture: {
      title: "Intent-to-action loop",
      description: "The system separates language understanding, constraint normalization, and tool execution so each layer can stay clear under ambiguity.",
      diagram: "flowchart LR\n    A[User request] --> B[Intent and preference parsing]\n    B --> C[Constraint normalizer]\n    C --> D[Agent planner]\n    D --> E[Venue search tools]\n    D --> F[Availability and conflict checks]\n    E --> G[Ranked shortlist]\n    F --> G\n    G --> H[Follow-up question or recommendation]",
      caption: "Concierge turns messy language into structured constraints before choosing the next tool action.",
    },
    inflectionPoint: {
      title: "The breakthrough was treating ambiguity as part of the product",
      body: "Early versions tried to satisfy the request in one shot. The results looked plausible but felt shallow because the system guessed too much. The quality improved once the agent was allowed to pause, surface uncertainty, and ask for exactly the missing constraint that would unlock a better answer.",
    },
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
      { category: "Infrastructure", items: ["Docker", "Render"] },
    ],
    lessons:
      "The important lesson was that users rarely arrive with fully specified preferences. The product became more useful once it treated ambiguity as part of the job rather than an error condition. In practice, asking the right follow-up question was often more valuable than returning more options.",
    outcomes: [
      "Created a workflow that behaves more like a human concierge than a search form, which makes the product feel differentiated immediately.",
      "Reduced friction at the decision stage by translating intent once, then reusing structured constraints across every search step.",
      "Built a reusable agent pattern for domains where the real problem is resolving ambiguity before execution.",
    ],
    proof: "This project demonstrates judgment around human-in-the-loop AI: knowing when the model should infer, when it should ask, and when structure matters more than fluent text.",
    closingClaim: "Concierge proves I can design AI products that do real decision work under ambiguity, not just wrap an LLM around a chat interface.",
  },
  {
    slug: "repolens",
    title: "RepoLens",
    tagline: "A repository intelligence workspace for navigating codebases with graph-backed analysis.",
    description:
      "RepoLens turns a codebase into a queryable graph so engineers can inspect architecture, trace change impact, surface hotspots, and ask grounded questions about how the system fits together.",
    category: "Repository intelligence platform",
    audience: "Engineers onboarding to unfamiliar codebases or planning risky changes",
    scale: "10+ analysis surfaces across local and remote repositories for Python and TypeScript stacks",
    impact: "Compresses codebase understanding from scattered grep-and-tribal-knowledge workflows into a structured, queryable system",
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
      "Most codebase exploration still depends on grep, tribal knowledge, and slow manual tracing. RepoLens reframes that workflow as a product with a memory of the system. It ingests a repository, builds a graph of analyzable source files and relationships, then exposes that structure through focused workflows for onboarding, dependency analysis, review, and architecture Q&A.",
    problem:
      "Even strong engineers lose time building a mental model of an unfamiliar repository. Traditional tooling is good at locating files, but weak at explaining how symbols connect, where risk concentrates, or what really changes when a component moves. That gap slows onboarding, makes refactors riskier, and turns architectural questions into scavenger hunts.",
    tensionPoints: [
      "Search can tell you where a symbol appears, but not why that part of the system matters.",
      "Architecture knowledge is usually trapped in senior engineers' heads, not encoded in tooling.",
      "Without a structural model, impact analysis becomes guesswork and risky changes take longer than they should.",
    ],
    resultSummary: [
      { label: "What it is", value: "A graph-backed workspace for repository understanding" },
      { label: "Who it helps", value: "Engineers onboarding, reviewing pull requests, or planning refactors" },
      { label: "Scale proxy", value: "10+ analysis surfaces across local and remote repos" },
      { label: "Why it matters", value: "Turns codebase understanding into a repeatable workflow instead of a manual search habit" },
    ],
    keyDecisions: [
      {
        title: "Modeled repositories as graphs instead of relying on retrieval alone",
        rationale: "A codebase is defined by relationships. Graph structure made it possible to answer path, dependency, and change-impact questions directly rather than approximating them with text similarity.",
        tradeoff: "Higher ingestion complexity up front, but a much stronger foundation for navigation and reasoning after analysis completes.",
      },
      {
        title: "Split the product into workflows instead of one universal dashboard",
        rationale: "Onboarding, refactor planning, architecture Q&A, and PR review are different jobs. A single overloaded surface would hide the value of the graph.",
        tradeoff: "More interface design work, but clearer value and less cognitive overload for users.",
      },
      {
        title: "Grounded AI answers in repository tools rather than raw prompting",
        rationale: "Architecture answers become unreliable fast when the model is forced to hallucinate structure. Tool-backed retrieval kept responses tied to real files, symbols, and drift signals.",
        tradeoff: "Slightly more latency, but materially better trustworthiness.",
      },
    ],
    architecture: {
      title: "Repository ingestion to analysis graph",
      description: "RepoLens creates a structural model first, then lets both UI workflows and AI-assisted analysis query the same graph-backed source of truth.",
      diagram: "flowchart LR\n    A[Local path or Git URL] --> B[Language detection]\n    B --> C[Parser and file filtering]\n    C --> D[Symbol and dependency extraction]\n    D --> E[Repository graph]\n    E --> F[Impact and hotspot analysis]\n    E --> G[Navigation and path finding]\n    E --> H[Grounded architecture Q&A]\n    F --> I[Interactive UI]\n    G --> I\n    H --> I",
      caption: "The product works because every workflow sits on top of the same analyzed repository graph.",
    },
    inflectionPoint: {
      title: "The product got better once I stopped treating code understanding as one question",
      body: "Earlier versions leaned on a generic exploration interface. It looked flexible, but it blurred too many jobs together. The turning point was separating orientation, risk analysis, navigation, and Q&A into explicit workflows while keeping the graph as the common backbone.",
    },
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
    outcomes: [
      "Created a reusable ingestion-and-analysis pipeline that can reason about repositories beyond plain text search.",
      "Made architectural questions inspectable by connecting UI workflows, graph analysis, and grounded AI responses to the same evidence base.",
      "Positioned the product around engineering leverage rather than novelty, which is the difference between a demo and a tool engineers would actually return to.",
    ],
    proof: "RepoLens shows I can package static analysis, product design, and AI assistance into one coherent system instead of treating them as separate projects.",
    closingClaim: "This project proves I can turn a hard internal engineering workflow into an opinionated platform with real leverage, not just a clever technical prototype.",
  },
  {
    slug: "apthunt",
    title: "AptHunt",
    tagline: "Apartment intelligence for a more disciplined search.",
    description:
      "AptHunt evaluates New York rental listings across fifteen real-world signals, then surfaces the apartments most worth considering.",
    category: "Rental intelligence platform",
    audience: "NYC renters trying to evaluate listings with more rigor than marketplace filters allow",
    scale: "15 scoring dimensions, citywide public datasets, and neighborhood intelligence at roughly 153 meter precision",
    impact: "Replaces ad-driven apartment browsing with a ranking system that helps users discard weak options faster and compare tradeoffs more clearly",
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
      "Searching for an apartment in New York often rewards persistence more than judgment. AptHunt reframes the process as a decision system. It brings public rental data into one platform, scores listings across fifteen practical quality signals, and narrows the field to the options most worth serious attention.",
    problem:
      "Most rental platforms are optimized for inventory and ad impressions, not for helping someone make a smart call. Listings go stale, pricing lacks context, and the burden of evaluation falls entirely on the renter. In a market as noisy as New York, that means people waste time touring apartments that should have been ruled out in seconds.",
    tensionPoints: [
      "Marketplace filters are good at narrowing inventory, but weak at judging whether an apartment is actually worth attention.",
      "Pricing without neighborhood, transit, complaints, or risk context forces renters to do expensive manual research.",
      "A ranking system is only useful if users trust how the tradeoffs were made.",
    ],
    resultSummary: [
      { label: "What it is", value: "A ranking engine for evaluating NYC rental listings" },
      { label: "Who it helps", value: "Renters who want sharper filtering, comparables, and neighborhood context" },
      { label: "Scale proxy", value: "15 quality dimensions with citywide public data and block-level context" },
      { label: "Why it matters", value: "Reduces time wasted on weak listings and makes tradeoffs more legible" },
    ],
    keyDecisions: [
      {
        title: "Precomputed heavy scoring and kept user personalization lightweight",
        rationale: "Expensive data fusion should happen once. Preference changes should feel instant. Separating those layers preserved both richness and responsiveness.",
        tradeoff: "More pipeline complexity up front, but a much faster interactive experience for the user.",
      },
      {
        title: "Used public data to score environment quality, not just the listing itself",
        rationale: "A listing can look fine while the surrounding block introduces real risk or friction. Neighborhood quality had to be part of the ranking, not a separate research step.",
        tradeoff: "More normalization and geospatial work, but a significantly better decision surface.",
      },
      {
        title: "Optimized for trust in the score, not just score sophistication",
        rationale: "A mathematically richer ranking would still fail if users could not understand the logic. The model had to feel sensible before it felt impressive.",
        tradeoff: "Less temptation to overfit the scoring engine, more focus on consistent, explainable signals.",
      },
    ],
    architecture: {
      title: "Data fusion and ranking pipeline",
      description: "The system separates ingestion, normalization, scoring, and personalization so the product can stay data-rich without feeling slow.",
      diagram: "flowchart LR\n    A[NYC public datasets] --> B[Ingestion and sync jobs]\n    B --> C[Canonical listing model]\n    C --> D[Geospatial enrichment]\n    D --> E[15 factor scoring engine]\n    E --> F[Stored baseline scores]\n    F --> G[User preference weighting]\n    G --> H[Ranked listings and comparables]",
      caption: "AptHunt does the expensive evaluation work ahead of time, then applies user preferences at query time.",
    },
    inflectionPoint: {
      title: "The turning point was realizing the score needed to feel trustworthy before it felt smart",
      body: "At first the focus was on adding more signals. The real improvement came from cleaning the data model and making weighting behavior consistent. Once the ranking behaved sensibly across edge cases, the product started to feel like decision support instead of a clever experiment.",
    },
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
    outcomes: [
      "Built a full-stack decision product that combines ingestion, geospatial enrichment, scoring, and fast interactive ranking in one system.",
      "Shifted the user experience from endless browsing to disciplined comparison, which is the actual value renters need.",
      "Created a scoring architecture that can absorb new signals without forcing a redesign of the product surface.",
    ],
    proof: "AptHunt shows I can work with messy public data, productize it, and turn it into a system users can trust enough to make real decisions with.",
    closingClaim: "This project proves I can build data-heavy products that transform noisy inputs into clear decisions without sacrificing speed or usability.",
  },
  {
    slug: "pantrychef",
    title: "PantryChef",
    tagline: "The cooking app that starts with what you already have.",
    description:
      "PantryChef is a native iOS app that turns your actual ingredients into useful meal ideas, recipe suggestions, and shopping plans instead of another generic list of dishes.",
    category: "Native iOS cooking assistant",
    audience: "Home cooks who need practical meal planning from incomplete pantry data",
    scale: "4 input methods, pantry-aware recipe reasoning, and hands-free cooking flows on iOS 17 plus",
    impact: "Makes meal planning useful under real kitchen conditions by starting from what a user already has instead of what they wish they had bought",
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
      "People rarely need more recipe content. They need help making dinner with what they already have, while their hands are busy, their pantry data is incomplete, and time is short. Most food apps ignore those constraints, which is why they feel inspirational but not operational.",
    tensionPoints: [
      "Perfect pantry tracking is unrealistic, so the product has to stay useful with partial and noisy data.",
      "Kitchen usage is hands-busy and attention-constrained, which breaks many otherwise polished app flows.",
      "Recipe apps often optimize for discovery, not execution or waste reduction.",
    ],
    resultSummary: [
      { label: "What it is", value: "A pantry-first iOS cooking assistant" },
      { label: "Who it helps", value: "Users deciding what to cook from imperfect, real-world inventory" },
      { label: "Scale proxy", value: "4 capture methods plus pantry-aware planning and voice-guided cook mode" },
      { label: "Why it matters", value: "Turns fragmented kitchen inputs into usable meal decisions and less food waste" },
    ],
    keyDecisions: [
      {
        title: "Optimized for partial pantry state instead of waiting for perfect setup",
        rationale: "If the app required complete inventory hygiene before becoming useful, most users would churn. It had to deliver value immediately from incomplete information.",
        tradeoff: "More tolerance for ambiguity and mess in the data model, but far better product realism.",
      },
      {
        title: "Added multiple input methods rather than forcing one capture flow",
        rationale: "Typing, scanning, receipts, and image capture all solve different moments. Supporting several paths reduced friction at the exact point users decide whether the app is worth keeping.",
        tradeoff: "Broader integration surface, but much stronger day-to-day usability.",
      },
      {
        title: "Designed cook mode for execution, not visual polish alone",
        rationale: "The product needed to work when users were actively cooking. Voice readout, timers, and large step navigation mattered more than another browse screen.",
        tradeoff: "More complexity in interaction design, but a much clearer reason to return to the app repeatedly.",
      },
    ],
    architecture: {
      title: "Capture to cook loop",
      description: "PantryChef combines pantry ingestion, AI reasoning, and execution-focused mobile UX so the app remains helpful from planning through cooking.",
      diagram: "flowchart LR\n    A[Typed, scanned, receipt, or image input] --> B[Ingredient extraction]\n    B --> C[Pantry inventory]\n    C --> D[Recipe and meal planner]\n    C --> E[Expiry and use-up prompts]\n    D --> F[AI suggestions and substitutions]\n    F --> G[Cook mode with voice and timers]",
      caption: "The app is built around the real kitchen loop: capture what is available, decide what to make, then execute with minimal friction.",
    },
    inflectionPoint: {
      title: "The insight was that pantry data would never be perfectly current",
      body: "Once I accepted that the inventory would always be somewhat incomplete, the product direction became clearer. Instead of chasing perfect tracking, the app focused on graceful degradation: useful recommendations, sensible substitutions, and meal planning that still works when the pantry is only partially known.",
    },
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
    outcomes: [
      "Built a native mobile product that combines AI assistance, OCR, voice interaction, and pantry state into one coherent workflow.",
      "Shifted the value proposition from recipe inspiration to practical dinner execution, which is much closer to the real job users need done.",
      "Created an app architecture that can grow into persistent pantry intelligence without breaking the core experience today.",
    ],
    proof: "PantryChef shows I can design mobile AI experiences around real-world constraints instead of assuming ideal input, ideal attention, or ideal data.",
    closingClaim: "This project proves I can build AI-assisted mobile products that stay useful in messy, everyday conditions rather than only in polished demos.",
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
