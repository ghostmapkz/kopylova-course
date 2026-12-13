"use client";

import { useState } from "react";
import { FaqItem } from "@/data/courses";

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<number | null>(items[0]?.id ?? null);

  const toggleItem = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className="surface-card overflow-hidden rounded-2xl transition-colors"
          >
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-semibold text-[var(--color-text-main)] transition-colors hover:bg-[var(--color-bg-page)] hover:text-[var(--color-primary)]"
            >
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-base font-bold transition-transform duration-200 ${
                  isOpen
                    ? "rotate-180 bg-[var(--color-primary)] text-white"
                    : "bg-[var(--color-accent-soft)] text-[var(--color-primary)]"
                }`}
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>

            {isOpen && (
              <div
                id={panelId}
                className="card-enter border-t border-[var(--color-border)] px-5 pb-4 pt-3 text-sm leading-relaxed text-[var(--color-text-muted)]"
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