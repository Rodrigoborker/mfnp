import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, CalendarCheck, CreditCard, MessageCircle, Receipt, Star } from "lucide-react";
import PortalHeader from "@/components/portal/PortalHeader";
import PortalFooter from "@/components/portal/PortalFooter";
import BookingSearch from "@/components/BookingSearch";
import FlatCard from "@/components/FlatCard";
import ImageSlot from "@/components/ImageSlot";
import Reveal from "@/components/Reveal";
import { DESTINOS_FLATS, FLATS, matchesDestino } from "@/lib/flats";
import { PORTAL_URL } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: { absolute: "Reserve seu flat em Porto de Galinhas, Tamandaré e Carneiros | Meu Flat na Praia" },
  description:
    "Flats equipados e decorados à beira-mar em Porto de Galinhas, Tamandaré e Praia dos Carneiros. Veja fotos, preço final e disponibilidade e reserve direto.",
  alternates: { canonical: PORTAL_URL },
  openGraph: { url: PORTAL_URL, images: [`${PORTAL_URL}/photos/hero-por-do-sol.webp`] },
};

const DEST_PHOTO: Record<string, string> = {
  "porto-de-galinhas": "/photos/destino-porto-de-galinhas.jpg",
  tamandare: "/photos/destino-tamandare.webp",
  carneiros: "/photos/destino-carneiros.webp",
};

const WHY = [
  {
    icon: Receipt,
    title: "Preço final na tela",
    desc: "Diárias e taxa de limpeza somadas antes de você reservar, com taxas e impostos incluídos.",
  },
  {
    icon: Star,
    title: "Hóspedes aprovam",
    desc: "Notas 9,5 de 10 no Booking.com e 4,8 de 5 no Airbnb nos flats que administramos.",
  },
  {
    icon: MessageCircle,
    title: "Equipe local",
    desc: "Atendimento direto pelo WhatsApp, antes e durante a estadia.",
  },
];

const STEPS = [
  { icon: CalendarCheck, title: "Escolha datas e flat", desc: "Filtre por destino e número de hóspedes." },
  { icon: BadgeCheck, title: "Confira o preço final", desc: "O calendário mostra disponibilidade e o total da estadia." },
  { icon: CreditCard, title: "Reserve com segurança", desc: "O pagamento é feito no nosso sistema de reservas." },
];

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-orange">{children}</p>
);
const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-heading text-[30px] leading-[1.15] tracking-tight text-navy sm:text-[40px]">{children}</h2>
);

export default function PortalHome() {
  const featured = FLATS.slice(0, 6);

  return (
    <>
      <PortalHeader />
      <main className="text-[16px] leading-relaxed">
        <section className="mx-auto max-w-brand px-4 pt-4 sm:px-6 sm:pt-6">
          <div className="relative overflow-hidden rounded-[10px]">
            <div className="absolute inset-0">
              <ImageSlot
                src="/photos/hero-por-do-sol.webp"
                placeholder="Pôr do sol na praia com espreguiçadeira e coqueiros"
                priority
                objectPosition="60% center"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-surface/75 via-surface/30 to-transparent" />
            <div className="hero-enter relative flex min-h-[400px] flex-col justify-center px-6 py-16 text-ink sm:min-h-[460px] sm:px-14">
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-orange">
                Reserva direta
              </p>
              <h1 className="mb-5 max-w-xl font-heading text-[42px] leading-[1.02] sm:text-[64px]">
                Seu flat à beira-mar no litoral de Pernambuco
              </h1>
              <p className="max-w-md text-[17px] text-ink sm:text-[19px]">
                {FLATS.length} flats equipados e decorados em Porto de Galinhas, Tamandaré e Carneiros.
              </p>
            </div>
          </div>
          <div className="relative z-10 -mt-10 px-2 sm:-mt-12 sm:px-8">
            <BookingSearch />
          </div>
        </section>

        <section className="mx-auto max-w-brand px-6 py-16">
          <Reveal className="mb-8">
            <Eyebrow>Destinos</Eyebrow>
            <H2>Escolha sua praia</H2>
          </Reveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {DESTINOS_FLATS.map((d, i) => {
              const count = FLATS.filter((f) => matchesDestino(f, d.slug)).length;
              return (
                <Reveal key={d.slug} delay={i * 0.06}>
                  <Link
                    href={`/flats?destino=${d.slug}`}
                    className="group relative block h-[260px] overflow-hidden rounded-[10px]"
                  >
                    <ImageSlot src={DEST_PHOTO[d.slug]} placeholder={d.nome} className="transition-transform duration-500 group-hover:scale-[1.03]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-navy-dark/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <div className="font-heading text-[26px] leading-tight">{d.nome}</div>
                      <div className="text-[14px] text-white/80">
                        {count} {count === 1 ? "flat" : "flats"} →
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-brand px-6 pb-20">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Nossos flats</Eyebrow>
              <H2>Prontos para você chegar e aproveitar</H2>
            </div>
            <Link
              href="/flats"
              className="border-b border-navy pb-0.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-navy hover:border-orange hover:text-orange"
            >
              Ver os {FLATS.length} flats →
            </Link>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((f, i) => (
              <Reveal key={f.id} delay={(i % 3) * 0.06}>
                <FlatCard flat={f} />
              </Reveal>
            ))}
          </div>
        </section>

        <section className="bg-sand">
          <div className="mx-auto max-w-brand px-6 py-16">
            <Reveal className="mb-10 max-w-2xl">
              <Eyebrow>Por que reservar aqui</Eyebrow>
              <H2>Reserva direta com quem cuida do flat</H2>
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-3">
              {WHY.map((w, i) => (
                <Reveal key={w.title} delay={i * 0.06} className="rounded-[10px] bg-card p-6">
                  <w.icon className="mb-3 h-7 w-7 text-orange" aria-hidden />
                  <h3 className="mb-1 font-heading text-[22px] text-navy">{w.title}</h3>
                  <p className="text-[15px] text-ink-soft">{w.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-brand px-6 py-16">
          <Reveal className="mb-10 max-w-2xl">
            <Eyebrow>Como funciona</Eyebrow>
            <H2>Reserve em três passos</H2>
          </Reveal>
          <ol className="grid gap-6 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <li className="list-none border-t border-border pt-5">
                  <span className="font-heading text-[34px] text-orange">0{i + 1}</span>
                  <h3 className="mb-1 mt-1 font-heading text-[22px] text-navy">{s.title}</h3>
                  <p className="text-[15px] text-ink-soft">{s.desc}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </section>

        <section className="mx-auto max-w-brand px-6 pb-20">
          <Reveal className="rounded-[10px] bg-navy px-6 py-12 text-center text-white sm:px-12">
            <h2 className="mb-3 font-heading text-[30px] sm:text-[38px]">Ficou com alguma dúvida?</h2>
            <p className="mx-auto mb-6 max-w-xl text-[17px] text-white/75">
              Nossa equipe ajuda a escolher o flat certo para as suas datas.
            </p>
            <a
              href={whatsappUrl("Olá! Quero ajuda para escolher um flat.")}
              className="inline-flex items-center gap-2 rounded-full bg-bronze px-7 py-3.5 text-[16px] font-semibold text-white hover:brightness-95"
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              Falar no WhatsApp
            </a>
          </Reveal>
        </section>
      </main>
      <PortalFooter />
    </>
  );
}
