import { BUSINESS, getFormattedAddress } from "@/lib/business";
import {
  buildDirectionsEnquiryMessage,
  buildGeneralEnquiryMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

export interface ChatAction {
  label: string;
  href: string;
}

export type ChatIntentId =
  | "greeting"
  | "owners"
  | "phone"
  | "email"
  | "location"
  | "products"
  | "other_items"
  | "wholesale"
  | "price"
  | "timing"
  | "dispatch"
  | "catalogue_cycle"
  | "thanks"
  | "bye";

export interface ChatIntent {
  id: ChatIntentId;
  phrases: readonly string[];
  tokens: readonly string[];
  answer: string;
  actions?: readonly ChatAction[];
}

export const CHAT_GREETING =
  "Hello! Welcome to Mohan Krishna Garments. How may we assist you with our wholesale collections today?";

export const CHAT_UNSUPPORTED_LANG =
  "We currently assist customers in English only. Please continue your enquiry in English, and we will be glad to help you.";

export const CHAT_LABELS = {
  title: "MK Assistant",
  subtitle: "Vijayawada Wholesale Desk",
  placeholder: "Ask a question in English…",
  send: "Send message",
  close: "Close chat",
  micStart: "Start voice input",
  micStop: "Stop voice input",
  micListening: "Listening… tap the microphone to stop.",
  micUnsupported: "Voice input is not supported in this browser. Please type your message instead.",
  micPermissionDenied: "Microphone access was denied. Please allow permission in your browser settings.",
  micError: "We could not capture voice input clearly. Please try again or type your message.",
  typing: "Typing reply",
  openAria: "Open wholesale chat assistant",
  closeAria: "Close wholesale chat assistant",
  resetAria: "Start a new conversation",
  reset: "New",
  dialogAria: "Mohan Krishna Garments Wholesale Assistant",
} as const;

export const CHAT_QUICK_REPLIES: readonly string[] = [
  "View wholesale collections",
  "Showroom address & directions",
  "Store timings",
  "Wholesale policy & MOQ",
  "Proprietor & phone numbers",
];

const showroomAddress = getFormattedAddress();

export const CHAT_INTENTS: readonly ChatIntent[] = [
  {
    id: "owners",
    phrases: ["who is the owner", "who owns", "owner name", "proprietor name", "contact person", "owner details"],
    tokens: ["owner", "owners", "proprietor", "proprietors", "gupta", "kishore", "kln", "founder", "management"],
    answer:
      "Mohan Krishna Garments & Cloth (Sri Lakshmi Ganapathi Enterprises) is managed by:\n\n• **K.L.N. Gupta** (Proprietor): +91 94401 75226 / +91 83282 32946\n• **K. Krishna Kishore** (Wholesale Sales): +91 94903 35556\n\nPlease feel free to call during business hours (Mon – Sat, 10:00 AM – 8:00 PM IST).",
    actions: [
      { label: "Call K. Krishna Kishore", href: "tel:+919490335556" },
      { label: "Call K.L.N. Gupta", href: "tel:+919440175226" },
    ],
  },
  {
    id: "phone",
    phrases: ["phone number", "mobile number", "contact number", "whatsapp number", "how to call", "how to contact"],
    tokens: ["phone", "mobile", "number", "numbers", "call", "contact", "telephone", "cell", "whatsapp"],
    answer:
      "You may reach our wholesale desk on the following verified numbers:\n\n• **K. Krishna Kishore**: +91 94903 35556\n• **K.L.N. Gupta**: +91 94401 75226 / +91 83282 32946\n\nHours: Monday to Saturday, 10:00 AM – 8:00 PM IST.",
    actions: [
      { label: "Call +91 94903 35556", href: "tel:+919490335556" },
      { label: "WhatsApp Enquiry", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) },
    ],
  },
  {
    id: "email",
    phrases: ["email address", "mail id", "email id", "gmail address"],
    tokens: ["email", "mail", "gmail"],
    answer: `For trade correspondence, please write to us at **${BUSINESS.email}**. For faster catalogue responses, WhatsApp is recommended.`,
    actions: [{ label: "Send Email", href: `mailto:${BUSINESS.email}` }],
  },
  {
    id: "location",
    phrases: [
      "where is your shop",
      "where are you located",
      "showroom address",
      "store address",
      "shop address",
      "how to reach",
      "google maps",
      "one town",
      "convent street",
      "naaganna trade",
      "store location",
      "get directions",
    ],
    tokens: ["location", "address", "where", "directions", "direction", "map", "maps", "mall", "floor", "convent", "vijayawada", "pin", "pincode", "landmark", "route"],
    answer: `**Showroom Address**\n${BUSINESS.brandName}\n${showroomAddress}\n\nNearby landmarks:\n• Vijayawada Railway Station (BZA): ${BUSINESS.landmarks.railwayKm}\n• PNBS Bus Stand: ${BUSINESS.landmarks.busStandKm}`,
    actions: [
      { label: "Open Google Maps", href: BUSINESS.mapsUrl },
      { label: "Ask Directions on WhatsApp", href: buildWhatsAppUrl(buildDirectionsEnquiryMessage()) },
    ],
  },
  {
    id: "products",
    phrases: ["what do you sell", "what products", "view collections", "wholesale collections", "3 piece", "three piece", "coord set", "co-ord", "fancy wear", "ladies wear", "catalogue photos"],
    tokens: ["product", "products", "collection", "collections", "catalogue", "catalog", "items", "variety", "varieties", "fabric", "fabrics", "lehanga", "lehangas", "lehenga", "lehengas", "nightwear", "nighty", "legging", "leggings", "fancy", "coord", "garments"],
    answer:
      "Our wholesale ladies wear collections include:\n\n• **3-Piece Sets** (Top, Bottom & Dupatta)\n• **Lehangas** (Bridal & Festive)\n• **Nightwear** (Pure Combed Cotton)\n• **Leggings** (50+ Shades, 4-Way Stretch)\n• **Fancy Wear** (Fusion Edit)\n• **Co-ord Sets** (Full Size-Set Bundles)\n\nFresh wholesale catalogues arrive every 10 days. You may shortlist categories on our Collections page to build one WhatsApp quote.",
    actions: [
      { label: "Explore Collections", href: "/collections" },
      { label: "Request Catalogue on WhatsApp", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) },
    ],
  },
  {
    id: "other_items",
    phrases: ["do you sell sarees", "do you have kurtis", "do you sell kurtis", "unstitched dress"],
    tokens: ["saree", "sarees", "kurti", "kurtis", "kurta", "dupatta", "chunni", "unstitched", "blouse"],
    answer:
      "Our core listed wholesale collections are **3-Piece Sets**, **Lehangas**, **Nightwear**, **Leggings**, **Fancy Wear**, and **Co-ord Sets**.\n\nPlease confirm directly with our showroom team on WhatsApp or by phone regarding current availability of other ladies wear items.",
    actions: [
      { label: "Check on WhatsApp", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) },
      { label: "Call +91 94903 35556", href: "tel:+919490335556" },
    ],
  },
  {
    id: "wholesale",
    phrases: ["single piece", "minimum order", "wholesale only", "wholesale policy", "retail or wholesale", "personal use"],
    tokens: ["wholesale", "bulk", "moq", "minimum", "single", "retail", "retailer", "retailers", "reseller", "resellers", "boutique", "boutiques", "dealer", "bundle", "bundles", "order"],
    answer:
      "Mohan Krishna Garments operates strictly as a **wholesale-only** house serving retail stores, boutiques, and resellers.\n\n• **Single pieces** for personal use are not sold.\n• **Order pack / MOQ** varies by category (for example, 4–6 pcs per set for 3-Piece Sets, or catalogue/colour-pack bundles).\n\nPlease contact our desk on WhatsApp for exact current bundle details.",
    actions: [
      { label: "Build Quote List", href: "/collections" },
      { label: "WhatsApp Wholesale Desk", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) },
    ],
  },
  {
    id: "price",
    phrases: ["price list", "how much", "wholesale rate", "wholesale price", "rate card"],
    tokens: ["price", "prices", "pricing", "rate", "rates", "cost", "budget", "discount", "quote", "quotation"],
    answer:
      "Wholesale pricing depends on the current catalogue, fabric, and bundle selection, so we do not publish static prices online.\n\nPlease use our **Collections** page to build a quick quote list or message us directly on WhatsApp for verified current trade rates.",
    actions: [
      { label: "Ask Current Rates on WhatsApp", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) },
      { label: "Open Quote Builder", href: "/collections" },
    ],
  },
  {
    id: "timing",
    phrases: ["store timings", "shop timings", "opening time", "closing time", "open today", "open on sunday", "sunday open"],
    tokens: ["timing", "timings", "hours", "hour", "open", "opening", "close", "closed", "closing", "sunday", "holiday", "time", "when"],
    answer: `**Showroom Hours (IST)**\n• ${BUSINESS.hours.daysEn}\n• ${BUSINESS.hours.sundayEn}\n\nWe look forward to welcoming you to our Vijayawada showroom.`,
  },
  {
    id: "dispatch",
    phrases: ["delivery time", "do you deliver", "shipping available", "transport facility", "parcel dispatch"],
    tokens: ["delivery", "shipping", "dispatch", "transport", "courier", "parcel"],
    answer:
      "Wholesale parcel dispatch and collection options are coordinated directly by our showroom team based on your order volume and destination. We do not promise fixed delivery dates automatically.\n\nPlease confirm dispatch details with our desk on WhatsApp or by phone.",
    actions: [{ label: "Confirm Dispatch on WhatsApp", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) }],
  },
  {
    id: "catalogue_cycle",
    phrases: ["new stock", "new arrival", "latest collection", "how often", "fresh stock", "stock update"],
    tokens: ["fresh", "latest", "new", "arrival", "arrivals", "update", "updated", "stock", "cycle"],
    answer:
      "Fresh wholesale catalogues arrive every 10 days across our collections. Message us on WhatsApp to request the latest photos available right now.",
    actions: [{ label: "Request Latest Photos", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) }],
  },
  {
    id: "greeting",
    phrases: ["good morning", "good afternoon", "good evening", "how are you", "hi there", "hello there"],
    tokens: ["hello", "hi", "hey", "namaste", "hlo"],
    answer: CHAT_GREETING,
  },
  {
    id: "thanks",
    phrases: ["thank you", "thanks a lot", "many thanks"],
    tokens: ["thank", "thanks", "thankyou", "thx"],
    answer: "You are very welcome! Please feel free to reach out anytime or visit our One Town, Vijayawada showroom.",
  },
  {
    id: "bye",
    phrases: ["good night", "see you", "talk later"],
    tokens: ["bye", "goodbye"],
    answer: "Thank you for visiting Mohan Krishna Garments. Have a wonderful day ahead!",
  },
];

export const CHAT_FALLBACK = {
  text: "I want to make sure I give you accurate information. Could you please clarify whether you are asking about our **collections**, **wholesale policy**, **showroom address & directions**, **store timings**, or **contact numbers**? You may also reach our team directly on WhatsApp or phone.",
  actions: [
    { label: "WhatsApp Enquiry", href: buildWhatsAppUrl(buildGeneralEnquiryMessage()) },
    { label: "Call +91 94903 35556", href: "tel:+919490335556" },
  ] as readonly ChatAction[],
};
