import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    /* Root: NVIDIA two-mode surface architecture
       surface-dark  → hero (handled inside Hero.tsx)
       canvas #fff   → body sections (ProjectsSection, Contact)
       surface-dark  → footer below
    */
    <div
      className="nv-font"
      style={{
        minHeight: "100vh",
        width: "100%",
        backgroundColor: "var(--nv-canvas)",
        fontFamily: "var(--nv-font)",
      }}
    >
      {/* Fixed chrome — utility-bar (32px) + primary-nav (64px) */}
      <Navigation />

      {/* Full-bleed hero — surface-dark */}
      <Hero />

      {/* Body sections — canvas #fff */}
      <ProjectsSection />
      <ContactSection />

      {/* ── Footer ── */}
      <footer
        id="nv-footer"
        style={{
          backgroundColor: "var(--nv-surface-dark)",
          color: "var(--nv-on-dark-mute)",
          padding: "var(--nv-space-lg) 0",
          borderTop: "1px solid var(--nv-hairline-strong)",
        }}
      >
        <div className="nv-container" style={{ display: "flex", justifyContent: "center" }}>
          <span className="nv-caption-sm" style={{ color: "var(--nv-mute)", textAlign: "center" }}>
            © 2024 Mimshad · All Rights Reserved · Made with ♥
          </span>
        </div>
      </footer>

      <ScrollToTop />
    </div>
  );
}