"use client";

import { useState } from "react";
import Image from "next/image";
import { Images } from "lucide-react";

type Photo = { src: string; width: number; height: number };

export default function FlatGallery({ photos, title }: { photos: Photo[]; title: string }) {
  const [all, setAll] = useState(false);
  const [main, ...rest] = photos;
  if (!main) return null;

  return (
    <div>
      <div className="relative grid gap-2 sm:grid-cols-4 sm:grid-rows-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] sm:col-span-2 sm:row-span-2 sm:aspect-auto sm:min-h-[440px]">
          <Image src={main.src} alt={title} fill priority sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
        </div>
        {rest.slice(0, 4).map((p, i) => (
          <div key={p.src} className="relative hidden aspect-[4/3] overflow-hidden rounded-[10px] sm:block">
            <Image src={p.src} alt={`${title}, foto ${i + 2}`} fill sizes="25vw" className="object-cover" />
          </div>
        ))}
        {photos.length > 5 && !all && (
          <button
            type="button"
            onClick={() => setAll(true)}
            className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-[14px] font-medium text-ink shadow hover:bg-white"
          >
            <Images className="h-4 w-4" aria-hidden />
            Ver as {photos.length} fotos
          </button>
        )}
      </div>

      {all && (
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {photos.slice(5).map((p, i) => (
            <div key={p.src} className="relative aspect-[4/3] overflow-hidden rounded-[10px]">
              <Image src={p.src} alt={`${title}, foto ${i + 6}`} fill sizes="(min-width: 640px) 33vw, 50vw" className="object-cover" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
