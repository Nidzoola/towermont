import { useEffect } from "react";

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
};

type GalleryModalProps = {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
};

export function GalleryModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: GalleryModalProps) {
  const isOpen = activeIndex !== null && items.length > 0;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const currentIndex = activeIndex;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onChangeIndex((currentIndex + 1) % items.length);
      }
      if (e.key === "ArrowLeft") {
        onChangeIndex((currentIndex - 1 + items.length) % items.length);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  if (!current || activeIndex === null) return null;

  const prev = () => onChangeIndex((activeIndex - 1 + items.length) % items.length);
  const next = () => onChangeIndex((activeIndex + 1) % items.length);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={current.caption}
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-5xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex w-full items-center justify-between text-white">
          <span className="text-sm font-medium text-white/80">
            {activeIndex + 1} / {items.length} — {current.caption}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zatvori galeriju"
            className="rounded-lg bg-white/10 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            ✕ Zatvori
          </button>
        </div>

        <div className="relative flex w-full items-center justify-center overflow-hidden rounded-2xl bg-zinc-950">
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[78vh] w-full object-contain"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Prethodna slika"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/65 px-4 py-2.5 text-xl font-bold text-white transition hover:bg-brand-red"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Sljedeća slika"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/65 px-4 py-2.5 text-xl font-bold text-white transition hover:bg-brand-red"
              >
                ›
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
