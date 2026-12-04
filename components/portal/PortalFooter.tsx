import Link from "next/link";
import Image from "next/image";
import { DESTINOS_FLATS } from "@/lib/booking";
import { destinoPath } from "@/lib/destinos";
import { SELECOES } from "@/lib/selecoes";
import { SITE_URL } from "@/lib/site";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

const col = "mb-3.5 font-heading text-[18px] font-normal text-white";
const link = "text-footer-text hover:text-white";

export default function PortalFooter() {
  return (
    <footer className="mt-auto bg-navy-dark text-footer-text">
      <div className="mx-auto grid max-w-brand grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-10 px-6 py-14 pb-8">
        <div>
          <Image
            src="/brand/logo-branco.png"
            alt="Meu Flat na Praia"
            width={676}
            height={316}
            className="h-16 w-auto"
          />
          <p className="mt-4 max-w-[240px] text-[14px] text-footer-text-dim">
            Flats por temporada no litoral sul de Pernambuco, com reserva direta.
          </p>
        </div>

        <div>
          <div className={col}>Destinos</div>
          <div className="flex flex-col gap-2.5 text-[15px]">
            {DESTINOS_FLATS.map((d) => (
              <Link key={d.slug} href={destinoPath(d.slug)} className={link}>
                {d.nome}
              </Link>
            ))}
            <Link href="/flats" className={link}>
              Todos os flats
            </Link>
          </div>
        </div>

        <div>
          <div className={col}>Seleções</div>
          <div className="flex flex-col gap-2.5 text-[15px]">
            {SELECOES.map((s) => (
              <Link key={s.slug} href={`/selecoes/${s.slug}`} className={link}>
                {s.nome}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className={col}>Atendimento</div>
          <div className="flex flex-col gap-2.5 text-[15px]">
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className={link}>
              WhatsApp
            </a>
            <a href="https://www.instagram.com/meuflatnapraia/" className={link}>
              Instagram
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-brand flex-wrap justify-between gap-3 border-t border-white/10 px-6 py-5 text-[14px] text-footer-text-dim">
        <span>© {new Date().getFullYear()} Meu Flat na Praia Locações por Temporada.</span>
        <a href={SITE_URL} className="hover:text-white">
          meuflatnapraia.com.br
        </a>
      </div>
    </footer>
  );
}
