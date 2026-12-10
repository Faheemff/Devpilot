import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = { title: "Local development" };

export default function LocalDevelopmentPage() {
  return (
    <ContentPage
      eyebrow="Developer guide"
      title="Run the foundation locally."
      intro="Use Node.js 22.12 or newer and the pinned pnpm version from the root package manifest. Email verification and password reset need SMTP credentials; GitHub sign-in is optional."
    >
      <div className="content-grid">
        <article className="content-card">
          <h2>1. Configure the environment</h2>
          <p>
            Copy <code>.env.example</code> to <code>.env</code>, then replace{" "}
            <code>AUTH_SECRET</code> with a fresh random value. Do not use development values in
            production.
          </p>
        </article>
        <article className="content-card">
          <h2>2. Start PostgreSQL</h2>
          <p>
            Run <code>docker compose up -d postgres</code>. The local database includes pgvector for
            later semantic search work.
          </p>
        </article>
        <article className="content-card">
          <h2>3. Install packages and prepare the schema</h2>
          <p>
            Run <code>pnpm install</code>, <code>pnpm db:generate</code>, then{" "}
            <code>pnpm db:migrate --name init</code>.
          </p>
        </article>
        <article className="content-card">
          <h2>4. Start the applications</h2>
          <p>
            Run <code>pnpm dev</code>. The web app uses port 3000; the NestJS API uses port 4000.
          </p>
        </article>
      </div>
    </ContentPage>
  );
}
