import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = { title: "Security" };

export default function SecurityPage() {
  return (
    <ContentPage
      eyebrow="Security"
      title="Security begins with clear boundaries."
      intro="The current foundation uses a maintained authentication library, server-side session checks, HTTP-only cookies, and environment-based secrets. The product has not had an independent security audit."
    >
      <div className="content-grid">
        <article className="content-card">
          <h2>Authentication</h2>
          <p>
            Email/password sign-in uses Better Auth. Password verification and session creation are
            handled by the library; application pages validate sessions on the server.
          </p>
        </article>
        <article className="content-card">
          <h2>Repository processing</h2>
          <p>
            Repository code is treated as untrusted input. The future analyzer will not execute
            repository code by default.
          </p>
        </article>
        <article className="content-card">
          <h2>Secrets</h2>
          <p>
            Credentials belong in local environment files or a production secret manager. Never
            commit API keys, OAuth credentials, or generated secrets.
          </p>
        </article>
        <article className="content-card">
          <h2>Report a vulnerability</h2>
          <p>
            Use the private reporting instructions in the repository's SECURITY.md file. Please
            avoid disclosing an unpatched issue publicly.
          </p>
        </article>
      </div>
    </ContentPage>
  );
}
