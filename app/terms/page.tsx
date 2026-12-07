import type { Metadata } from "next";
import LegalDocument from "@/components/legal/LegalDocument";

const DESCRIPTION = "Terms for Hermes Swarm, the personal assistant of Diogo Lean Veiga.";

export const metadata: Metadata = {
  title: "Terms | Hermes Swarm",
  description: DESCRIPTION,
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms | Hermes Swarm",
    description: DESCRIPTION,
    url: "/terms",
  },
};

export default function TermsPage() {
  return (
    <LegalDocument
      kicker="// Hermes Swarm · personal assistant"
      title="Terms"
      lede="These terms cover Hermes Swarm, a personal assistant operated by Diogo Lean Veiga for his own use."
      sections={[
        {
          heading: "A personal app",
          paragraphs: [
            "Hermes Swarm is not offered as a product to other people. If you are not Diogo, you have no account, no license to use the assistant, and no right to its data.",
          ],
        },
        {
          heading: "Google accounts",
          paragraphs: [
            "Connecting Gmail, Calendar, or Drive grants the assistant only the access Diogo approves on Google's screen. That access is used to act for him. He can revoke it at https://myaccount.google.com/permissions.",
          ],
        },
        {
          heading: "Actions",
          paragraphs: [
            "Sending, deleting, or publishing still requires his confirmation. The assistant can be wrong. He is responsible for what he approves and sends from his own accounts.",
          ],
        },
        {
          heading: "No warranty",
          paragraphs: [
            "The assistant is provided as a personal tool, without a service-level promise. It may be offline, changed, or shut down at any time.",
          ],
        },
        {
          heading: "Contact",
          paragraphs: ["diogolean@gmail.com."],
        },
      ]}
    />
  );
}
