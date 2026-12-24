"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/components/LanguageContext";
import { FadeRise, HeritageTiltCard } from "@/lib/framer";
import { KalamkariDivider } from "@/components/KalamkariMotifs";
import { STORE_INFO, WHOLESALE_CATEGORIES, buildWhatsAppUrl } from "@/lib/data";

const contactActions = [
  {
    label: STORE_INFO.contacts.kishore.name,
    sub: STORE_INFO.contacts.kishore.role,
    value: STORE_INFO.contacts.kishore.primary,
    href: STORE_INFO.contacts.kishore.primaryHref,
    isDark: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ width: 20, height: 20 }}>
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.03 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 15z" />
      </svg>
    ),
  },
  {
    label: STORE_INFO.contacts.gupta.name,
    sub: STORE_INFO.contacts.gupta.role,
    value: STORE_INFO.contacts.gupta.primary,
    href: STORE_INFO.contacts.gupta.primaryHref,
    isDark: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ width: 20, height: 20 }}>
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.03 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 15z" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    sub: "Instant Catalogue & Price Quotes",
    value: STORE_INFO.contacts.kishore.primary,
    href: buildWhatsAppUrl("Hello, I am interested in a wholesale enquiry from MK Garments."),
    isDark: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ width: 20, height: 20 }}>
        <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
      </svg>
    ),
  },
  {
    label: "Email",
    sub: "Trade & Invoice Support",
    value: STORE_INFO.email,
    href: `mailto:${STORE_INFO.email}`,
    isDark: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ width: 20, height: 20 }}>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
];

const ENQUIRY_CATEGORIES = WHOLESALE_CATEGORIES.map((c) => c.title);

export default function ContactPage() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const [shopName, setShopName] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedCats, setSelectedCats] = useState<string[]>(["3 Piece Sets"]);
  const [notes, setNotes] = useState("");
  const [copiedEnquiry, setCopiedEnquiry] = useState(false);
  const [enquirySent, setEnquirySent] = useState(false);

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const ist = new Date(utc + 3600000 * 5.5);
      const day = ist.getDay();
      const hours = ist.getHours();
      setIsOpen(day !== 0 && hours >= 10 && hours < 20);
    };
    checkStatus();
    const interval = setInterval(checkStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const copyAddress = () => {
    navigator.clipboard.writeText(STORE_INFO.addressOneLine);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleCategory = (cat: string) => {
    setSelectedCats((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const buildWhatsappEnquiry = () => {
    const lines = [
      "Namaste MK Garments! New Wholesale Enquiry:",
      shopName.trim() ? `• Shop / Boutique: ${shopName.trim()}` : "• Shop / Boutique: (Retail Partner)",
      city.trim() ? `• City / District: ${city.trim()}` : "",
      phone.trim() ? `• Contact Phone: ${phone.trim()}` : "",
      selectedCats.length > 0 ? `• Interested In: ${selectedCats.join(", ")}` : "",
      notes.trim() ? `• Notes: ${notes.trim()}` : "",
      "",
      "Please share latest wholesale catalogue & pricing.",
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(buildWhatsAppUrl(buildWhatsappEnquiry()), "_blank", "noopener,noreferrer");
    setEnquirySent(true);
    setTimeout(() => setEnquirySent(false), 4500);
  };

  const handleCopyEnquiry = () => {
    navigator.clipboard.writeText(buildWhatsappEnquiry());
    setCopiedEnquiry(true);
    setTimeout(() => setCopiedEnquiry(false), 2000);
  };

  return (
    <main style={{ minHeight: "100vh", paddingTop: "clamp(108px, 13vh, 136px)", paddingBottom: 88 }}>
      {/* ── HEADER ── */}
      <section style={{ paddingBottom: "clamp(30px, 4vw, 48px)" }}>
        <div className="section-container">
          <FadeRise immediate>
            <span className="eyebrow" style={{ marginBottom: 10 }}>
              {t("contact_title")} • {t("wholesale_tag")}
            </span>
            <h1 className="h1-hero">
              Visit Our <span className="text-outline">Showroom</span>
            </h1>
            <KalamkariDivider width={210} style={{ margin: "14px 0 0" }} />
          </FadeRise>
        </div>
      </section>

      {/* ── MAIN EDITORIAL BENTO ── */}
      <section>
        <div className="section-container">
          <div className="grid-editorial" style={{ alignItems: "start" }}>
            {/* LEFT COLUMN */}
            <div className="col-span-5" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {contactActions.map((a, idx) => (
                <FadeRise key={a.label} delay={idx * 0.06}>
                  <HeritageTiltCard maxTilt={3.5} style={{ borderRadius: "var(--radius-lg)" }}>
                    <a
                      href={a.href}
                      target={a.href.startsWith("http") ? "_blank" : undefined}
                      rel={a.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className={a.isDark ? "surface-dark" : "surface-card"}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 16,
                        padding: "20px 22px",
                        textDecoration: "none",
                        borderRadius: "var(--radius-lg)",
                        color: a.isDark ? "#f9f1e2" : "var(--foreground)",
                      }}
                    >
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 6,
                          background: a.isDark ? "rgba(255,255,255,0.12)" : "var(--accent)",
                          color: a.isDark ? "var(--secondary-light)" : "var(--primary)",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          border: a.isDark ? "1px solid rgba(228,193,112,0.28)" : "1px solid var(--border-gold)",
                        }}
                      >
                        {a.icon}
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: a.isDark ? "var(--secondary-light)" : "var(--muted)", marginBottom: 2 }}>
                          {a.label}
                        </p>
                        <p style={{ fontWeight: 700, fontSize: "0.98rem", color: a.isDark ? "#f9f1e2" : "var(--primary)" }}>
                          {a.value}
                        </p>
                        <p style={{ fontSize: "0.75rem", opacity: a.isDark ? 0.74 : 0.68, marginTop: 1 }}>{a.sub}</p>
                      </div>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" style={{ width: 16, height: 16, opacity: 0.55 }}>
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </a>
                  </HeritageTiltCard>
                </FadeRise>
              ))}

              {/* Address & Hours Unified Card */}
              <FadeRise delay={0.24}>
                <div className="surface-card" style={{ padding: "24px 26px", display: "flex", flexDirection: "column", gap: 18 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                    <span className="eyebrow eyebrow-plain" style={{ fontSize: "0.66rem" }}>
                      Showroom Address
                    </span>
                    <button
                      type="button"
                      onClick={copyAddress}
                      aria-label="Copy showroom address"
                      style={{
                        background: copied ? "var(--accent)" : "transparent",
                        border: `1px solid ${copied ? "var(--primary)" : "var(--border-gold)"}`,
                        color: "var(--primary)",
                        fontSize: "0.64rem",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        cursor: "pointer",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "6px 12px",
                        borderRadius: 3,
                      }}
                    >
                      {copied ? "COPIED ✓" : (
                        <>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ width: 12, height: 12 }}>
                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                          </svg>
                          COPY
                        </>
                      )}
                    </button>
                  </div>

                  <p style={{ fontSize: "0.94rem", color: "var(--foreground)", lineHeight: 1.72, opacity: 0.88 }}>
                    {STORE_INFO.addressLines[0]}
                    <br />
                    {STORE_INFO.addressLines[1]}
                    <br />
                    {STORE_INFO.addressLines[2]}
                  </p>

                  <div style={{ paddingTop: 16, borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                    <div>
                      <p style={{ fontSize: "0.64rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 4 }}>
                        Store Hours
                      </p>
                      <p style={{ fontSize: "0.86rem", fontWeight: 600 }}>{STORE_INFO.hoursShort}</p>
                    </div>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "5px 11px",
                        borderRadius: 3,
                        background: isOpen ? "rgba(46, 125, 50, 0.1)" : "rgba(185, 138, 63, 0.16)",
                        fontSize: "0.62rem",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        color: isOpen ? "#1b5e20" : "#6d520e",
                      }}
                    >
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: isOpen ? "#2e7d32" : "#b98a3f" }} />
                      {isOpen ? "OPEN NOW" : "CLOSED NOW"}
                    </span>
                  </div>

                  <div style={{ paddingTop: 16, borderTop: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: 6, fontSize: "0.84rem", color: "var(--muted)" }}>
                    <p style={{ fontSize: "0.64rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--primary)", marginBottom: 2 }}>
                      Travel Distance (Visiting Retailers)
                    </p>
                    <p><strong style={{ color: "var(--foreground)" }}>Railway Station (BZA):</strong> ~2.5 km (10 mins by auto)</p>
                    <p><strong style={{ color: "var(--foreground)" }}>PNBS Bus Stand:</strong> ~2.0 km (8 mins by auto)</p>
                  </div>
                </div>
              </FadeRise>
            </div>

            {/* RIGHT COLUMN: Map + Enquiry Form */}
            <FadeRise delay={0.12} className="col-span-7" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <div
                style={{
                  borderRadius: "var(--radius-xl)",
                  overflow: "hidden",
                  border: "1px solid var(--border-gold)",
                  boxShadow: "var(--shadow-sm)",
                  height: "clamp(300px, 42vh, 420px)",
                  position: "relative",
                  background: "var(--surface-subtle)",
                }}
              >
                <iframe
                  src={STORE_INFO.mapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="MK Garments Showroom Location Map"
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: 16,
                    left: 16,
                    right: 16,
                    background: "rgba(76, 17, 11, 0.94)",
                    backdropFilter: "blur(10px)",
                    borderRadius: 8,
                    padding: "14px 18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    flexWrap: "wrap",
                    border: "1px solid rgba(228, 193, 112, 0.34)",
                  }}
                >
                  <div>
                    <p style={{ color: "#f9f1e2", fontWeight: 700, fontSize: "0.86rem" }}>Naaganna Trade One Mall</p>
                    <p style={{ color: "rgba(249,241,226,0.7)", fontSize: "0.72rem" }}>3rd Floor, A Block · One Town, Vijayawada</p>
                  </div>
                  <a
                    href={STORE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary btn-light"
                    style={{ padding: "8px 16px", fontSize: "0.84rem" }}
                  >
                    Directions
                  </a>
                </div>
              </div>

              <form onSubmit={handleEnquirySubmit} className="surface-card" style={{ padding: "clamp(24px, 4vw, 38px)" }}>
                <span className="eyebrow" style={{ marginBottom: 8 }}>
                  For Retailers &amp; Boutiques
                </span>
                <h2 className="h2-section" style={{ fontSize: "clamp(1.7rem, 3vw, 2.3rem)", marginBottom: 6 }}>
                  Request Wholesale Catalogue
                </h2>
                <p style={{ fontSize: "0.88rem", color: "var(--muted)", marginBottom: 20 }}>
                  Submit your shop details to generate a structured WhatsApp enquiry in one tap.
                </p>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
                  <div className="input-group">
                    <input
                      id="shop-name"
                      type="text"
                      className="input-float"
                      placeholder="Shop Name"
                      value={shopName}
                      onChange={(e) => setShopName(e.target.value)}
                      required
                    />
                    <label htmlFor="shop-name" className="input-float-label">
                      Shop / Boutique Name *
                    </label>
                    <span className="input-float-bar" />
                  </div>
                  <div className="input-group">
                    <input
                      id="shop-city"
                      type="text"
                      className="input-float"
                      placeholder="City / District"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      required
                    />
                    <label htmlFor="shop-city" className="input-float-label">
                      City / District *
                    </label>
                    <span className="input-float-bar" />
                  </div>
                </div>

                <div className="input-group" style={{ marginTop: 6 }}>
                  <input
                    id="shop-phone"
                    type="tel"
                    className="input-float"
                    placeholder="Phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <label htmlFor="shop-phone" className="input-float-label">
                    Phone / WhatsApp Number (Optional)
                  </label>
                  <span className="input-float-bar" />
                </div>

                <div style={{ marginTop: 18 }}>
                  <p style={{ fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 10 }}>
                    Categories Interested In
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {ENQUIRY_CATEGORIES.map((cat) => {
                      const active = selectedCats.includes(cat);
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => toggleCategory(cat)}
                          aria-pressed={active}
                          style={{
                            padding: "7px 14px",
                            borderRadius: 3,
                            border: `1px solid ${active ? "var(--primary)" : "var(--border-gold)"}`,
                            background: active ? "var(--primary)" : "transparent",
                            color: active ? "#f9f1e2" : "var(--primary)",
                            fontSize: "0.74rem",
                            fontWeight: 600,
                            cursor: "pointer",
                            transition: "all 0.2s ease",
                          }}
                        >
                          {active ? `✓ ${cat}` : cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="input-group" style={{ marginTop: 12 }}>
                  <textarea
                    id="enquiry-notes"
                    className="input-float textarea-float"
                    placeholder="Notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                  <label htmlFor="enquiry-notes" className="input-float-label">
                    Preferred Price Range / Notes (Optional)
                  </label>
                  <span className="input-float-bar" />
                </div>

                <div style={{ display: "flex", gap: 10, marginTop: 22, flexWrap: "wrap", alignItems: "center" }}>
                  <button type="submit" className="btn-primary btn-gold">
                    Send Enquiry on WhatsApp
                  </button>
                  <button type="button" onClick={handleCopyEnquiry} className="btn-primary btn-ghost">
                    {copiedEnquiry ? "Copied ✓" : "Copy Text"}
                  </button>
                </div>

                {enquirySent && (
                  <p role="status" style={{ marginTop: 14, fontSize: "0.82rem", fontWeight: 600, color: "var(--sage)" }}>
                    WhatsApp enquiry opened — if your browser blocked the tab, tap &ldquo;Copy Text&rdquo; and paste it to {STORE_INFO.contacts.kishore.primary}.
                  </p>
                )}
              </form>
            </FadeRise>
          </div>
        </div>
      </section>
    </main>
  );
}
