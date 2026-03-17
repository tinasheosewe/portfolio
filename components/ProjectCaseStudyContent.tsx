"use client";

import { motion } from "framer-motion";
import type { Project } from "@/lib/projects";
import MermaidDiagram from "@/components/blocks/MermaidDiagram";

const sectionIntroStyle: React.CSSProperties = {
  fontSize: "0.7rem",
  letterSpacing: "0.12em",
  textTransform: "uppercase",
};

function Divider() {
  return <div style={{ margin: "0 0 72px", borderTop: "1px solid var(--border)" }} />;
}

function FadeSection({
  children,
  style,
  sectionId,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
  sectionId?: string;
}) {
  return (
    <motion.section
      data-section={sectionId}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      style={style}
    >
      {children}
    </motion.section>
  );
}

export default function ProjectCaseStudyContent({ project, accent, mobile }: { project: Project; accent: string; mobile: boolean }) {
  return (
    <>
      <FadeSection sectionId="results" style={{ marginBottom: 72 }}>
        <p style={{ ...sectionIntroStyle, color: accent, marginBottom: 18 }}>Result Summary</p>
        <p style={{ fontSize: "1.02rem", lineHeight: 1.9, color: "var(--text-secondary)", margin: "0 0 22px" }}>{project.overview}</p>
        <div
          style={{
            padding: mobile ? "22px 18px" : "28px",
            borderRadius: 18,
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            display: "grid",
            gridTemplateColumns: mobile ? "1fr" : "repeat(2, minmax(0, 1fr))",
            gap: 14,
          }}
        >
          {project.resultSummary.map((item) => (
            <div
              key={item.label}
              style={{
                padding: "16px 16px 18px",
                borderRadius: 14,
                background: "color-mix(in srgb, var(--bg) 72%, transparent)",
                border: "1px solid var(--border)",
              }}
            >
              <p style={{ fontSize: "0.68rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)", margin: "0 0 10px" }}>
                {item.label}
              </p>
              <p style={{ fontSize: "0.92rem", lineHeight: 1.7, color: "var(--text-primary)", margin: 0 }}>
                {item.value}
              </p>
            </div>
          ))}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: mobile ? "1fr" : "repeat(4, minmax(0, 1fr))",
            gap: 12,
            marginTop: 16,
          }}
        >
          {[
            { label: "Category", value: project.category },
            { label: "Audience", value: project.audience },
            { label: "Scale", value: project.scale },
            { label: "Impact", value: project.impact },
          ].map((item) => (
            <div key={item.label} style={{ padding: "16px", borderRadius: 14, border: "1px solid var(--border)", background: "var(--bg)" }}>
              <p style={{ fontSize: "0.65rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)", margin: "0 0 8px" }}>{item.label}</p>
              <p style={{ fontSize: "0.84rem", lineHeight: 1.7, color: "var(--text-secondary)", margin: 0 }}>{item.value}</p>
            </div>
          ))}
        </div>
      </FadeSection>

      <Divider />

      <FadeSection sectionId="problem" style={{ marginBottom: 72 }}>
        <p style={{ ...sectionIntroStyle, color: accent, marginBottom: 18 }}>Why This Needed To Exist</p>
        <p style={{ fontSize: "1.02rem", lineHeight: 1.9, color: "var(--text-secondary)", margin: "0 0 22px" }}>{project.problem}</p>
        <div style={{ display: "grid", gridTemplateColumns: mobile ? "1fr" : "repeat(3, minmax(0, 1fr))", gap: 12 }}>
          {project.tensionPoints.map((point) => (
            <div key={point} style={{ padding: "18px", borderRadius: 14, background: "var(--bg-card)", border: "1px solid var(--border)" }}>
              <p style={{ fontSize: "0.82rem", lineHeight: 1.7, color: "var(--text-primary)", margin: 0 }}>{point}</p>
            </div>
          ))}
        </div>
      </FadeSection>

      <Divider />

      <FadeSection sectionId="decisions" style={{ marginBottom: 72 }}>
        <p style={{ ...sectionIntroStyle, color: accent, marginBottom: 18 }}>Key Decisions And Tradeoffs</p>
        <p style={{ fontSize: "0.92rem", lineHeight: 1.8, color: "var(--text-secondary)", margin: "0 0 24px" }}>
          The value of the project was not just implementation. It was choosing the right abstractions, rejecting weaker paths, and accepting the right tradeoffs.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {project.keyDecisions.map((decision) => (
            <div key={decision.title} style={{ padding: mobile ? "20px 18px" : "24px 24px 22px", borderRadius: 16, background: "var(--bg-card)", border: "1px solid var(--border)" }}>
              <h3 style={{ fontSize: "0.96rem", fontWeight: 700, color: "var(--text-primary)", margin: "0 0 10px" }}>{decision.title}</h3>
              <p style={{ fontSize: "0.86rem", lineHeight: 1.75, color: "var(--text-secondary)", margin: "0 0 12px" }}>{decision.rationale}</p>
              <div style={{ padding: "12px 14px", borderRadius: 12, background: "var(--bg)", border: "1px solid var(--border)" }}>
                <span style={{ fontSize: "0.64rem", letterSpacing: "0.08em", textTransform: "uppercase", color: accent, display: "block", marginBottom: 6 }}>Tradeoff</span>
                <p style={{ fontSize: "0.8rem", lineHeight: 1.7, color: "var(--text-primary)", margin: 0 }}>{decision.tradeoff}</p>
              </div>
            </div>
          ))}
        </div>
      </FadeSection>

      <Divider />

      <FadeSection sectionId="architecture" style={{ marginBottom: 72 }}>
        <p style={{ ...sectionIntroStyle, color: accent, marginBottom: 18 }}>Architecture</p>
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: "1.1rem", fontWeight: 700, letterSpacing: "-0.02em", margin: "0 0 10px", color: "var(--text-primary)" }}>{project.architecture.title}</h3>
          <p style={{ fontSize: "0.92rem", lineHeight: 1.8, color: "var(--text-secondary)", margin: 0 }}>{project.architecture.description}</p>
        </div>
        <div style={{ padding: mobile ? "16px" : "22px", borderRadius: 18, background: "var(--bg-card)", border: "1px solid var(--border)", marginBottom: 24 }}>
          <MermaidDiagram chart={project.architecture.diagram} caption={project.architecture.caption} />
        </div>

        <div style={{ marginBottom: 24, padding: mobile ? "18px" : "20px 22px", borderRadius: 16, background: "color-mix(in srgb, var(--bg-card) 88%, transparent)", border: `1px solid color-mix(in srgb, ${accent} 30%, var(--border))` }}>
          <p style={{ fontSize: "0.68rem", letterSpacing: "0.08em", textTransform: "uppercase", color: accent, margin: "0 0 10px" }}>Moment Of Insight</p>
          <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)", margin: "0 0 8px" }}>{project.inflectionPoint.title}</h4>
          <p style={{ fontSize: "0.86rem", lineHeight: 1.75, color: "var(--text-secondary)", margin: 0 }}>{project.inflectionPoint.body}</p>
        </div>

        <div>
          <p style={{ ...sectionIntroStyle, color: "var(--text-muted)", marginBottom: 18 }}>System Capabilities</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {project.features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                style={{ padding: mobile ? "20px 18px" : "24px 28px", borderRadius: 14, background: "var(--bg-card)", border: "1px solid var(--border)", borderLeft: `3px solid ${accent}` }}
              >
                <h4 style={{ fontSize: "0.93rem", fontWeight: 700, color: "var(--text-primary)", margin: "0 0 10px" }}>{feature.title}</h4>
                <p style={{ fontSize: "0.84rem", lineHeight: 1.75, color: "var(--text-secondary)", margin: 0 }}>{feature.body}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 28 }}>
          <p style={{ ...sectionIntroStyle, color: "var(--text-muted)", marginBottom: 18 }}>Technical Stack</p>
          <div style={{ display: "grid", gridTemplateColumns: mobile ? "1fr" : "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
            {project.techStack.map((group) => (
              <div key={group.category} style={{ padding: "20px", borderRadius: 12, background: "var(--bg)", border: "1px solid var(--border)" }}>
                <p style={{ fontSize: "0.65rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)", margin: "0 0 12px" }}>{group.category}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {group.items.map((item) => (
                    <span key={item} style={{ fontSize: "0.7rem", padding: "3px 9px", borderRadius: 100, background: "var(--bg-card)", border: "1px solid var(--border-mid)", color: "var(--text-secondary)" }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeSection>

      <Divider />

      <FadeSection sectionId="outcomes" style={{ marginBottom: 72 }}>
        <p style={{ ...sectionIntroStyle, color: accent, marginBottom: 18 }}>What Changed</p>
        <p style={{ fontSize: "0.92rem", lineHeight: 1.8, color: "var(--text-secondary)", margin: "0 0 20px" }}>
          The important question is not just what got built. It is what the build now makes possible.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: mobile ? "1fr" : "repeat(3, minmax(0, 1fr))", gap: 12 }}>
          {project.outcomes.map((outcome) => (
            <div key={outcome} style={{ padding: "18px", borderRadius: 14, background: "var(--bg-card)", border: "1px solid var(--border)" }}>
              <p style={{ fontSize: "0.84rem", lineHeight: 1.75, color: "var(--text-primary)", margin: 0 }}>{outcome}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 20, padding: mobile ? "18px" : "20px 22px", borderRadius: 16, background: "var(--bg)", border: "1px solid var(--border)" }}>
          <p style={{ fontSize: "0.68rem", letterSpacing: "0.08em", textTransform: "uppercase", color: accent, margin: "0 0 10px" }}>Lesson</p>
          <p style={{ fontSize: "0.9rem", lineHeight: 1.8, color: "var(--text-secondary)", margin: 0 }}>{project.lessons}</p>
        </div>
      </FadeSection>

      <Divider />

      <FadeSection sectionId="proof" style={{ marginBottom: 72 }}>
        <p style={{ ...sectionIntroStyle, color: accent, marginBottom: 18 }}>Why This Matters</p>
        <div style={{ padding: mobile ? "22px 18px" : "28px", borderRadius: 18, background: "var(--bg-card)", border: `1px solid color-mix(in srgb, ${accent} 35%, var(--border))` }}>
          <p style={{ fontSize: "0.68rem", letterSpacing: "0.08em", textTransform: "uppercase", color: accent, margin: "0 0 10px" }}>What this proves</p>
          <h3 style={{ fontSize: "clamp(1.25rem, 2vw, 1.7rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.25, margin: "0 0 14px", color: "var(--text-primary)" }}>
            {project.closingClaim}
          </h3>
          <p style={{ fontSize: "0.92rem", lineHeight: 1.85, color: "var(--text-secondary)", margin: 0 }}>
            {project.proof}
          </p>
        </div>
      </FadeSection>
    </>
  );
}