import type { Metadata } from "next";
import AboutClient from "@/components/about/AboutClient";
import { SITE_URL } from "@/lib/business";

export const metadata: Metadata = {
  title: "Our Legacy",
  description:
    "Established in 1999 in One Town, Vijayawada, Mohan Krishna Garments & Cloth (Sri Lakshmi Ganapathi Enterprises) is built on integrity, quality, and wholesale service.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: "Our Legacy | Mohan Krishna Garments",
    description:
      "Over two decades of exclusive wholesale ladies wear in One Town, Vijayawada.",
    url: `${SITE_URL}/about`,
    images: [{ url: "/images/lehanga.png", width: 505, height: 1024 }],
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
