"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FadeRise, HERITAGE_EASE } from "@/lib/framer";
import { KalamkariDivider } from "@/components/KalamkariMotifs";
import { STORE_INFO, buildWhatsAppUrl } from "@/lib/data";

const steps = [
  {
    number: "01",
    title: "Open the Assistant",
    desc: "Tap the chat launcher at the bottom-right corner of any page, or press Launch below.",
  },
  {
    number: "02",
    title: "Type or Speak",
    desc: "Ask naturally in English, Telugu, Tanglish, or Hindi — using keyboard or voice input.",
  },
  {
    number: "03",
    title: "Get Direct Answers",
    desc: "Instant replies on collections, MOQ, timings, Vijayawada address, and WhatsApp links.",
  },
];

const faqs = [
  { q: "What products do you sell?", a: "Wholesale ladies wear — 3-piece sets, lehangas, nightwear, leggings (50+ shades), fancy wear, and co-ord sets." },
  { q: "Do you sell to individuals?", a: "No — we are an exclusive wholesale dealer catering only to retail shops, boutiques, and resellers." },
  { q: "Where are you located?", a: "3rd Floor, A Block, Naaganna Trade One Mall, Convent Street, One Town, Vijayawada — 520001, Andhra Pradesh." },
  { q: "What are your store hours?", a: "Monday to Saturday: 10 AM – 8 PM. Closed on Sundays." },
  { q: "How often do new stocks arrive?", a: "Fresh catalogues arrive every 10 days directly from manufacturers in Ahmedabad & Surat." },
];

const contacts = [
  { label: "Call Desk", value: STORE_INFO.contacts.kishore.primary, sub: STORE_INFO.contacts.kishore.name, href: STORE_INFO.contacts.kishore.primaryHref, isDark: true },
  { label: "WhatsApp", value: STORE_INFO.contacts.kishore.primary, sub: "Fast catalogue replies", href: buildWhatsAppUrl("Hello, I need help with a wholesale enquiry."), isDark: false },
  { label: "Email", value: STORE_INFO.email, sub: "Replies within 24 hrs", href: `mailto:${STORE_INFO.email}`, isDark: false },
];

export default function HelpPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const openChatAssistant = () => {
    window.dispatchEvent(new Event("mkg-open-chat"));
  };

  return (
    <main style={{ minHeight: "100vh", paddingTop: "clamp(108px, 13vh, 136px)", paddingBottom: 88 }}>
      {/* ── HEADER ── */}
      <section style={{ paddingBottom: "clamp(32px, 5vw, 56px)" }}>
        <div className="section-container">
          <FadeRise immediate>
            <span className="eyebrow" style={{ marginBottom: 12 }}>
              Help &amp; Support
            </span>
            <h1 className="h1-hero">
              MK Assistant, <span className="text-outline">Always Ready</span>
            </h1>
            <KalamkariDivider width={220} style={{ margin: "18px 0" }} />
            <p style={{ maxWidth: 540, color: "var(--muted)", fontSize: "var(--p-size)", lineHeight: 1.72 }}>
              Get instant answers in English, Telugu, or Hindi, or connect straight to our wholesale desk.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 26 }}>
              <button type="button" onClick={openChatAssistant} className="btn-primary btn-gold">
                Launch Live Chat Assistant
              </button>
              <Link href="/collections" className="btn-primary">
                Browse Collections
              </Link>
            </div>
          </FadeRise>
        </div>
      </section>

      {/* ── STEPS ── */}
      <section style={{ paddingBottom: "clamp(44px, 6vw, 72px)" }}>
        <div className="section-container">
          <FadeRise>
            <div className="surface-dark" style={{ padding: "clamp(32px, 5vw, 54px)" }}>
              <span className="eyebrow eyebrow-plain" style={{ color: "var(--secondary-light)", marginBottom: 12 }}>
                How It Works
              </span>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 28, marginTop: 14 }}>
                {steps.map((s) => (
                  <div key={s.number} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <span
                      className="tabular-nums"
                      style={{ fontFamily: "var(--display-font)", fontSize: "2.4rem", fontStyle: "italic", color: "var(--secondary-light)", lineHeight: 1 }}
                    >
                      {s.number}
                    </span>
                    <h2 style={{ fontFamily: "var(--display-font)", fontSize: "1.55rem", fontWeight: 600, color: "#f9f1e2" }}>
                      {s.title}
                    </h2>
                    <p style={{ fontSize: "0.9rem", color: "rgba(249, 241, 226, 0.74)", lineHeight: 1.65 }}>
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeRise>
        </div>
      </section>

      {/* ── FAQ ACCORDION ── */}
      <section style={{ paddingBottom: "clamp(44px, 6vw, 72px)" }}>
        <div className="section-container">
          <FadeRise>
            <div style={{ marginBottom: 26 }}>
              <span className="eyebrow" style={{ marginBottom: 8 }}>
                Frequently Asked
              </span>
              <h2 className="h2-section">Common Questions</h2>
            </div>
          </FadeRise>

          <div className="surface-card" style={{ overflow: "hidden", padding: 0 }}>
            {faqs.map((faq, i) => {
              const isExpanded = openFaq === i;
              return (
                <div
                  key={faq.q}
                  style={{ borderBottom: i === faqs.length - 1 ? "none" : "1px solid var(--border)" }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isExpanded ? null : i)}
                    aria-expanded={isExpanded}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      background: "transparent",
                      border: "none",
                      padding: "22px 26px",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 16,
                    }}
                  >
                    <span style={{ fontFamily: "var(--sans-font)", fontWeight: 600, fontSize: "0.98rem", color: "var(--primary)", display: "flex", alignItems: "center", gap: 14 }}>
                      <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                      {faq.q}
                    </span>
                    <span style={{ fontSize: "1.25rem", color: "var(--secondary)", flexShrink: 0, lineHeight: 1 }}>
                      {isExpanded ? "−" : "+"}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: HERITAGE_EASE }}
                        style={{ overflow: "hidden" }}
                      >
                        <p style={{ color: "var(--muted)", lineHeight: 1.72, fontSize: "0.92rem", padding: "0 26px 22px 58px" }}>
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── DIRECT CONTACT ROW ── */}
      <section>
        <div className="section-container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 18 }}>
            {contacts.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={c.isDark ? "surface-dark" : "surface-card"}
                style={{
                  padding: "24px 26px",
                  textDecoration: "none",
                  borderRadius: "var(--radius-lg)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                <p style={{ fontSize: "0.64rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: c.isDark ? "var(--secondary-light)" : "var(--secondary)" }}>
                  {c.label}
                </p>
                <p style={{ fontWeight: 700, fontSize: "1.05rem", color: c.isDark ? "#f9f1e2" : "var(--primary)" }}>
                  {c.value}
                </p>
                <p style={{ fontSize: "0.78rem", color: c.isDark ? "rgba(249, 241, 226, 0.72)" : "var(--muted)" }}>
                  {c.sub}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
