import type { MetadataRoute } from "next";

const routes = [
  "/",
  "/features",
  "/docs",
  "/docs/local-development",
  "/docs/architecture",
  "/pricing",
  "/about",
  "/changelog",
  "/blog",
  "/security",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.APPLICATION_URL ?? "http://localhost:3000";
  return routes.map((route) => ({
    url: new URL(route, baseUrl).toString(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
  }));
}
