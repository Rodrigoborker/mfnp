import type { MetadataRoute } from "next";
import { FLATS } from "@/lib/flats";
import { PORTAL_URL } from "@/lib/site";

// Servido como reserve.meuflatnapraia.com.br/sitemap.xml (rewrite em next.config.ts).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: PORTAL_URL, lastModified: "2026-12-03" },
    { url: `${PORTAL_URL}/flats`, lastModified: "2026-12-03" },
    ...FLATS.map((f) => ({ url: `${PORTAL_URL}/flats/${f.slug}`, lastModified: "2026-12-03" })),
  ];
}
