import type { Metadata } from "next";
import HomeClient from "@/components/home/HomeClient";
import { SITE_URL } from "@/lib/business";

export const metadata: Metadata = {
  title: "Mohan Krishna Garments & Cloth | Wholesale Ladies Wear in Vijayawada",
  description:
    "Exclusive wholesale ladies wear showroom in One Town, Vijayawada since 1999. Browse 3-Piece Sets, Lehangas, Nightwear, Leggings, Fancy Wear & Co-ord Sets.",
  alternates: {
    canonical: SITE_URL,
  },
};

export default function HomePage() {
  return <HomeClient />;
}
