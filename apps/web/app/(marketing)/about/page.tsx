import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "About",
  description: "The open-source mission behind DevPilot AI.",
};

export default function AboutPage() {
  return (
    <ContentPage
      eyebrow="About DevPilot AI"
      title="Make complex software easier to understand."
      intro="DevPilot AI is an open-source project for developers who need to understand unfamiliar or growing codebases. Its goal is to turn repository structure into knowledge people can inspect, search, and improve."
    >
      <div className="content-grid">
        <article className="content-card">
          <h2>Evidence over guesswork</h2>
          <p>
            Repository answers should point back to the files that support them. When evidence is
            missing, the product should be clear about that.
          </p>
        </article>
        <article className="content-card">
          <h2>Respect for source code</h2>
          <p>
            Repository access should be explicit, limited to what the feature needs, and handled as
            untrusted input. Code is not executed by default.
          </p>
        </article>
        <article className="content-card">
          <h2>Useful to different teams</h2>
          <p>
            The product should welcome new contributors and still give experienced engineers enough
            detail to verify architecture and findings.
          </p>
        </article>
        <article className="content-card">
          <h2>Open development</h2>
          <p>
            Decisions, limitations, and releases should be visible. The project will not invent
            adoption numbers, users, or customer stories.
          </p>
        </article>
      </div>
    </ContentPage>
  );
}
