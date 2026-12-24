export interface WholesaleCategory {
  id: string;
  num: string;
  group: "festive" | "daily" | "essentials";
  titleKey: string;
  title: string;
  img: string;
  tag: string;
  moq: string;
  origin: string;
  meta: string;
  desc: string;
  details: string[];
}

export const SITE_URL = "https://mkg-three.vercel.app";

export const STORE_INFO = {
  brandName: "Mohan Krishna Garments",
  legalName: "Sri Lakshmi Ganapathi Enterprises",
  fullName: "Mohan Krishna Garments & Cloth",
  establishedYear: 1999,
  whatsappNumber: "919347982187",
  email: "bza.gupta@gmail.com",
  addressLines: [
    "3rd Floor, A Block, Naaganna Trade One Mall",
    "Convent Street, One Town",
    "Vijayawada — 520001, Andhra Pradesh",
  ],
  addressOneLine:
    "3rd Floor, A Block, Naaganna Trade One Mall, Convent Street, One Town, Vijayawada — 520001, Andhra Pradesh",
  mapsUrl: "https://maps.google.com/?q=Naaganna+Trade+One+Mall+Vijayawada",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Naaganna+Trade+One+Mall,+One+Town,+Vijayawada&t=&z=16&ie=UTF8&iwloc=&output=embed",
  hoursShort: "Mon – Sat: 10 AM – 8 PM · Sun: Closed",
  hoursLong: "Mon – Sat: 10:00 AM – 8:00 PM",
  contacts: {
    kishore: {
      name: "K. Krishna Kishore",
      role: "Wholesale Sales & Catalogue Orders",
      primary: "+91 93479 82187",
      primaryHref: "tel:+919347982187",
      secondary: "+91 94903 35556",
    },
    gupta: {
      name: "K.L.N. Gupta",
      role: "Proprietor & Trade Enquiries",
      primary: "+91 94401 75226",
      primaryHref: "tel:+919440175226",
      secondary: "+91 83282 32946",
    },
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WHOLESALE_CATEGORIES: WholesaleCategory[] = [
  {
    id: "3piece",
    num: "01",
    group: "festive",
    titleKey: "cat_3piece",
    title: "3 Piece Sets",
    img: "/images/three-piece.jpg",
    tag: "Bestseller",
    moq: "4–6 pcs / set",
    origin: "Surat & Ahmedabad",
    meta: "4–6 pcs / set • Surat & Ahmedabad",
    desc: "Premium three-piece ethnic suit sets featuring intricate designs, dupattas, and classic fits.",
    details: [
      "Premium Cotton, Rayon & Silk-blend fabrics",
      "Includes Top, Bottom & Matching Dupatta",
      "Ideal for daily elegant wear & semi-formal gatherings",
    ],
  },
  {
    id: "lehangas",
    num: "02",
    group: "festive",
    titleKey: "cat_lehangas",
    title: "Lehangas",
    img: "/images/lehanga.png",
    tag: "Bridal & Festive",
    moq: "Catalogue bundles",
    origin: "Surat Designer Looms",
    meta: "Catalogue bundles • Designer Looms",
    desc: "Bespoke designer lehangas featuring rich embroidery and opulent traditional patterns.",
    details: [
      "Rich heavy georgette, silk & velvet bases",
      "Detailed handwork, zari & sequins",
      "Perfect for weddings and festive occasions",
    ],
  },
  {
    id: "nightwear",
    num: "03",
    group: "daily",
    titleKey: "cat_nightwear",
    title: "Nightwear",
    img: "/images/nightwear.png",
    tag: "Comfort Wear",
    moq: "Assorted bundles",
    origin: "Ahmedabad Cotton Mills",
    meta: "Assorted bundles • Combed Cotton",
    desc: "Elite comfort cotton nightwear, nightgowns, and loungewear sets in fresh modern prints.",
    details: [
      "100% Breathable pure combed cotton",
      "Guaranteed color-fast dyes",
      "Relaxed fit designed for ultimate comfort",
    ],
  },
  {
    id: "leggings",
    num: "04",
    group: "essentials",
    titleKey: "cat_leggings",
    title: "Leggings",
    img: "/images/leggings-v2.png",
    tag: "50+ Shades",
    moq: "Color-pack wholesale",
    origin: "Direct Mill Supply",
    meta: "Color-pack wholesale • 4-Way Lycra",
    desc: "Ultra-stretch premium leggings crafted from cotton-lycra blend available in over 50 shades.",
    details: [
      "Super-combed 4-way stretch lycra",
      "Anti-pilling treatment for longevity",
      "Perfect matching for all ethnic kurtis",
    ],
  },
  {
    id: "fancy",
    num: "05",
    group: "festive",
    titleKey: "cat_fancy",
    title: "Fancy Wear",
    img: "/images/fancy.png",
    tag: "Fusion Edit",
    moq: "Catalogue bundles",
    origin: "Surat Fashion Houses",
    meta: "Catalogue bundles • Indo-Western",
    desc: "Chic fancy ethnic wear, modern crop-top skirts, and contemporary silhouette wear.",
    details: [
      "Fusion Indo-Western styles",
      "Vibrant pastels & contemporary floral prints",
      "Fashion-forward edits for young retailers",
    ],
  },
  {
    id: "coord",
    num: "06",
    group: "daily",
    titleKey: "cat_coord",
    title: "Co-ord Sets",
    img: "/images/coord-set.png",
    tag: "New Arrival",
    moq: "Full size-set bundles",
    origin: "Ahmedabad & Surat",
    meta: "Full size-set • Contemporary",
    desc: "Matching ethnic top and pant sets presenting an effortless, sleek statement look.",
    details: [
      "Coordinated fabrics & prints",
      "Smart casual ethnic designs",
      "Easy-wear comfort style for modern women",
    ],
  },
];
