import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { MotionProvider } from "@/lib/motion";
import { ToastProvider } from "@/components/ui/Toast";
import Navbar from "@/components/Navbar";
import PageTransition from "@/components/PageTransition";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import ScrollToTop from "@/components/ScrollToTop";
import { BUSINESS, SITE_URL } from "@/lib/business";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#06211c",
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
    "Exclusive wholesale dealers for ladies wear in One Town, Vijayawada since 1999. 3-Piece Sets, Lehangas, Nightwear, Leggings, Fancy Wear & Co-ord Sets.",
  manifest: "/manifest.json",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    siteName: BUSINESS.brandName,
    title: "Mohan Krishna Garments & Cloth | Wholesale Ladies Wear in Vijayawada",
    description:
      "Exclusive wholesale dealers for ladies wear in One Town, Vijayawada since 1999. Fresh catalogues every 10 days.",
    url: SITE_URL,
    locale: "en_IN",
    images: [
      {
        url: "/icon-512.png",
        width: 512,
        height: 512,
        alt: "Mohan Krishna Garments & Cloth",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Mohan Krishna Garments & Cloth | Wholesale Ladies Wear",
    description:
      "Exclusive wholesale dealers for ladies wear in One Town, Vijayawada since 1999.",
    images: ["/icon-512.png"],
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
    "Exclusive wholesale dealers for ladies wear in One Town, Vijayawada since 1999.",
  url: SITE_URL,
  image: `${SITE_URL}/logo.png`,
  logo: `${SITE_URL}/logo.png`,
  email: BUSINESS.email,
  telephone: BUSINESS.primaryPhoneDigits,
  foundingDate: String(BUSINESS.establishedYear),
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
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <MotionProvider>
          <ToastProvider>
            <Navbar />
            <div id="main-content">
              <PageTransition>{children}</PageTransition>
            </div>
            <Footer />
            <ChatBot />
            <ScrollToTop />
            <Analytics />
          </ToastProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
