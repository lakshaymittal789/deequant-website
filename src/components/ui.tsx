import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { isPlaceholder, site } from "@/config/site";
import type { ChipTone } from "@/config/sample-portfolio";
import { images } from "@/lib/images";

/** Renders a value; if it's still a [placeholder], highlights it so it can't ship unnoticed. */
export function Value({ children }: { children: string }) {
  if (!isPlaceholder(children)) return <>{children}</>;
  return (
    <mark className="rounded-[4px] bg-chip-amber-bg px-1 text-chip-amber" data-placeholder>
      {children}
    </mark>
  );
}

const chipTones: Record<ChipTone, string> = {
  green: "bg-chip-green-bg text-chip-green",
  blue: "bg-chip-blue-bg text-chip-blue",
  amber: "bg-chip-amber-bg text-chip-amber",
};

export function Chip({ tone, children }: { tone: ChipTone; children: ReactNode }) {
  return (
    <span
      className={`shrink-0 rounded-pill px-3 py-[5px] text-sm font-semibold whitespace-nowrap ${chipTones[tone]}`}
    >
      {children}
    </span>
  );
}

const buttonBase =
  "inline-flex items-center justify-center gap-3 rounded-pill font-semibold no-underline transition-[background-color,box-shadow,transform,color] duration-200 ease-out hover:-translate-y-px active:translate-y-0";

export const buttonStyles = {
  primary: `${buttonBase} bg-brand-brown text-white shadow-brown hover:bg-brand-brown-hover hover:text-white hover:shadow-lift`,
  gold: `${buttonBase} bg-gold text-gold-ink shadow-soft hover:bg-gold-hover hover:text-gold-ink hover:shadow-gold`,
  white: `${buttonBase} bg-white text-ink shadow-soft hover:text-ink hover:shadow-card`,
  outlineDark: `${buttonBase} border border-ceo-border text-ceo-text hover:border-ceo-meta hover:bg-white/10 hover:text-ceo-text`,
};

/**
 * Spread onto an element to fade it up as it scrolls into view.
 * `step` staggers siblings (90 ms each). Don't combine with `lift` on the
 * same element; put the lift on an inner card instead.
 */
export function reveal(step = 0) {
  return {
    "data-reveal": "",
    style: { "--d": `${step * 90}ms` } as CSSProperties,
  };
}

export function Wordmark({ size = "md" }: { size?: "md" | "sm" }) {
  return (
    <span className="flex items-center gap-3">
      <Image
        src={images.logoMark}
        alt=""
        className={size === "md" ? "h-11 w-auto" : "h-10 w-auto"}
        sizes="64px"
        preload={size === "md"}
      />
      <span className="flex flex-col leading-[1.05]">
        <span
          className={`font-bold tracking-[-0.03em] text-ink ${size === "md" ? "text-2xl" : "text-[22px]"}`}
        >
          {site.shortName}
        </span>
        <span className="text-xs font-medium tracking-[0.01em] text-wordmark-sub">
          {site.tagline}
        </span>
      </span>
    </span>
  );
}
