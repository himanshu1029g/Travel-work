import type { MetadataRoute } from "next";
import { routes } from "@/data/routes";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

const staticPages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/book/", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/", priority: 0.9, changeFrequency: "monthly" },
  { path: "/routes/", priority: 0.9, changeFrequency: "monthly" },
  { path: "/fare-estimator/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/fleet/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about/", priority: 0.6, changeFrequency: "yearly" },
  { path: "/faq/", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact/", priority: 0.7, changeFrequency: "yearly" },
  { path: "/privacy-policy/", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms/", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...staticPages.map((p) => ({ url: absoluteUrl(p.path), lastModified, changeFrequency: p.changeFrequency, priority: p.priority })),
    ...routes.map((r) => ({
      url: absoluteUrl(`/routes/${r.slug}/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: r.priority === "required" ? 0.8 : 0.6,
    })),
  ];
}
