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

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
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
  weight: ["400", "600", "700"],
  variable: "--font-telugu",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#7d1f16",
};

export const metadata: Metadata = {
  title: "Mohan Krishna Garments & Cloth | Wholesale Ladies Wear",
  description:
    "Exclusive Wholesale Dealers for Ladies Wear in Vijayawada. Specializing in 3-Piece Sets, Lehangas, Fancy Wear, Nightwear, Leggings & Co-ord Sets.",
  manifest: "/manifest.json",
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
      </body>
    </html>
  );
}
