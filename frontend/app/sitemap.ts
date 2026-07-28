import type { MetadataRoute } from "next";
import { servicePages } from "./service-data";
import { siteConfig } from "./site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/hi`,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          en: siteConfig.url,
          hi: `${siteConfig.url}/hi`,
        },
      },
    },
    ...servicePages.map((service) => ({
      url: `${siteConfig.url}/services/${service.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.85,
      alternates: {
        languages: {
          en: `${siteConfig.url}/services/${service.slug}`,
          hi: `${siteConfig.url}/hi/services/${service.slug}`,
        },
      },
    })),
    ...servicePages.map((service) => ({
      url: `${siteConfig.url}/hi/services/${service.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
      alternates: {
        languages: {
          en: `${siteConfig.url}/services/${service.slug}`,
          hi: `${siteConfig.url}/hi/services/${service.slug}`,
        },
      },
    })),
  ];
}
