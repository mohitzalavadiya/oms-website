import type { MetadataRoute } from "next";
import { getMarketingPublicationFlags } from "@/lib/publication";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const flags = getMarketingPublicationFlags();
  const entries: MetadataRoute.Sitemap = [
    {
      url: "https://sellooms.com/",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://sellooms.com/pricing",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://sellooms.com/contact",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: "https://sellooms.com/privacy-policy",
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: "https://sellooms.com/terms",
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  if (flags.publishProduct) {
    entries.push({
      url: "https://sellooms.com/product",
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  if (flags.publishAmazonIntegration) {
    entries.push({
      url: "https://sellooms.com/amazon-integration",
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  if (flags.publishAbout) {
    entries.push({
      url: "https://sellooms.com/about",
      changeFrequency: "monthly",
      priority: 0.5,
    });
  }

  return entries;
}
