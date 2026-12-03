import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FlatDetail, { flatMetadata } from "@/components/FlatDetail";
import { FLATS, getFlat } from "@/lib/flats";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return FLATS.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/flats/[slug]">): Promise<Metadata> {
  const flat = getFlat((await params).slug);
  return flat ? flatMetadata(flat, SITE_URL) : {};
}

export default async function FlatPage({ params }: PageProps<"/flats/[slug]">) {
  const flat = getFlat((await params).slug);
  if (!flat) notFound();
  return (
    <>
      <Header />
      <FlatDetail flat={flat} baseUrl={SITE_URL} />
      <Footer />
    </>
  );
}
