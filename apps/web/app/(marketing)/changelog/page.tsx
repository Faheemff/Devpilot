import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = { title: "Changelog" };

export default function ChangelogPage() {
  return (
    <ContentPage
      eyebrow="Changelog"
      title="Releases, when there are releases."
      intro="This page will list shipped versions and their actual changes. No public release has been recorded yet."
    >
      <div className="empty-state">
        No releases published yet. The first entry will be added when a version is tagged.
      </div>
    </ContentPage>
  );
}
