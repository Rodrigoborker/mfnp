import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { condoOf, flatFacts, type Flat } from "@/lib/flats";
import { brl, type Quote } from "@/lib/booking";

export default function FlatCard({
  flat,
  query = "",
  priority = false,
  baseHref = "",
  quote,
}: {
  flat: Flat;
  query?: string;
  priority?: boolean;
  baseHref?: string;
  // undefined = sem cotação (sem datas); null = indisponível nas datas buscadas
  quote?: Quote | null;
}) {
  const cover = flat.photos[0];
  const condo = condoOf(flat);
  const place = flat.shortLocation ?? flat.destination;

  return (
    <Link
      href={`${baseHref}/flats/${flat.slug}${query ? `?${query}` : ""}`}
      className={`group block overflow-hidden rounded-[10px] bg-card shadow-[0_3px_10px_rgba(0,0,0,0.08)] transition-shadow hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] ${
        quote === null ? "opacity-60 hover:opacity-100" : ""
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {cover && (
          <Image
            src={cover.src}
            alt={flat.title}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
      </div>
      <div className="px-4 pb-4 pt-3">
        <p className="mb-1 flex items-center gap-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-orange">
          <MapPin className="h-3.5 w-3.5" aria-hidden />
          {condo ? `${condo.nome} · ${flat.destination}` : place}
        </p>
        <h3 className="font-heading text-[21px] leading-snug text-navy">{flat.title}</h3>
        <p className="mt-1 text-[14px] text-ink-soft">{flatFacts(flat).join(" · ")}</p>
        {quote ? (
          <p className="mt-3 border-t border-border pt-3 text-[15px] text-ink">
            <span className="text-[19px] font-semibold text-navy">{brl(quote.total)}</span>{" "}
            <span className="text-ink-soft">
              · {quote.nights} {quote.nights === 1 ? "noite" : "noites"}, taxas incluídas
            </span>
          </p>
        ) : quote === null ? (
          <p className="mt-3 border-t border-border pt-3 text-[14px] font-medium text-ink-soft">
            Indisponível nessas datas
          </p>
        ) : null}
      </div>
    </Link>
  );
}
