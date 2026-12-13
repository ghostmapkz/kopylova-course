"use client";

import { useState } from "react";
import { FaqItem } from "@/data/courses";

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIds, setOpenIds] = useState<number[]>(items.length > 0 ? [items[0].id] : []);

  const toggleItem = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const panelId = `faq-panel-${item.id}`;

        return (
          <div key={item.id} className="surface-card overflow-hidden rounded-2xl transition-colors">
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-semibold text-(--color-text-main) transition-colors hover:bg-(--color-bg-page) hover:text-(--color-primary)"
            >
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-base font-bold transition-transform duration-200 ${
                  isOpen
                    ? "bg-(--color-primary) text-white"
                    : "bg-(--color-accent-soft) text-(--color-primary)"
                }`}
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>

            {isOpen && (
              <div
                id={panelId}
                className="card-enter border-t border-(--color-border) px-5 pb-4 pt-3 text-sm leading-relaxed text-(--color-text-muted)"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
