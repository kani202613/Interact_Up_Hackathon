import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://www.interactup.in";
  const routes = [
    "",
    "/about",
    "/programs",
    "/opportunities",
    "/events",
    "/leadership",
    "/entrepreneurship",
    "/immersion",
    "/summit",
    "/impact",
    "/community",
    "/membership",
    "/volunteer",
    "/partners",
    "/contact",
    "/booth",
    "/passport",
    "/assistant",
    "/privacy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date("2026-11-30"),
    changeFrequency: route === "" || route === "/opportunities" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
