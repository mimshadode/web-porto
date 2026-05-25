import { ArrowRight, Download } from "lucide-react";
import { motion } from "motion/react";
import profileImg from "../../assets/profile.jpg";

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      style={{
        backgroundColor: "var(--nv-canvas)",
        color: "var(--nv-ink)",
        position: "relative",
        overflow: "hidden",
        minHeight: "calc(100vh - 64px)",
        display: "flex",
        alignItems: "center",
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
          maskImage: "radial-gradient(ellipse 80% 80% at 10% 50%, black 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 10% 50%, black 30%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      {/* ── Green accent dot at grid intersections (top-left zone) ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(circle, rgba(118,185,0,0.12) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 50% 60% at 5% 50%, black 0%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 50% 60% at 5% 50%, black 0%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      {/* ── Soft green radial glow ── */}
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
          left: "-10%",
          top: "50%",
          transform: "translateY(-50%)",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(118,185,0,0.04) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      {/* ════════════════════════════════
          CONTENT
      ════════════════════════════════ */}
      <div
        className="nv-container nv-hero-layout"
        style={{
          paddingBlock: 80,
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* ── Corner plus decorations at container intersections ── */}
        <PlusDeco style={{ top: -7, left: -7 }} />
        <PlusDeco style={{ top: -7, right: -7 }} />
        <PlusDeco style={{ bottom: -7, left: -7 }} />
        <PlusDeco style={{ bottom: -7, right: -7 }} />
        {/* Left Column: Text copy */}
        <div style={{ flex: "1 1 500px", maxWidth: 800 }}>
          <motion.h1
            className="nv-display-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              color: "var(--nv-ink)",
              marginBottom: "var(--nv-space-xl)",
              fontSize: "80px",
              fontWeight: 800,
              lineHeight: 1.05,
            }}
          >
            Hello,
            <br />
            I'm{" "}
            <span style={{ color: "var(--nv-primary)" }}>Mimshad</span>
          </motion.h1>

          <motion.p
            className="nv-heading-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{
              color: "var(--nv-body)",
              marginBottom: "var(--nv-space-xxl)",
              maxWidth: 480,
            }}
          >
            A software engineer and UI designer dedicated to crafting
            beautiful, high-performance, and scalable digital products.
          </motion.p>

          {/* CTA pair */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "flex-start",
              gap: "var(--nv-space-lg)",
            }}
          >
            <motion.button
              id="hero-cta-primary"
              className="nv-btn-primary"
              onClick={() => scrollTo("showcase")}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
            >
              View Showcase
              <ArrowRight size={16} />
            </motion.button>

            <motion.button
              id="hero-cta-secondary"
              className="nv-btn-outline"
              onClick={() => scrollTo("contacts")}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
            >
              <Download size={16} />
              Download CV
            </motion.button>
          </motion.div>
        </div>

        {/* Right Column: Photo frame */}
        <div className="nv-hero-image-wrapper">
          <div className="nv-hero-image-frame">
            <img src={profileImg} alt="Mimshad" className="nv-hero-avatar" />
          </div>
        </div>
      </div>

      {/* ── Responsive CSS ── */}
      <style>{`
        .nv-hero-layout {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 64px;
        }
        .nv-hero-image-wrapper {
          flex: 0 1 360px;
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
        }
        .nv-hero-image-frame {
          position: relative;
          border: 1px solid var(--nv-hairline);
          padding: 8px;
          background-color: var(--nv-canvas);
          border-radius: var(--nv-rounded-sm);
          width: 100%;
          max-width: 340px;
        }
        .nv-hero-avatar {
          width: 100%;
          height: auto;
          aspect-ratio: 4 / 5;
          object-fit: cover;
          border-radius: var(--nv-rounded-sm);
          display: block;
        }
        @media (max-width: 992px) {
          .nv-hero-layout {
            flex-direction: column-reverse;
            align-items: flex-start;
            gap: 48px;
          }
          .nv-hero-image-wrapper {
            justify-content: flex-start;
          }
          #home h1 {
            font-size: 52px !important;
            font-weight: 800 !important;
            line-height: 1.1 !important;
          }
        }
        @media (max-width: 480px) {
          #home .nv-container {
            padding-block: 48px !important;
          }
          #home h1 {
            font-size: 36px !important;
            line-height: 1.15 !important;
          }
        }
      `}</style>
    </section>
  );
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
