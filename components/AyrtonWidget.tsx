"use client";

import { useSyncExternalStore } from "react";
import { ExternalLink } from "lucide-react";
import { engineFlatUrl, engineIframeUrl, type Stay } from "@/lib/booking";

const noop = () => () => {};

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
