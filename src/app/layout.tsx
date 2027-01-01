import type { Metadata, Viewport } from "next";
import { Lora, Plus_Jakarta_Sans, JetBrains_Mono, Noto_Sans_Telugu, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { MotionConfig } from "framer-motion";
import { Analytics } from "@vercel/analytics/next";
import { LanguageProvider } from "@/components/LanguageContext";
import { ToastProvider } from "@/components/ui/Toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import ChatBot from "@/components/ChatBot";
import ScrollToTop from "@/components/ScrollToTop";
import SmoothScroll from "@/components/SmoothScroll";
import SilkCurtainIntro from "@/components/SilkCurtainIntro";
import { BUSINESS, SITE_URL } from "@/lib/business";

const lora = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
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
  themeColor: "#240817",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mohan Krishna Garments & Cloth | Wholesale Ladies Wear in Vijayawada",
    template: "%s | Mohan Krishna Garments",
  },
  description:
    "Exclusive wholesale dealers for ladies wear in One Town, Vijayawada. 3-Piece Sets, Lehangas, Nightwear, Leggings, Fancy Wear & Co-ord Sets.",
  manifest: "/manifest.json",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    siteName: BUSINESS.brandName,
    title: "Mohan Krishna Garments & Cloth | Wholesale Ladies Wear in Vijayawada",
    description:
      "Exclusive wholesale dealers for ladies wear in One Town, Vijayawada. Fresh catalogues every 10 days.",
    url: SITE_URL,
    locale: "en_IN",
    images: [
      {
        url: "/images/three-piece.jpg",
        width: 717,
        height: 1024,
        alt: "Mohan Krishna Garments wholesale ladies wear collection",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohan Krishna Garments & Cloth | Wholesale Ladies Wear",
    description:
      "Exclusive wholesale dealers for ladies wear in One Town, Vijayawada.",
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

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: BUSINESS.brandName,
  legalName: BUSINESS.legalName,
  description:
    "Exclusive wholesale dealers for ladies wear in One Town, Vijayawada.",
  url: SITE_URL,
  image: `${SITE_URL}/images/three-piece.jpg`,
  logo: `${SITE_URL}/logo.png`,
  email: BUSINESS.email,
  telephone: BUSINESS.primaryPhoneDigits,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${BUSINESS.address.line1}, ${BUSINESS.address.line2}`,
    addressLocality: BUSINESS.address.city,
    postalCode: BUSINESS.address.postalCode,
    addressCountry: BUSINESS.address.country,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "20:00",
    },
  ],
  sameAs: [BUSINESS.mapsUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lora.variable} ${jakarta.variable} ${jetbrainsMono.variable} ${notoTelugu.variable} ${notoDevanagari.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <MotionConfig reducedMotion="user">
          <LanguageProvider>
            <ToastProvider>
              <SmoothScroll />
              <SilkCurtainIntro />
              <ScrollProgressBar />
              <Navbar />
              <div id="main-content">{children}</div>
              <Footer />
              <ChatBot />
              <ScrollToTop />
              <Analytics />
            </ToastProvider>
          </LanguageProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
