import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PortalHeader from "@/components/portal/PortalHeader";
import PortalFooter from "@/components/portal/PortalFooter";
import Breadcrumb from "@/components/Breadcrumb";
import BookingSearch from "@/components/BookingSearch";
import FlatCard from "@/components/FlatCard";
import { DESTINO_PAGES, getDestinoPage } from "@/lib/destinos";
import { FLATS, matchesDestino } from "@/lib/flats";
import { SELECOES } from "@/lib/selecoes";
import { PORTAL_URL } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return DESTINO_PAGES.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/portal/destinos/[slug]">): Promise<Metadata> {
  const d = getDestinoPage((await params).slug);
  if (!d) return {};
  const url = `${PORTAL_URL}/destinos/${d.slug}`;
  const image = `${PORTAL_URL}${d.photo}`;
  return {
    title: d.title,
    description: d.description,
    alternates: { canonical: url },
    openGraph: { url, title: d.title, description: d.description, images: [image] },
    twitter: { card: "summary_large_image", title: d.title, description: d.description, images: [image] },
  };
}

export default async function DestinoPortalPage({ params }: PageProps<"/portal/destinos/[slug]">) {
  const d = getDestinoPage((await params).slug);
  if (!d) notFound();
  const flats = FLATS.filter((f) => matchesDestino(f, d.filtro));
  const url = `${PORTAL_URL}/destinos/${d.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: d.h1,
      url,
      itemListElement: flats.map((f, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: f.title,
        url: `${PORTAL_URL}/flats/${f.slug}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: d.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <PortalHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb current={d.nome} href={`/destinos/${d.slug}`} baseUrl={PORTAL_URL} homeLabel="Reservas" />
      <main className="text-[16px] leading-relaxed">
        <section className="mx-auto max-w-brand px-6 pb-10 pt-6">
          <h1 className="mb-4 max-w-3xl font-heading text-[36px] leading-[1.1] text-navy sm:text-[52px]">{d.h1}</h1>
          <p className="mb-8 max-w-3xl text-[18px] text-ink">{d.resposta}</p>
          <BookingSearch defaults={{ destino: d.filtro }} />
        </section>

        <section className="mx-auto max-w-brand px-6 pb-14">
          <h2 className="mb-6 font-heading text-[30px] text-navy">Flats em {d.nome}</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {flats.map((f) => (
              <FlatCard key={f.id} flat={f} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 pb-14">
          {d.secoes.map((s) => (
            <div key={s.titulo} className="mb-8">
              <h2 className="mb-2 font-heading text-[26px] text-navy">{s.titulo}</h2>
              <p>{s.texto}</p>
            </div>
          ))}

          <h2 className="mb-4 mt-10 font-heading text-[26px] text-navy">Perguntas frequentes</h2>
          {/* <details> mantém as respostas no HTML, visíveis para buscadores sem JavaScript. */}
          {d.faq.map((f) => (
            <details key={f.q} className="mb-3 rounded-[10px] border border-border bg-card px-5 py-4">
              <summary className="cursor-pointer font-medium text-navy">{f.q}</summary>
              <p className="mt-3 text-ink-soft">{f.a}</p>
            </details>
          ))}

          <p className="mt-8">
            Veja também:{" "}
            {SELECOES.filter((s) => s.destinos.includes(d.slug)).map((s) => (
              <Link key={s.slug} href={`/selecoes/${s.slug}`} className="mr-4 text-orange underline">
                {s.nome}
              </Link>
            ))}
          </p>

          <p className="mt-4">
            Outros destinos:{" "}
            {DESTINO_PAGES.filter((o) => o.slug !== d.slug).map((o) => (
              <Link key={o.slug} href={`/destinos/${o.slug}`} className="mr-4 text-orange underline">
                {o.nome}
              </Link>
            ))}
          </p>
          <a
            href={whatsappUrl(`Olá! Quero ajuda para escolher um flat em ${d.nome}.`)}
            className="mt-6 inline-block rounded-full bg-bronze px-7 py-3.5 font-semibold text-white hover:brightness-95"
          >
            Falar no WhatsApp
          </a>
        </section>
      </main>
      <PortalFooter />
    </>
  );
}
