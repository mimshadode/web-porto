import { useState } from "react";
import { Phone, Mail, Send } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { SiGithub, SiInstagram, SiDribbble, SiTelegram } from "react-icons/si";
import AnimatedSection from "./AnimatedSection";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add your form submission logic here
    alert("Thank you for your message! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contacts"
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
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      {/* ── Green accent dot at grid intersections (center zone) ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(circle, rgba(118,185,0,0.12) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 60% 60% at 50% 50%, black 0%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 60% 60% at 50% 50%, black 0%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      {/* ── Soft green radial glow (center zone) ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(118,185,0,0.04) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      {/* Decorative corner squares */}
      <span
        className="nv-corner-sq"
        style={{ top: 0, right: 0 }}
      />
      <span
        className="nv-corner-sq"
        style={{ bottom: 0, left: 0 }}
      />
      <div className="nv-container" style={{ position: "relative", zIndex: 2 }}>
        {/* ── Corner plus decorations at bottom container intersections ── */}
        <PlusDeco style={{ bottom: -7, left: -7 }} />
        <PlusDeco style={{ bottom: -7, right: -7 }} />
        {/* Section Header */}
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
              Get in touch
            </div>

            <h2
              className="nv-display-xl"
              style={{
                color: "var(--nv-ink)",
                marginBottom: "var(--nv-space-xl)",
                maxWidth: 540,
              }}
            >
              Contacts
            </h2>

            <p
              className="nv-heading-lg"
              style={{
                color: "var(--nv-body)",
                maxWidth: 460,
              }}
            >
              Have a question or want to work together? Drop a message in the form
              or connect via social platforms.
            </p>
          </div>
        </AnimatedSection>

        {/* Two-column Content Grid */}
        <div className="nv-contact-grid">
          {/* Contact Details & Socials (Left) */}
          <AnimatedSection delay={0.1}>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--nv-space-xl)" }}>
              {/* Info Items */}
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--nv-space-lg)" }}>
                <ContactItem
                  icon={Phone}
                  label="Telephone/Whatsapp"
                  value="+62 87745484846"
                />
                <ContactItem
                  icon={Mail}
                  label="Email"
                  value="hi@mimshad.com"
                />
                <ContactItem
                  icon={SiTelegram}
                  label="Telegram"
                  value="@mimshad_ode"
                />
              </div>

              {/* Social Links */}
              <div style={{ borderTop: "1px solid var(--nv-hairline)", paddingTop: "var(--nv-space-xl)" }}>
                <div className="nv-caption-md" style={{ color: "var(--nv-mute)", marginBottom: "var(--nv-space-lg)" }}>
                  Social Channels
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--nv-space-sm)" }}>
                  <SocialLink icon={FaLinkedin} label="LinkedIn" />
                  <SocialLink icon={SiGithub} label="GitHub" />
                  <SocialLink icon={SiInstagram} label="Instagram" />
                  <SocialLink icon={SiDribbble} label="Dribble" />
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div
              className="nv-card"
              style={{ padding: "var(--nv-space-xl)", position: "relative" }}
            >
              {/* corner square — top-left */}
              <span
                className="nv-corner-sq"
                style={{ top: 0, left: 0 }}
              />

              <h3
                className="nv-heading-md"
                style={{ color: "var(--nv-ink)", marginBottom: "var(--nv-space-xl)" }}
              >
                Let's Connect &amp; Collaborate
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="nv-input-field"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="nv-input-field"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Message"
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="nv-input-field"
                    style={{ resize: "none", height: "auto" }}
                  />
                </div>
                <button
                  type="submit"
                  className="nv-btn-primary"
                  style={{ width: "100%", height: 44, display: "flex", gap: 8, alignItems: "center", justifyContent: "center" }}
                >
                  Send Message
                  <Send size={16} />
                </button>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* ── Responsive CSS & Local Classes ── */}
      <style>{`
        .nv-contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--nv-space-xxl);
          align-items: start;
        }
        .nv-input-field {
          width: 100%;
          height: 44px;
          background-color: var(--nv-canvas);
          border: 1px solid var(--nv-hairline);
          border-radius: var(--nv-rounded-sm);
          color: var(--nv-ink);
          padding: 12px 16px;
          font-family: var(--nv-font);
          font-size: var(--nv-fs-body-md);
          outline: none;
          transition: border-color 0.15s ease;
        }
        .nv-input-field:focus {
          border-color: var(--nv-primary);
        }
        textarea.nv-input-field {
          height: auto;
        }
        @media (max-width: 900px) {
          .nv-contact-grid {
            grid-template-columns: 1fr;
            gap: var(--nv-space-xl);
          }
        }
      `}</style>
    </section>
  );
}

function ContactItem({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div
      style={{ display: "flex", gap: "var(--nv-space-md)", alignItems: "flex-start" }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: "var(--nv-rounded-sm)",
          border: "1px solid var(--nv-hairline)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "var(--nv-surface-soft)",
          color: "var(--nv-primary)",
          flexShrink: 0,
        }}
      >
        <Icon size={18} />
      </div>
      <div>
        <div className="nv-caption-sm" style={{ color: "var(--nv-mute)", marginBottom: 2 }}>
          {label}
        </div>
        <div className="nv-body-strong" style={{ color: "var(--nv-ink)" }}>
          {value}
        </div>
      </div>
    </div>
  );
}

function SocialLink({ icon: Icon, label }: { icon: any; label: string }) {
  const links: Record<string, string> = {
    LinkedIn: "https://linkedin.com",
    GitHub: "https://github.com",
    Instagram: "https://instagram.com",
    Dribble: "https://dribbble.com",
  };

  return (
    <a
      href={links[label] || "#"}
      target="_blank"
      rel="noopener noreferrer"
      className="nv-btn-outline"
      style={{ display: "inline-flex", gap: 8, alignItems: "center" }}
    >
      <Icon size={18} />
      {label}
    </a>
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
