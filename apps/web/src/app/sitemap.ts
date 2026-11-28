import type { MetadataRoute } from "next";
import { listOffers } from "@/lib/data";
import { SITE_URL } from "@/lib/env";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const offers = await listOffers().catch(() => []);
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, priority: 1 },
    { url: `${SITE_URL}/plan`, lastModified: now, priority: 0.9 },
    { url: `${SITE_URL}/offers`, lastModified: now, priority: 0.8 },
    { url: `${SITE_URL}/flights`, lastModified: now, priority: 0.8 },
    { url: `${SITE_URL}/medical`, lastModified: now, priority: 0.8 },
    ...offers.map((o) => ({ url: `${SITE_URL}/offers/${o.slug}`, lastModified: now, priority: 0.7 })),
  ];
}
