// Importa os flats publicados no motor de reservas da Ayrton
// (reservas.meuflatnapraia.com.br) para lib/flats.json e public/flats/.
//
// Uso: node scripts/import-flats.mjs
//
// O motor não tem API pública: os dados vêm embutidos (RSC do Next.js) nas
// páginas /pt-br/roomType/{id}. Só copiamos campos de vitrine. Senha de Wi-Fi,
// código de acesso, número do apartamento, endereço exato e contatos internos
// ficam de fora de propósito.

import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ENGINE = "https://reservas.meuflatnapraia.com.br";
const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_JSON = path.join(ROOT, "lib", "flats.json");
const OUT_IMG = path.join(ROOT, "public", "photos", "flats");
const MAX_PHOTOS = 16;
const UA = { "User-Agent": "Mozilla/5.0 (mfnp-import)" };

async function get(url) {
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res;
}

// Junta os pedaços self.__next_f.push([1,"..."]) num texto só.
function decodeRsc(html) {
  const re = /self\.__next_f\.push\(\[1,"((?:[^"\\]|\\.)*)"\]\)/g;
  let s = "";
  for (const m of html.matchAll(re)) s += JSON.parse(`"${m[1]}"`);
  return s;
}

// Linhas de texto do RSC: "<hex>:T<hexlen>,<texto>" (tamanho em bytes UTF-8).
function textRows(s) {
  const rows = new Map();
  const buf = Buffer.from(s, "utf8");
  const re = /(?:^|\n|[\]}"])([0-9a-f]+):T([0-9a-f]+),/g;
  for (const m of s.matchAll(re)) {
    const startChar = m.index + m[0].length;
    const startByte = Buffer.byteLength(s.slice(0, startChar), "utf8");
    const len = parseInt(m[2], 16);
    rows.set(m[1], buf.subarray(startByte, startByte + len).toString("utf8"));
  }
  return rows;
}

function readJsonAt(s, marker) {
  const i = s.indexOf(marker);
  if (i < 0) return null;
  // Lê um valor JSON a partir de i, contando chaves fora de strings.
  let depth = 0, inStr = false, esc = false;
  for (let j = i; j < s.length; j++) {
    const c = s[j];
    if (inStr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') inStr = true;
    else if (c === "{" || c === "[") depth++;
    else if (c === "}" || c === "]") {
      depth--;
      if (depth === 0) return JSON.parse(s.slice(i, j + 1));
    }
  }
  return null;
}

const resolveText = (v, rows) =>
  typeof v === "string" && /^\$[0-9a-f]+$/.test(v) ? rows.get(v.slice(1)) ?? "" : v ?? "";

const clean = (t) =>
  String(t)
    .replace(/\r/g, "")
    .replace(/^O espaço\s*\n+/i, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

function slugify(t) {
  return t
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 70)
    .replace(/-[^-]*$/, (m) => (m.length < 4 ? "" : m));
}

const titleCase = (t) =>
  t.toLowerCase().replace(/(^|\s)(\p{L})/gu, (_, a, b) => a + b.toUpperCase());

// "MARÉ ALTA 105 · Flat ..." -> "Maré Alta". Sem prefixo, null.
function buildingFrom(publicName) {
  const [prefix, rest] = String(publicName).split(" · ");
  if (!rest) return null;
  const name = prefix.replace(/\b(apto?|apt|flat|unid\.?)\b.*$/i, "").replace(/[\s\d-]+$/, "").trim();
  return name ? titleCase(name) : null;
}

// Dicionário de comodidades do próprio motor (chave -> rótulo em português).
function amenityLabels(s) {
  const dict = {};
  const re = /"([a-z][a-z_]+)":"([^"\\]{2,60})"/g;
  for (const m of s.matchAll(re)) if (!(m[1] in dict)) dict[m[1]] = m[2];
  return dict;
}

const ROOM_PT = {
  bedroom: "Quarto",
  living_room: "Sala",
  bathroom: "Banheiro",
  kitchen: "Cozinha",
  balcony: "Varanda",
  pool: "Piscina",
};
const BED_PT = {
  double_bed: ["cama de casal", "camas de casal"],
  queen_bed: ["cama queen", "camas queen"],
  king_bed: ["cama king", "camas king"],
  single_bed: ["cama de solteiro", "camas de solteiro"],
  sofa_bed: ["sofá-cama", "sofás-cama"],
  bunk_bed: ["beliche", "beliches"],
};

async function listIds() {
  const xml = await (await get(`${ENGINE}/sitemap.xml`)).text();
  const ids = [...xml.matchAll(/\/pt-br\/roomType\/(\d+)</g)].map((m) => Number(m[1]));
  return [...new Set(ids)].sort((a, b) => a - b);
}

async function savePhoto(url, file) {
  const buf = Buffer.from(await (await get(url)).arrayBuffer());
  const img = sharp(buf).rotate().resize({ width: 1600, withoutEnlargement: true });
  const info = await img.webp({ quality: 72 }).toFile(file);
  return { width: info.width, height: info.height };
}

async function importFlat(id) {
  const html = await (await get(`${ENGINE}/pt-br/roomType/${id}`)).text();
  const s = decodeRsc(html);
  const rows = textRows(s);
  const wrap = readJsonAt(s, '{"initialData":');
  if (!wrap) throw new Error(`sem initialData no flat ${id}`);
  const d = wrap.initialData;
  const m = d.meta ?? {};
  const loc = m.localization ?? {};
  const labels = amenityLabels(s);
  // Os campos-base às vezes estão em inglês/espanhol; a versão pt-BR, quando
  // existe, fica em _translation.
  const pt = m._translation?.["pt-BR"] ?? {};
  const txt = (key) => clean(resolveText(pt[key], rows) || resolveText(m[key], rows));
  const city = String(loc.city ?? "").trim();

  const amenities = Object.entries(m.amenties ?? {})
    .filter(([k, v]) => v === true && k !== "undefined")
    .map(([k]) => labels[k])
    .filter(Boolean);

  const rooms = (m.detailRooms ?? []).map((r) => ({
    room: ROOM_PT[r.room] ?? null,
    beds: (r.beds ?? [])
      .filter((b) => BED_PT[b.bedType])
      .map((b) => `${b.bedCount} ${BED_PT[b.bedType][b.bedCount > 1 ? 1 : 0]}`),
  }));

  const title = (resolveText(pt.name, rows) || d.name).trim();
  const slug = `${slugify(title)}-${id}`;
  const dir = path.join(OUT_IMG, String(id));
  await fs.rm(dir, { recursive: true, force: true });
  await fs.mkdir(dir, { recursive: true });

  const gallery = (m.gallery ?? []).slice(0, MAX_PHOTOS);
  const photos = [];
  for (const [i, url] of gallery.entries()) {
    const name = `${String(i + 1).padStart(2, "0")}.webp`;
    const size = await savePhoto(url, path.join(dir, name));
    photos.push({ src: `/photos/flats/${id}/${name}`, ...size });
  }

  return {
    id,
    slug,
    title,
    building: buildingFrom(m.publicName),
    // Ipojuca é o município; o hóspede procura por Porto de Galinhas.
    destination: /ipojuca/i.test(city) ? "Porto de Galinhas" : city,
    city,
    state: String(loc.estate ?? "").trim(),
    shortLocation: txt("shortLocation") || null,
    // Arredondado (~100 m): mostra a região sem entregar o prédio exato.
    geo: loc.lat && loc.lng ? { lat: +(+loc.lat).toFixed(3), lng: +(+loc.lng).toFixed(3) } : null,
    roomClass: m.roomClass ?? null,
    capacity: d.maxOccupants ?? m.capacity ?? null,
    bedrooms: m.bedroomCount ?? null,
    bathrooms: m.bathroomCount ?? null,
    beds: m.bedCount ?? null,
    rooms: rooms.filter((r) => r.room),
    summary: txt("summary"),
    space: txt("space"),
    neighborhood: txt("neighborhood_overview"),
    houseRules: txt("house_rules"),
    checkIn: m.checkInTimeStart ? `${m.checkInTimeStart}h` : null,
    checkOut: m.checkOutTime != null ? `${m.checkOutTime}h` : null,
    amenities: [...new Set(amenities)],
    nearby: (m.googlePlaces ?? []).slice(0, 8).map((p) => ({
      name: String(p.name).trim(),
      type: p.type ?? "",
      distance: p.distance ?? "",
    })),
    photos,
    order: m.order ?? id,
  };
}

const ids = await listIds();
console.log(`Flats no motor: ${ids.join(", ")}`);
const flats = [];
for (const id of ids) {
  try {
    const f = await importFlat(id);
    flats.push(f);
    console.log(`ok ${id} · ${f.title} · ${f.photos.length} fotos`);
  } catch (e) {
    console.error(`erro no flat ${id}: ${e.message}`);
  }
}
flats.sort((a, b) => a.order - b.order);
await fs.writeFile(
  OUT_JSON,
  JSON.stringify({ importedAt: new Date().toISOString(), engine: ENGINE, flats }, null, 2) + "\n",
);
console.log(`Gravado ${flats.length} flats em lib/flats.json`);
