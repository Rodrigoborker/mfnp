import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Clock, MapPin, Users, BedDouble, Bath } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import FlatGallery from "@/components/FlatGallery";
import FlatCard from "@/components/FlatCard";
import AyrtonWidget from "@/components/AyrtonWidget";
import { SITE_URL } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";
import {
  FLATS,
  amenitiesOf,
  condoOf,
  getFlat,
  nearbyOf,
} from "@/lib/flats";

export function generateStaticParams() {
  return FLATS.map((f) => ({ slug: f.slug }));
}

const firstSentence = (t: string, max = 155) => {
  const s = t.replace(/\s+/g, " ").trim();
  return s.length <= max ? s : `${s.slice(0, max - 1).replace(/\s\S*$/, "")}…`;
};

export async function generateMetadata({
  params,
}: PageProps<"/flats/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const flat = getFlat(slug);
  if (!flat) return {};
  return {
    title: `${flat.title} · ${flat.destination}`,
    description: firstSentence(flat.summary),
    alternates: { canonical: `/flats/${flat.slug}` },
    openGraph: {
      images: flat.photos[0] ? [{ url: flat.photos[0].src }] : undefined,
    },
  };
}

const Paragraphs = ({ text }: { text: string }) => (
  <>
    {text
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p, i) => (
        <p key={i} className="mb-4 whitespace-pre-line">
          {p}
        </p>
      ))}
  </>
);

export default async function FlatPage({ params }: PageProps<"/flats/[slug]">) {
  const { slug } = await params;
  const flat = getFlat(slug);
  if (!flat) notFound();

  const condo = condoOf(flat);
  const amenities = amenitiesOf(flat);
  const nearby = nearbyOf(flat);
  const place = [flat.shortLocation ?? flat.destination, flat.state].filter(Boolean).join(", ");
  const others = FLATS.filter((f) => f.id !== flat.id && f.destination === flat.destination).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VacationRental",
    name: flat.title,
    description: firstSentence(flat.summary, 300),
    url: `${SITE_URL}/flats/${flat.slug}`,
    image: flat.photos.slice(0, 8).map((p) => `${SITE_URL}${p.src}`),
    address: {
      "@type": "PostalAddress",
      addressLocality: flat.city,
      addressRegion: flat.state,
      addressCountry: "BR",
    },
    ...(flat.geo
      ? { geo: { "@type": "GeoCoordinates", latitude: flat.geo.lat, longitude: flat.geo.lng } }
      : {}),
    containsPlace: {
      "@type": "Accommodation",
      occupancy: { "@type": "QuantitativeValue", maxValue: flat.capacity },
      numberOfBedrooms: flat.bedrooms,
      numberOfBathroomsTotal: flat.bathrooms,
      amenityFeature: amenities.map((a) => ({ "@type": "LocationFeatureSpecification", name: a, value: true })),
    },
    checkinTime: flat.checkIn ? `${flat.checkIn.replace("h", "").padStart(2, "0")}:00` : undefined,
    checkoutTime: flat.checkOut ? `${flat.checkOut.replace("h", "").padStart(2, "0")}:00` : undefined,
  };

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb current={flat.title} href={`/flats/${flat.slug}`} parent={{ name: "Flats", href: "/flats" }} />
      <main className="text-[16px] leading-relaxed">
        <section className="mx-auto max-w-brand px-6 pb-6 pt-6">
          <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-orange">
            <MapPin className="h-4 w-4" aria-hidden />
            {condo ? `${condo.nome} · ` : ""}
            {place}
          </p>
          <h1 className="max-w-4xl font-heading text-[32px] leading-[1.1] text-navy sm:text-[46px]">
            {flat.title}
          </h1>
        </section>

        <section className="mx-auto max-w-brand px-6">
          <FlatGallery photos={flat.photos} title={flat.title} />
        </section>

        <section className="mx-auto grid max-w-brand gap-10 px-6 py-10 lg:grid-cols-[1fr_400px]">
          <div className="text-flow min-w-0 text-[16px] text-ink">
            <ul className="mb-8 flex flex-wrap gap-x-6 gap-y-2 border-b border-border pb-6 text-[15px] text-ink">
              {flat.capacity ? (
                <li className="flex items-center gap-2"><Users className="h-5 w-5 text-orange" aria-hidden />Até {flat.capacity} hóspedes</li>
              ) : null}
              {flat.bedrooms ? (
                <li className="flex items-center gap-2"><BedDouble className="h-5 w-5 text-orange" aria-hidden />{flat.bedrooms} {flat.bedrooms > 1 ? "quartos" : "quarto"}</li>
              ) : null}
              {flat.bathrooms ? (
                <li className="flex items-center gap-2"><Bath className="h-5 w-5 text-orange" aria-hidden />{flat.bathrooms} {flat.bathrooms > 1 ? "banheiros" : "banheiro"}</li>
              ) : null}
              {flat.checkIn && flat.checkOut ? (
                <li className="flex items-center gap-2"><Clock className="h-5 w-5 text-orange" aria-hidden />Check-in {flat.checkIn} · check-out {flat.checkOut}</li>
              ) : null}
            </ul>

            <h2 className="mb-3 font-heading text-[26px] text-navy">Sobre o flat</h2>
            <Paragraphs text={flat.summary} />
            {flat.space && (
              <details className="group mb-8">
                <summary className="cursor-pointer list-none text-[14px] font-semibold uppercase tracking-[0.12em] text-navy hover:text-orange">
                  <span className="group-open:hidden">Ler descrição completa ↓</span>
                  <span className="hidden group-open:inline">Mostrar menos ↑</span>
                </summary>
                <div className="mt-4">
                  <Paragraphs text={flat.space} />
                </div>
              </details>
            )}

            {flat.rooms.some((r) => r.beds.length) && (
              <>
                <h2 className="mb-4 mt-8 font-heading text-[26px] text-navy">Onde você vai dormir</h2>
                <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {flat.rooms
                    .filter((r) => r.beds.length)
                    .map((r, i) => (
                      <div key={i} className="rounded-[10px] border border-border bg-card px-4 py-3">
                        <BedDouble className="mb-1 h-5 w-5 text-orange" aria-hidden />
                        <p className="font-medium text-ink">{r.room}</p>
                        <p className="text-[14px] text-ink-soft">{r.beds.join(", ")}</p>
                      </div>
                    ))}
                </div>
              </>
            )}

            {amenities.length > 0 && (
              <>
                <h2 className="mb-4 mt-8 font-heading text-[26px] text-navy">O que o flat oferece</h2>
                <ul className="mb-8 grid grid-cols-1 gap-x-6 gap-y-2 text-[15px] sm:grid-cols-2">
                  {amenities.map((a) => (
                    <li key={a} className="flex items-start gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-orange" aria-hidden />
                      {a}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {(flat.neighborhood || nearby.length > 0) && (
              <>
                <h2 className="mb-3 mt-8 font-heading text-[26px] text-navy">A vizinhança</h2>
                {flat.neighborhood && <Paragraphs text={flat.neighborhood} />}
                {nearby.length > 0 && (
                  <ul className="mb-8 divide-y divide-border rounded-[10px] border border-border bg-card text-[15px]">
                    {nearby.map((p) => (
                      <li key={p.name} className="flex items-center justify-between gap-4 px-4 py-2.5">
                        <span>
                          {p.name}
                          {p.type && <span className="text-ink-soft"> · {p.type}</span>}
                        </span>
                        <span className="shrink-0 text-ink-soft">{p.distance}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}

            {flat.houseRules && (
              <details className="mb-8 rounded-[10px] border border-border bg-card px-5 py-4">
                <summary className="cursor-pointer font-heading text-[22px] text-navy">
                  Regras da casa e informações importantes
                </summary>
                <div className="mt-4 text-[15px] text-ink-soft">
                  <Paragraphs text={flat.houseRules.replace(/\*+/g, "")} />
                </div>
              </details>
            )}

            {condo && (
              <p className="text-[15px] text-ink-soft">
                Tem um flat no {condo.nome}?{" "}
                <Link href={`/condominios/${condo.slug}`} className="text-orange underline">
                  Veja como administramos o seu
                </Link>
                .
              </p>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <AyrtonWidget flatId={flat.id} title={flat.title} />
            <a
              href={whatsappUrl(`Olá! Tenho uma dúvida sobre o flat "${flat.title}".`)}
              className="mt-3 block rounded-full border border-navy px-5 py-3 text-center text-[15px] font-medium text-navy hover:bg-navy hover:text-white"
            >
              Tirar dúvidas pelo WhatsApp
            </a>
          </aside>
        </section>

        {others.length > 0 && (
          <section className="mx-auto max-w-brand px-6 pb-20">
            <h2 className="mb-6 font-heading text-[30px] text-navy">
              Outros flats em {flat.destination}
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((f) => (
                <FlatCard key={f.id} flat={f} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
