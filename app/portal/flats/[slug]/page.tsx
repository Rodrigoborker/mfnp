import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PortalHeader from "@/components/portal/PortalHeader";
import PortalFooter from "@/components/portal/PortalFooter";
import FlatDetail, { flatMetadata } from "@/components/FlatDetail";
import { FLATS, getFlat } from "@/lib/flats";
import { PORTAL_URL } from "@/lib/site";

export function generateStaticParams() {
  return FLATS.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/portal/flats/[slug]">): Promise<Metadata> {
  const flat = getFlat((await params).slug);
  return flat ? flatMetadata(flat, PORTAL_URL) : {};
}

export default async function PortalFlatPage({ params }: PageProps<"/portal/flats/[slug]">) {
  const flat = getFlat((await params).slug);
  if (!flat) notFound();
  return (
    <>
      <PortalHeader />
      <FlatDetail flat={flat} baseUrl={PORTAL_URL} ownerLinks={false} />
      <PortalFooter />
    </>
  );
}
