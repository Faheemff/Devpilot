import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "DevPilot AI pricing information will be published when product limits and operating costs are established.",
};

export default function PricingPage() {
  return (
    <ContentPage
      eyebrow="Pricing"
      title="Clear pricing comes after real product limits."
      intro="Billing is not implemented. We will publish plan limits and prices only after repository processing costs, privacy requirements, and team workflows have been measured."
    >
      <div className="content-grid">
        {["Free", "Pro", "Team", "Enterprise"].map((plan) => (
          <article className="content-card" key={plan}>
            <span className="status-label">Planned plan</span>
            <h2>{plan}</h2>
            <p>
              Plan details and pricing have not been set. No subscription or payment functionality
              is available.
            </p>
          </article>
        ))}
      </div>
    </ContentPage>
  );
}
