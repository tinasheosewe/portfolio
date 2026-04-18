"use client";
import { useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ExternalLink, ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { getProjectStatusColor, projects } from "@/lib/projects";
import ProjectCaseStudyContent from "@/components/ProjectCaseStudyContent";

const accentColors: Record<string, string> = {
  persona: "#a78bfa",
  apthunt: "#e8960c",
  repolens: "#a78bfa",
  pantrychef: "#4ade80",
};

const primaryProjectSlugs = projects.map((entry) => entry.slug);

const FadeUp = ({ children, delay = 0, style = {} }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) => (
  <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }} style={style}>
    {children}
  </motion.div>
);

function useIsMobile(breakpoint = 768) {
  const query = `(max-width: ${breakpoint}px)`;

  return useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => undefined;
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onStoreChange);
      return () => mq.removeEventListener("change", onStoreChange);
    },
    () => (typeof window !== "undefined" ? window.matchMedia(query).matches : false),
    () => false
  );
}

export default function CaseStudyClient({ project }: { project: Project }) {
  const accent = accentColors[project.slug] ?? "var(--accent)";
  const mobile = useIsMobile();
  const remainingProjects = projects.filter((entry) => entry.slug !== project.slug);
  const heroPadding = mobile ? "92px 20px 48px" : "112px 40px 72px";

  return (
    <main>
      {/* ── Full-bleed hero ── */}
      <section style={{ position: "relative", minHeight: mobile ? "60vh" : "70vh", display: "flex", padding: heroPadding, boxSizing: "border-box", overflow: "hidden" }}>
        {/* Glow */}
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 55% 0%, ${accent}18 0%, transparent 60%)`, pointerEvents: "none" }} />
        {/* Huge bg number */}
        {!mobile && (
          <div style={{ position: "absolute", right: -20, top: "50%", transform: "translateY(-60%)", fontSize: "clamp(160px,25vw,320px)", fontWeight: 900, letterSpacing: "-0.05em", color: `${accent}08`, pointerEvents: "none", userSelect: "none", lineHeight: 1 }}>
            {String(primaryProjectSlugs.indexOf(project.slug) + 1).padStart(2, "0")}
          </div>
        )}

        <div style={{ position: "relative", maxWidth: 1200, width: "100%", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <FadeUp>
            <Link href="/#projects" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)", textDecoration: "none", marginBottom: 40, transition: "color .2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--text-primary)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}>
              <ArrowLeft size={12} /> All work
            </Link>
          </FadeUp>

          <div>
            <FadeUp delay={0.1} style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 24 }}>
              {project.tags.map(tag => (
                <span key={tag} style={{ fontSize: "0.65rem", letterSpacing: "0.07em", textTransform: "uppercase", padding: "3px 10px", borderRadius: 100, background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-muted)" }}>{tag}</span>
              ))}
            </FadeUp>

            <FadeUp delay={0.18}>
              <h1 style={{ fontSize: "clamp(48px, 9vw, 110px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 0.95, margin: "0 0 20px" }}>
                {project.title}<span style={{ color: accent }}>.</span>
              </h1>
            </FadeUp>

            <FadeUp delay={0.26} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24 }}>
              <p style={{ fontSize: "clamp(0.95rem, 1.5vw, 1.2rem)", color: "var(--text-secondary)", maxWidth: 560, lineHeight: 1.75, margin: 0 }}>
                {project.description}
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                    style={{ padding: "12px 24px", borderRadius: 100, background: accent, color: "#080808", fontWeight: 700, fontSize: "0.82rem", letterSpacing: "0.04em", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6 }}>
                    Live Demo <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </FadeUp>

            {project.availabilityNote && (
              <FadeUp delay={0.32} style={{ marginTop: 20, maxWidth: 720 }}>
                <div style={{ padding: mobile ? "14px 16px" : "16px 18px", borderRadius: 16, background: "var(--bg-card)", border: `1px solid color-mix(in srgb, ${accent} 32%, var(--border))` }}>
                  <p style={{ fontSize: "0.66rem", letterSpacing: "0.08em", textTransform: "uppercase", color: getProjectStatusColor(project.status), margin: "0 0 8px" }}>
                    {project.statusLabel}
                  </p>
                  <p style={{ fontSize: "0.86rem", lineHeight: 1.75, color: "var(--text-secondary)", margin: 0 }}>
                    {project.availabilityNote}
                  </p>
                </div>
              </FadeUp>
            )}
          </div>
        </div>
      </section>

      {/* ── Stats strip ── */}
      <div style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", background: "var(--bg-card)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: mobile ? "0 20px" : "0 40px", display: "flex", flexWrap: mobile ? "wrap" : "nowrap" }}>
          {project.stats.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.07 }}
              style={{ flex: mobile ? "1 1 50%" : 1, padding: mobile ? "20px 16px" : "28px 24px", borderLeft: mobile ? (i % 2 === 1 ? "1px solid var(--border)" : "none") : (i > 0 ? "1px solid var(--border)" : "none"), borderTop: mobile && i >= 2 ? "1px solid var(--border)" : "none" }}>
              <div style={{ fontSize: "clamp(1.4rem, 2.5vw, 2.2rem)", fontWeight: 700, color: accent, letterSpacing: "-0.025em", lineHeight: 1 }}>{stat.value}</div>
              <div style={{ fontSize: "0.68rem", letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--text-muted)", marginTop: 5 }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Body ── */}
      <article style={{ maxWidth: 860, margin: "0 auto", padding: mobile ? "48px 20px 80px" : "80px 40px 120px" }}>
        <ProjectCaseStudyContent project={project} accent={accent} mobile={mobile} />

        {/* Bottom nav */}
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
              style={{ padding: "13px 26px", borderRadius: 100, background: accent, color: "#080808", fontWeight: 700, fontSize: "0.85rem", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6 }}>
              Open live demo <ArrowUpRight size={14} />
            </a>
          )}
          {!project.liveUrl && project.availabilityNote && (
            <div
              style={{
                padding: "13px 18px",
                borderRadius: 100,
                border: `1px solid ${getProjectStatusColor(project.status)}`,
                color: getProjectStatusColor(project.status),
                fontWeight: 700,
                fontSize: "0.78rem",
                letterSpacing: "0.04em",
                textTransform: "uppercase",
              }}
            >
              {project.statusLabel}
            </div>
          )}
          <Link href="/#projects"
            style={{ padding: "13px 26px", borderRadius: 100, border: "1px solid var(--border-mid)", color: "var(--text-secondary)", fontSize: "0.85rem", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6 }}>
            <ArrowLeft size={14} /> All projects
          </Link>
        </div>
      </article>

      {/* ── Next project ── */}
      <section style={{ borderTop: "1px solid var(--border)", padding: mobile ? "48px 20px" : "80px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ fontSize: "0.72rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 32 }}>Next project</p>
          <div style={{ display: "grid", gridTemplateColumns: mobile ? "1fr" : `repeat(${remainingProjects.length > 2 ? 3 : remainingProjects.length}, 1fr)`, gap: 1, background: "var(--border)" }}>
            {remainingProjects.map((p) => {
              const nextAccent = accentColors[p.slug] ?? "var(--accent)";
              return (
                <Link key={p.slug} href={`/projects/${p.slug}`} style={{ textDecoration: "none" }}>
                  <motion.div
                    whileHover={{ backgroundColor: "rgba(255,255,255,0.02)" }}
                    style={{ padding: "36px 32px", background: "var(--bg)", transition: "background .2s" }}>
                    <span style={{ fontSize: "0.65rem", letterSpacing: "0.08em", textTransform: "uppercase", color: nextAccent, display: "block", marginBottom: 12 }}>{p.statusLabel}</span>
                    <h3 style={{ fontSize: "clamp(1.2rem, 2vw, 1.6rem)", fontWeight: 700, letterSpacing: "-0.02em", margin: "0 0 8px", color: "var(--text-primary)" }}>
                      {p.title}<span style={{ color: nextAccent }}>.</span>
                    </h3>
                    <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", margin: 0, lineHeight: 1.6 }}>{p.tagline}</p>
                    <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 4, color: nextAccent, fontSize: "0.78rem", fontWeight: 600 }}>
                      View case study <ArrowUpRight size={13} />
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
