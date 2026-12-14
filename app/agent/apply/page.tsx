import type { Metadata } from "next";
import { AgentRegistrationClosed } from "@/components/agent-registration/AgentRegistrationClosed";
import { AgentRegistrationWizard } from "@/components/agent-registration/AgentRegistrationWizard";
import { AGENT_REGISTRATION_CLOSED } from "@/lib/agent-registration-status";

const title = AGENT_REGISTRATION_CLOSED
  ? "SDP Agent Registration Closed"
  : "Register as an SDP Agent";
const description = AGENT_REGISTRATION_CLOSED
  ? "SDP election agent registration has officially closed. Thank you to everyone who applied."
  : "Apply to serve as an SDP election agent. Enter your recruitment code to begin registration.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/agent/apply",
    siteName: "Social Democratic Party",
    type: "website",
    images: [
      {
        url: "/og-agent.jpg",
        width: 1200,
        height: 630,
        alt: "SDP Agent registration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-agent.jpg"],
  },
};

export default function AgentApplyPage() {
  if (AGENT_REGISTRATION_CLOSED) {
    return <AgentRegistrationClosed />;
  }
  return <AgentRegistrationWizard />;
}
