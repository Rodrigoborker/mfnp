import { DESTINO_PAGES } from "@/lib/destinos";
import { FLATS, flatFacts } from "@/lib/flats";
import { SELECOES } from "@/lib/selecoes";
import { PORTAL_URL, SITE_URL } from "@/lib/site";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

// Servido como reserve.meuflatnapraia.com.br/llms.txt (rewrite em next.config.ts).
export function GET() {
  const destinos = DESTINO_PAGES.map(
    (d) => `- [${d.title}](${PORTAL_URL}/destinos/${d.slug}): ${d.resposta}`,
  ).join("\n");
  const flats = FLATS.map(
    (f) => `- [${f.title}](${PORTAL_URL}/flats/${f.slug}): ${f.destination}; ${flatFacts(f).join(", ")}.`,
  ).join("\n");

  const selecoes = SELECOES.map((s) => `- [${s.h1}](${PORTAL_URL}/selecoes/${s.slug}): ${s.resposta}`).join("\n");

  const body = `# Meu Flat na Praia: reservas

> Aluguel por temporada de flats em Porto de Galinhas, Tamandaré e Praia dos Carneiros (Pernambuco, Brasil), com reserva direta pelo WhatsApp.

## Como reservar
Escolher flat e datas, conferir disponibilidade e total, e confirmar pelo WhatsApp +${WHATSAPP_NUMBER}.
Check-in a partir das 14h, check-out até as 11h.
Nenhum flat aceita animais de estimação.

## Destinos
${destinos}

## Seleções
${selecoes}

## Flats
${flats}

## Para proprietários
${SITE_URL}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
