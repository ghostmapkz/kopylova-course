"use client";

import { useState, PointerEvent } from "react";
import { BENEFIT_SLIDES } from "@/data/courses";

export default function BenefitsSwipe() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragStartX, setDragStartX] = useState<number | null>(null);

  const total = BENEFIT_SLIDES.length;
  const current = BENEFIT_SLIDES[activeIndex];

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    setDragStartX(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStartX === null) return;
    const diff = e.clientX - dragStartX;
    setDragStartX(null);
    if (diff < -40) goNext();
    if (diff > 40) goPrev();
  };

  const toneBg: Record<string, string> = {
    mint: "bg-(--color-tone-mint)",
    sand: "bg-(--color-tone-sand)",
    sky: "bg-(--color-tone-sky)",
    peach: "bg-(--color-accent-soft)",
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="surface-card card-enter select-none rounded-3xl p-5 sm:p-7 touch-pan-y"
      >
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div
            className={`${toneBg[current.tone]} flex h-36 w-full sm:w-52 shrink-0 items-center justify-center rounded-2xl p-4`}
          >
            <img
              src={current.image}
              alt={current.alt}
              className="max-h-24 w-auto object-contain"
            />
          </div>

          <div className="flex-1 text-left">
            <span className="inline-block rounded-full bg-(--color-bg-subtle) px-3 py-1 text-xs font-semibold text-(--color-text-muted) mb-2">
              {current.tag} · {activeIndex + 1} / {total}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-(--color-text-main) mb-2">
              {current.title}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-(--color-text-muted)">
              {current.description}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {BENEFIT_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Show benefit ${idx + 1}: ${slide.title}`}
              aria-pressed={idx === activeIndex}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all ${
                idx === activeIndex
                  ? "w-7 bg-(--color-primary)"
                  : "w-2.5 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous benefit card"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-(--color-border) bg-white text-base font-bold text-(--color-text-main) transition-colors hover:border-(--color-primary) hover:text-(--color-primary) active:scale-[0.97]"
          >
            ←
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next benefit card"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-(--color-border) bg-white text-base font-bold text-(--color-text-main) transition-colors hover:border-(--color-primary) hover:text-(--color-primary) active:scale-[0.97]"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
