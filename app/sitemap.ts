import type { MetadataRoute } from "next";
import { getRecentProperties } from "@/lib/queries";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pampa-imoveis.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const properties = await getRecentProperties(1000);
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${siteUrl}/imoveis`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/vender`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/contato`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const propertyRoutes: MetadataRoute.Sitemap = properties.map((property) => ({
    url: `${siteUrl}/imoveis/${property.slug}`,
    lastModified: property.updated_at ? new Date(property.updated_at) : now,
    changeFrequency: "weekly",
    priority: property.is_featured ? 0.85 : 0.75,
  }));

  return [...staticRoutes, ...propertyRoutes];
}
