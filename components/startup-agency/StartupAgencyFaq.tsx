"use client";

import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { faqItems } from "@/lib/startup-agency/content";
import { cn } from "@/lib/utils";

type FaqItem = { q: string; a: string };

type Props = {
  items?: readonly FaqItem[];
  /** Open the first item by default */
  defaultOpen?: boolean;
  className?: string;
};

export function StartupAgencyFaq({
  items = faqItems,
  defaultOpen = true,
  className,
}: Props) {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(defaultOpen && items.length ? 0 : null);

  return (
    <div className={cn("mx-auto w-full max-w-3xl", className)}>
      <div className="overflow-hidden rounded-2xl border border-sa-border bg-sa-surface/25">
        {items.map((item, i) => {
          const isOpen = open === i;
          const panelId = `${baseId}-panel-${i}`;
          const buttonId = `${baseId}-button-${i}`;

          return (
            <div
              key={item.q}
              className={cn(
                "border-b border-sa-border/80 last:border-b-0",
                isOpen && "bg-sa-surface/40",
              )}
            >
              <h3 className="m-0">
                <button
                  type="button"
                  id={buttonId}
                  className="sa-pressable flex w-full min-h-11 items-start justify-between gap-3 px-4 py-3.5 text-left md:px-5 md:py-4"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="font-heading text-[15px] font-semibold leading-snug text-white md:text-base">
                    <span className="mr-2 tabular-nums text-sa-primary/80" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.q}
                  </span>
                  <span
                    className={cn(
                      "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition",
                      isOpen
                        ? "border-sa-primary/50 bg-sa-primary/15 text-sa-primary"
                        : "border-sa-border text-sa-muted",
                    )}
                    aria-hidden
                  >
                    {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={cn(
                  "grid transition-[grid-template-rows] duration-200 ease-out",
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <p className="px-4 pb-4 pl-[3.25rem] text-sm leading-relaxed text-sa-muted md:px-5 md:pb-4 md:pl-[3.5rem] md:text-[15px]">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
