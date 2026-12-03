// Cliente da Open API da Ayrton (só servidor: usa a chave secreta).
// Docs: https://help.ayrton.net.br/pt-BR/articles/15532832-ayrton-hostay-documentacao-da-api
// Limite da conta: 3 chamadas por minuto. Por isso toda resposta fica em cache
// e, se a Ayrton recusar (429) ou falhar, o site segue sem preços.
import { unstable_cache } from "next/cache";
import type { QuoteMap } from "./booking";

const BASE = "https://api.ayrton.net.br/open-api";

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const DAY = 86_400_000;

// Valida as datas antes de gastar uma chamada: check-in a partir de hoje,
// check-out depois do check-in, no máximo 90 noites (limite da Ayrton).
export function validStay(checkin?: string, checkout?: string) {
  if (!checkin || !checkout || !ISO.test(checkin) || !ISO.test(checkout)) return null;
  const ci = Date.parse(`${checkin}T00:00:00Z`);
  const co = Date.parse(`${checkout}T00:00:00Z`);
  const today = Date.parse(new Date().toISOString().slice(0, 10) + "T00:00:00Z");
  const nights = Math.round((co - ci) / DAY);
  if (Number.isNaN(ci) || Number.isNaN(co) || ci < today || nights < 1 || nights > 90) return null;
  return nights;
}

async function search(checkin: string, checkout: string, adults: string): Promise<QuoteMap> {
  const key = process.env.AYRTON_API_KEY;
  const hotel = process.env.AYRTON_HOTEL_ID;
  if (!key || !hotel) throw new Error("AYRTON_API_KEY/AYRTON_HOTEL_ID ausentes");

  const res = await fetch(`${BASE}/quotes/search`, {
    method: "POST",
    headers: { authorization: key, "x-hotel": hotel, "content-type": "application/json" },
    body: JSON.stringify({ checkin, checkout, adults, location: [] }),
    cache: "no-store", // o cache é o unstable_cache abaixo
    signal: AbortSignal.timeout(8000),
  });
  // Erro lança: unstable_cache não guarda falhas, a próxima visita tenta de novo.
  if (!res.ok) throw new Error(`Ayrton /quotes/search ${res.status}`);

  const nights = validStay(checkin, checkout) ?? 0;
  const data = (await res.json()) as Record<string, { total?: number }>;
  const out: QuoteMap = {};
  for (const [id, r] of Object.entries(data ?? {})) {
    // "total" já soma diárias + limpeza/taxas (confere com o widget).
    if (typeof r?.total === "number" && r.total > 0) out[Number(id)] = { total: r.total, nights };
  }
  return out;
}

const cachedSearch = unstable_cache(search, ["ayrton-quotes-search"], { revalidate: 600 });

// Flats disponíveis nas datas, com o total. null = sem dados (datas inválidas,
// chave ausente, limite estourado ou falha): quem chama mostra o site sem preços.
export async function quoteStay(
  checkin?: string,
  checkout?: string,
  adults?: string,
): Promise<QuoteMap | null> {
  if (!validStay(checkin, checkout)) return null;
  const a = String(Math.min(Math.max(Number(adults) || 2, 1), 16));
  try {
    return await cachedSearch(checkin!, checkout!, a);
  } catch (err) {
    console.warn("[ayrton] cotação indisponível:", (err as Error).message);
    return null;
  }
}
