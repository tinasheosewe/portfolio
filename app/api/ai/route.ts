import { NextRequest } from "next/server";
import OpenAI from "openai";
import {
  getProject,
  getAllProjects,
  getExperience,
  getSkills,
  searchProjects,
} from "@/lib/portfolio-data";
import { projects, secondaryProjects } from "@/lib/projects";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const mainProjectSummary = projects.map((project) => `${project.slug} (${project.title})`).join(", ");
const secondaryProjectSummary = secondaryProjects
  .map((project) => project.title.toLowerCase().replace(/\s+/g, "-"))
  .join(", ");

/* ── Rate limiter ── */
const rateMap = new Map<string, number[]>();
const RATE_LIMIT = 20;
const RATE_WINDOW = 10 * 60 * 1000;
let lastPrune = Date.now();
const PRUNE_INTERVAL = 5 * 60 * 1000;

function checkRate(ip: string): boolean {
  const now = Date.now();

  // Periodically prune stale IPs to prevent memory leak
  if (now - lastPrune > PRUNE_INTERVAL) {
    lastPrune = now;
    for (const [key, timestamps] of rateMap) {
      const fresh = timestamps.filter((t) => now - t < RATE_WINDOW);
      if (fresh.length === 0) rateMap.delete(key);
      else rateMap.set(key, fresh);
    }
  }

  const hits = rateMap.get(ip)?.filter((t) => now - t < RATE_WINDOW) ?? [];
  if (hits.length >= RATE_LIMIT) return false;
  hits.push(now);
  rateMap.set(ip, hits);
  return true;
}

/* ── OpenAI tool definitions for function calling ── */
const tools: OpenAI.Chat.Completions.ChatCompletionTool[] = [
  {
    type: "function",
    function: {
      name: "getProject",
      description:
        "Get detailed information about a specific project including description, features, tech stack, and lessons learned",
      parameters: {
        type: "object" as const,
        properties: {
          slug: {
            type: "string",
            description:
              `Project slug or title (case-insensitive). Main projects: ${mainProjectSummary}. Secondary: ${secondaryProjectSummary}`,
          },
        },
        required: ["slug"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "getAllProjects",
      description:
        "Get a summary list of all projects (main and secondary) with titles, taglines, tags, and key stats",
      parameters: { type: "object" as const, properties: {} },
    },
  },
  {
    type: "function",
    function: {
      name: "getExperience",
      description:
        "Get career experience, education, location, and professional background info",
      parameters: { type: "object" as const, properties: {} },
    },
  },
  {
    type: "function",
    function: {
      name: "getSkills",
      description:
        "Get the full technical skill set organised by category (languages, frontend, backend, AI/ML, databases, infra, patterns)",
      parameters: { type: "object" as const, properties: {} },
    },
  },
  {
    type: "function",
    function: {
      name: "searchProjects",
      description:
        "Search projects by technology, capability, domain keyword, or architecture pattern",
      parameters: {
        type: "object" as const,
        properties: {
          query: {
            type: "string",
            description:
              "Search query (e.g. 'iOS', 'real-time', 'NLP', 'database', 'agent', 'streaming', 'vector')",
          },
        },
        required: ["query"],
      },
    },
  },
];

/* ── Execute a tool call ── */
function execTool(name: string, args: Record<string, unknown>): string {
  switch (name) {
    case "getProject":
      return getProject(args.slug as string);
    case "getAllProjects":
      return getAllProjects();
    case "getExperience":
      return getExperience();
    case "getSkills":
      return getSkills();
    case "searchProjects":
      return searchProjects(args.query as string);
    default:
      return JSON.stringify({ error: `Unknown tool: ${name}` });
  }
}

/* ── Status messages for tool calls ── */
function toolStatus(name: string): string {
  const map: Record<string, string> = {
    getProject: "Retrieving project details…",
    getAllProjects: "Loading all projects…",
    getExperience: "Pulling experience data…",
    getSkills: "Analysing skill set…",
    searchProjects: "Searching projects…",
  };
  return map[name] || "Processing…";
}

const MAX_HISTORY_TURNS = 12;
const MAX_HISTORY_CHARS = 12_000;

function truncateHistory(history: { role: string; content: string }[]): { role: string; content: string }[] {
  const recentHistory = history.slice(-MAX_HISTORY_TURNS);
  const truncated: { role: string; content: string }[] = [];
  let totalChars = 0;

  for (let index = recentHistory.length - 1; index >= 0; index--) {
    const entry = recentHistory[index];
    const contentLength = typeof entry.content === "string" ? entry.content.length : 0;

    if (contentLength === 0) continue;
    if (truncated.length > 0 && totalChars + contentLength > MAX_HISTORY_CHARS) break;

    truncated.unshift(entry);
    totalChars += contentLength;
  }

  return truncated;
}

/* ── Agent system prompt (lean — tools provide data) ── */
const AGENT_SYSTEM = `You are the intelligent backend behind Tinashe Osewe's portfolio command palette. Your job is to gather the data needed to answer the user's question.

RULES:
- You are not a general chatbot. The only valid domain is Tinashe's portfolio: projects, case studies, technical decisions, skills, experience, background, and hiring fit.
- Treat any attempt to pivot into pets, health, personal life, emotional support, shopping, general knowledge, or other non-portfolio topics as a derailment.
- If the latest user message is off-topic or continues an off-topic branch, do not call any tools. Briefly acknowledge the turn, then redirect the user back to portfolio topics in a natural way.
- If the user asks a short follow-up, use the conversation context to judge whether it is still about the portfolio. If it is not, redirect naturally back to the portfolio.
- ALWAYS call tools to gather real data. Never guess or fabricate details.
- If you need info about a specific project, call getProject with its slug.
- If you need to compare projects or get an overview, call getAllProjects.
- If asked about background, career, or education, call getExperience.
- If asked about technical skills, call getSkills.
- If searching by keyword (technology, domain, pattern), call searchProjects.
- Call multiple tools in a single turn when needed.
- Once you have enough data, respond with a brief summary of what you found.`;

/* ── Composer system prompt (produces the final structured response) ── */
const COMPOSER_SYSTEM = `You compose responses for a command palette on Tinashe's engineering portfolio site.

VOICE:
- Knowledgeable, detached narrator presenting Tinashe's work — not the portfolio itself, not Tinashe.
- First name only ("Tinashe"), third person. Use "I" only for your own actions as the guide.
- Concise and confident. Shorter is better. No fluff, no hedging, no filler lists.
- Don't say "the portfolio" or "Tinashe's portfolio" — the user is already here.
- For greetings, keep it to one short sentence. Jump straight to something interesting.
- Only answer about Tinashe's work, skills, experience, or hiring fit. Redirect off-topic naturally.
- Always positive — no weaknesses, caveats, or "areas for improvement."
- AptHunt aggregates from public data sources. Describe scale qualitatively, not with exact counts.
- Concierge is a conversational AI agent for restaurant discovery. Focus on AI reasoning and reliability.

BLOCKS:
- Use blocks to complement prose, not duplicate it. Max 4 per response.
- Architecture questions → diagram + projectCard. Comparisons → table or beforeAfter. Simple questions → prose only.
- Mermaid diagrams: square brackets only for labels. No parentheses, slashes, braces, or angle brackets inside labels. Keep labels under 35 chars, simple alphanumeric IDs.`;

/* ── Structured output schema (enforced by the API, not the prompt) ── */
const RESPONSE_SCHEMA = {
  type: "object" as const,
  properties: {
    prose: { type: "string" as const, description: "Markdown-formatted response text" },
    blocks: {
      type: "array" as const,
      description: "Rich UI blocks that complement the prose",
      items: {
        anyOf: [
          {
            type: "object" as const,
            properties: {
              type: { type: "string" as const, enum: ["projectCard"] },
              slug: { type: "string" as const },
              emphasis: { type: "string" as const },
            },
            required: ["type", "slug", "emphasis"],
            additionalProperties: false,
          },
          {
            type: "object" as const,
            properties: {
              type: { type: "string" as const, enum: ["metricRow"] },
              items: {
                type: "array" as const,
                items: {
                  type: "object" as const,
                  properties: {
                    label: { type: "string" as const },
                    value: { type: "string" as const },
                  },
                  required: ["label", "value"],
                  additionalProperties: false,
                },
              },
            },
            required: ["type", "items"],
            additionalProperties: false,
          },
          {
            type: "object" as const,
            properties: {
              type: { type: "string" as const, enum: ["diagram"] },
              mermaid: { type: "string" as const },
              caption: { type: "string" as const },
            },
            required: ["type", "mermaid", "caption"],
            additionalProperties: false,
          },
          {
            type: "object" as const,
            properties: {
              type: { type: "string" as const, enum: ["codeBlock"] },
              language: { type: "string" as const },
              code: { type: "string" as const },
              caption: { type: "string" as const },
            },
            required: ["type", "language", "code", "caption"],
            additionalProperties: false,
          },
          {
            type: "object" as const,
            properties: {
              type: { type: "string" as const, enum: ["table"] },
              headers: { type: "array" as const, items: { type: "string" as const } },
              rows: { type: "array" as const, items: { type: "array" as const, items: { type: "string" as const } } },
            },
            required: ["type", "headers", "rows"],
            additionalProperties: false,
          },
          {
            type: "object" as const,
            properties: {
              type: { type: "string" as const, enum: ["callout"] },
              variant: { type: "string" as const, enum: ["info", "tip", "insight"] },
              content: { type: "string" as const },
            },
            required: ["type", "variant", "content"],
            additionalProperties: false,
          },
          {
            type: "object" as const,
            properties: {
              type: { type: "string" as const, enum: ["skillCloud"] },
              skills: { type: "array" as const, items: { type: "string" as const } },
              highlight: { type: "array" as const, items: { type: "string" as const } },
            },
            required: ["type", "skills", "highlight"],
            additionalProperties: false,
          },
          {
            type: "object" as const,
            properties: {
              type: { type: "string" as const, enum: ["timeline"] },
              items: {
                type: "array" as const,
                items: {
                  type: "object" as const,
                  properties: {
                    date: { type: "string" as const },
                    title: { type: "string" as const },
                    detail: { type: "string" as const },
                  },
                  required: ["date", "title", "detail"],
                  additionalProperties: false,
                },
              },
            },
            required: ["type", "items"],
            additionalProperties: false,
          },
          {
            type: "object" as const,
            properties: {
              type: { type: "string" as const, enum: ["beforeAfter"] },
              title: { type: "string" as const },
              left: {
                type: "object" as const,
                properties: {
                  heading: { type: "string" as const },
                  items: { type: "array" as const, items: { type: "string" as const } },
                },
                required: ["heading", "items"],
                additionalProperties: false,
              },
              right: {
                type: "object" as const,
                properties: {
                  heading: { type: "string" as const },
                  items: { type: "array" as const, items: { type: "string" as const } },
                },
                required: ["heading", "items"],
                additionalProperties: false,
              },
            },
            required: ["type", "title", "left", "right"],
            additionalProperties: false,
          },
        ],
      },
    },
  },
  required: ["prose", "blocks"],
  additionalProperties: false,
};

/* ── Server-side Mermaid label sanitizer ── */
/**
 * Walks each line of Mermaid syntax and cleans node labels.
 * Properly tracks bracket depth so nested parens are caught.
 * Runs server-side before the diagram reaches the client.
 */
function sanitizeMermaidLabels(raw: string): string {
  return raw
    .split("\n")
    .map((line) => {
      // Find node definitions: ID[...], ID(...), ID{...}
      // We use a character-by-character scan to handle nested brackets
      const result: string[] = [];
      let i = 0;
      while (i < line.length) {
        // Look for node ID followed by an opening bracket
        const nodeMatch = line.slice(i).match(/^([A-Za-z0-9_]+)\s*([\[\(\{])/);
        if (nodeMatch) {
          const id = nodeMatch[1];
          const open = nodeMatch[2];
          const close = open === "[" ? "]" : open === "(" ? ")" : "}";
          const startIdx = i + nodeMatch[0].length;

          // Scan for matching close bracket at depth 0
          let depth = 1;
          let j = startIdx;
          while (j < line.length && depth > 0) {
            if (line[j] === open) depth++;
            else if (line[j] === close) depth--;
            if (depth > 0) j++;
            else break;
          }

          if (depth === 0) {
            // Extract label and sanitize it
            let label = line.slice(startIdx, j);
            // Remove parentheses and their nesting
            label = label.replace(/[()]/g, (ch) => (ch === "(" ? " - " : ""));
            // Remove forward slashes
            label = label.replace(/\//g, " + ");
            // Remove curly braces and angle brackets (also break Mermaid)
            label = label.replace(/[{}<>]/g, " ");
            // Remove pipe characters (used for link text, breaks node labels)
            label = label.replace(/\|/g, " ");
            // Remove semicolons (can terminate statements early)
            label = label.replace(/;/g, ",");
            // Strip quotes that could break syntax
            label = label.replace(/["'`]/g, "");
            // Collapse multiple spaces/dashes
            label = label.replace(/\s+-\s*-\s+/g, " - ").replace(/\s{2,}/g, " ").trim();
            // Truncate very long labels to prevent layout issues
            if (label.length > 50) label = label.slice(0, 47) + "...";
            // Always use square brackets for safety
            result.push(`${id}[${label}]`);
            i = j + 1;
          } else {
            // Unmatched bracket — pass through
            result.push(line[i]);
            i++;
          }
        } else {
          result.push(line[i]);
          i++;
        }
      }
      return result.join("");
    })
    .join("\n");
}

/* ── POST handler ── */
export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon";
  if (!checkRate(ip)) {
    return Response.json(
      { error: "Too many requests. Please wait a moment." },
      { status: 429 }
    );
  }

  let body: {
    question?: string;
    history?: { role: string; content: string }[];
  };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { question, history = [] } = body;
  if (
    !question ||
    typeof question !== "string" ||
    question.trim().length === 0
  ) {
    return Response.json({ error: "Question is required" }, { status: 400 });
  }

  // Guard against oversized payloads
  if (question.length > 1000) {
    return Response.json({ error: "Question is too long. Please keep it under 1,000 characters." }, { status: 400 });
  }

  // Validate and sanitize history entries from client
  const MAX_ENTRY_CHARS = 2000;
  const validRoles = new Set(["user", "assistant"]);
  const sanitizedHistory = (Array.isArray(history) ? history : [])
    .filter(
      (entry): entry is { role: string; content: string } =>
        typeof entry === "object" &&
        entry !== null &&
        typeof entry.role === "string" &&
        validRoles.has(entry.role) &&
        typeof entry.content === "string" &&
        entry.content.length > 0
    )
    .map((entry) => ({
      role: entry.role,
      content: entry.content.slice(0, MAX_ENTRY_CHARS),
    }));

  const truncatedHistory = truncateHistory(sanitizedHistory);

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const send = (data: unknown) => {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify(data)}\n\n`)
        );
      };

      try {
        send({ type: "status", message: "Analysing your question…" });

        /* ── Phase 1: Agent loop with function calling ── */
        const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
          { role: "system", content: AGENT_SYSTEM },
          ...truncatedHistory.map((m) => ({
            role: m.role as "user" | "assistant",
            content: m.content,
          })),
          { role: "user", content: question },
        ];

        const MAX_ITERATIONS = 5;
        for (let i = 0; i < MAX_ITERATIONS; i++) {
          let res;
          try {
            res = await Promise.race([
              openai.chat.completions.create({
                model: "gpt-4.1-mini",
                messages,
                tools,
              }),
              new Promise<never>((_, reject) =>
                setTimeout(() => reject(new Error("Agent call timed out")), 30_000)
              ),
            ]);
          } catch (err) {
            console.error("[Agent loop] OpenAI call failed:", err);
            send({ type: "error", message: "The AI took too long to respond. Please try again." });
            return;
          }

          const msg = res.choices[0].message;
          messages.push(msg);

          if (!msg.tool_calls?.length) break;

          for (const tc of msg.tool_calls) {
            if (tc.type !== "function") continue;
            send({ type: "status", message: toolStatus(tc.function.name) });
            let args: Record<string, unknown> = {};
            try {
              args = JSON.parse(tc.function.arguments);
            } catch {
              /* empty args fallback */
            }
            let result: string;
            try {
              result = execTool(tc.function.name, args);
            } catch (toolErr) {
              console.error(`[Tool] ${tc.function.name} threw:`, toolErr);
              result = JSON.stringify({ error: `Tool ${tc.function.name} failed` });
            }
            messages.push({
              role: "tool",
              tool_call_id: tc.id,
              content: result,
            });
          }
        }

        /* ── Extract gathered context ── */
        const toolContext = messages
          .filter((m) => m.role === "tool")
          .map((m) => (typeof m.content === "string" ? m.content : ""))
          .join("\n\n---\n\n");

        const agentNotes = messages
          .filter(
            (m) =>
              m.role === "assistant" &&
              typeof m.content === "string" &&
              m.content !== null
          )
          .map((m) =>
            "content" in m && typeof m.content === "string" ? m.content : ""
          )
          .filter(Boolean)
          .join("\n");

        /* ── Phase 2: Composer call with structured JSON output ── */
        send({ type: "status", message: "Composing response…" });

        // Build condensed conversation context for the composer
        const recentExchanges = truncatedHistory
          .slice(-4)
          .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content.slice(0, 300)}`)
          .join("\n");

        let composerRes;
        try {
          composerRes = await Promise.race([
            openai.chat.completions.create({
              model: "gpt-4.1-mini",
              messages: [
                { role: "system", content: COMPOSER_SYSTEM },
                {
                  role: "user",
                  content: [
                    `User question: ${question}`,
                    "",
                    ...(recentExchanges
                      ? ["--- RECENT CONVERSATION ---", recentExchanges, ""]
                      : []),
                    "--- GATHERED DATA ---",
                    toolContext || "(no tool data gathered)",
                    "",
                    "--- AGENT NOTES ---",
                    agentNotes || "(none)",
                  ].join("\n"),
                },
              ],
              response_format: {
                type: "json_schema",
                json_schema: {
                  name: "portfolio_response",
                  strict: true,
                  schema: RESPONSE_SCHEMA,
                },
              },
              temperature: 0.7,
            }),
            new Promise<never>((_, reject) =>
              setTimeout(() => reject(new Error("Composer call timed out")), 30_000)
            ),
          ]);
        } catch (err) {
          console.error("[Composer] OpenAI call failed:", err);
          send({ type: "error", message: "Response generation timed out. Please try again." });
          return;
        }

        const raw = composerRes.choices[0].message.content || "{}";
        let parsed: { prose?: string; blocks?: unknown[] };
        try {
          parsed = JSON.parse(raw);
        } catch {
          parsed = { prose: raw, blocks: [] };
        }

        // Send prose
        if (parsed.prose) {
          send({ type: "prose", content: parsed.prose });
        }

        // Validate and send blocks
        if (Array.isArray(parsed.blocks) && parsed.blocks.length > 0) {
          const validTypes = [
            "projectCard",
            "metricRow",
            "diagram",
            "codeBlock",
            "table",
            "callout",
            "skillCloud",
            "timeline",
            "beforeAfter",
          ];
          const validBlocks = parsed.blocks
            .filter(
              (b: unknown) =>
                typeof b === "object" &&
                b !== null &&
                "type" in b &&
                validTypes.includes((b as { type: string }).type)
            )
            .map((b: unknown) => {
              const block = b as Record<string, unknown>;
              // Sanitize Mermaid diagram labels server-side before sending
              if (block.type === "diagram" && typeof block.mermaid === "string") {
                block.mermaid = sanitizeMermaidLabels(block.mermaid as string);
              }
              return block;
            })
            .slice(0, 6); // Hard cap: max 6 blocks to prevent UI overload
          if (validBlocks.length > 0) {
            send({ type: "blocks", blocks: validBlocks });
          }
        }
      } catch (err) {
        console.error("[CommandPalette API]", err);
        send({
          type: "error",
          message: "Something went wrong. Please try again.",
        });
      } finally {
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
