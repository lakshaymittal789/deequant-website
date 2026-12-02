"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { GlyphName } from "@/config/services";
import { ServiceGlyph } from "./icons";

type Tab = { id: string; label: string; icon: GlyphName };

/**
 * Accessible tabs (WAI-ARIA tabs pattern): arrow keys / Home / End move
 * between tabs. All panels are server-rendered, so content is in the HTML for
 * search engines; inactive panels are hidden.
 */
export function ServiceTabs({ tabs, panels }: { tabs: Tab[]; panels: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function select(i: number) {
    setActive(i);
    const el = tabRefs.current[i];
    el?.focus();
    // On narrow screens the tab row scrolls sideways; keep the active tab visible.
    el?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = tabs.length - 1;
    const next =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next !== null) {
      e.preventDefault();
      select(next);
    }
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Our services"
        className="-mx-6 flex snap-x scroll-px-6 gap-2 overflow-x-auto px-6 pt-1 pb-3 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:gap-3 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {tabs.map((tab, i) => {
          const selected = i === active;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`inline-flex shrink-0 snap-start items-center gap-2 rounded-pill whitespace-nowrap px-4 py-2.5 text-[15px] font-semibold transition-[background-color,color,box-shadow] duration-200 sm:px-5 sm:py-3 ${
                selected
                  ? "bg-ink text-white shadow-card"
                  : "border border-border bg-white text-ink shadow-soft hover:border-ink"
              }`}
            >
              <ServiceGlyph name={tab.icon} size={18} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {panels.map((panel, i) => (
        <div
          key={tabs[i].id}
          id={`panel-${tabs[i].id}`}
          role="tabpanel"
          aria-labelledby={`tab-${tabs[i].id}`}
          hidden={i !== active}
          tabIndex={0}
          className="mt-4 rounded-hero outline-offset-4 motion-safe:animate-panel-in sm:mt-8"
        >
          {panel}
        </div>
      ))}
    </div>
  );
}
