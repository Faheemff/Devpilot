import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = { title: "Architecture overview" };

export default function ArchitecturePage() {
  return (
    <ContentPage
      eyebrow="Architecture"
      title="Small boundaries first."
      intro="The foundation keeps the web application, API, and persistence concerns separate while leaving future repository intelligence as explicit, testable modules."
    >
      <div className="content-grid">
        <article className="content-card">
          <h2>Web application</h2>
          <p>
            Next.js App Router renders public pages and the authenticated workspace. Better Auth
            handles email/password sessions and optional GitHub sign-in through server routes.
          </p>
        </article>
        <article className="content-card">
          <h2>API application</h2>
          <p>
            NestJS owns the versioned REST surface and OpenAPI description. The initial API only
            exposes health status; product routes arrive with their data and authorization rules.
          </p>
        </article>
        <article className="content-card">
          <h2>Persistence</h2>
          <p>
            PostgreSQL stores identity and sessions through Prisma. pgvector is enabled locally for
            the later retrieval phase; no embeddings are generated in this foundation release.
          </p>
        </article>
        <article className="content-card">
          <h2>Background work</h2>
          <p>
            Repository scanning and AI ingestion will run in a separate worker with bounded
            resources. Redis and BullMQ are deferred until that pipeline exists.
          </p>
        </article>
      </div>
    </ContentPage>
  );
}
