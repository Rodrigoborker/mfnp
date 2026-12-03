import Link from "next/link";
import Image from "next/image";
import { Menu, Search } from "lucide-react";
import NavLinks from "./NavLinks";

const NAV_LINKS = [
  { href: "/", label: "Início" },
  { href: "/flats", label: "Flats" },
  { href: "/porto-de-galinhas", label: "Destinos" },
  { href: "/gestao-de-imoveis", label: "Sobre" },
  { href: "/para-proprietarios", label: "Para proprietários" },
  { href: "https://wa.me/5581994869792", label: "Contato" },
];

const RESERVAS_URL = "/flats";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-surface/90 backdrop-blur">
      <div className="mx-auto flex max-w-brand items-center justify-between gap-4 px-6 py-3">
        <Link href="/" className="shrink-0">
          <Image
            src="/brand/logo-escuro.png"
            alt="Meu Flat na Praia"
            width={676}
            height={316}
            priority
            sizes="(min-width: 640px) 128px, 104px"
            className="h-12 w-auto sm:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-6 text-[15px] font-medium text-ink lg:flex">
          <NavLinks links={NAV_LINKS} />
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={RESERVAS_URL}
            className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-brown px-5 py-2.5 text-[15px] font-medium text-white shadow-sm hover:brightness-110 sm:inline-flex"
          >
            Reserve seu flat
            <Search className="h-4 w-4" aria-hidden />
          </a>

          <details className="group relative lg:hidden">
            <summary
              className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-brand bg-navy text-white [&::-webkit-details-marker]:hidden"
              aria-label="Abrir menu"
            >
              <Menu className="h-5 w-5" aria-hidden />
            </summary>
            <div className="absolute right-0 top-14 flex w-64 flex-col gap-1 rounded-2xl border border-border bg-white p-3 text-[16px] shadow-xl">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="rounded-lg px-3 py-2.5 text-ink hover:bg-sand"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={RESERVAS_URL}
                className="mt-1 rounded-full bg-brown px-3 py-3 text-center font-medium text-white"
              >
                Reserve seu flat
              </a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
