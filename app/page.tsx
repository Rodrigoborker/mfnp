import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ImageSlot from "@/components/ImageSlot";
import Reveal from "@/components/Reveal";
import BookingSearch from "@/components/BookingSearch";
import FlatCard from "@/components/FlatCard";
import { FLATS } from "@/lib/flats";
import { reserveHref } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Administradora de Flats em Porto de Galinhas e Carneiros",
  },
  description:
    "Administramos seu flat em Porto de Galinhas, Tamandaré e Carneiros com repasse direto e sem taxas ocultas. Peça uma avaliação gratuita.",
  alternates: { canonical: "/" },
};

const FULL_SERVICE = [
  {
    title: "Repasse direto",
    desc: "Cada reserva cai na sua conta, com extrato na área do proprietário.",
    photo: "/photos/transparencia-financeira.jpg",
  },
  {
    title: "Preço por dados",
    desc: "Tarifa ajustada todo dia por demanda, sazonalidade e concorrência.",
    photo: "/photos/precificacao-dados.jpg",
  },
  {
    title: "Vistoria em toda estadia",
    desc: "Checklist com fotos na entrada e na saída de cada hóspede.",
    photo: "/photos/preparacao-mare-alta.jpg",
  },
  {
    title: "Uso próprio sem burocracia",
    desc: "Você avisa pela área exclusiva e o período fica reservado.",
    photo: "/photos/area-do-proprietario.jpg",
  },
];

const COMPARISON_ROWS = [
  {
    criterio: "Distribuição em canais",
    sozinho: "Cadastro manual em 1 ou 2 plataformas",
    gestao: "Airbnb, Booking, Decolar e Google VR simultâneos",
  },
  {
    criterio: "Precificação",
    sozinho: "Tarifa fixa ou ajuste manual esporádico",
    gestao: "Precificação dinâmica diária por demanda e concorrência",
  },
  {
    criterio: "Repasse financeiro",
    sozinho: "Cobrança e conciliação manual entre canais",
    gestao: "Repasse direto à sua conta, com relatório em tempo real",
  },
  {
    criterio: "Proteção contra danos",
    sozinho: "Sem checklist formal de vistoria",
    gestao: "Vistoria fotográfica de entrada e saída",
  },
];

const SERVICES = [
  {
    title: "Montagem e decoração",
    desc: "Marcenaria, elétrica, pintura e decoração: o flat sai pronto.",
    photo: "/photos/projeto-arquitetura.jpg",
  },
  {
    title: "Reservas e canais",
    desc: "Airbnb, Booking, Decolar e Google, com calendário único.",
    photo: "/photos/site-reservas-diretas.jpg",
  },
  {
    title: "Atendimento ao hóspede",
    desc: "Check-in, suporte, limpeza e enxoval por equipe local.",
    photo: "/photos/rodrigo-rosana-013.jpg",
  },
  {
    title: "Área do proprietário",
    desc: "Reservas, receitas e repasses em tempo real.",
    photo: "/photos/para-proprietarios-hero.jpg",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Diagnóstico",
    desc: "Avaliamos o imóvel, o mercado local e o potencial de rentabilidade.",
  },
  {
    n: "02",
    title: "Preparação",
    desc: "Equipamos, decoramos e fotografamos o imóvel para conversão.",
  },
  {
    n: "03",
    title: "Publicação",
    desc: "Anunciamos nos principais canais com precificação dinâmica.",
  },
  {
    n: "04",
    title: "Operação",
    desc: "Gerenciamos reservas, hóspedes e repasses continuamente.",
  },
];

// Um flat de cada praia (ids do motor da Ayrton): Porto, Tamandaré e Carneiros.
const FEATURED = [11, 4, 10]
  .map((id) => FLATS.find((f) => f.id === id))
  .filter((f): f is NonNullable<typeof f> => Boolean(f));


const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-orange">
    {children}
  </p>
);

const H2 = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`font-heading text-[30px] leading-[1.15] tracking-tight text-navy sm:text-[40px] ${className}`}>
    {children}
  </h2>
);

const Accent = ({ children }: { children: React.ReactNode }) => (
  <span className="text-orange">{children}</span>
);

const LINK_CLS =
  "border-b border-navy pb-0.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-navy hover:border-orange hover:text-orange";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="text-[16px] leading-relaxed">
        {/* Hero */}
        <section className="mx-auto max-w-brand px-4 pt-4 sm:px-6 sm:pt-6">
          <div className="relative overflow-hidden rounded-[10px]">
            <div className="absolute inset-0">
              <ImageSlot src="/photos/hero-capela-carneiros.jpg" placeholder="Capela de São Benedito na Praia dos Carneiros ao pôr do sol" priority objectPosition="50% 60%" />
            </div>
            <div className="absolute inset-0 bg-surface/70 sm:bg-transparent sm:bg-gradient-to-r sm:from-surface/95 sm:via-surface/60 sm:via-45% sm:to-transparent sm:to-70%" />

            <div className="hero-enter relative flex min-h-[400px] flex-col justify-center px-6 py-16 text-ink sm:min-h-[460px] sm:px-14">
              <h1 className="mb-5 max-w-xl font-heading text-[44px] leading-[1.02] sm:text-[68px]">
                Descubra o litoral em sua melhor versão
              </h1>
              <p className="max-w-md text-[17px] text-ink sm:text-[19px]">
                Flats exclusivos para curtir o paraíso com conforto, privacidade e liberdade.
              </p>
            </div>
          </div>

          <div className="relative z-10 -mt-10 px-2 sm:-mt-12 sm:px-8">
            <BookingSearch action={reserveHref("/flats")} />
          </div>
        </section>

        {/* Flats em destaque */}
        <section className="mx-auto max-w-brand px-6 py-16">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <H2 className="!text-[32px] sm:!text-[40px]">Nossos flats em destaque</H2>
            <Link href={reserveHref()} className={LINK_CLS}>
              Ver todos os flats →
            </Link>
          </Reveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {FEATURED.map((flat, i) => (
              <Reveal key={flat.id} delay={i * 0.06}>
                <FlatCard flat={flat} baseHref={reserveHref("")} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* Gestão completa */}
        <section className="mx-auto max-w-brand px-6 pb-20">
          <Reveal className="mb-10 max-w-2xl">
            <Eyebrow>Gestão completa</Eyebrow>
            <H2>
              Do repasse à vistoria, <Accent>tudo às claras.</Accent>
            </H2>
          </Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FULL_SERVICE.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="relative mb-4 h-[260px] overflow-hidden rounded-[10px]">
                  <ImageSlot src={item.photo} placeholder={item.title} />
                </div>
                <h3 className="mb-1 font-heading text-[21px] text-navy">{item.title}</h3>
                <p className="text-[15px] text-ink-soft">{item.desc}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Montagem */}
        <section className="mx-auto max-w-brand px-6 pb-20">
          <div className="overflow-hidden rounded-3xl bg-sand">
            <div className="relative h-[300px] sm:h-[460px]">
              <ImageSlot
                src="/photos/flat-decorado-quarto.jpg"
                placeholder="Flat decorado e mobiliado após a montagem"
              />
            </div>
            <div className="grid grid-cols-3 gap-2 px-2 pt-2 sm:gap-3 sm:px-3 sm:pt-3">
              {[
                ["/photos/marcenaria.jpg", "Projeto de marcenaria"],
                ["/photos/pintura-decoracao.jpg", "Projeto de design"],
                ["/photos/projeto-iluminacao.jpg", "Projeto de iluminação"],
              ].map(([src, alt]) => (
                <div key={src} className="relative h-[110px] overflow-hidden rounded-xl sm:h-[200px]">
                  <ImageSlot src={src} placeholder={alt} />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/80 to-transparent px-3 pb-2 pt-8 text-left text-[12px] font-semibold text-white sm:px-4 sm:pb-3 sm:text-[15px]">
                    {alt}
                  </div>
                </div>
              ))}
            </div>
            <Reveal className="p-8 sm:p-12">
              <Eyebrow>Montagem e decoração</Eyebrow>
              <H2 className="mb-4 max-w-3xl">
                Você entrega as chaves. <Accent>Nós entregamos o flat pronto.</Accent>
              </H2>
              <Link href="/montagem-de-flats" className={LINK_CLS}>
                Conhecer a montagem →
              </Link>
            </Reveal>
          </div>
        </section>

        {/* Promessa */}
        <section className="bg-navy">
          <Reveal className="mx-auto max-w-3xl px-6 py-20 text-center">
            <p className="font-heading text-[28px] leading-snug text-white sm:text-[38px]">
              “Você entrega as chaves. A gente entrega <span className="text-orange-light">resultado</span>.”
            </p>
            <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.18em] text-white/60">
              Diagnóstico · Preparação · Publicação · Operação
            </p>
          </Reveal>
        </section>

        {/* Soluções */}
        <section className="mx-auto max-w-brand px-6 py-20">
          <Reveal className="mb-10 max-w-2xl">
            <Eyebrow>Soluções completas</Eyebrow>
            <H2>
              Da preparação à <Accent>reserva confirmada.</Accent>
            </H2>
          </Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {SERVICES.map((service, i) => (
              <Reveal key={service.title} delay={i * 0.06} className="relative h-[340px] overflow-hidden rounded-[10px]">
                <ImageSlot src={service.photo} placeholder={service.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 text-white">
                  <h3 className="mb-1 font-heading text-[24px]">{service.title}</h3>
                  <p className="text-[15px] text-white/85">{service.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Como funciona */}
        <section className="mx-auto max-w-brand px-6 pb-20">
          <Reveal className="mb-10 max-w-2xl">
            <Eyebrow>Como funciona</Eyebrow>
            <H2>
              Quatro passos, <Accent>nenhuma surpresa.</Accent>
            </H2>
          </Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.06} className="rounded-[10px] border border-border bg-card p-6">
                <div className="mb-3 font-heading text-[28px] text-orange">{step.n}</div>
                <h3 className="mb-1 text-[18px] font-semibold text-navy">{step.title}</h3>
                <p className="text-[15px] text-ink-soft">{step.desc}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Comparativo */}
        <section className="mx-auto max-w-brand px-6 pb-20">
          <Reveal className="mb-8 max-w-2xl">
            <H2>
              Gerenciar sozinho <Accent>ou com a Meu Flat na Praia?</Accent>
            </H2>
          </Reveal>
          <Reveal className="overflow-x-auto rounded-[10px] border border-border bg-card">
            <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="px-5 py-4 font-semibold">Critério</th>
                  <th className="px-5 py-4 font-semibold">Gerenciar sozinho</th>
                  <th className="px-5 py-4 font-semibold text-orange-light">Com a Meu Flat na Praia</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.criterio} className="border-t border-border">
                    <td className="px-5 py-4 font-medium text-navy">{row.criterio}</td>
                    <td className="px-5 py-4 text-ink-soft">{row.sozinho}</td>
                    <td className="bg-sand/60 px-5 py-4 text-ink">{row.gestao}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </section>

        {/* Transparência */}
        <section className="mx-auto max-w-brand px-6 pb-20">
          <div className="grid overflow-hidden rounded-3xl bg-sand lg:grid-cols-2">
            <div className="relative h-[280px] lg:h-auto lg:min-h-[420px]">
              <ImageSlot
                src="/photos/transparencia-financeira.jpg"
                placeholder="Acompanhamento financeiro das reservas e repasses"
                objectPosition="center 25%"
              />
            </div>
            <Reveal className="p-8 sm:p-12">
              <Eyebrow>Transparência financeira</Eyebrow>
              <H2 className="mb-4">
                O pagamento das reservas vai <Accent>direto para você.</Accent>
              </H2>
              <p className="text-[17px] text-ink-soft">
                O valor de cada reserva cai na conta do proprietário. Nós não recebemos nem retemos nada.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Equipe */}
        <section className="mx-auto max-w-brand px-6 pb-20">
          <Reveal className="mb-10 max-w-2xl">
            <Eyebrow>Quem administra</Eyebrow>
            <H2>
              Conduzida por quem <Accent>entende o mercado.</Accent>
            </H2>
          </Reveal>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {TEAM.map((p, i) => (
              <Reveal
                key={p.name}
                delay={i * 0.08}
                className="flex items-start gap-5 rounded-[10px] border border-border bg-card p-6"
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full">
                  <ImageSlot src={p.photo} placeholder={p.name} shape="circle" objectPosition="center 20%" />
                </div>
                <div>
                  <h3 className="font-heading text-[22px] text-navy">{p.name}</h3>
                  <p className="mb-2 text-[14px] font-medium text-orange">{p.role}</p>
                  <p className="text-[15px] text-ink-soft">{p.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA final */}
        <section className="mx-auto max-w-brand px-6 pb-24">
          <Reveal className="rounded-3xl bg-navy px-6 py-16 text-center">
            <h2 className="mb-4 font-heading text-[32px] leading-tight text-white sm:text-[46px]">
              Quer saber quanto seu imóvel <span className="text-orange-light">pode gerar?</span>
            </h2>
            <p className="mx-auto mb-8 max-w-[560px] text-[17px] text-footer-text">
              Fale com nossa equipe e receba uma avaliação sem compromisso.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/para-proprietarios#lead-form"
                className="rounded-[24px] bg-orange px-8 py-3.5 text-[16px] font-medium text-white hover:bg-orange/90"
              >
                Quero rentabilizar meu imóvel
              </Link>
              <a
                href="https://wa.me/5581994869792"
                className="rounded-[24px] border border-white/40 px-8 py-3.5 text-[16px] font-medium text-white hover:bg-white/10"
              >
                Falar no WhatsApp
              </a>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}

const TEAM = [
  {
    photo: "/photos/rodrigo-montenegro.jpg",
    name: "Rodrigo Montenegro",
    role: "Corretor de imóveis · CRECI-PE 16191",
    bio: "25 anos de experiência em hotelaria, ex-gerente de resorts em Porto de Galinhas (Enotel, Solar, Village). Especialista em investimento imobiliário no litoral.",
  },
  {
    photo: "/photos/rosana-costa.jpg",
    name: "Rosana Costa",
    role: "Administradora",
    bio: "Mais de 20 anos em gestão de equipes na indústria farmacêutica no Nordeste. Responsável pelos projetos de decoração dos imóveis administrados.",
  },
];
