import type { Service, ServiceItem } from "@/config/services";
import { CheckIcon, ServiceGlyph } from "./icons";
import { reveal } from "./ui";

export function GlyphTile({ item, size = "md" }: { item: Pick<ServiceItem, "icon">; size?: "md" | "sm" }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center bg-chip-amber-bg text-brand-label ${
        size === "md" ? "size-12 rounded-[14px]" : "size-10 rounded-[12px]"
      }`}
    >
      <ServiceGlyph name={item.icon} size={size === "md" ? 24 : 20} />
    </span>
  );
}

/** Card grid for a service's main list (products, solutions, ...). */
export function ItemCards({ items, columns = 3 }: { items: ServiceItem[]; columns?: 2 | 3 }) {
  const min = columns === 3 ? "260px" : "300px";
  return (
    <ul
      className="grid gap-4 sm:gap-5"
      style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(${min}, 100%), 1fr))` }}
    >
      {items.map((item, i) => (
        <li key={item.title} {...reveal(i % 3)}>
          <div className="lift flex h-full gap-4 rounded-card bg-white p-5 shadow-card sm:p-6">
            <GlyphTile item={item} />
            <div className="min-w-0">
              <h3 className="text-[17px] leading-snug font-semibold">{item.title}</h3>
              {item.note && <p className="mt-1.5 text-[15px] leading-[1.55] text-muted">{item.note}</p>}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Compact two-column list with small icons. */
export function ItemList({ items }: { items: ServiceItem[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.title} className="flex items-center gap-3">
          <GlyphTile item={item} size="sm" />
          <span className="text-[15px] leading-snug font-semibold">
            {item.title}
            {item.note && item.note.length <= 45 && (
              <span className="block text-[13px] font-normal text-subtle">{item.note}</span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Pillars({ pillars }: { pillars: Service["pillars"] }) {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-card bg-white/10 lg:grid-cols-4">
      {pillars.map((p) => (
        <li
          key={p.title}
          className="flex flex-col items-center justify-start gap-3 bg-ceo-dark px-4 py-6 text-center text-ceo-text sm:px-6 sm:py-7"
        >
          <ServiceGlyph name={p.icon} size={28} className="shrink-0 text-gold" />
          <span className="max-w-[22ch] text-[15px] leading-snug font-semibold text-balance">{p.title}</span>
        </li>
      ))}
    </ul>
  );
}

export function CheckList({ points, tone = "light" }: { points: string[]; tone?: "light" | "dark" }) {
  return (
    <ul className="grid gap-3">
      {points.map((p) => (
        <li key={p} className="flex items-start gap-3">
          <span
            className={`mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full ${
              tone === "dark" ? "bg-gold text-gold-ink" : "bg-chip-green-bg text-chip-green"
            }`}
          >
            <CheckIcon size={14} strokeWidth={2.6} />
          </span>
          <span className="text-base leading-snug">{p}</span>
        </li>
      ))}
    </ul>
  );
}
