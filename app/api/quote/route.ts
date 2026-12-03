import { quoteStay } from "@/lib/ayrton";

// Total de um flat nas datas pedidas, para o botão "Reservar pelo WhatsApp".
// Usa a mesma cotação em cache da busca (/flats), então quem veio da lista
// não gasta outra chamada à Ayrton.
// 200 {available:true,total,nights} | 200 {available:false} | 204 sem dados.
export async function GET(request: Request) {
  const sp = new URL(request.url).searchParams;
  const flat = Number(sp.get("flat"));
  if (!Number.isInteger(flat) || flat <= 0) return new Response(null, { status: 400 });

  const quotes = await quoteStay(
    sp.get("checkin") ?? undefined,
    sp.get("checkout") ?? undefined,
    sp.get("adults") ?? undefined,
  );
  if (!quotes) return new Response(null, { status: 204 });

  const q = quotes[flat];
  return Response.json(q ? { available: true, ...q } : { available: false }, {
    headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=300" },
  });
}
