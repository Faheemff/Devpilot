import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Development and architecture documentation for the DevPilot AI open-source project.",
};

export default function DocsPage() {
  return (
    <ContentPage
      eyebrow="Documentation"
      title="Build with the project, not around it."
      intro="The documentation tracks the implementation honestly. Setup and architecture guides describe the current foundation; later product guides will be added with their features."
    >
      <div className="content-grid">
        <article className="content-card">
          <span className="status-label">Available in the repository</span>
          <h2>Local development</h2>
          <p>
            Install the pinned package manager, configure local environment values, start
            PostgreSQL, and run the web and API applications.
          </p>
          <p style={{ marginTop: 13 }}>
            <Link href="/docs/local-development">Read the local setup guide →</Link>
          </p>
        </article>
        <article className="content-card">
          <span className="status-label">Architecture</span>
          <h2>System design</h2>
          <p>
            Review the monorepo boundaries, authentication flow, current data model, and planned
            repository analysis pipeline.
          </p>
          <p style={{ marginTop: 13 }}>
            <Link href="/docs/architecture">Read the architecture overview →</Link>
          </p>
        </article>
        <article className="content-card">
          <span className="status-label">Security</span>
          <h2>Security model</h2>
          <p>
            Understand the current authentication protections, environment requirements, and how to
            report a security issue.
          </p>
          <p style={{ marginTop: 13 }}>
            <Link href="/security">Read the security page →</Link>
          </p>
        </article>
        <article className="content-card">
          <span className="status-label">Coming with later phases</span>
          <h2>API reference</h2>
          <p>
            The NestJS API currently exposes a health endpoint and an OpenAPI document. Repository
            and analysis routes will be documented when implemented.
          </p>
          <p style={{ marginTop: 13 }}>
            When running locally, the API documentation is available at{" "}
            <code>http://localhost:4000/api/docs</code>.
          </p>
        </article>
      </div>
    </ContentPage>
  );
}
