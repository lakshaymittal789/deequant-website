"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Adds .is-visible to [data-reveal] elements as they scroll into view. */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    (window as Window & { __reveal?: boolean }).__reveal = true;
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));

    // A hydration mismatch makes React replace or re-class revealed nodes; re-observe them so they don't stay hidden.
    const pending = (el: Element) => el.matches("[data-reveal]:not(.is-visible)");
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "attributes") {
          if (pending(m.target as Element)) io.observe(m.target as Element);
          continue;
        }
        for (const node of m.addedNodes) {
          if (!(node instanceof Element)) continue;
          if (pending(node)) io.observe(node);
          node.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => io.observe(el));
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
