import React, { Suspense } from "react";
import type { Metadata } from "next";
import ContactClient from "@/components/contact/ContactClient";
import { SITE_URL } from "@/lib/business";

export const metadata: Metadata = {
  title: "Contact & Showroom",
  description:
    "Visit Mohan Krishna Garments at Naaganna Trade One Mall, Convent Street, One Town, Vijayawada — 520001. Call, WhatsApp, or send a wholesale enquiry.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: "Contact & Showroom | Mohan Krishna Garments",
    description:
      "Showroom directions, IST store hours, verified contact numbers, and wholesale enquiry desk in Vijayawada.",
    url: `${SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <main style={{ minHeight: "70vh", paddingBlock: 100, textAlign: "center", color: "var(--muted)" }}>
          Loading contact…
        </main>
      }
    >
      <ContactClient />
    </Suspense>
  );
}
