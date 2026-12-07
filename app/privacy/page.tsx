import type { Metadata } from "next";
import LegalDocument from "@/components/legal/LegalDocument";

const DESCRIPTION =
  "Privacy policy for Hermes Swarm, Diogo Lean Veiga's personal assistant, and its use of Google APIs.";

export const metadata: Metadata = {
  title: "Privacy | Hermes Swarm",
  description: DESCRIPTION,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy | Hermes Swarm",
    description: DESCRIPTION,
    url: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <LegalDocument
      kicker="// Hermes Swarm · personal assistant"
      title="Privacy"
      lede="Hermes Swarm is a personal assistant for one person, Diogo Lean Veiga. It is not a service offered to the public."
      sections={[
        {
          heading: "Who it is for",
          paragraphs: [
            "Only Diogo uses this app. Google sign-in exists so the assistant can act in his own Gmail, Google Calendar, and Google Drive. It does not act for anyone else.",
          ],
        },
        {
          heading: "What it uses",
          paragraphs: [
            "The app requests Gmail, Calendar, and Drive access only to read and prepare actions he asks for, such as a draft, an event, or a file on his account. It does not use those APIs for advertising.",
          ],
        },
        {
          heading: "Where data stays",
          paragraphs: [
            "Messages, tokens, and files the assistant handles stay on his own server. They are not sold, rented, or shared with a data broker. A model provider sees only the text required to answer a request he made.",
          ],
        },
        {
          heading: "Google API Limited Use",
          paragraphs: [
            "Use of information received from Google APIs complies with the Google API Services User Data Policy, including the Limited Use requirements. Google user data is used only to provide the assistant features he asked for, and is not transferred except as needed to provide those features, to comply with the law, or as part of a security review. It is not used to serve ads, and humans do not read it unless he asks for help debugging a problem, it is required for security, or the law requires it.",
          ],
        },
        {
          heading: "Revoking access",
          paragraphs: [
            "He can disconnect Google at any time at https://myaccount.google.com/permissions. Removing Hermes Swarm there stops further access. Copies already stored on his server can be deleted on that server.",
          ],
        },
        {
          heading: "Contact",
          paragraphs: ["Questions about this policy: diogolean@gmail.com."],
        },
      ]}
    />
  );
}
