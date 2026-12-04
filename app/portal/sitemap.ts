import type { MetadataRoute } from "next";
import { DESTINO_PAGES } from "@/lib/destinos";
import { FLATS } from "@/lib/flats";
import { SELECOES } from "@/lib/selecoes";
import { PORTAL_URL } from "@/lib/site";

// Servido como reserve.meuflatnapraia.com.br/sitemap.xml (rewrite em next.config.ts).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: PORTAL_URL, lastModified: "2026-12-03" },
    { url: `${PORTAL_URL}/flats`, lastModified: "2026-12-03" },
    ...DESTINO_PAGES.map((d) => ({ url: `${PORTAL_URL}/destinos/${d.slug}`, lastModified: "2026-12-03" })),
    ...SELECOES.map((s) => ({ url: `${PORTAL_URL}/selecoes/${s.slug}`, lastModified: "2026-12-04" })),
    ...FLATS.map((f) => ({ url: `${PORTAL_URL}/flats/${f.slug}`, lastModified: "2026-12-03" })),
  ];
}
