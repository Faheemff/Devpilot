import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { FeatureIcon } from "@/components/feature-icon";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore the capabilities planned for DevPilot AI's codebase intelligence workspace.",
};

const planned = [
  [
    "map",
    "Repository understanding",
    "Discover project structure, languages, frameworks, entry points, and configuration from permitted repository data.",
  ],
  [
    "search",
    "Codebase questions",
    "Retrieve relevant source context before generating explanations, then show file and line references where available.",
  ],
  [
    "layers",
    "Architecture exploration",
    "Visualize modules, API relationships, database structures, and dependency paths from analysis results.",
  ],
  [
    "shield",
    "Security and quality insights",
    "Combine established scanners with clearly labeled potential findings and remediation guidance.",
  ],
  [
    "book",
    "Documentation generation",
    "Draft project and module documentation from evidence, with a review step before export.",
  ],
  [
    "code",
    "Developer workflows",
    "Bring repository context to the dashboard first, with MCP, CLI, and editor integrations planned later.",
  ],
] as const;

export default function FeaturesPage() {
  return (
    <ContentPage
      eyebrow="Capabilities"
      title="A practical map of your software."
      intro="DevPilot AI is being built as a repository-aware engineering workspace. These capabilities describe the roadmap; they are not presented as shipped features in this foundation release."
    >
      <div className="content-grid">
        {planned.map(([icon, title, description]) => (
          <article className="content-card" key={title}>
            <span className="status-label">Planned capability</span>
            <FeatureIcon name={icon} />
            <h2 style={{ marginTop: 17 }}>{title}</h2>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </ContentPage>
  );
}
