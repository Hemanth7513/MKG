"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Magnetic from "@/components/Magnetic";
import { useLanguage } from "@/components/LanguageContext";

const contactActions = [
  {
    label: "K. KRISHNA KISHORE",
    sub: "Wholesale Sales & Catalogue Orders",
    value: "+91 93479 82187",
    href: "tel:+919347982187",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: 22, height: 22 }}>
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.03 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 15z" />
      </svg>
    ),
    isPrimary: true,
  },
  {
    label: "K.L.N. GUPTA",
    sub: "Proprietor & Trade Enquiries",
    value: "+91 94401 75226",
    href: "tel:+919440175226",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: 22, height: 22 }}>
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.03 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 15z" />
      </svg>
    ),
    isPrimary: false,
  },
  {
    label: "WHATSAPP",
    sub: "Instant Catalogue & Price Quotes",
    value: "+91 93479 82187",
    href: "https://wa.me/919347982187?text=Hello%2C%20I%20am%20interested%20in%20a%20wholesale%20enquiry%20from%20MK%20Garments.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 22, height: 22 }}>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
    isPrimary: false,
  },
  {
    label: "EMAIL",
    sub: "Trade & Invoice Support",
    value: "bza.gupta@gmail.com",
    href: "mailto:bza.gupta@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: 22, height: 22 }}>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    isPrimary: false,
  },
];

const ENQUIRY_CATEGORIES = [
  "3 Piece Sets",
  "Lehangas",
  "Nightwear",
  "Leggings",
  "Fancy Wear",
  "Co-ord Sets",
];

export default function ContactPage() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Wholesale quick enquiry state
  const [shopName, setShopName] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedCats, setSelectedCats] = useState<string[]>(["3 Piece Sets"]);
  const [notes, setNotes] = useState("");
  const [copiedEnquiry, setCopiedEnquiry] = useState(false);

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
    navigator.clipboard.writeText(
      "3rd Floor, A Block, Naaganna Trade One Mall, One Town, Vijayawada — 520001, Andhra Pradesh"
    );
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
    const msg = encodeURIComponent(buildWhatsappEnquiry());
    window.open(`https://wa.me/919347982187?text=${msg}`, "_blank", "noopener,noreferrer");
  };

  const handleCopyEnquiry = () => {
    navigator.clipboard.writeText(buildWhatsappEnquiry());
    setCopiedEnquiry(true);
    setTimeout(() => setCopiedEnquiry(false), 2000);
  };

  return (
    <main style={{ minHeight: "100vh", paddingBottom: "120px" }}>
      {/* ── HEADER ── */}
      <section style={{ padding: "160px 0 64px" }}>
        <div className="section-container">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              display: "block",
              color: "var(--secondary)",
              fontWeight: 700,
              fontSize: "0.75rem",
              letterSpacing: "4px",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            {t("contact_title")} • {t("wholesale_tag")}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="h1-hero"
            style={{ fontSize: "clamp(3.2rem, 9.5vw, 8.8rem)", lineHeight: 0.9 }}
          >
            REACH
            <br />
            <span className="text-outline">US</span>
          </motion.h1>
        </div>
      </section>

      {/* ── MAIN GRID ── */}
      <section style={{ padding: "0 0 80px" }}>
        <div className="section-container">
          <div className="grid-editorial" style={{ alignItems: "start" }}>
            {/* ─ LEFT: Contact actions + Info ─ */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="col-span-5"
              style={{ display: "flex", flexDirection: "column", gap: "20px" }}
            >
              {contactActions.map((a, i) => (
                <Magnetic key={i} strength={0.2}>
                  <motion.a
                    href={a.href}
                    target={a.href.startsWith("http") ? "_blank" : undefined}
                    rel={a.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.08 }}
                    whileHover={{ y: -4, boxShadow: "0 12px 30px rgba(0,77,64,0.12)" }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "18px",
                      padding: "20px 26px",
                      background: a.isPrimary ? "var(--primary)" : "white",
                      borderRadius: "var(--radius-lg)",
                      border: a.isPrimary ? "none" : "1px solid rgba(0,77,64,0.08)",
                      boxShadow: "var(--shadow-sm)",
                      textDecoration: "none",
                      color: a.isPrimary ? "white" : "var(--foreground)",
                      transition: "box-shadow 0.3s, transform 0.3s",
                      width: "100%",
                    }}
                  >
                    <div
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: "12px",
                        background: a.isPrimary ? "rgba(255,255,255,0.12)" : "rgba(0,77,64,0.06)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: a.isPrimary ? "white" : "var(--primary)",
                        flexShrink: 0,
                      }}
                    >
                      {a.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p
                        style={{
                          fontSize: "0.62rem",
                          fontWeight: 800,
                          letterSpacing: "4px",
                          opacity: a.isPrimary ? 0.72 : 0.45,
                          textTransform: "uppercase",
                          marginBottom: "4px",
                        }}
                      >
                        {a.label}
                      </p>
                      <p style={{ fontWeight: 800, fontSize: "1rem", color: a.isPrimary ? "white" : "var(--primary)" }}>
                        {a.value}
                      </p>
                      {a.sub && <p style={{ fontSize: "0.75rem", opacity: a.isPrimary ? 0.75 : 0.55, marginTop: "2px" }}>{a.sub}</p>}
                    </div>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 18, height: 18, opacity: 0.45 }}>
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </motion.a>
                </Magnetic>
              ))}

              <div style={{ height: 1, background: "linear-gradient(to right, rgba(0,77,64,0.12), transparent)", margin: "6px 0" }} />

              {/* Address Card */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                style={{
                  padding: "26px 28px",
                  background: "rgba(255, 255, 255, 0.78)",
                  border: "1.5px solid rgba(197, 160, 40, 0.2)",
                  borderRadius: "var(--radius-md)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  boxShadow: "0 10px 30px rgba(0, 77, 64, 0.04)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px", gap: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" style={{ width: 18, height: 18 }}>
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                    <span style={{ fontSize: "0.68rem", fontWeight: 800, letterSpacing: "5px", color: "var(--primary)", textTransform: "uppercase" }}>
                      ADDRESS
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={copyAddress}
                    aria-label="Copy showroom address"
                    style={{
                      background: copied ? "rgba(46, 125, 50, 0.1)" : "rgba(0, 77, 64, 0.06)",
                      border: `1px solid ${copied ? "rgba(46, 125, 50, 0.35)" : "rgba(0, 77, 64, 0.18)"}`,
                      color: copied ? "#2e7d32" : "var(--primary)",
                      fontSize: "0.66rem",
                      fontWeight: 800,
                      letterSpacing: "1px",
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "6px 12px",
                      borderRadius: "8px",
                      transition: "all 0.2s",
                    }}
                  >
                    {copied ? (
                      <>✓ COPIED</>
                    ) : (
                      <>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 13, height: 13 }}>
                          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                        </svg>
                        COPY
                      </>
                    )}
                  </button>
                </div>
                <p style={{ fontWeight: 600, color: "var(--foreground)", lineHeight: 1.8, opacity: 0.82, fontSize: "0.95rem", marginBottom: "18px", whiteSpace: "pre-line" }}>
                  3rd Floor, A Block{"\n"}Naaganna Trade One Mall{"\n"}One Town, Vijayawada — 520001{"\n"}Andhra Pradesh
                </p>
                <a
                  href="https://maps.google.com/?q=Naaganna+Trade+One+Mall+One+Town+Vijayawada"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary btn-gold"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    padding: "11px 20px",
                    fontSize: "0.65rem",
                    borderRadius: "100px",
                    textDecoration: "none",
                    fontWeight: 800,
                    letterSpacing: "1px",
                    width: "100%",
                  }}
                >
                  GET DIRECTIONS
                </a>
              </motion.div>

              {/* Store Hours Card */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.48 }}
                style={{
                  padding: "26px 28px",
                  background: "rgba(247, 236, 216, 0.55)",
                  border: "1.5px solid rgba(197, 160, 40, 0.22)",
                  borderRadius: "var(--radius-md)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="var(--secondary)" strokeWidth="2" style={{ width: 18, height: 18 }}>
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span style={{ fontSize: "0.68rem", fontWeight: 800, letterSpacing: "5px", color: "var(--primary)", textTransform: "uppercase" }}>
                      STORE HOURS
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      background: isOpen ? "rgba(0, 77, 64, 0.08)" : "rgba(197, 160, 40, 0.12)",
                      padding: "6px 12px",
                      borderRadius: "100px",
                      border: "1px solid rgba(0, 77, 64, 0.12)",
                    }}
                  >
                    <motion.span
                      animate={{ opacity: [1, 0.4, 1], scale: [1, 1.2, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: isOpen ? "#4CAF50" : "#FF9800",
                        display: "inline-block",
                        boxShadow: isOpen ? "0 0 8px #4CAF50" : "0 0 8px #FF9800",
                      }}
                    />
                    <span style={{ fontSize: "0.6rem", fontWeight: 800, color: "var(--primary)" }}>
                      {isOpen ? "OPEN NOW (IST)" : "CLOSED NOW (IST)"}
                    </span>
                  </div>
                </div>
                <p style={{ fontWeight: 600, color: "var(--foreground)", lineHeight: 1.8, opacity: 0.82, fontSize: "0.95rem", margin: 0, whiteSpace: "pre-line" }}>
                  Monday – Saturday: 10 AM – 8 PM{"\n"}Sunday: Closed
                </p>
              </motion.div>

              {/* Out-of-Station Retailer Landmark & Travel Guide */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.56 }}
                style={{
                  padding: "26px 28px",
                  background: "rgba(240, 248, 245, 0.82)",
                  border: "1.5px solid rgba(0, 77, 64, 0.15)",
                  borderRadius: "var(--radius-md)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "14px" }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" style={{ width: 18, height: 18 }}>
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                  <span style={{ fontSize: "0.68rem", fontWeight: 800, letterSpacing: "4px", color: "var(--primary)", textTransform: "uppercase" }}>
                    VISITING RETAILER GUIDE
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.88rem", opacity: 0.86, lineHeight: 1.6 }}>
                  <div>
                    <strong style={{ color: "var(--primary)" }}>Vijayawada Railway Station (BZA):</strong> ~2.5 km away (10 mins by Auto/Cab).
                  </div>
                  <div>
                    <strong style={{ color: "var(--primary)" }}>Pandit Nehru Bus Stand (PNBS):</strong> ~2.0 km away (8 mins by Auto).
                  </div>
                  <div>
                    <strong style={{ color: "var(--primary)" }}>Key Landmark:</strong> One Town Center, Naaganna Trade One Mall, 3rd Floor, A Block.
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* ─ RIGHT: Map + Quick Wholesale Enquiry Form ─ */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="col-span-7"
              style={{ display: "flex", flexDirection: "column", gap: "28px" }}
            >
              {/* Map Card */}
              <div
                style={{
                  borderRadius: "var(--radius-xl)",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-lg)",
                  border: "1px solid rgba(0,77,64,0.08)",
                  height: "clamp(340px, 46vh, 480px)",
                  position: "relative",
                }}
              >
                <iframe
                  src="https://maps.google.com/maps?q=Naaganna+Trade+One+Mall,+One+Town,+Vijayawada&t=&z=16&ie=UTF8&iwloc=&output=embed"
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
                    bottom: 20,
                    left: 20,
                    right: 20,
                    background: "rgba(0,26,21,0.9)",
                    backdropFilter: "blur(12px)",
                    borderRadius: "var(--radius-md)",
                    padding: "16px 20px",
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    flexWrap: "wrap",
                    border: "1px solid rgba(197,160,40,0.28)",
                  }}
                >
                  <div style={{ flex: 1, minWidth: 180 }}>
                    <p style={{ color: "white", fontWeight: 800, fontSize: "0.86rem", marginBottom: "2px" }}>
                      Naaganna Trade One Mall
                    </p>
                    <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.74rem", fontWeight: 600 }}>
                      3rd Floor, A Block · One Town, Vijayawada
                    </p>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Naaganna+Trade+One+Mall+Vijayawada"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: "10px 18px",
                      background: "var(--secondary)",
                      color: "var(--primary)",
                      borderRadius: "100px",
                      fontWeight: 800,
                      fontSize: "0.62rem",
                      letterSpacing: "2px",
                      textDecoration: "none",
                      textTransform: "uppercase",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Get Directions
                  </a>
                </div>
              </div>

              {/* Wholesale Quick Enquiry Form */}
              <form
                onSubmit={handleEnquirySubmit}
                style={{
                  background: "#ffffff",
                  borderRadius: "var(--radius-xl)",
                  border: "1.5px solid rgba(0, 77, 64, 0.1)",
                  boxShadow: "var(--shadow-md)",
                  padding: "clamp(24px, 4vw, 40px)",
                }}
              >
                <span style={{ fontSize: "0.65rem", fontWeight: 800, letterSpacing: "4px", color: "var(--secondary)", textTransform: "uppercase" }}>
                  FOR RETAILERS &amp; BOUTIQUES
                </span>
                <h2 style={{ fontFamily: "var(--display-font)", fontWeight: 700, fontSize: "clamp(1.7rem, 3vw, 2.3rem)", color: "var(--primary)", margin: "6px 0 6px", lineHeight: 1.1 }}>
                  Request Wholesale Catalogue
                </h2>
                <p style={{ fontSize: "0.86rem", opacity: 0.65, marginBottom: 22 }}>
                  Fill in your shop details and select categories to send a structured enquiry on WhatsApp.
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
                    placeholder="Phone / WhatsApp Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <label htmlFor="shop-phone" className="input-float-label">
                    Phone / WhatsApp Number (Optional)
                  </label>
                  <span className="input-float-bar" />
                </div>

                <div style={{ marginTop: 18 }}>
                  <p style={{ fontSize: "0.66rem", fontWeight: 800, letterSpacing: "3px", textTransform: "uppercase", color: "rgba(0,77,64,0.65)", marginBottom: 10 }}>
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
                            padding: "8px 14px",
                            borderRadius: "100px",
                            border: active ? "1.5px solid var(--primary)" : "1px solid rgba(0,77,64,0.18)",
                            background: active ? "var(--primary)" : "rgba(0,77,64,0.03)",
                            color: active ? "#fff" : "var(--primary)",
                            fontSize: "0.75rem",
                            fontWeight: 700,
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

                <div className="input-group" style={{ marginTop: 14 }}>
                  <textarea
                    id="enquiry-notes"
                    className="input-float textarea-float"
                    placeholder="Notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                  <label htmlFor="enquiry-notes" className="input-float-label">
                    Preferred Price Range / Requirements (Optional)
                  </label>
                  <span className="input-float-bar" />
                </div>

                <div style={{ display: "flex", gap: 12, marginTop: 22, flexWrap: "wrap", alignItems: "center" }}>
                  <button type="submit" className="btn-primary btn-gold" style={{ padding: "15px 30px", fontSize: "0.72rem" }}>
                    SEND ENQUIRY ON WHATSAPP
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyEnquiry}
                    className="btn-primary btn-ghost"
                    style={{ padding: "14px 24px" }}
                  >
                    {copiedEnquiry ? "COPIED ENQUIRY ✓" : "COPY TEXT"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
