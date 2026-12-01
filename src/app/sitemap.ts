import type { MetadataRoute } from "next";
import { getAllClubs } from "@/lib/clubs";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const clubs = getAllClubs();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE.baseUrl}/`, lastModified: new Date("2026-03-18") },
    { url: `${SITE.baseUrl}/clb`, lastModified: new Date("2026-03-18") },
    { url: `${SITE.baseUrl}/goi-y`, lastModified: new Date("2026-03-18") },
    { url: `${SITE.baseUrl}/cach-dang-ky`, lastModified: new Date("2026-03-18") },
  ];

  const clubRoutes: MetadataRoute.Sitemap = clubs.map((club) => ({
    url: `${SITE.baseUrl}/clb/${club.slug}`,
    lastModified: new Date(club.updatedAt),
  }));

  return [...staticRoutes, ...clubRoutes];
}
