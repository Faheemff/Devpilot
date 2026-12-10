import Link from "next/link";
import { FeatureIcon } from "@/components/feature-icon";
import { ProductPreview } from "@/components/product-preview";

const featureCards = [
  {
    icon: "map" as const,
    title: "See the shape of a system",
    description:
      "Turn repository structure and relationships into a map people can navigate and discuss.",
  },
  {
    icon: "search" as const,
    title: "Find the code behind a feature",
    description:
      "Search across a project and follow the path from routes and components to the code they call.",
  },
  {
    icon: "code" as const,
    title: "Ask questions with evidence",
    description:
      "Get explanations grounded in retrieved files, with source references to help you verify them.",
  },
  {
    icon: "layers" as const,
    title: "Understand dependencies",
    description:
      "Inspect packages, versions, and the links between application modules from one workspace.",
  },
  {
    icon: "shield" as const,
    title: "Review potential risks",
    description:
      "Bring security and quality findings together, with clear labels for confirmed and suggested issues.",
  },
  {
    icon: "book" as const,
    title: "Make project knowledge reusable",
    description:
      "Create technical documentation from repository evidence and edit it before sharing or exporting.",
  },
];

export default function HomePage() {
  return (
    <main>
      <section className="container hero">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            Open-source developer intelligence
          </div>
          <h1>
            Understand your entire <span>codebase</span> with AI.
          </h1>
          <p className="hero-copy">
            Connect your repositories, explore software architecture, and make sense of unfamiliar
            projects with an engineering companion designed to show its work.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/sign-up">
              Create your account <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button-secondary" href="/features">
              Explore the product
            </Link>
          </div>
          <p className="hero-note">
            Built in the open. No invented metrics, customer logos, or claims.
          </p>
        </div>
        <ProductPreview />
      </section>

      <section className="container section section-border" id="features">
        <div className="section-heading">
          <div className="eyebrow">
            <span className="eyebrow-dot" />A clearer view of your software
          </div>
          <h2>From unfamiliar repository to confident next step.</h2>
          <p>
            DevPilot AI is being built to help teams understand how their software fits together,
            find relevant code, and keep useful project knowledge close to the source.
          </p>
        </div>
        <div className="feature-grid">
          {featureCards.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <FeatureIcon name={feature.icon} />
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
        <p className="roadmap-note">
          These are the product capabilities on the roadmap. Repository analysis and AI features are
          not available in this foundation release.
        </p>
      </section>

      <section className="container section section-border">
        <div className="section-heading">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            Designed for real engineering work
          </div>
          <h2>A workflow that keeps evidence in view.</h2>
        </div>
        <div className="steps-grid">
          <article className="step-card">
            <span className="step-number">01 / Connect</span>
            <h3>Choose the repository</h3>
            <p>
              Grant access only to the projects you want to understand, with permissions you can
              review.
            </p>
          </article>
          <article className="step-card">
            <span className="step-number">02 / Explore</span>
            <h3>Build a shared map</h3>
            <p>
              Trace technologies, structure, dependencies, and relationships from repository
              contents.
            </p>
          </article>
          <article className="step-card">
            <span className="step-number">03 / Improve</span>
            <h3>Turn context into action</h3>
            <p>
              Ask grounded questions, review potential findings, and shape documentation with your
              team.
            </p>
          </article>
        </div>
      </section>

      <section className="container section section-border">
        <div className="assistant-preview">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              Answers tied to source
            </div>
            <h3>Useful explanations need receipts.</h3>
            <p>
              The planned assistant will retrieve relevant files before answering and show where its
              explanation came from. If the repository does not contain enough evidence, it should
              say so.
            </p>
          </div>
          <section className="chat-card" aria-label="AI assistant empty-state preview">
            <div className="chat-label">Codebase assistant · preview</div>
            <div className="chat-question">Where is user registration handled?</div>
            <div className="chat-answer">
              <span className="chat-avatar" aria-hidden="true">
                D
              </span>
              <span>
                Connect and index a repository to ask questions. Answers will cite retrieved files
                and line numbers when available.
                <br />
                <span className="chat-citation">source citations appear here</span>
              </span>
            </div>
          </section>
        </div>
      </section>

      <section className="container section section-border">
        <div className="section-heading">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            Built for the tools you use
          </div>
          <h2>Open standards. Familiar foundations.</h2>
          <p>
            The platform is being developed around established web, database, and AI interfaces so
            teams can inspect the design and contribute without a black box.
          </p>
          <ul className="stack-list" aria-label="Planned technology foundations">
            {["TypeScript", "Next.js", "NestJS", "PostgreSQL", "Prisma", "OpenAI API", "MCP"].map(
              (item) => (
                <li className="stack-chip" key={item}>
                  {item}
                </li>
              ),
            )}
          </ul>
          <p className="roadmap-note">
            Planned stack; integrations are being added in roadmap phases.
          </p>
        </div>
      </section>

      <section className="container section section-border">
        <div className="community-band">
          <div>
            <h2>Built for engineers, with engineers.</h2>
            <p>
              DevPilot AI is an open-source project. The goal is to make repository understanding
              transparent, useful, and adaptable to the way teams actually build software.
            </p>
          </div>
          <Link className="button button-secondary" href="/about">
            Read the project mission
          </Link>
        </div>
      </section>

      <section className="container section section-border">
        <div className="section-heading">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            Questions, answered plainly
          </div>
          <h2>What to expect from DevPilot AI.</h2>
        </div>
        <div className="faq-list">
          <article className="faq-item">
            <h3>Can I analyze a repository today?</h3>
            <p>
              Not yet. This first phase establishes the product foundation; GitHub import and
              analysis are later roadmap work.
            </p>
          </article>
          <article className="faq-item">
            <h3>Does the assistant invent answers?</h3>
            <p>
              The planned assistant is designed to cite retrieved source files and communicate when
              repository evidence is insufficient.
            </p>
          </article>
          <article className="faq-item">
            <h3>Is DevPilot AI open source?</h3>
            <p>
              Yes. The repository is being prepared for contributions, with the project code and
              development guidance kept inspectable.
            </p>
          </article>
          <article className="faq-item">
            <h3>Is there billing or a paid plan?</h3>
            <p>
              No billing is implemented. Pricing information will be published when the product and
              operating costs are clearer.
            </p>
          </article>
        </div>
      </section>

      <section className="container section section-border">
        <div className="community-band">
          <div>
            <h2>Start with a clearer codebase.</h2>
            <p>
              Create an account to enter the foundation dashboard. Repository connections are coming
              in a later phase.
            </p>
          </div>
          <Link className="button button-primary" href="/sign-up">
            Create an account <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
