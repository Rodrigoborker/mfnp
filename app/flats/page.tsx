import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingSearch from "@/components/BookingSearch";
import FlatCard from "@/components/FlatCard";
import Reveal from "@/components/Reveal";
import { DESTINOS_FLATS, FLATS, matchesDestino, stayQuery } from "@/lib/flats";

export const metadata: Metadata = {
  title: "Flats para temporada em Porto de Galinhas e Tamandaré",
  description:
    "Flats equipados e decorados para alugar por temporada em Porto de Galinhas, Tamandaré e Praia dos Carneiros. Veja fotos, preço e disponibilidade e reserve direto.",
  alternates: { canonical: "/flats" },
};

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function FlatsPage({ searchParams }: PageProps<"/flats">) {
  const sp = await searchParams;
  const destino = one(sp.destino);
  const stay = { checkin: one(sp.checkin), checkout: one(sp.checkout), adults: one(sp.adults) };
  const adults = Number(stay.adults) || 0;
  const query = stayQuery(stay).toString();

  const flats = FLATS.filter((f) => matchesDestino(f, destino)).filter(
    (f) => !adults || (f.capacity ?? 0) >= adults,
  );

  const tabHref = (slug?: string) => {
    const q = stayQuery(stay);
    if (slug) q.set("destino", slug);
    const s = q.toString();
    return s ? `/flats?${s}` : "/flats";
  };

  return (
    <>
      <Header />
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

          <p className="mb-5 text-[14px] text-ink-soft">
            {flats.length} {flats.length === 1 ? "flat encontrado" : "flats encontrados"}
            {adults ? ` para ${adults} ${adults === 1 ? "hóspede" : "hóspedes"}` : ""}
          </p>

          {flats.length ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {flats.map((f, i) => (
                <Reveal key={f.id} delay={(i % 3) * 0.06}>
                  <FlatCard flat={f} query={query} priority={i < 3} />
                </Reveal>
              ))}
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
      <Footer />
    </>
  );
}
