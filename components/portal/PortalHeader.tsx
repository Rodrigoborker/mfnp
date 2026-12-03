import Link from "next/link";
import Image from "next/image";
import { Menu, MessageCircle, Search } from "lucide-react";
import NavLinks from "../NavLinks";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

const NAV_LINKS = [
  { href: "/", label: "Início" },
  { href: "/flats", label: "Todos os flats" },
  { href: "/flats?destino=porto-de-galinhas", label: "Porto de Galinhas" },
  { href: "/flats?destino=tamandare", label: "Tamandaré" },
  { href: "/flats?destino=carneiros", label: "Carneiros" },
];

const WHATS = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá! Quero ajuda para reservar um flat.",
)}`;

export default function PortalHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-surface/90 backdrop-blur">
      <div className="mx-auto flex max-w-brand items-center justify-between gap-4 px-6 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/brand/logo-cor.png"
            alt="Meu Flat na Praia · Reservas"
            width={676}
            height={316}
            priority
            sizes="(min-width: 640px) 128px, 104px"
            className="h-12 w-auto sm:h-14"
          />
          <span className="hidden border-l border-border pl-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-orange sm:inline">
            Reservas
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-[15px] font-medium text-ink lg:flex">
          <NavLinks links={NAV_LINKS} />
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={WHATS}
            className="hidden items-center gap-2 whitespace-nowrap rounded-full border border-navy px-4 py-2.5 text-[15px] font-medium text-navy hover:bg-navy hover:text-white xl:inline-flex"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Fale conosco
          </a>
          <Link
            href="/flats"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-bronze px-4 py-2.5 text-[15px] font-semibold text-white shadow-sm hover:brightness-95 sm:px-5"
          >
            Reservar
            <Search className="h-4 w-4" aria-hidden />
          </Link>

          <details className="group relative lg:hidden">
            <summary
              className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-brand bg-navy text-white [&::-webkit-details-marker]:hidden"
              aria-label="Abrir menu"
            >
              <Menu className="h-5 w-5" aria-hidden />
            </summary>
            <div className="absolute right-0 top-14 flex w-64 flex-col gap-1 rounded-2xl border border-border bg-white p-3 text-[16px] shadow-xl">
              {NAV_LINKS.map((link) => (
                <Link key={link.label} href={link.href} className="rounded-lg px-3 py-2.5 text-ink hover:bg-sand">
                  {link.label}
                </Link>
              ))}
              <a
                href={WHATS}
                className="mt-1 flex items-center justify-center gap-2 rounded-full border border-navy px-3 py-3 font-medium text-navy"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Fale conosco
              </a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
