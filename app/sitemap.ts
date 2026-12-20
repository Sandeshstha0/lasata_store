
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://lasata.com.np",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://lasata.com.np/about",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://lasata.com.np/contact",
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
