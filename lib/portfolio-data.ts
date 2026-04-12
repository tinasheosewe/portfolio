/* ── Portfolio data tools for the ⌘K agent loop ── */
import { projects, secondaryProjects, type Project, type SecondaryProject } from "./projects";

/* ── Experience & Education (not on the site — novel content) ── */
const experience = {
  current: {
    company: "Goldman Sachs",
    role: "Quantitative Strategist, Asset Management Technology",
    previousRole: "Asset Management Technology Intern (2021)",
    duration: "2021 – Present (intern 2021, full-time since 2022). Over 4 years at the firm.",
    highlights: [
      "Primary applied AI engineer in a ~100-person organization; leads 4 junior engineers across ideation, planning, implementation, and iterative review",
      "Built a natural-language interface for a financial analysis platform used by 400 global users — ~400 analyses, ~8,000 parameters, ~2,000 portfolios; results in ~5 seconds; presented to the Goldman Sachs CIO",
      "Designed a two-stage inference pipeline for intent resolution and constrained parameter selection, improving execution accuracy across a large and complex analysis space",
      "Built semantic search over platform documentation with an evaluation pipeline achieving >90% accuracy on 100 benchmark queries",
      "Built a trade summary generation tool eliminating $3K/report in vendor costs",
      "Designed and built a ReAct agent for enterprise document retrieval across tens of thousands of SharePoint and OneDrive files",
      "Built and owns code-assistance tooling for Goldman's proprietary Slang IDE",
      "Seeded the initial AI tool that helped drive investment in GSAM's division-wide LLM orchestration platform; contributes to platform architecture",
    ],
  },
  education: {
    university: "Rensselaer Polytechnic Institute (RPI)",
    degrees: [
      "Bachelor of Science: Computer Science",
      "Bachelor of Science: Mechanical Engineering",
    ],
    location: "Troy, NY",
    years: "2018 – 2022",
  },
  location: "New York City",
  philosophy:
    "First-principles thinker. Design-conscious. Ships fast. Builds end-to-end — from database schema to pixel-level UI.",
};

/* ── Skills organised by category ── */
const skills = {
  languages: ["Python", "TypeScript", "JavaScript", "SQL", "Swift"],
  frontend: ["React 19", "Next.js 16", "Angular", "SwiftUI", "Flutter", "Tailwind CSS 4", "Framer Motion", "Zustand"],
  backend: ["FastAPI", "Node.js", "NestJS", "Flask", "Django", "Uvicorn", "SQLAlchemy"],
  ai_ml: [
    "Generative AI Systems",
    "Retrieval-Augmented Generation (RAG)",
    "Prompt Engineering",
    "Semantic Search",
    "Embeddings",
    "Guardrails & Hallucination Mitigation",
    "Automated Evaluation Pipelines",
    "Multi-LLM Pipelines (Claude, GPT, Gemini)",
    "LangChain",
    "LangGraph",
    "ChromaDB",
    "BM25",
    "Structured Output",
    "Function Calling",
    "ReAct Agents",
    "Apple Vision OCR",
    "SFSpeechRecognizer",
  ],
  databases: ["PostgreSQL", "SQLite", "MongoDB", "Neo4j", "ChromaDB", "Cloud Firestore", "Supabase"],
  infra: ["Docker", "Render", "Heroku", "Git", "CI/CD", "XcodeGen"],
  data: ["NYC Open Data", "MTA GTFS", "Geospatial (pygeohash, Haversine)", "NumPy"],
  patterns: [
    "MVVM",
    "Provider/Adapter pattern",
    "Event-driven architecture",
    "Hybrid retrieval (dense + sparse)",
    "Concurrent pipelines",
    "SSE streaming",
  ],
};

/* ── Tool functions ── */

export function getProject(slug: string): string {
  const key = slug.toLowerCase().replace(/\s+/g, "-");
  const main = projects.find(
    (p) => p.slug === key || p.title.toLowerCase().replace(/\s+/g, "-") === key
  );
  if (main) return JSON.stringify(main, null, 2);

  // Check secondary projects by slugified title
  const sec = secondaryProjects.find(
    (p) => p.title.toLowerCase().replace(/\s+/g, "-") === key
  );
  if (sec) return JSON.stringify(sec, null, 2);

  return JSON.stringify({ error: `Project '${slug}' not found. Available: ${projects.map((p) => `${p.slug} (${p.title})`).join(", ")}, ${secondaryProjects.map((p) => p.title.toLowerCase().replace(/\s+/g, "-")).join(", ")}` });
}

export function getAllProjects(): string {
  const main = projects.map((p) => ({
    slug: p.slug,
    title: p.title,
    tagline: p.tagline,
    tags: p.tags,
    status: p.status,
    stats: p.stats,
  }));
  const secondary = secondaryProjects.map((p) => ({
    title: p.title,
    description: p.description,
    tags: p.tags,
  }));
  return JSON.stringify({ mainProjects: main, secondaryProjects: secondary }, null, 2);
}

export function getExperience(): string {
  return JSON.stringify(experience, null, 2);
}

export function getSkills(): string {
  return JSON.stringify(skills, null, 2);
}

export function searchProjects(query: string): string {
  const q = query.toLowerCase();
  const matches: (Project | SecondaryProject)[] = [];

  for (const p of projects) {
    const searchable = [
      p.title,
      p.tagline,
      p.description,
      p.overview,
      p.problem,
      ...p.tags,
      ...p.features.map((f) => f.title + " " + f.body),
      ...p.techStack.flatMap((t) => t.items),
      p.lessons,
    ]
      .join(" ")
      .toLowerCase();

    if (searchable.includes(q)) matches.push(p);
  }

  for (const p of secondaryProjects) {
    const searchable = [p.title, p.description, ...p.tags].join(" ").toLowerCase();
    if (searchable.includes(q)) matches.push(p);
  }

  if (matches.length === 0) {
    return JSON.stringify({ results: [], note: `No projects matched '${query}'. Try broader terms.` });
  }

  return JSON.stringify(
    matches.map((p) => {
      if ("slug" in p) {
        return { slug: p.slug, title: p.title, tagline: p.tagline, tags: p.tags };
      }
      return { title: p.title, description: p.description, tags: p.tags };
    }),
    null,
    2
  );
}
