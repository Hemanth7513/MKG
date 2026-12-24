import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Noto_Sans_Telugu,
  Noto_Sans_Devanagari,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageContext";
import { SplashProvider } from "@/components/SplashContext";
import SmoothScrollShell from "@/components/SmoothScrollShell";
import Navbar from "@/components/Navbar";
import PageTransition from "@/components/PageTransition";
import Footer from "@/components/Footer";
import LandingSplash from "@/components/LandingSplash";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import { Analytics } from "@vercel/analytics/next";
import ChatBot from "@/components/ChatBot";
import ScrollToTop from "@/components/ScrollToTop";

import { MotionProvider } from "@/lib/framer";
import { SITE_URL } from "@/lib/data";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const notoTelugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  variable: "--font-telugu",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#7d1f16",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mohan Krishna Garments & Cloth | Wholesale Ladies Wear",
    template: "%s | Mohan Krishna Garments",
  },
  description:
    "Exclusive Wholesale Dealers for Ladies Wear in Vijayawada since 1999. Specializing in 3-Piece Sets, Lehangas, Fancy Wear, Nightwear, Leggings & Co-ord Sets.",
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Mohan Krishna Garments",
    title: "Mohan Krishna Garments & Cloth | Wholesale Ladies Wear",
    description:
      "Exclusive Wholesale Dealers for Ladies Wear in One Town, Vijayawada since 1999. Direct from Ahmedabad & Surat mills.",
    images: [{ url: "/images/three-piece.jpg", alt: "Mohan Krishna Garments Wholesale Collection" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohan Krishna Garments & Cloth | Wholesale Ladies Wear",
    description:
      "Exclusive Wholesale Dealers for Ladies Wear in Vijayawada since 1999.",
    images: ["/images/three-piece.jpg"],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "MK Garments",
  },
  icons: {
    icon: "/icon-512.png",
    apple: "/icon-512.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${notoTelugu.variable} ${notoDevanagari.variable}`}
    >
      <body>
        <MotionProvider>
          <LanguageProvider>
            <SplashProvider>
              <ScrollProgressBar />
              <LandingSplash />
              <div className="mesh-bg" />
              <Navbar />
              <SmoothScrollShell>
                <PageTransition>{children}</PageTransition>
                <Footer />
              </SmoothScrollShell>
              <Analytics />
              <ChatBot />
              <ScrollToTop />
            </SplashProvider>
          </LanguageProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
