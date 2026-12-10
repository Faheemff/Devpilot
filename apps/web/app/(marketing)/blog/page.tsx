import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Technical notes from the DevPilot AI project will appear here as they are published.",
};

export default function BlogPage() {
  return (
    <ContentPage
      eyebrow="Engineering notes"
      title="Ideas from the work, not filler."
      intro="The blog route is ready for technical articles about code intelligence, architecture, and open-source development. Posts will appear here when written and reviewed."
    >
      <div className="empty-state">No articles have been published yet.</div>
    </ContentPage>
  );
}
