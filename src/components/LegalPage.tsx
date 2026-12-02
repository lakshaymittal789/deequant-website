import type { ReactNode } from "react";
import { site } from "@/config/site";
import { Value } from "./ui";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="container-content pt-10 sm:pt-16">
      <div className="max-w-[72ch]">
        <p
          role="note"
          className="inline-block rounded-pill bg-chip-amber-bg px-4 py-1.5 text-sm font-semibold text-chip-amber"
        >
          Draft – review with legal
        </p>
        <h1 className="mt-6 text-section">{title}</h1>
        <p className="mt-4 text-[15px] text-subtle">
          Last updated: <Value>{site.legal.lastUpdated}</Value>
        </p>
        <div className="mt-10 space-y-5 text-[17px] leading-[1.7] text-muted [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-2 [&_h2]:pt-6 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-[-0.02em] [&_h2]:text-ink [&_li]:mt-2 [&_strong]:text-ink [&_ul]:list-disc [&_ul]:pl-6">
          {children}
        </div>
      </div>
    </article>
  );
}
