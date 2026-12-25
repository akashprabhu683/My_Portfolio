import { MetadataRoute } from "next";
import { siteUrl } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const rootUrl = new URL("/", siteUrl).toString();

  return [
    {
      url: rootUrl,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: new URL("/about", siteUrl).toString(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: new URL("/projects", siteUrl).toString(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: new URL("/achievements", siteUrl).toString(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
