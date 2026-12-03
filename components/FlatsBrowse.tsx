import Link from "next/link";
import BookingSearch from "@/components/BookingSearch";
import FlatCard from "@/components/FlatCard";
import Reveal from "@/components/Reveal";
import { DESTINOS_FLATS, FLATS, matchesDestino, stayQuery } from "@/lib/flats";
import { quoteStay } from "@/lib/ayrton";
import { whatsappUrl } from "@/lib/whatsapp";

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export type FlatsSearch = Record<string, string | string[] | undefined>;

// Conteúdo da busca de flats (sem header/rodapé), usado no site principal
// (/flats) e no portal de reservas.
export default async function FlatsBrowse({ sp }: { sp: FlatsSearch }) {
  const destino = one(sp.destino);
  const stay = { checkin: one(sp.checkin), checkout: one(sp.checkout), adults: one(sp.adults) };
  const adults = Number(stay.adults) || 0;
  const query = stayQuery(stay).toString();

  // Com datas válidas, a API da Ayrton diz quem está livre e quanto custa.
  // null = sem cotação (sem datas ou API fora): lista como antes, sem preços.
  const quotes = await quoteStay(stay.checkin, stay.checkout, stay.adults);

  const matching = FLATS.filter((f) => matchesDestino(f, destino)).filter(
    (f) => !adults || (f.capacity ?? 0) >= adults,
  );
  // Com cotação, só aparecem os flats livres nas datas.
  const flats = quotes ? matching.filter((f) => quotes[f.id]) : matching;
  const noneFree = quotes !== null && matching.length > 0 && flats.length === 0;

  const tabHref = (slug?: string) => {
    const q = stayQuery(stay);
    if (slug) q.set("destino", slug);
    const s = q.toString();
    return s ? `/flats?${s}` : "/flats";
  };

  return (
      <main className="text-[16px] leading-relaxed">
        <section className="mx-auto max-w-brand px-6 pb-8 pt-10">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-orange">
            Reserve direto
          </p>
          <h1 className="mb-3 max-w-3xl font-heading text-[38px] leading-[1.08] text-navy sm:text-[56px]">
            Flats no litoral sul de Pernambuco
          </h1>
          <p className="max-w-2xl text-[17px] text-ink-soft">
            Todos equipados, decorados e cuidados pela nossa equipe local. Escolha as datas e veja o
            preço final, já com taxas.
          </p>
        </section>

        <section className="mx-auto max-w-brand px-4 sm:px-6">
          <BookingSearch defaults={{ ...stay, destino }} />
        </section>

        <section className="mx-auto max-w-brand px-6 py-10">
          <nav aria-label="Destinos" className="mb-8 flex flex-wrap gap-2">
            {[{ slug: undefined, nome: "Todos" }, ...DESTINOS_FLATS].map((d) => {
              const active = (d.slug ?? null) === (destino ?? null);
              return (
                <Link
                  key={d.nome}
                  href={tabHref(d.slug)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full border px-4 py-2 text-[14px] font-medium ${
                    active
                      ? "border-navy bg-navy text-white"
                      : "border-border bg-card text-ink hover:border-orange hover:text-orange"
                  }`}
                >
                  {d.nome}
                </Link>
              );
            })}
          </nav>

          {flats.length ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {flats.map((f, i) => (
                <Reveal key={f.id} delay={(i % 3) * 0.06}>
                  <FlatCard
                    flat={f}
                    query={query}
                    priority={i < 3}
                    quote={quotes?.[f.id]}
                  />
                </Reveal>
              ))}
            </div>
          ) : noneFree ? (
            <div className="rounded-[10px] bg-sand px-6 py-10 text-center text-[17px] text-ink">
              <p className="mb-2 font-heading text-[26px] text-navy">Nenhum flat livre nessas datas</p>
              <p className="text-ink-soft">
                Tente mudar as datas ou o destino, ou{" "}
                <a
                  href={whatsappUrl("Olá! Procuro um flat, mas não achei datas livres no site. Podem me ajudar?")}
                  className="text-orange underline"
                >
                  fale com a gente no WhatsApp
                </a>
                .
              </p>
            </div>
          ) : (
            <p className="rounded-[10px] bg-sand px-6 py-10 text-center text-[17px] text-ink">
              Nenhum flat comporta essa busca.{" "}
              <Link href="/flats" className="text-orange underline">
                Ver todos os flats
              </Link>
              .
            </p>
          )}
        </section>
      </main>
  );
}
