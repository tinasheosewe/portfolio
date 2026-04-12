export type ProjectStatus = "live" | "ios" | "coming-soon" | "offline";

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
  status: ProjectStatus;
  statusLabel: string;
  availabilityNote?: string;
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

export function getProjectStatusColor(status: ProjectStatus) {
  switch (status) {
    case "live":
      return "var(--status-live)";
    case "ios":
      return "var(--status-ios)";
    case "offline":
      return "var(--status-offline)";
    default:
      return "var(--accent)";
  }
}

export const projects: Project[] = [
  {
    slug: "concierge",
    title: "Concierge",
    tagline: "A restaurant booking agent that understands intent, not just filters.",
    description:
      "Concierge starts with the way diners actually speak, then turns that conversation into a booking plan the search layer can execute.",
    category: "AI reservation workflow",
    audience: "Diners with a specific idea in mind who do not want to fight a stack of booking filters",
    scale: "6+ tool actions coordinating preference capture, venue search, and schedule handling",
    impact: "Turns a multi-step reservation hunt into one guided conversation that gets to a usable shortlist faster",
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
      "Most reservation products begin with fields and filters. Concierge begins with intent. The user describes the kind of night they want, the agent extracts the constraints that matter, asks for the missing detail when needed, and works toward a shortlist that is realistic to book.",
    problem:
      "Most reservation apps ask diners to break one intention into a dozen separate inputs. That falls apart once the request sounds like a real person: downtown, not too loud, this week but not Friday, good for a date, and actually bookable. Availability changes fast, preferences are interdependent, and the form stops being a useful interface.",
    tensionPoints: [
      "Diners often know what they want, but cannot express it through independent checkboxes and dropdowns.",
      "A booking flow becomes friction-heavy when the user has to translate one intention into many rigid inputs.",
      "If the system cannot ask a clarifying question, it either guesses badly or makes the user start over.",
    ],
    resultSummary: [
      { label: "What it is", value: "An AI concierge for restaurant discovery and booking planning" },
      { label: "Who it helps", value: "People with specific requests that do not fit cleanly into booking filters" },
      { label: "How it works", value: "6+ tool actions across search, refinement, conflict handling, and scheduling" },
      { label: "Why it matters", value: "Moves the job from filter tweaking to guided decision-making" },
    ],
    keyDecisions: [
      {
        title: "Used an agent workflow instead of a single prompt chain",
        rationale: "The job was not just answering a question. It involved clarifying intent, choosing the right tool, and adapting as the request changed. A fixed sequence would have been too brittle once the conversation moved.",
        tradeoff: "More orchestration work behind the scenes, but far better behavior when a request is incomplete or changes midstream.",
      },
      {
        title: "Forced the search layer to operate on explicit booking constraints",
        rationale: "Users should speak naturally, but the search system still needs something exact to act on. Converting vague requests into concrete booking rules kept the downstream logic predictable and easier to trust.",
        tradeoff: "Extra parsing and validation work, but cleaner search behavior and much easier debugging.",
      },
      {
        title: "Optimized for follow-up questions, not first-pass completeness",
        rationale: "Most users do not start with a perfect prompt. One good follow-up question led to better recommendations than pretending the first input was complete.",
        tradeoff: "A slightly longer interaction, but much stronger results and fewer silent failures.",
      },
    ],
    architecture: {
      title: "Intent-to-action loop",
      description: "Conversation stays natural because interpretation and search are handled as separate layers with a clear handoff between them.",
      diagram: "flowchart LR\n    A[User request] --> B[Intent and preference parsing]\n    B --> C[Constraint normalizer]\n    C --> D[Agent planner]\n    D --> E[Venue search tools]\n    D --> F[Availability and conflict checks]\n    E --> G[Ranked shortlist]\n    F --> G\n    G --> H[Follow-up question or recommendation]",
      caption: "Concierge turns a messy dining request into booking rules before the agent decides the next action.",
    },
    inflectionPoint: {
      title: "The product got better once clarification became part of the service",
      body: "Early versions tried to resolve everything in one pass. The answers sounded smooth, but they were often wrong in subtle ways because the system guessed too much. The real shift was treating one well-timed clarifying question as part of the product experience rather than as error recovery after a failed search.",
    },
    features: [
      {
        title: "Conversational AI agent",
        body: "The agent keeps track of the conversation, handles follow-ups naturally, and asks clarifying questions when the request is incomplete. The result feels closer to a concierge exchange than a search form.",
      },
      {
        title: "Natural language scheduling",
        body: "Complex timing requests can be expressed in plain English and converted into clear search constraints such as date ranges, time windows, and exclusions. The user does not have to translate intent into rigid form fields.",
      },
      {
        title: "Autonomous tool use",
        body: "The agent can choose the next useful action during a conversation, whether that means searching venues, checking availability, resolving conflicts, or refining the shortlist. It is built to act, not just respond.",
      },
      {
        title: "Preference-aware recommendations",
        body: "Concierge does more than return what is available. It weighs neighborhood, timing, party size, and stated preferences together so the suggestions feel considered rather than mechanically filtered.",
      },
      {
        title: "Production-grade backend",
        body: "Under the hood, the system uses a proper backend, persistent storage, and encrypted handling for sensitive data. It is built to behave like a product, not just a demo.",
      },
    ],
    techStack: [
      { category: "AI Agent", items: ["LangChain", "LangGraph", "GPT-4.1-mini", "ReAct architecture", "StructuredTool"] },
      { category: "Backend", items: ["FastAPI", "Uvicorn", "SQLAlchemy", "SQLite / PostgreSQL", "python-dateutil"] },
      { category: "Security", items: ["Fernet symmetric encryption", "cryptography lib"] },
      { category: "Infrastructure", items: ["Docker", "Render"] },
    ],
    lessons:
      "The implementation lesson was that follow-up questions only help when they narrow the search in a concrete way. Broad clarifications slowed the flow down; targeted questions about timing, neighborhood, or atmosphere improved the shortlist without making the interaction feel like another form.",
    outcomes: [
      "Gave diners a way to start with a natural request instead of reverse-engineering their intent into form fields.",
      "Made the shortlist more stable by carrying one clarified set of booking rules through the rest of the search.",
      "Reduced dead-end recommendations by asking for the one missing detail before spending more search effort.",
    ],
    proof: "Once the product treats missing detail as something to surface instead of hide, the recommendations become easier to trust and easier to act on.",
    closingClaim: "Ambiguity here is not a data quality problem. It is a conversation design problem.",
  },
  {
    slug: "persona",
    title: "Persona",
    tagline: "A memory architecture that gives AI agents a coherent, persistent sense of who they are talking to.",
    description:
      "Persona replaces stateless prompting with a structured memory layer — typed graph models for episodic memory, behavioral rules for consistency, and LLM-guided traversal for context retrieval.",
    category: "AI memory system",
    audience: "Developers building AI agents that need context, personality, and behavioral consistency across sessions",
    scale: "Dual-store architecture across Neo4j and PostgreSQL with LLM-guided retrieval over typed graph models",
    impact: "Turns a stateless language model into an agent that accumulates context, respects behavioral rules, and reasons about its own history",
    status: "coming-soon",
    statusLabel: "In Progress",
    availabilityNote:
      "The hosted version is temporarily offline. This case study covers the memory architecture, graph design, and retrieval system that are already built.",
    tags: ["FastAPI", "Neo4j", "PostgreSQL", "ChromaDB", "RAG", "Knowledge Graph", "Python"],
    stats: [
      { label: "Memory stores", value: "3 (graph, relational, vector)" },
      { label: "Memory types", value: "Episodic + semantic + behavioral" },
      { label: "Retrieval method", value: "LLM-guided graph traversal" },
      { label: "Architecture", value: "Dual-store (Neo4j + PostgreSQL)" },
    ],
    heroGradient: "from-violet-500/20 via-transparent to-transparent",
    overview:
      "Most AI agents forget everything the moment a session ends. Persona solves this with a structured memory layer built from typed graph models, behavioral rules, and LLM-guided traversal. Instead of stuffing context into a prompt, Persona retrieves what is actually relevant — episodic events, semantic facts, and behavioral constraints — and surfaces it in a form the model can reason over.",
    problem:
      "Language models are stateless by default. Giving an agent a long system prompt or document dump solves the immediate context problem but does not scale: it is expensive, imprecise, and does not capture how memory actually works. A useful agent needs to know what happened, what it learned, and how it should behave — all retrieved selectively, not injected wholesale.",
    tensionPoints: [
      "Prompt-stuffing adds context irrespective of relevance, inflating token cost and degrading reasoning quality.",
      "Flat key-value stores can record facts but cannot represent the relationships and temporal structure that make memory useful.",
      "Behavioral consistency requires rules that persist and constrain generation — not just facts about what was said.",
    ],
    resultSummary: [
      { label: "What it is", value: "A persistent memory layer for AI agents using typed graph models" },
      { label: "Who it helps", value: "Developers building agents that need context and consistency across sessions" },
      { label: "How it works", value: "LLM-guided traversal over episodic, semantic, and behavioral memory stores" },
      { label: "Why it matters", value: "Turns stateless inference into accumulating, relationship-aware reasoning" },
    ],
    keyDecisions: [
      {
        title: "Modeled memory as a typed graph instead of a flat store",
        rationale: "Episodes, entities, facts, and rules are different things with different relationships to each other. A flat store can hold them individually but cannot capture how they connect. A typed graph lets the retrieval layer ask structural questions: what happened near this event, what rules apply to this user, what facts were established in this context.",
        tradeoff: "More schema design upfront, but the retrieval system becomes far more expressive and precise.",
      },
      {
        title: "Used LLM-guided traversal instead of pure vector search",
        rationale: "Vector search retrieves by semantic similarity, which works well for facts but poorly for reasoning over temporal sequences or behavioral constraints. LLM-guided traversal lets the model decide which graph paths to explore based on the current query — it can follow causal chains, inspect prior episodes, and pull behavioral rules in the same pass.",
        tradeoff: "More complex retrieval logic, but the agent can answer questions like 'what did I decide last time this came up' rather than just 'what is similar to this sentence'.",
      },
      {
        title: "Separated behavioral rules from episodic and semantic memory",
        rationale: "Rules govern how the agent behaves regardless of context. Mixing them with episodic records would have made retrieval noisy and made it harder to enforce constraints reliably. Keeping them in a separate typed layer meant they could be applied deterministically before the model was ever prompted.",
        tradeoff: "More memory types to manage, but much cleaner separation between what the agent knows and how it is supposed to act.",
      },
    ],
    architecture: {
      title: "Capture, structure, retrieve",
      description: "Persona processes each interaction into a structured memory event, stores it across the appropriate memory layers, then retrieves relevant context at query time via LLM-guided graph traversal.",
      diagram: "flowchart LR\n    A[Conversation input] --> B[Memory extraction]\n    B --> C[Episode nodes — Neo4j]\n    B --> D[Semantic facts — PostgreSQL]\n    B --> E[Behavioral rules — Neo4j]\n    B --> F[Vector index — ChromaDB]\n    G[Query] --> H[LLM-guided traversal]\n    C --> H\n    D --> H\n    E --> H\n    F --> H\n    H --> I[Structured context window]\n    I --> J[Agent response]",
      caption: "Retrieval pulls from graph, relational, and vector stores in a single LLM-guided pass, assembling context that is relevant, structured, and constrained by behavioral rules.",
    },
    inflectionPoint: {
      title: "The architecture clicked once retrieval became a reasoning step, not a lookup",
      body: "Early versions treated retrieval as a search problem: find the most similar memory, inject it. That worked for simple recall but failed when the agent needed to reason about sequence, causality, or behavioral constraints. Replacing lookup with LLM-guided graph traversal meant the agent could follow relationships instead of just matching embeddings — and behavioral rules became enforceable because they lived at the graph layer, not inside a prompt.",
    },
    features: [
      {
        title: "Typed episodic memory",
        body: "Every interaction is stored as a typed episode node with temporal markers, participants, and links to related events and entities. The agent can reconstruct sequences, surface prior decisions, and reason about how a situation has evolved over time.",
      },
      {
        title: "Semantic fact layer",
        body: "Persistent facts about users, preferences, and world state live in a relational layer with explicit provenance. The agent knows not just what a fact is but when it was established and where it came from.",
      },
      {
        title: "Behavioral rules engine",
        body: "Constraints on agent behavior — tone, boundaries, escalation rules, user-specific preferences — are stored as typed rule nodes in the graph and applied before generation. Rules are not re-stated in every prompt; they are retrieved and enforced at the architecture level.",
      },
      {
        title: "LLM-guided graph traversal",
        body: "At query time, the model receives a summary of available memory paths and decides which to explore. This lets retrieval follow causal chains, inspect relevant episodes, and pull behavioral constraints in a single structured pass rather than relying on static embedding similarity alone.",
      },
      {
        title: "Dual-store persistence",
        body: "Neo4j holds the relational graph of episodes, entities, and rules. PostgreSQL holds structured semantic facts. ChromaDB handles vector similarity for fast initial candidate retrieval. Each store does the job it is best suited for.",
      },
    ],
    techStack: [
      { category: "Backend", items: ["FastAPI", "Python", "Pydantic"] },
      { category: "Graph Store", items: ["Neo4j", "Typed node and edge modeling", "Cypher query layer"] },
      { category: "Relational Store", items: ["PostgreSQL", "Semantic facts", "Provenance tracking"] },
      { category: "Vector Store", items: ["ChromaDB", "Embedding-based candidate retrieval"] },
      { category: "AI Layer", items: ["LLM-guided traversal", "Structured context assembly", "RAG over graph paths"] },
    ],
    lessons:
      "The biggest lesson was that memory architecture is a retrieval design problem, not a storage problem. Storing events correctly is straightforward. The hard part is building a retrieval system that can follow relationships, respect constraints, and assemble context that is actually useful to the model at inference time. Getting that right required separating memory into typed layers before worrying about any other feature.",
    outcomes: [
      "Built a retrieval system that can reason over temporal sequences and causal chains, not just return semantically similar records.",
      "Made behavioral constraints enforceable at the architecture level rather than re-stated in every prompt.",
      "Demonstrated that episodic and semantic memory serve different retrieval needs and should live in structurally different stores.",
    ],
    proof: "An agent becomes more useful the more it can connect what it knows now to what it learned before. That connection requires structure, not just storage.",
    closingClaim: "Persistent agency is a retrieval problem. Solve the graph, and the memory follows.",
  },
  {
    slug: "repolens",
    title: "RepoLens",
    tagline: "A repository intelligence workspace for navigating codebases with graph-backed analysis.",
    description:
      "RepoLens parses a codebase into a queryable graph so engineers can inspect dependency paths, change impact, and architecture with evidence instead of reconstruction.",
    category: "Repository intelligence platform",
    audience: "Engineers onboarding to unfamiliar codebases or planning changes they do not want to make blind",
    scale: "10+ analysis surfaces across local and remote repositories for Python and TypeScript stacks",
    impact: "Turns scattered search and tribal knowledge into a structured view of how a codebase fits together",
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
      "Most tooling treats a codebase as a text index. RepoLens treats it as a system of relationships. It ingests a repository, builds a graph of files, symbols, and dependencies, then exposes that graph through focused workflows for onboarding, review, change analysis, and architecture questions.",
    problem:
      "A search result can show where a symbol appears, but it cannot explain how a change propagates, where coupling is hiding, or why one module keeps surfacing in risky work. Engineers end up rebuilding the same mental model by hand, which slows onboarding, makes refactors harder to trust, and turns architecture questions into scavenger hunts.",
    tensionPoints: [
      "Search can tell you where something appears, but not why that part of the system matters.",
      "Review comments and architecture answers often depend on dependency paths and side effects that are not visible in a plain text search.",
      "Without a structural model, impact analysis becomes guesswork and risky changes take longer than they should.",
    ],
    resultSummary: [
      { label: "What it is", value: "A graph-backed workspace for understanding codebases" },
      { label: "Who it helps", value: "Engineers onboarding, reviewing pull requests, or planning refactors" },
      { label: "How it works", value: "10+ analysis surfaces across local and remote repositories" },
      { label: "Why it matters", value: "Makes codebase understanding repeatable instead of ad hoc" },
    ],
    keyDecisions: [
      {
        title: "Made repository relationships queryable instead of reconstructing them on demand",
        rationale: "The real problem was not finding files. It was being able to ask direct questions about how parts of the system connect. Building a graph meant dependency paths, change impact, and architectural links could be inspected instead of inferred each time.",
        tradeoff: "More work during ingestion, but a much stronger foundation for navigation and reasoning afterward.",
      },
      {
        title: "Split the product into workflows instead of one universal dashboard",
        rationale: "Onboarding, refactor planning, architecture questions, and PR review are different jobs. A single overloaded surface would have hidden the value of the graph.",
        tradeoff: "More interface design work, but clearer workflows and less cognitive load.",
      },
      {
        title: "Grounded AI answers in repository tools rather than raw prompting",
        rationale: "Architecture answers become unreliable quickly when the model has to invent structure. Tool-backed retrieval kept responses tied to real files, symbols, and signals from the repo itself.",
        tradeoff: "Slightly more latency, but much better trustworthiness.",
      },
    ],
    architecture: {
      title: "Repository ingestion to analysis graph",
      description: "RepoLens builds the repository graph first, then lets both the UI and the AI layer query that same model directly.",
      diagram: "flowchart LR\n    A[Local path or Git URL] --> B[Language detection]\n    B --> C[Parser and file filtering]\n    C --> D[Symbol and dependency extraction]\n    D --> E[Repository graph]\n    E --> F[Impact and hotspot analysis]\n    E --> G[Navigation and path finding]\n    E --> H[Grounded architecture Q&A]\n    F --> I[Interactive UI]\n    G --> I\n    H --> I",
      caption: "The product works because every workflow sits on top of the same analyzed repository graph.",
    },
    inflectionPoint: {
      title: "The breakthrough was separating one hard problem into four smaller ones",
      body: "The real insight was that codebase understanding is not one question. It is several distinct jobs, including onboarding, review, refactor planning, and risk analysis, all pretending to be the same search box. The product became clearer once each job got its own workflow on top of the same graph.",
    },
    features: [
      {
        title: "Repository ingestion with automatic parser activation",
        body: "A repository can be loaded from a local path or a remote Git URL. The system detects supported languages, ignores generated and dependency directories, and builds its model only from analyzable files so the result stays grounded in real structure.",
      },
      {
        title: "Graph-backed code intelligence",
        body: "At the center is a navigable graph of files, symbols, and relationships. That foundation powers impact analysis, dependency tracing, dead-code detection, hotspot ranking, and path finding without forcing the user to jump between raw search results.",
      },
      {
        title: "Exploration workflows instead of one generic dashboard",
        body: "RepoLens breaks repository understanding into explicit workflows: onboarding, concept search, churn analysis, path exploration, PR review, and refactor planning. That separation makes each mode feel purposeful instead of overloaded.",
      },
      {
        title: "Grounded architecture Q&A",
        body: "Architecture questions get answers tied to actual files, paths, and symbols rather than generic design language. The point is to show where an assumption lives in the codebase, not where it ought to live in theory.",
      },
      {
        title: "Interactive analysis UI",
        body: "The frontend turns static analysis into something inspectable. Engineers can load repositories, filter graph views, inspect path results with source snippets, browse metrics, and move through the repo without losing the larger picture.",
      },
      {
        title: "Deeper than simple GitHub Copilot",
        body: "RepoLens is stronger than a general coding assistant when the job is understanding a codebase, not writing the next line. It pre-parses the repo into a graph so relationships, entry points, and change impact are easier to inspect.",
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
      "The main build lesson was that ingestion quality determines product quality. Filtering noisy files, extracting the right symbols, and preserving traceable links back to source mattered more than adding another analysis view on top of shaky data.",
    outcomes: [
      "Let engineers trace dependency paths and likely change impact without rebuilding the same mental model from scratch.",
      "Made architecture answers easier to verify by tying them back to files, symbols, and graph paths in the repo.",
      "Gave onboarding, review, and refactor work dedicated surfaces instead of forcing them through one overloaded search flow.",
    ],
    proof: "Repository intelligence gets useful when path, impact, and architecture questions can be answered from the same model instead of reconstructed from scattered clues.",
    closingClaim: "The leverage is in making codebase relationships inspectable before a human has to rediscover them.",
  },
  {
    slug: "apthunt",
    title: "AptHunt",
    tagline: "Apartment intelligence for a more disciplined search.",
    description:
      "AptHunt combines listing data, city signals, and user weighting into a ranking that helps renters decide what is actually worth a viewing.",
    category: "Rental intelligence platform",
    audience: "NYC renters trying to judge listings with more rigor than marketplace filters allow",
    scale: "15 scoring dimensions, citywide public datasets, and neighborhood intelligence at roughly 153 meter precision",
    impact: "Replaces ad-driven browsing with a ranking system that helps renters eliminate weak options faster and compare tradeoffs more clearly",
    status: "coming-soon",
    statusLabel: "In Progress",
    availabilityNote:
      "The public build is paused while I finish the remaining product work. This case study focuses on the ranking engine, data model, and interaction design that are already built.",
    tags: ["FastAPI", "Next.js 16", "React 19", "Python", "SQLite", "Geospatial", "NYC Open Data"],
    stats: [
      { label: "Quality dimensions per listing", value: "15" },
      { label: "Full sync time", value: "~4 min" },
      { label: "Block-level precision", value: "153 m" },
    ],
    heroGradient: "from-amber-500/20 via-transparent to-transparent",
    overview:
      "A rent number on its own says very little. AptHunt brings listing data, neighborhood signals, transit context, and user priorities into one ranking layer so the apartment hunt becomes a process of disciplined elimination rather than endless browsing.",
    problem:
      "A listing at $3,200 can be a bargain or a trap depending on context the listing rarely shows: nearby comparables, transit redundancy, complaint density, flood exposure, park access, building history, and neighborhood churn. Most rental platforms optimize for inventory and ad impressions, so the renter ends up doing the actual evaluation work alone.",
    tensionPoints: [
      "Marketplace filters narrow inventory, but they do not tell you whether an apartment is actually worth attention.",
      "Pricing without neighborhood, transit, complaints, or risk context forces renters into manual research.",
      "A ranking system only matters if users trust how the tradeoffs were made.",
    ],
    resultSummary: [
      { label: "What it is", value: "A ranking engine for evaluating NYC rental listings" },
      { label: "Who it helps", value: "Renters who want sharper filtering, comparables, and neighborhood context" },
      { label: "How it works", value: "15 quality dimensions with citywide public data and block-level context" },
      { label: "Why it matters", value: "Cuts down time wasted on weak listings and makes tradeoffs easier to read" },
    ],
    keyDecisions: [
      {
        title: "Did the expensive ranking work ahead of time and kept preference changes instant",
        rationale: "The expensive part of the ranking should happen once. Preference changes should feel immediate. Separating those layers made it possible to keep the model rich while still making comparison feel fast.",
        tradeoff: "More pipeline complexity up front, but a much faster experience at the point of use.",
      },
      {
        title: "Used public data to score environment quality, not just the listing itself",
        rationale: "A listing can look fine while the surrounding block introduces real friction or risk. Neighborhood quality had to be part of the ranking, not a separate research step.",
        tradeoff: "More normalization and geospatial work, but a much better decision surface.",
      },
      {
        title: "Optimized for trust in the score, not just score sophistication",
        rationale: "A more complex ranking model would still fail if users could not understand why it behaved the way it did. It had to feel sensible before it felt impressive.",
        tradeoff: "Less temptation to over-engineer the score, more focus on consistency and explainability.",
      },
    ],
    architecture: {
      title: "Data fusion and ranking pipeline",
      description: "The system separates ingestion, normalization, scoring, and personalization so the product can be data-rich without feeling slow.",
      diagram: "flowchart LR\n    A[NYC public datasets] --> B[Ingestion and sync jobs]\n    B --> C[Canonical listing model]\n    C --> D[Geospatial enrichment]\n    D --> E[15 factor scoring engine]\n    E --> F[Stored baseline scores]\n    F --> G[User preference weighting]\n    G --> H[Ranked listings and comparables]",
      caption: "AptHunt does the expensive evaluation work ahead of time, then applies user preferences at query time.",
    },
    inflectionPoint: {
      title: "The ranking only became useful once it became explainable",
      body: "Early progress came from adding more signals, but that alone did not build trust. The real shift happened when the data model was cleaned up and the weighting behavior became consistent enough that the ranking felt understandable, not just impressive.",
    },
    features: [
      {
        title: "Automated data pipeline",
        body: "The data layer keeps itself current. Scheduled syncs pull from public NYC sources, recover cleanly from failures, and avoid unnecessary reprocessing so the platform stays fresh without constant maintenance.",
      },
      {
        title: "Multi-dimensional quality scoring",
        body: "Every listing is judged on the things renters actually care about: price relative to nearby comps, subway access, noise, crime, violations, parks, schools, flood risk, and more. The scoring engine is modular, so new signals can be added without rebuilding the system.",
      },
      {
        title: "Personalised ranking",
        body: "Different renters prioritize different tradeoffs. Users can weight the categories that matter most to them and see rankings update instantly. The expensive work happens once, while personalization stays fast at the point of use.",
      },
      {
        title: "Intelligent comparables",
        body: "AptHunt makes comparison easier and more strategic. It surfaces true comparables, then recommends nearby alternatives that match on several dimensions while quietly improving on the current option in another. That helps users discover better choices, not just similar ones.",
      },
      {
        title: "Neighbourhood quality index",
        body: "It also scores the city itself. Crime density, complaints, violations, flood risk, park access, and development activity are aggregated at roughly 153-meter resolution, giving renters a street-level sense of a neighborhood before they visit.",
      },
      {
        title: "Unified data model",
        body: "Listings from different sources are normalized into one canonical model, which keeps the ranking logic clean, source-agnostic, and easy to extend.",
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
      "The main product lesson was that normalization work carries more value than adding another scoring factor. If the underlying listing, location, and neighborhood data are inconsistent, the extra model sophistication mostly amplifies noise instead of improving the shortlist.",
    outcomes: [
      "Moved renters from scrolling inventory to comparing a smaller set of listings with real context behind each one.",
      "Made preference changes feel immediate because the heavy evaluation work had already been done upstream.",
      "Created room to add new city signals without having to rebuild the ranking product from scratch.",
    ],
    proof: "The score only becomes credible when different listings are judged by the same logic and the tradeoffs remain legible as users adjust what matters to them.",
    closingClaim: "A ranking product earns its keep when it shortens the list, not when it produces a prettier score.",
  },
  {
    slug: "pantrychef",
    title: "PantryChef",
    tagline: "The cooking app that starts with what you already have.",
    description:
      "PantryChef is a native iOS app for deciding dinner from incomplete kitchen state, then helping the user cook it without dropping back into search.",
    category: "Native iOS cooking assistant",
    audience: "Home cooks who need practical meal planning from incomplete pantry information",
    scale: "4 input methods, pantry-aware recipe reasoning, and hands-free cooking flows on iOS 17 plus",
    impact: "Makes meal planning more useful under real kitchen conditions by starting from what is already on hand",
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
      "Most recipe apps begin with browsing. PantryChef begins with whatever is already on the counter, in the fridge, or half-remembered in the pantry. The app captures ingredients through several input methods, turns that into a working pantry state, and helps the user decide what to cook, what to use up, and what to buy next.",
    problem:
      "Recipe apps are designed for calm browsing. Kitchens are hands-busy, attention-fractured, and rarely stocked with perfectly logged inventory. People need help making dinner under those conditions, which is why most food apps feel good to explore but break down during actual use.",
    tensionPoints: [
      "Perfect pantry tracking is unrealistic, so the product has to stay useful with partial and noisy data.",
      "Kitchen use is hands-busy and attention-constrained, which breaks many otherwise polished app flows.",
      "Recipe apps often optimize for discovery, not execution or waste reduction.",
    ],
    resultSummary: [
      { label: "What it is", value: "A pantry-first iOS cooking assistant" },
      { label: "Who it helps", value: "People deciding what to cook from imperfect, real-world inventory" },
      { label: "How it works", value: "4 capture methods plus pantry-aware planning and voice-guided cook mode" },
      { label: "Why it matters", value: "Turns fragmented kitchen inputs into usable meal decisions and less waste" },
    ],
    keyDecisions: [
      {
        title: "Let the app stay useful even when the pantry data is incomplete",
        rationale: "Most people will never maintain a perfectly current pantry. The app had to help before setup was finished, which meant treating partial inventory as enough to plan around instead of a reason to block the user.",
        tradeoff: "More tolerance for ambiguity in the data model, but far more realism in the product.",
      },
      {
        title: "Added multiple input methods rather than forcing one capture flow",
        rationale: "Typing, scanning, receipts, and image capture all fit different moments. Supporting several paths reduced friction at the exact point users decide whether the app is worth keeping.",
        tradeoff: "A broader integration surface, but much stronger day-to-day usability.",
      },
      {
        title: "Designed cook mode for execution, not visual polish alone",
        rationale: "The product needed to work while people were actively cooking. Voice readout, timers, and large step navigation mattered more than another browse screen.",
        tradeoff: "More interaction design work, but a much clearer reason to return to the app repeatedly.",
      },
    ],
    architecture: {
      title: "Capture to cook loop",
      description: "PantryChef combines pantry capture, AI reasoning, and execution-focused mobile UX so the app stays helpful from planning through cooking.",
      diagram: "flowchart LR\n    A[Typed, scanned, receipt, or image input] --> B[Ingredient extraction]\n    B --> C[Pantry inventory]\n    C --> D[Recipe and meal planner]\n    C --> E[Expiry and use-up prompts]\n    D --> F[AI suggestions and substitutions]\n    F --> G[Cook mode with voice and timers]",
      caption: "The app is built around the real kitchen loop: capture what is available, decide what to make, then execute with minimal friction.",
    },
    inflectionPoint: {
      title: "The product direction changed once pantry drift was treated as normal",
      body: "The product became much clearer once stale pantry data was treated as an expected condition rather than something to fix first. Instead of chasing perfect tracking, the app could help users recover momentum through substitutions, shopping prompts, and meal suggestions that still make sense when the kitchen state has drifted.",
    },
    features: [
      {
        title: "Intelligent ingredient capture",
        body: "Users can build their pantry by typing, scanning barcodes, reading receipts, or snapping images. Expiry tracking and ingredient coverage on recipe cards make the app useful immediately instead of waiting for a perfect setup state.",
      },
      {
        title: "AI-powered recipe intelligence",
        body: "Users can ask practical questions like what they can cook tonight or how to use ingredients that are about to expire. The AI responds with recipe ideas, substitution suggestions, and recipe imports when needed.",
      },
      {
        title: "Hands-free Cook Mode",
        body: "Cook Mode is designed for real kitchen conditions: large step-by-step guidance, per-step timers, voice readout, and voice commands such as next, repeat, and start timer. It is built for limited attention and hands-busy moments.",
      },
      {
        title: "Meal planning and waste reduction",
        body: "The planning layer helps users map meals across the week and generate shopping lists that account for what is already in stock. That keeps the app anchored in utility, not just inspiration.",
      },
      {
        title: "Pantry-aware planning",
        body: "Meal planning is tied directly to what is already on hand, so shopping lists stay practical, recipes stay relevant, and the app helps reduce waste instead of adding friction.",
      },
    ],
    techStack: [
      { category: "Platform", items: ["iOS 17.0+", "Swift 5.9", "SwiftUI", "MVVM"] },
      { category: "AI / ML", items: ["OpenAI GPT-4o", "Apple Vision (OCR)", "SFSpeechRecognizer", "AVSpeechSynthesizer"] },
      { category: "Data", items: ["Open Food Facts API (barcode)", "Supabase (ready)", "In-memory storage"] },
      { category: "Build", items: ["XcodeGen", "project.yml", "TestFlight"] },
    ],
    lessons:
      "The practical lesson was that capture friction compounds quickly on mobile. Each extra step between noticing an ingredient and logging it reduced the odds that pantry data would stay current, which is why input flexibility and fast recovery mattered as much as the AI layer itself.",
    outcomes: [
      "Made the app useful earlier by letting users capture pantry state in whatever way fit the moment.",
      "Kept meal planning tied to what was already in the kitchen instead of sending users back into generic recipe browsing.",
      "Supported actual cooking with voice, timers, and low-attention navigation once a recipe had been chosen.",
    ],
    proof: "Kitchen software has to survive interruption. If someone can scan a few items, get a viable dinner idea, and keep moving, the product is doing its job.",
    closingClaim: "A cooking assistant matters when it adapts to the kitchen people actually have, not the one they meant to log.",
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
