import { BUSINESS } from "./business";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralEnquiryMessage(): string {
  return "Hello Mohan Krishna Garments! I have a wholesale query regarding your ladies wear collections.";
}

export function buildCategoryEnquiryMessage(categoryTitle: string, refNum: string): string {
  return `Hello Mohan Krishna Garments! I have a query about "${categoryTitle}" (Ref ${refNum}).`;
}

export function buildContactEnquiryMessage(payload: {
  shopName: string;
  city: string;
  phone?: string;
  categories: readonly string[];
  notes?: string;
}): string {
  const shop = payload.shopName.trim();
  const city = payload.city.trim();
  const phone = payload.phone?.trim();
  const notes = payload.notes?.trim();

  return [
    "Hello Mohan Krishna Garments! New Wholesale Enquiry:",
    `• Shop / Boutique: ${shop}`,
    `• City / Town: ${city}`,
    phone ? `• Contact Phone: ${phone}` : "",
    payload.categories.length > 0 ? `• Interested In: ${payload.categories.join(", ")}` : "",
    notes ? `• Notes: ${notes}` : "",
    "",
    "Please share the latest wholesale catalogue and pricing details.",
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildDirectionsEnquiryMessage(): string {
  return "Hello Mohan Krishna Garments! Please share the location pin for your Vijayawada showroom.";
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof window === "undefined") return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy textarea copy
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
