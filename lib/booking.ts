// Ligação com o motor de reservas da Ayrton. Sem dados dos flats aqui, para
// poder ser importado por componentes de cliente sem levar o flats.json junto.

export const ENGINE_URL = "https://reservas.meuflatnapraia.com.br";

export const DESTINOS_FLATS = [
  { slug: "porto-de-galinhas", nome: "Porto de Galinhas" },
  { slug: "tamandare", nome: "Tamandaré" },
  { slug: "carneiros", nome: "Praia dos Carneiros" },
] as const;

export type Stay = { checkin?: string; checkout?: string; adults?: string };

const ISO = /^\d{4}-\d{2}-\d{2}$/;

// Só repassa ao motor valores no formato que ele aceita.
export function stayQuery(stay: Stay) {
  const q = new URLSearchParams();
  if (stay.checkin && ISO.test(stay.checkin)) q.set("checkin", stay.checkin);
  if (stay.checkout && ISO.test(stay.checkout)) q.set("checkout", stay.checkout);
  if (stay.adults && /^\d{1,2}$/.test(stay.adults)) q.set("adults", stay.adults);
  return q;
}

export function engineIframeUrl(flatId: number, stay: Stay = {}) {
  const q = stayQuery(stay);
  q.set("utm_source", "site");
  q.set("utm_medium", "widget");
  return `${ENGINE_URL}/pt-br/iframe/${flatId}?${q}`;
}

export function engineFlatUrl(flatId: number, stay: Stay = {}) {
  const q = stayQuery(stay);
  q.set("utm_source", "site");
  q.set("utm_medium", "link");
  return `${ENGINE_URL}/pt-br/roomType/${flatId}?${q}`;
}

// Cotação vinda da API da Ayrton (lib/ayrton.ts, só servidor).
export type Quote = { total: number; nights: number };
export type QuoteMap = Record<number, Quote>;

export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 2 });
