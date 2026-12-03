import { PORTAL_URL } from "@/lib/site";

// Servido como reserve.meuflatnapraia.com.br/robots.txt (rewrite em next.config.ts).
export function GET() {
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${PORTAL_URL}/sitemap.xml\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
