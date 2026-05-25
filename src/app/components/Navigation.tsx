import { useState, useEffect } from "react";
import { Menu, X, ChevronRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "Showcase", id: "showcase" },
  { label: "Contacts", id: "contacts" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  /* ── Sticky shadow on scroll ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Smooth scroll helper ── */
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setDrawerOpen(false);
  };

  return (
    <>
      {/* ════════════════════════════════
          PRIMARY NAV — light mode, bordered
      ════════════════════════════════ */}
      <nav
        id="nv-primary-nav"
        role="navigation"
        aria-label="Primary navigation"
        style={{
          backgroundColor: "var(--nv-canvas)",
          color: "var(--nv-ink)",
          height: "var(--nv-nav-h)",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 99,
          borderBottom: scrolled
            ? "1px solid var(--nv-hairline)"
            : "1px solid var(--nv-hairline)",
          boxShadow: scrolled ? "0 2px 12px rgba(0,0,0,0.06)" : "none",
          transition: "box-shadow 0.2s ease",
        }}
      >
        <div
          className="nv-container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "100%",
          }}
        >
          {/* ── Logo / Wordmark ── */}
          <button
            id="nav-logo"
            onClick={() => scrollTo("home")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "var(--nv-space-sm)",
              padding: 0,
            }}
            aria-label="Back to top"
          >
            {/* Green square mark */}
            <span
              style={{
                width: 28,
                height: 28,
                backgroundColor: "var(--nv-primary)",
                borderRadius: "var(--nv-rounded-none)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  color: "var(--nv-on-primary)",
                  fontFamily: "var(--nv-font)",
                  fontSize: 14,
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                M
              </span>
            </span>
            <span className="nv-body-strong" style={{ color: "var(--nv-ink)" }}>
              Mimshad
            </span>
          </button>

          {/* ── Desktop Nav Links ── */}
          <div
            id="nav-desktop-links"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--nv-space-xxl)",
            }}
            className="nv-nav-desktop"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                onClick={() => scrollTo(link.id)}
                className="nv-body-strong"
                style={{
                  color: "var(--nv-ink)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "4px 0",
                  borderBottom: "2px solid transparent",
                  transition: "border-color 0.15s, color 0.15s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderBottomColor = "var(--nv-primary)";
                  (e.currentTarget as HTMLButtonElement).style.color = "var(--nv-primary)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderBottomColor = "transparent";
                  (e.currentTarget as HTMLButtonElement).style.color = "var(--nv-ink)";
                }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* ── Hamburger — mobile only ── */}
          <button
            id="nav-hamburger"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className="nv-nav-hamburger"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--nv-ink)",
              display: "none",
              alignItems: "center",
              padding: 4,
            }}
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      {/* ════════════════════════════════
          MOBILE DRAWER — light mode
      ════════════════════════════════ */}
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => setDrawerOpen(false)}
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.3)",
          zIndex: 200,
          opacity: drawerOpen ? 1 : 0,
          pointerEvents: drawerOpen ? "auto" : "none",
          transition: "opacity 0.25s ease",
        }}
      />

      {/* Drawer panel */}
      <div
        id="nv-mobile-drawer"
        role="dialog"
        aria-label="Mobile navigation"
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "min(300px, 85vw)",
          backgroundColor: "var(--nv-canvas)",
          borderLeft: "1px solid var(--nv-hairline)",
          zIndex: 201,
          transform: drawerOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s ease",
          display: "flex",
          flexDirection: "column",
          padding: "var(--nv-space-xl)",
          overflowY: "auto",
        }}
      >
        {/* Drawer header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "var(--nv-space-xxl)",
            paddingBottom: "var(--nv-space-lg)",
            borderBottom: "1px solid var(--nv-hairline)",
          }}
        >
          {/* Logo in drawer */}
          <div style={{ display: "flex", alignItems: "center", gap: "var(--nv-space-sm)" }}>
            <span
              style={{
                width: 24,
                height: 24,
                backgroundColor: "var(--nv-primary)",
                borderRadius: "var(--nv-rounded-none)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ color: "#000", fontFamily: "var(--nv-font)", fontSize: 12, fontWeight: 700 }}>
                M
              </span>
            </span>
            <span className="nv-body-strong" style={{ color: "var(--nv-ink)" }}>
              Mimshad
            </span>
          </div>
          <button
            id="drawer-close-btn"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close menu"
            style={{ background: "none", border: "none", cursor: "pointer", color: "var(--nv-ink)", display: "flex" }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Drawer links */}
        <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              id={`drawer-link-${link.id}`}
              onClick={() => scrollTo(link.id)}
              className="nv-body-strong"
              style={{
                color: "var(--nv-ink)",
                background: "none",
                border: "none",
                borderBottom: "1px solid var(--nv-hairline)",
                cursor: "pointer",
                padding: "var(--nv-space-lg) 0",
                textAlign: "left",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--nv-primary)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--nv-ink)";
              }}
            >
              {link.label}
              <ChevronRight size={16} style={{ color: "var(--nv-primary)" }} />
            </button>
          ))}
        </nav>
      </div>

      {/* ── Responsive CSS ── */}
      <style>{`
        /* Spacer for fixed nav (64px only — no utility bar) */
        body { padding-top: 64px; }

        @media (max-width: 768px) {
          .nv-nav-desktop { display: none !important; }
          .nv-nav-hamburger { display: flex !important; }
        }
      `}</style>
    </>
  );
}
