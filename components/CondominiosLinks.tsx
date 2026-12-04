import Link from "next/link";
import { CONDOMINIOS, type DestinoId } from "@/lib/condominios";

/** Links para as páginas de condomínio, com a localização de cada um. */
export default function CondominiosLinks({
  destinos,
  titulo,
}: {
  destinos: DestinoId[];
  titulo: string;
}) {
  const condos = CONDOMINIOS.filter((c) => destinos.includes(c.destino));

  return (
    <section className="mx-auto max-w-brand px-6 pb-20 pt-4">
      <h2 className="mb-8 text-center font-heading text-[34px] text-navy sm:text-[41px]">
        {titulo}
      </h2>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6">
        {condos.map((c) => (
          <li key={c.slug} className="border-t border-orange pt-4">
            <Link
              href={`/condominios/${c.slug}`}
              className="font-heading text-[24px] text-navy underline-offset-4 hover:text-orange hover:underline"
            >
              {c.nome}
            </Link>
            {c.detalhes?.[0] && (
              <p className="mt-2 text-[18px] first-letter:uppercase leading-relaxed text-ink-soft">
                {c.detalhes[0].replace("Localização: ", "")}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
