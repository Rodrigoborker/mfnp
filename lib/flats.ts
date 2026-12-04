import data from "./flats.json";
import { getCondominio } from "./condominios";

// Dados importados do motor da Ayrton por scripts/import-flats.mjs.
// Para atualizar: node scripts/import-flats.mjs (regrava flats.json e public/flats).

export * from "./booking";

export type Flat = (typeof data.flats)[number];

// Flat (id do roomType na Ayrton) -> condomínio em lib/condominios.ts.
// Mantido aqui, e não no JSON, para não se perder a cada importação.
const CONDO_BY_FLAT: Record<number, string> = {
  1: "porto-kai-residence",
  2: "porto-kai-residence",
  3: "paulo-brito-residence",
  4: "mare-alta-tamandare",
  5: "ocean-blue",
  6: "ora-beach-residence",
  7: "harbor-living",
  8: "terraza-tamandare",
  9: "beach-porto",
  10: "prime-beach-carneiros",
  11: "nixxus-ii",
  12: "bela-vista",
};

// Textos que vieram em outro idioma do motor (lá também estão assim no pt-BR).
// Tradução fiel do original; quando corrigirem na Ayrton, pode apagar daqui.
const TEXT_OVERRIDES: Record<number, Partial<Pick<Flat, "summary" | "space" | "neighborhood">>> = {
  8: {
    summary:
      "Apartamento de 2 quartos no Terrazza Beach Residence, com piscina privativa de 6 m no terraço. Acomoda até 6 pessoas: suíte com cama de casal, quarto com 2 camas de solteiro e sofá-cama na sala. Cozinha completa, Wi-Fi, Smart TV de 50 polegadas e entrada por biometria. O prédio tem piscina na cobertura com vista panorâmica, academia, coworking e recepção e segurança 24 horas. A poucos passos da praia e a 200 m da Vila do Padre Arlindo, o centro gastronômico e de lazer de Tamandaré.",
  },
};

// Números errados no cadastro da Ayrton. Quando corrigirem lá, pode apagar.
const FACT_OVERRIDES: Record<number, Partial<Pick<Flat, "bathrooms" | "capacity">>> = {
  6: { bathrooms: 1 }, // Ora Beach: vem com 4 banheiros, o studio tem 1
  11: { capacity: 4 }, // Nixxus II: cadastro diz 6, descrição e regras dizem no máximo 4
};

export const FLATS: Flat[] = data.flats.map((f) => ({
  ...f,
  ...TEXT_OVERRIDES[f.id],
  ...FACT_OVERRIDES[f.id],
}));

export function getFlat(slug: string) {
  return FLATS.find((f) => f.slug === slug) ?? null;
}

export function condoOf(flat: Flat) {
  const slug = CONDO_BY_FLAT[flat.id];
  return slug ? getCondominio(slug) ?? null : null;
}

export function matchesDestino(flat: Flat, destino: string | undefined) {
  if (!destino) return true;
  if (destino === "porto-de-galinhas") return flat.destination === "Porto de Galinhas";
  if (destino === "carneiros") return /carneiros/i.test(flat.shortLocation ?? "");
  if (destino === "tamandare") return flat.destination === "Tamandaré";
  return true;
}

// Corrige rótulos que vêm com erro de digitação do motor.
const AMENITY_FIX: Record<string, string> = {
  "Ferra de Passar": "Ferro de passar",
  Tv: "TV",
  Microondas: "Micro-ondas",
  "Espaço de trabalho amigável Laptop": "Espaço de trabalho",
  "Internet Wi-fi": "Wi-Fi",
};

export function amenitiesOf(flat: Flat) {
  return [...new Set(flat.amenities.map((a) => a.trim()).map((a) => AMENITY_FIX[a] ?? a))];
}

const PLACE_TYPE: Record<string, string> = {
  Restaurant: "Restaurante",
  "Seafood Restaurant": "Frutos do mar",
  "Brazilian Restaurant": "Restaurante brasileiro",
  "Pizza Restaurant": "Pizzaria",
  "Hamburger Restaurant": "Hamburgueria",
  Bar: "Bar",
  Pharmacy: "Farmácia",
  Cafe: "Café",
  "Coffee Shop": "Café",
  Supermarket: "Supermercado",
  Bakery: "Padaria",
  Park: "Praça",
};

export function nearbyOf(flat: Flat) {
  return flat.nearby.map((p) => ({
    name: p.name,
    type: PLACE_TYPE[p.type] ?? "",
    distance: p.distance.replace(/^([\d.]+) km$/, (_, n) =>
      Number(n) < 1 ? `${Math.round(Number(n) * 1000)} m` : `${Number(n).toLocaleString("pt-BR")} km`,
    ),
  }));
}

export function flatFacts(flat: Flat) {
  return [
    flat.capacity ? `${flat.capacity} hóspedes` : null,
    flat.bedrooms ? `${flat.bedrooms} ${flat.bedrooms > 1 ? "quartos" : "quarto"}` : null,
    flat.bathrooms ? `${flat.bathrooms} ${flat.bathrooms > 1 ? "banheiros" : "banheiro"}` : null,
  ].filter(Boolean) as string[];
}
