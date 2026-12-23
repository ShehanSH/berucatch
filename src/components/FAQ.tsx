"use client";

import { useState } from "react";
import type { FaqItem } from "@/data/faq";

export function FAQ({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-ocean/10 rounded-[2rem] bg-foam ring-1 ring-ocean/10">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span className="font-medium text-ocean-deep">{item.question}</span>
                <span className="text-sunset" aria-hidden>
                  {isOpen ? "–" : "+"}
                </span>
              </button>
            </h3>
            {isOpen ? <p className="px-6 pb-5 text-sm leading-7 text-ink">{item.answer}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
