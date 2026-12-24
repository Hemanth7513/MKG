"use client";

import React, { createContext, useContext, ReactNode } from "react";

export type Language = "en" | "hi" | "te";

interface LanguageContextType {
  language: "en";
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const englishCopy: Record<string, string> = {
  hero_title: "Wholesale Excellence",
  hero_subtitle: "Exclusive Wholesale Dealers for Ladies Wear",
  hero_cta: "Explore collection",
  cat_title: "Our Collections",
  cat_3piece: "3 Piece Sets",
  cat_lehangas: "Lehangas",
  cat_nightwear: "Nightwear",
  cat_leggings: "Leggings",
  cat_chunni: "Chunni / Dupatta",
  cat_fancy: "Fancy Wear",
  cat_coord: "Co-ord Sets",
  about_title: "Our Legacy",
  about_intro_title: "Our Story",
  about_text:
    "Mohan Krishna Garments & Cloth has served Vijayawada's wholesale garment trade since 1999, supplying dependable ladies wear to retail shops and boutiques across the region.",
  manufacturer_text:
    "We source directly from mills and manufacturers in Ahmedabad and Surat, giving our retail partners consistent fabric quality, regular fresh stock, and fair wholesale pricing.",
  contact_title: "Get In Touch",
  contact_address:
    "3rd Floor, A Block, Naaganna Trade One Mall, One Town, Vijayawada - 520001",
  ai_greeting:
    "Namaste. Welcome to Mohan Krishna Garments. How may I assist you today?",
  wholesale_tag: "Wholesale Only",
  weekly_update:
    "Fresh catalogues arrive every 10 days across all wholesale collections.",
  nav_home: "Home",
  nav_collections: "Collections",
  nav_about: "About",
  nav_contact: "Contact",
  nav_card: "Card",
  nav_card_full: "Visiting Card",
  nav_help: "Help & FAQ",
  hero_enquiry: "Wholesale Enquiry",
  cta_full_catalogue: "Full Catalogue",
  cta_partner_heading: "Visit our Vijayawada showroom",
  cta_build_quote: "Build Quote List",
  cta_visit_store: "Plan a Visit",
};

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  t: (key: string) => englishCopy[key] || key,
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const t = (key: string) => englishCopy[key] || key;
  const setLanguage = () => {
    // Website language is English only; multilingual replies live exclusively in ChatBot.
  };

  return (
    <LanguageContext.Provider value={{ language: "en", setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  return useContext(LanguageContext);
};
