import { useState } from "react";
import { GalleryModal, type GalleryItem } from "./GalleryModal";

type GallerySectionProps = {
  items: GalleryItem[];
};

export function GallerySection({ items }: GallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});

  return (
    <section id="galerija" className="py-16">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold text-brand-black">Galerija</h2>
        <p className="mt-1 text-sm text-gray-600">
          Klikni na sliku za povećanje i listanje.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => {
          const isBroken = Boolean(brokenIds[item.id]);

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-gray-200 bg-zinc-900 text-left shadow-sm transition hover:border-brand-red"
            >
              {!isBroken ? (
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  onError={() =>
                    setBrokenIds((prev) => ({ ...prev, [item.id]: true }))
                  }
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-950 p-4 text-center text-white">
                  <span className="text-xs uppercase tracking-wider text-brand-red font-bold">
                    Slika nedostupna
                  </span>
                  <span className="mt-1 text-sm font-semibold">{item.caption}</span>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 text-sm font-semibold text-white">
                {item.caption}
              </div>
            </button>
          );
        })}
      </div>

      <GalleryModal
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
