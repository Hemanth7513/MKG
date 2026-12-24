import React, { Suspense } from "react";
import type { Metadata } from "next";
import CollectionsClient from "@/components/collections/CollectionsClient";
import { SITE_URL } from "@/lib/business";

export const metadata: Metadata = {
  title: "Wholesale Collections",
  description:
    "Explore Mohan Krishna Garments wholesale ladies wear collections in Vijayawada: 3-Piece Sets, Lehangas, Nightwear, Leggings (50+ shades), Fancy Wear & Co-ord Sets.",
  alternates: {
    canonical: `${SITE_URL}/collections`,
  },
  openGraph: {
    title: "Wholesale Collections | Mohan Krishna Garments",
    description:
      "Browse our six wholesale ladies wear lines and build a quick WhatsApp quotation list.",
    url: `${SITE_URL}/collections`,
    images: [{ url: "/images/three-piece.jpg", width: 717, height: 1024 }],
  },
};

export default function CollectionsPage() {
  return (
    <Suspense
      fallback={
        <main style={{ minHeight: "70vh", paddingBlock: 100, textAlign: "center", color: "var(--muted)" }}>
          Loading collections…
        </main>
      }
    >
      <CollectionsClient />
    </Suspense>
  );
}
