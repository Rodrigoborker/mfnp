"use client";

import { useState } from "react";
import { Heart } from "lucide-react";

export default function FavoriteButton({ label }: { label: string }) {
  const [on, setOn] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={`Favoritar ${label}`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setOn((v) => !v);
      }}
      className="shrink-0 p-1 text-ink-soft hover:text-orange"
    >
      <Heart className={`h-5 w-5 ${on ? "fill-orange text-orange" : ""}`} />
    </button>
  );
}
