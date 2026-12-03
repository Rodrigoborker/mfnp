import type { Metadata } from "next";
import PortalHeader from "@/components/portal/PortalHeader";
import PortalFooter from "@/components/portal/PortalFooter";
import FlatsBrowse from "@/components/FlatsBrowse";
import { PORTAL_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Flats para temporada em Porto de Galinhas e Tamandaré",
  description:
    "Flats equipados e decorados para alugar por temporada em Porto de Galinhas, Tamandaré e Praia dos Carneiros. Veja fotos, preço e disponibilidade e reserve direto.",
  alternates: { canonical: `${PORTAL_URL}/flats` },
};

export default async function PortalFlatsPage({ searchParams }: PageProps<"/portal/flats">) {
  return (
    <>
      <PortalHeader />
      <FlatsBrowse sp={await searchParams} />
      <PortalFooter />
    </>
  );
}
