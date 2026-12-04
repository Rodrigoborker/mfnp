import type { NextConfig } from "next";
import { PORTAL_LIVE, PORTAL_URL } from "./lib/site";

const cache = [
  {
    key: "Cache-Control",
    value: "public, max-age=604800, stale-while-revalidate=2592000",
  },
];

// Portal de reservas (app/portal) servido em reserve.meuflatnapraia.com.br.
// reserve.localhost serve para testar localmente (http://reserve.localhost:3000).
const PORTAL_HOSTS = "(?:reserve\\.meuflatnapraia\\.com\\.br|reserve\\.localhost)";
const portalHost = [{ type: "host" as const, value: PORTAL_HOSTS }];

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      // beforeFiles: o portal tem prioridade sobre as páginas do site principal
      // com o mesmo caminho ("/", "/flats"). Arquivos estáticos ficam de fora.
      beforeFiles: [
        { source: "/", has: portalHost, destination: "/portal" },
        {
          source: "/:path((?!_next/|photos/|brand/|videos/|api/|portal(?:/|$)|icon\\.png|favicon\\.ico|google3a0aabe98bccff75\\.html).+)",
          has: portalHost,
          destination: "/portal/:path",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000,
  },
  async headers() {
    return [
      { source: "/photos/:path*", headers: cache },
      { source: "/brand/:path*", headers: cache },
      { source: "/videos/:path*", headers: cache },
      {
        source: "/llms.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // URLs do WordPress antigo que o Google ainda tenta rastrear (404/403).
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/pt", destination: "/", permanent: true },
      { source: "/pt/:path*", destination: "/:path*", permanent: true },
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/", permanent: true },
      { source: "/es", destination: "/", permanent: true },
      { source: "/es/:path*", destination: "/", permanent: true },
      // A lista de condomínios foi retirada; as páginas de cada um continuam.
      { source: "/condominios", destination: "/gestao-de-imoveis", permanent: true },
      // O portal só existe no host dele; no site principal, /portal vai para /flats.
      { source: "/portal", missing: portalHost, destination: "/flats", permanent: false },
      { source: "/portal/:path*", missing: portalHost, destination: "/flats", permanent: false },
      // Com o portal no ar, as páginas de flats do site principal passam a ser dele.
      ...(PORTAL_LIVE
        ? [
            { source: "/flats", missing: portalHost, destination: `${PORTAL_URL}/flats`, permanent: true },
            { source: "/flats/:slug", missing: portalHost, destination: `${PORTAL_URL}/flats/:slug`, permanent: true },
          ]
        : []),
      {
        source: "/:path*",
        has: [{ type: "host", value: "meuflatnapraia.com.br" }],
        destination: "https://www.meuflatnapraia.com.br/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
