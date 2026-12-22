import { statSync } from "node:fs";
import { join } from "node:path";
import type { MetadataRoute } from "next";
import routesJson from "@/content/routes.json";
import { routes } from "@/data/routes";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

type ChangeFrequency = "weekly" | "monthly" | "yearly";

/** Each page with the files its text comes from, so its date only moves when one of them is edited. */
const staticPages: { path: string; priority: number; changeFrequency: ChangeFrequency; files: string[] }[] = [
  {
    path: "/",
    priority: 1,
    changeFrequency: "weekly",
    files: ["app/page.tsx", "content/home.json", "content/services.json", "content/fleet.json", "content/routes.json", "content/reviews.json", "content/faqs.json"],
  },
  { path: "/book/", priority: 0.9, changeFrequency: "monthly", files: ["app/book/page.tsx"] },
  { path: "/services/", priority: 0.9, changeFrequency: "monthly", files: ["app/services/page.tsx", "content/services.json"] },
  { path: "/routes/", priority: 0.9, changeFrequency: "weekly", files: ["app/routes/page.tsx", "content/routes.json", "content/more-routes.json"] },
  { path: "/fare-estimator/", priority: 0.8, changeFrequency: "monthly", files: ["app/fare-estimator/page.tsx", "content/fares.json", "content/fleet.json"] },
  { path: "/fleet/", priority: 0.8, changeFrequency: "monthly", files: ["app/fleet/page.tsx", "content/fleet.json", "content/fares.json"] },
  { path: "/about/", priority: 0.6, changeFrequency: "yearly", files: ["app/about/page.tsx", "content/about.json"] },
  { path: "/faq/", priority: 0.6, changeFrequency: "monthly", files: ["app/faq/page.tsx", "content/faqs.json"] },
  { path: "/contact/", priority: 0.7, changeFrequency: "yearly", files: ["app/contact/page.tsx", "content/contact.json", "content/site.json"] },
  { path: "/privacy-policy/", priority: 0.2, changeFrequency: "yearly", files: ["app/privacy-policy/page.tsx"] },
  { path: "/terms/", priority: 0.2, changeFrequency: "yearly", files: ["app/terms/page.tsx"] },
];

const routePage = ["app/routes/[slug]/page.tsx", "content/fares.json"];
/** Routes with hand-written text in routes.json */
const detailedFiles = [...routePage, "content/routes.json"];
/** Routes written from one line in more-routes.json */
const generatedFiles = [...routePage, "content/more-routes.json", "content/cities.json", "data/moreRoutes.ts"];
const detailed = new Set(routesJson.routes.map((r) => r.slug));

/** Newest edit time of the given files (a missing file is skipped; no files found means no date). */
function lastEdit(files: string[]): Date | undefined {
  const times = files.flatMap((f) => {
    try {
      return [statSync(join(process.cwd(), f)).mtimeMs];
    } catch {
      return [];
    }
  });
  return times.length ? new Date(Math.max(...times)) : undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const detailedDate = lastEdit(detailedFiles);
  const generatedDate = lastEdit(generatedFiles);
  return [
    ...staticPages.map((p) => ({
      url: absoluteUrl(p.path),
      lastModified: lastEdit(p.files),
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...routes.map((r) => ({
      url: absoluteUrl(`/routes/${r.slug}/`),
      lastModified: detailed.has(r.slug) ? detailedDate : generatedDate,
      changeFrequency: "monthly" as const,
      priority: r.priority === "required" ? 0.8 : 0.6,
    })),
  ];
}
