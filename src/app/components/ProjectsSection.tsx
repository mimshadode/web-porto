import { ArrowRight, ExternalLink } from "lucide-react";
import StackIcon from "tech-stack-icons";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import AnimatedSection from "./AnimatedSection";
import img1 from "figma:asset/a1d8202b49e4924e054367b385433ac7c396c760.png";
import img2 from "figma:asset/c5cc24780d6b5e9aef8bc6a41ef32c213aa4381d.png";

/* ─────────────────────────────────────────
   Data
───────────────────────────────────────── */
const PROJECTS = [
  {
    id: 1,
    badge: "UI Design",
    title: "Landing Page PT. Haediri Bintang Sejahtera",
    description:
      "A fully responsive corporate landing page built with React and TypeScript, designed in Figma with a professional B2B aesthetic.",
    image: img1,
    tags: ["React", "TypeScript", "Tailwind"],
    link: "#",
  },
  {
    id: 2,
    badge: "Website",
    title: "Responsive Landing Page Mimshad Profile",
    description:
      "Personal portfolio website featuring smooth animations, responsive layouts, and a modern dark-mode design system.",
    image: img2,
    tags: ["Svelte", "TypeScript", "Figma"],
    link: "#",
  },
];

/* ─────────────────────────────────────────
   Main Section
───────────────────────────────────────── */
export default function ProjectsSection() {
  return (
    <section
      id="showcase"
      style={{
        backgroundColor: "var(--nv-canvas)",
        paddingBlock: "var(--nv-space-section)",
        position: "relative",
        overflow: "hidden",
        borderBottom: "1px solid var(--nv-hairline)",
      }}
    >
      {/* ── Vercel-style CSS grid background ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 80% 80% at 90% 50%, black 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 90% 50%, black 30%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      {/* ── Green accent dot at grid intersections (right zone) ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(circle, rgba(118,185,0,0.12) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 50% 60% at 95% 50%, black 0%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 50% 60% at 95% 50%, black 0%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      {/* ── Soft green radial glow (right side) ── */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.7, 0.9, 0.7],
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          right: "-10%",
          top: "40%",
          transform: "translateY(-50%)",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(118,185,0,0.04) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      {/* Decorative corner squares */}
      <motion.span
        className="nv-corner-sq"
        style={{ top: 0, left: 0 }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
      />
      <motion.span
        className="nv-corner-sq"
        style={{ bottom: 0, right: 0 }}
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
      />
      <div className="nv-container" style={{ position: "relative", zIndex: 2 }}>
        {/* ── Corner plus decorations at bottom container intersections ── */}
        <PlusDeco style={{ bottom: -7, left: -7 }} />
        <PlusDeco style={{ bottom: -7, right: -7 }} />
        {/* ── Section Header ── */}
        <AnimatedSection>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              textAlign: "left",
              marginBottom: "var(--nv-space-xxl)",
            }}
          >
            <div
              className="nv-caption-md"
              style={{
                color: "var(--nv-primary)",
                marginBottom: "var(--nv-space-lg)",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: "var(--nv-space-sm)",
              }}
            >
              <span className="nv-eyebrow-line" />
              Featured Work
            </div>

            <h2
              className="nv-display-xl"
              style={{
                color: "var(--nv-ink)",
                marginBottom: "var(--nv-space-xl)",
                maxWidth: 540,
              }}
            >
              Featured Projects
            </h2>

            <p
              className="nv-heading-lg"
              style={{
                color: "var(--nv-body)",
                maxWidth: 460,
              }}
            >
              A showcase of web development and UI design work — from corporate
              landing pages to personal experiments.
            </p>
          </div>
        </AnimatedSection>

        {/* ── Resource Cards Grid ── */}
        <div className="nv-projects-grid" style={{ marginBottom: "var(--nv-space-section)" }}>
          {PROJECTS.map((project, index) => (
            <AnimatedSection key={project.id} delay={index * 0.1}>
              <ResourceCard project={project} />
            </AnimatedSection>
          ))}
        </div>
      </div>

      {/* ── Responsive CSS ── */}
      <style>{`
        /* Resource cards: 2-column desktop → 1-column mobile */
        .nv-projects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--nv-space-xxl);
        }
        @media (max-width: 768px) {
          .nv-projects-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}

/* ─────────────────────────────────────────
   resource-card component
───────────────────────────────────────── */
function ResourceCard({ project }: { project: typeof PROJECTS[0] }) {
  return (
    <motion.article
      className="nv-card nv-card-interactive"
      style={{ padding: "var(--nv-space-xl)" }}
      whileHover={{ y: -6, borderColor: "var(--nv-primary)" }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      {/* Corner square — top-left */}
      <motion.span
        aria-hidden="true"
        className="nv-corner-sq"
        style={{ top: 0, left: 0 }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
      />

      {/* Badge tag */}
      <div style={{ marginBottom: "var(--nv-space-md)" }}>
        <span className="nv-badge">{project.badge}</span>
      </div>

      {/* 3:2 thumbnail */}
      <div
        style={{
          aspectRatio: "3 / 2",
          overflow: "hidden",
          borderRadius: "var(--nv-rounded-sm)",
          marginBottom: "var(--nv-space-lg)",
          backgroundColor: "var(--nv-surface-soft)",
          border: "1px solid var(--nv-hairline)",
        }}
      >
        <ImageWithFallback
          src={project.image}
          alt={project.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>

      {/* card-title */}
      <h3
        className="nv-heading-md"
        style={{
          color: "var(--nv-ink)",
          marginBottom: "var(--nv-space-md)",
        }}
      >
        {project.title}
      </h3>

      {/* body-md description */}
      <p
        className="nv-body-md"
        style={{
          color: "var(--nv-body)",
          marginBottom: "var(--nv-space-lg)",
        }}
      >
        {project.description}
      </p>

      {/* Tag chips */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "var(--nv-space-xs)",
          marginBottom: "var(--nv-space-lg)",
        }}
      >
        {project.tags.map((tag) => {
          const iconName = getTechIconName(tag);
          return (
            <motion.span
              key={tag}
              className="nv-badge"
              whileHover={{ scale: 1.05, rotate: 1 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <StackIcon name={iconName} style={{ width: 14, height: 14 }} />
              {tag}
            </motion.span>
          );
        })}
      </div>

      {/* Divider */}
      <div
        style={{
          borderTop: "1px solid var(--nv-hairline)",
          paddingTop: "var(--nv-space-lg)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* ghost-link — "Read More →" */}
        <a
          href={project.link}
          className="nv-btn-ghost"
          id={`project-read-more-${project.id}`}
        >
          View Project
          <ArrowRight size={14} />
        </a>
        <ExternalLink size={14} style={{ color: "var(--nv-ash)" }} />
      </div>
    </motion.article>
  );
}

/* Helper function to return tech-stack-icons name key */
function getTechIconName(tag: string) {
  const normTag = tag.toLowerCase().trim();
  switch (normTag) {
    case "react":
      return "reactjs";
    case "typescript":
      return "typescript";
    case "tailwind":
    case "tailwindcss":
      return "tailwindcss";
    case "svelte":
      return "sveltejs";
    case "figma":
      return "figma";
    default:
      return normTag;
  }
}

/* Helper component to render a crisp SVG '+' decoration at corners */
function PlusDeco({ style }: { style: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 100 100"
      style={{
        position: "absolute",
        width: 14,
        height: 14,
        color: "var(--nv-primary)",
        pointerEvents: "none",
        zIndex: 10,
        opacity: 0.8,
        ...style,
      }}
    >
      <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="16" />
      <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="16" />
    </svg>
  );
}

