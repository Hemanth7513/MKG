import type { Metadata } from "next";
import AssistantHelpClient from "@/components/assistant/AssistantHelpClient";
import { SITE_URL } from "@/lib/business";

export const metadata: Metadata = {
  title: "Wholesale Assistant & FAQ",
  description:
    "Get instant wholesale answers in English, Telugu, or Hindi on collections, policies, showroom hours, and Vijayawada directions.",
  alternates: {
    canonical: `${SITE_URL}/ai-assistant`,
  },
};

export default function AiAssistantPage() {
  return <AssistantHelpClient />;
}
