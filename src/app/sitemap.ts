import type { MetadataRoute } from "next";
import { getMarketingPublicationFlags } from "@/lib/publication";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const flags = getMarketingPublicationFlags();
  const entries: MetadataRoute.Sitemap = [
    {
      url: "https://www.sellooms.in/",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://www.sellooms.in/pricing",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sellooms.in/contact",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: "https://www.sellooms.in/privacy-policy",
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: "https://www.sellooms.in/terms",
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  if (flags.publishProduct) {
    entries.push({
      url: "https://www.sellooms.in/product",
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  if (flags.publishAmazonIntegration) {
    entries.push({
      url: "https://www.sellooms.in/amazon-integration",
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  if (flags.publishAbout) {
    entries.push({
      url: "https://www.sellooms.in/about",
      changeFrequency: "monthly",
      priority: 0.5,
    });
  }

  return entries;
}
