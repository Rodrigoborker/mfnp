"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ExternalLink, MessageCircle } from "lucide-react";
import { brl, engineFlatUrl, engineIframeUrl, type Quote, type Stay } from "@/lib/booking";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

const noop = () => () => {};

const brDate = (iso?: string) =>
  iso && /^\d{4}-\d{2}-\d{2}$/.test(iso) ? iso.split("-").reverse().join("/") : null;

// O botão "Reservar" da Ayrton abre whatsapp:// (só funciona com o app
// instalado; no computador vira aba em branco). Este botão faz o mesmo pedido
// por um link que sempre abre: WhatsApp Web no computador, app no celular.
function bookingMessage(title: string, stay: Stay | null, quote: Quote | null) {
  const ci = brDate(stay?.checkin);
  const co = brDate(stay?.checkout);
  const lines = [`Olá! Quero reservar o flat "${title}".`];
  if (ci && co) lines.push(`Check-in: ${ci} → Check-out: ${co}`);
  else lines.push("Ainda vou definir as datas.");
  if (stay?.adults) lines.push(`Hóspedes: ${stay.adults}`);
  if (quote)
    lines.push(
      `Total: ${brl(quote.total)} (${quote.nights} ${quote.nights === 1 ? "noite" : "noites"}, taxas incluídas)`,
    );
  // stay só existe depois da hidratação, então window já está disponível.
  if (stay) lines.push(window.location.origin + window.location.pathname);
  return lines.join("\n");
}

function openWhatsApp(e: React.MouseEvent<HTMLAnchorElement>, text: string) {
  const mobile = window.matchMedia("(pointer: coarse)").matches || /Android|iPhone|iPad/i.test(navigator.userAgent);
  if (mobile) return; // segue o href (wa.me abre o app)
  e.preventDefault();
  const url = `https://web.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener");
}

// Widget oficial do motor da Ayrton (/pt-br/iframe/{id}): datas, hóspedes,
// preço final e botão de reserva. As datas da busca (?checkin=&checkout=&adults=)
// vão junto para o hóspede não digitar de novo.
export default function AyrtonWidget({ flatId, title }: { flatId: number; title: string }) {
  // A página é estática; a busca só existe no navegador. No servidor fica null
  // e o iframe entra depois da hidratação.
  const search = useSyncExternalStore(
    noop,
    () => window.location.search,
    () => null,
  );
  const stay: Stay | null =
    search === null
      ? null
      : (() => {
          const p = new URLSearchParams(search);
          return {
            checkin: p.get("checkin") ?? undefined,
            checkout: p.get("checkout") ?? undefined,
            adults: p.get("adults") ?? undefined,
          };
        })();

  // Total das datas (API da Ayrton via /api/quote, em cache) para ir na mensagem.
  const quoteKey =
    stay?.checkin && stay?.checkout
      ? `flat=${flatId}&checkin=${stay.checkin}&checkout=${stay.checkout}&adults=${stay.adults ?? 2}`
      : null;
  const [fetched, setFetched] = useState<{ key: string; quote: Quote | null } | null>(null);
  useEffect(() => {
    if (!quoteKey) return;
    let alive = true;
    fetch(`/api/quote?${quoteKey}`)
      .then((r) => (r.status === 200 ? r.json() : null))
      .then((d) => {
        if (alive) setFetched({ key: quoteKey, quote: d?.available ? { total: d.total, nights: d.nights } : null });
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [quoteKey]);
  const quote = fetched && fetched.key === quoteKey ? fetched.quote : null;

  const message = bookingMessage(title, stay, quote);

  return (
    <div className="overflow-hidden rounded-[10px] border border-border bg-white shadow-[0_4px_14px_rgba(0,0,0,0.08)]">
      <div className="h-[640px]">
        {stay ? (
          <iframe
            src={engineIframeUrl(flatId, stay)}
            title={`Disponibilidade e reserva: ${title}`}
            className="h-full w-full border-0"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[15px] text-ink-soft">
            Carregando calendário…
          </div>
        )}
      </div>
      <div className="border-t border-border px-4 py-4">
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener"
          onClick={(e) => openWhatsApp(e, message)}
          className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-[16px] font-semibold text-white shadow-sm hover:brightness-95"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          Reservar pelo WhatsApp
        </a>
        <p className="mt-2 text-center text-[13px] text-ink-soft">
          Mande as datas e a gente confirma a reserva com você.
        </p>
      </div>
      <a
        href={engineFlatUrl(flatId, stay ?? {})}
        className="flex items-center justify-center gap-2 border-t border-border px-4 py-3 text-[14px] font-medium text-ink-soft hover:text-orange"
      >
        Abrir no site de reservas
        <ExternalLink className="h-4 w-4" aria-hidden />
      </a>
    </div>
  );
}
