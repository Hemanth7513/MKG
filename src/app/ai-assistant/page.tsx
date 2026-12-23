"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { MaskedReveal, EditorialReveal } from "@/lib/motion";
import Magnetic from "@/components/Magnetic";
import { gsap, useGSAP, SILK_EASE, prefersReducedMotion } from "@/lib/gsap";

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
  { label: "Call Desk", value: "+91 93479 82187", sub: "K. Krishna Kishore", href: "tel:+919347982187", isDark: true },
  { label: "WhatsApp", value: "+91 93479 82187", sub: "Fast catalogue replies", href: "https://wa.me/919347982187?text=Hello%2C%20I%20need%20help%20with%20a%20wholesale%20enquiry.", isDark: false },
  { label: "Email", value: "bza.gupta@gmail.com", sub: "Replies within 24 hrs", href: "mailto:bza.gupta@gmail.com", isDark: false },
];

export default function HelpPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const answerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      answerRefs.current.forEach((el, idx) => {
        if (!el) return;
        const isOpen = openFaq === idx;
        if (prefersReducedMotion()) {
          gsap.set(el, { height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 });
          return;
        }
        if (isOpen) {
          gsap.set(el, { height: "auto" });
          const h = el.scrollHeight;
          gsap.fromTo(
            el,
            { height: 0, opacity: 0 },
            { height: h, opacity: 1, duration: 0.35, ease: SILK_EASE }
          );
        } else {
          gsap.to(el, { height: 0, opacity: 0, duration: 0.25, ease: "power2.in" });
        }
      });
    },
    { dependencies: [openFaq] }
  );

  const openChatAssistant = () => {
    window.dispatchEvent(new Event("mkg-open-chat"));
  };

  return (
    <main style={{ minHeight: "100vh", paddingTop: "clamp(112px, 14vh, 144px)", paddingBottom: 96 }}>
      {/* ── HEADER ── */}
      <section style={{ paddingBottom: "clamp(36px, 5vw, 60px)" }}>
        <div className="section-container">
          <span className="eyebrow" style={{ marginBottom: 12 }}>
            Help &amp; Support
          </span>
          <h1 className="h1-hero">
            <MaskedReveal immediate waitForSplash splitBy="words">
              MK Assistant,
            </MaskedReveal>
            <MaskedReveal immediate waitForSplash splitBy="words" delay={0.1}>
              <span className="text-outline">Always Ready</span>
            </MaskedReveal>
          </h1>
          <p style={{ marginTop: 18, maxWidth: 540, color: "var(--muted)", fontSize: "var(--p-size)", lineHeight: 1.72 }}>
            Get instant answers in English, Telugu, or Hindi, or connect straight to our wholesale desk.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 26 }}>
            <Magnetic strength={0.22}>
              <button type="button" onClick={openChatAssistant} className="btn-primary btn-gold">
                Launch Live Chat Assistant
              </button>
            </Magnetic>
            <Magnetic strength={0.2}>
              <Link href="/collections" className="btn-primary">
                Browse Collections
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* ── STEPS ── */}
      <section style={{ paddingBottom: "clamp(48px, 7vw, 80px)" }}>
        <div className="section-container">
          <EditorialReveal variant="curtain">
            <div className="surface-dark" style={{ padding: "clamp(32px, 5vw, 56px)" }}>
              <span className="eyebrow" style={{ color: "var(--secondary-light)", marginBottom: 12 }}>
                How It Works
              </span>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 28, marginTop: 16 }}>
                {steps.map((s) => (
                  <div key={s.number} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <span
                      className="tabular-nums"
                      style={{ fontFamily: "var(--display-font)", fontSize: "2.4rem", fontStyle: "italic", color: "var(--secondary-light)", lineHeight: 1 }}
                    >
                      {s.number}
                    </span>
                    <h2 style={{ fontFamily: "var(--display-font)", fontSize: "1.5rem", fontWeight: 600, color: "#fdfcf7" }}>
                      {s.title}
                    </h2>
                    <p style={{ fontSize: "0.9rem", color: "rgba(253,252,247,0.7)", lineHeight: 1.65 }}>
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* ── FAQ ACCORDION ── */}
      <section style={{ paddingBottom: "clamp(48px, 7vw, 80px)" }}>
        <div className="section-container">
          <div style={{ marginBottom: 28 }}>
            <span className="eyebrow" style={{ marginBottom: 10 }}>
              Frequently Asked
            </span>
            <h2 className="h2-section">
              <MaskedReveal splitBy="words">Common Questions</MaskedReveal>
            </h2>
          </div>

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
                      <span className="index-num">0{i + 1}</span>
                      {faq.q}
                    </span>
                    <span style={{ fontSize: "1.25rem", color: "var(--secondary)", flexShrink: 0, lineHeight: 1 }}>
                      {isExpanded ? "−" : "+"}
                    </span>
                  </button>
                  <div
                    ref={(el) => {
                      answerRefs.current[i] = el;
                    }}
                    style={{ overflow: "hidden", height: i === 0 ? "auto" : 0, opacity: i === 0 ? 1 : 0 }}
                  >
                    <p style={{ color: "var(--muted)", lineHeight: 1.72, fontSize: "0.92rem", padding: "0 26px 22px 58px" }}>
                      {faq.a}
                    </p>
                  </div>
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
                <p style={{ fontWeight: 700, fontSize: "1.05rem", color: c.isDark ? "#fdfcf7" : "var(--primary)" }}>
                  {c.value}
                </p>
                <p style={{ fontSize: "0.78rem", color: c.isDark ? "rgba(253,252,247,0.7)" : "var(--muted)" }}>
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
