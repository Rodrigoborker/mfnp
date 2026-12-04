import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PortalHeader from "@/components/portal/PortalHeader";
import PortalFooter from "@/components/portal/PortalFooter";
import Breadcrumb from "@/components/Breadcrumb";
import FlatCard from "@/components/FlatCard";
import { SELECOES, flatsDaSelecao, getSelecao } from "@/lib/selecoes";
import { PORTAL_URL } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return SELECOES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/portal/selecoes/[slug]">): Promise<Metadata> {
  const s = getSelecao((await params).slug);
  if (!s) return {};
  const url = `${PORTAL_URL}/selecoes/${s.slug}`;
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: url },
    openGraph: { url, title: s.title, description: s.description },
  };
}

export default async function SelecaoPage({ params }: PageProps<"/portal/selecoes/[slug]">) {
  const s = getSelecao((await params).slug);
  if (!s) notFound();
  const flats = flatsDaSelecao(s);
  const url = `${PORTAL_URL}/selecoes/${s.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: s.h1,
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
      mainEntity: s.faq.map((f) => ({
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
      <Breadcrumb current={s.nome} href={`/selecoes/${s.slug}`} baseUrl={PORTAL_URL} homeLabel="Reservas" />
      <main className="text-[16px] leading-relaxed">
        <section className="mx-auto max-w-brand px-6 pb-10 pt-6">
          <h1 className="mb-4 max-w-3xl font-heading text-[36px] leading-[1.1] text-navy sm:text-[52px]">{s.h1}</h1>
          <p className="max-w-3xl text-[18px] text-ink">{s.resposta}</p>
        </section>

        <section className="mx-auto max-w-brand px-6 pb-14">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {flats.map((f) => (
              <FlatCard key={f.id} flat={f} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 pb-14">
          <h2 className="mb-2 font-heading text-[26px] text-navy">{s.dica.titulo}</h2>
          <p>{s.dica.texto}</p>

          <h2 className="mb-4 mt-10 font-heading text-[26px] text-navy">Perguntas frequentes</h2>
          {s.faq.map((f) => (
            <details key={f.q} className="mb-3 rounded-[10px] border border-border bg-card px-5 py-4">
              <summary className="cursor-pointer font-medium text-navy">{f.q}</summary>
              <p className="mt-3 text-ink-soft">{f.a}</p>
            </details>
          ))}

          <p className="mt-8">
            Veja também:{" "}
            {SELECOES.filter((o) => o.slug !== s.slug).map((o) => (
              <Link key={o.slug} href={`/selecoes/${o.slug}`} className="mr-4 text-orange underline">
                {o.nome}
              </Link>
            ))}
          </p>
          <a
            href={whatsappUrl(`Olá! Quero ajuda com a seleção "${s.nome}".`)}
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
