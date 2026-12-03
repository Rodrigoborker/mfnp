import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-footer-text">
      <div className="mx-auto grid max-w-brand grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-10 px-6 py-14 pb-8">
        <div>
          <Image
            src="/brand/logo-branco.png"
            alt="Meu Flat na Praia"
            width={676}
            height={316}
            className="h-16 w-auto"
          />
        </div>

        <div>
          <div className="mb-3.5 font-heading text-[18px] font-normal text-white">Empresa</div>
          <div className="flex flex-col gap-2.5 text-[15px]">
            <Link
              href="/gestao-de-imoveis"
              className="text-footer-text hover:text-white"
            >
              Como funciona
            </Link>
            <Link
              href="/para-proprietarios"
              className="text-footer-text hover:text-white"
            >
              Para proprietários
            </Link>
            <Link href="https://wa.me/5581994869792" className="text-footer-text hover:text-white">
              Contato
            </Link>
          </div>
        </div>

        <div>
          <div className="mb-3.5 font-heading text-[18px] font-normal text-white">Explorar</div>
          <div className="flex flex-col gap-2.5 text-[15px]">
            <Link
              href="/gestao-de-imoveis"
              className="text-footer-text hover:text-white"
            >
              Gestão por temporada
            </Link>
            <Link
              href="/montagem-de-flats"
              className="text-footer-text hover:text-white"
            >
              Montagem de flats
            </Link>
            <Link
              href="/perguntas-frequentes"
              className="text-footer-text hover:text-white"
            >
              Perguntas frequentes
            </Link>
            <Link href="/guias" className="text-footer-text hover:text-white">
              Guias para proprietários
            </Link>
            <Link
              href="/administradora-de-airbnb-em-porto-de-galinhas"
              className="text-footer-text hover:text-white"
            >
              Administradora de Airbnb
            </Link>
          </div>
        </div>

        <div>
          <div className="mb-3.5 font-heading text-[18px] font-normal text-white">Destinos</div>
          <div className="flex flex-col gap-2.5 text-[15px]">
            <Link
              href="/porto-de-galinhas"
              className="text-footer-text hover:text-white"
            >
              Porto de Galinhas
            </Link>
            <Link
              href="/tamandare-e-carneiros"
              className="text-footer-text hover:text-white"
            >
              Tamandaré e Carneiros
            </Link>
            <Link
              href="/condominios"
              className="text-footer-text hover:text-white"
            >
              Condomínios que administramos
            </Link>
          </div>
        </div>

        <div>
          <div className="mb-3.5 font-heading text-[18px] font-normal text-white">Contato</div>
          <div className="flex flex-col gap-2.5 text-[15px]">
            <a
              href="https://wa.me/5581994869792"
              className="text-footer-text hover:text-white"
            >
              WhatsApp
            </a>
            <a
              href="https://www.instagram.com/meuflatnapraia/"
              className="text-footer-text hover:text-white"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-brand flex-wrap justify-between gap-3 border-t border-white/10 px-6 py-5 text-[14px] text-footer-text-dim">
        <span>
          © {new Date().getFullYear()} Meu Flat na Praia Locações por Temporada.
        </span>
        <div className="flex gap-5">
          <Link href="#" className="hover:text-white">
            Política de privacidade
          </Link>
          <Link href="#" className="hover:text-white">
            Termos de uso
          </Link>
        </div>
      </div>
    </footer>
  );
}
