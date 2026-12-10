import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const applicationUrl = process.env.APPLICATION_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(applicationUrl),
  title: {
    default: "DevPilot AI — Understand your codebase",
    template: "%s | DevPilot AI",
  },
  description:
    "An open-source engineering companion for understanding, analyzing, and improving software repositories.",
  applicationName: "DevPilot AI",
  openGraph: {
    type: "website",
    siteName: "DevPilot AI",
    title: "Understand your entire codebase with AI",
    description:
      "Explore software architecture, find the code behind a feature, and make your next change with confidence.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevPilot AI — Understand your codebase",
    description: "An open-source engineering companion for complex software repositories.",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
