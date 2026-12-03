import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FlatsBrowse from "@/components/FlatsBrowse";

export const metadata: Metadata = {
  title: "Flats para temporada em Porto de Galinhas e Tamandaré",
  description:
    "Flats equipados e decorados para alugar por temporada em Porto de Galinhas, Tamandaré e Praia dos Carneiros. Veja fotos, preço e disponibilidade e reserve direto.",
  alternates: { canonical: "/flats" },
};

export default async function FlatsPage({ searchParams }: PageProps<"/flats">) {
  return (
    <>
      <Header />
      <FlatsBrowse sp={await searchParams} />
      <Footer />
    </>
  );
}
