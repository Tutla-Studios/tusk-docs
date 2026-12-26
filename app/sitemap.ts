import type { MetadataRoute } from "next";
import { IDEAS } from "./ideas/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://tusk.tutla.net";
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/ideas`, changeFrequency: "weekly", priority: 0.9 },
    ...IDEAS.map((i) => ({ url: `${base}/ideas/${i.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
