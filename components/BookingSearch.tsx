"use client";

import { useState } from "react";
import { MapPin, CalendarDays, User, Search, Minus, Plus } from "lucide-react";
import { DESTINOS_FLATS } from "@/lib/booking";

// Busca em /flats. Os nomes checkin, checkout e adults são os mesmos que o
// motor da Ayrton lê, e seguem para o widget de reserva de cada flat.

const field =
  "flex items-center gap-3 border-border px-4 py-2 lg:border-r lg:last:border-r-0";
const label = "text-[11px] font-semibold uppercase tracking-wider text-ink-soft";

const addDays = (iso: string, n: number) => {
  const d = new Date(`${iso}T12:00:00`);
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};

type Defaults = { destino?: string; checkin?: string; checkout?: string; adults?: string };

export default function BookingSearch({
  defaults = {},
  action = "/flats",
}: {
  defaults?: Defaults;
  action?: string;
}) {
  const [guests, setGuests] = useState(Number(defaults.adults) || 2);
  const [checkin, setCheckin] = useState(defaults.checkin ?? "");
  const [checkout, setCheckout] = useState(defaults.checkout ?? "");
  const today = new Date().toISOString().slice(0, 10);

  return (
    <form
      action={action}
      method="get"
      className="grid gap-2 rounded-[28px] bg-white p-3 shadow-[0_4px_14px_rgba(0,0,0,0.12)] lg:grid-cols-[1.2fr_1fr_1fr_1fr_auto] lg:items-center lg:p-2.5 lg:pl-3"
    >
      <label className={field}>
        <MapPin className="h-5 w-5 shrink-0 text-orange" aria-hidden />
        <span className="flex-1 leading-tight">
          <span className={label}>Destino</span>
          <select
            name="destino"
            defaultValue={defaults.destino ?? ""}
            className="block w-full bg-transparent text-[15px] text-ink outline-none"
          >
            <option value="">Todos os destinos</option>
            {DESTINOS_FLATS.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.nome}
              </option>
            ))}
          </select>
        </span>
      </label>

      <label className={field}>
        <CalendarDays className="h-5 w-5 shrink-0 text-orange" aria-hidden />
        <span className="flex-1 leading-tight">
          <span className={label}>Check-in</span>
          <input
            type="date"
            name="checkin"
            min={today}
            value={checkin}
            onChange={(e) => {
              const v = e.target.value;
              setCheckin(v);
              if (v && (!checkout || checkout <= v)) setCheckout(addDays(v, 2));
            }}
            aria-label="Check-in"
            className="block w-full bg-transparent text-[15px] text-ink outline-none"
          />
        </span>
      </label>

      <label className={field}>
        <CalendarDays className="h-5 w-5 shrink-0 text-orange" aria-hidden />
        <span className="flex-1 leading-tight">
          <span className={label}>Check-out</span>
          <input
            type="date"
            name="checkout"
            min={checkin ? addDays(checkin, 1) : today}
            value={checkout}
            onChange={(e) => setCheckout(e.target.value)}
            aria-label="Check-out"
            className="block w-full bg-transparent text-[15px] text-ink outline-none"
          />
        </span>
      </label>

      <div className={field}>
        <User className="h-5 w-5 shrink-0 text-orange" aria-hidden />
        <span className="flex-1 leading-tight">
          <span className={label}>Hóspedes</span>
          <span className="flex items-center justify-between gap-2 whitespace-nowrap text-[15px] text-ink">
            <button
              type="button"
              aria-label="Menos um hóspede"
              onClick={() => setGuests((g) => Math.max(1, g - 1))}
              className="rounded-full border border-border p-1 hover:bg-sand"
            >
              <Minus className="h-3 w-3" />
            </button>
            {guests} {guests === 1 ? "hóspede" : "hóspedes"}
            <button
              type="button"
              aria-label="Mais um hóspede"
              onClick={() => setGuests((g) => Math.min(8, g + 1))}
              className="rounded-full border border-border p-1 hover:bg-sand"
            >
              <Plus className="h-3 w-3" />
            </button>
          </span>
          <input type="hidden" name="adults" value={guests} />
        </span>
      </div>

      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-[24px] bg-bronze px-8 py-3.5 text-[15px] font-semibold text-white hover:brightness-95"
      >
        Buscar flats
        <Search className="h-4 w-4" aria-hidden />
      </button>
    </form>
  );
}
