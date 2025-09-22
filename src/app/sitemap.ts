import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://example.com";
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/counter`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/adhkar`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/duas`, changeFrequency: "weekly", priority: 0.9 },
  ];
}


