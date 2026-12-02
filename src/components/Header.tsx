"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { services } from "@/config/services";
import { nav, site } from "@/config/site";
import { ChevronIcon, CloseIcon, MenuIcon, ServiceGlyph } from "./icons";
import { Wordmark, buttonStyles } from "./ui";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const servicesBtnRef = useRef<HTMLButtonElement>(null);
  const servicesRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation (state adjusted during render, per React docs).
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setOpen(false);
    setServicesOpen(false);
  }

  // Mobile menu: Escape closes, and it closes when resizing to desktop.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  // Desktop services dropdown: Escape or clicking outside closes it.
  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        servicesBtnRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [servicesOpen]);

  const close = () => setOpen(false);
  const navLink = "block py-2.5 text-ink no-underline hover:text-brand-label";

  return (
    <header
      className={`sticky top-0 z-40 bg-white/94 backdrop-blur-md transition-shadow duration-300 ${
        scrolled || open ? "shadow-header" : ""
      }`}
    >
      <div className="container-content flex items-center justify-between gap-4 py-4 lg:gap-8">
        <Link href="/#top" className="text-ink no-underline hover:text-ink">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-base font-medium xl:gap-8">
            {nav.map((item) =>
              item.label === "Services" ? (
                <li key={item.href} ref={servicesRef} className="relative">
                  <button
                    ref={servicesBtnRef}
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="services-menu"
                    onClick={() => setServicesOpen((v) => !v)}
                    className="flex items-center gap-1 py-2.5 font-medium text-ink hover:text-brand-label"
                  >
                    Services
                    <ChevronIcon
                      size={16}
                      className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    id="services-menu"
                    hidden={!servicesOpen}
                    className="absolute top-full left-1/2 mt-3 w-[min(560px,90vw)] -translate-x-1/2 rounded-card border border-border bg-white p-3 shadow-lift motion-safe:animate-panel-in"
                  >
                    <ul className="grid gap-1">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}`}
                            onClick={() => setServicesOpen(false)}
                            className="flex items-start gap-3 rounded-[16px] p-3 text-ink no-underline transition-colors hover:bg-surface hover:text-ink"
                          >
                            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-chip-amber-bg text-brand-label">
                              <ServiceGlyph name={s.icon} size={20} />
                            </span>
                            <span>
                              <span className="block text-[15px] font-semibold">{s.title}</span>
                              <span className="mt-0.5 block text-[13px] leading-snug font-normal text-subtle">
                                {s.summary}
                              </span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/#services"
                      onClick={() => setServicesOpen(false)}
                      className="mt-1 block rounded-[16px] border-t border-divider px-3 pt-3 pb-2 text-sm font-semibold text-brand-brown no-underline"
                    >
                      All services overview →
                    </Link>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} className={navLink}>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <a
            href={site.contact.phoneHref}
            className="hidden py-2.5 text-base font-medium text-ink no-underline hover:text-brand-label xl:block"
          >
            {site.contact.phoneDisplay}
          </a>
          <Link href="/#contact" className={`${buttonStyles.gold} px-[26px] py-3.5 text-base max-sm:hidden`}>
            Book a call
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-pill text-ink hover:bg-surface lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <CloseIcon size={26} /> : <MenuIcon size={26} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="max-h-[calc(100dvh-80px)] overflow-y-auto border-t border-divider bg-white shadow-[0_12px_24px_-12px_rgba(26,23,20,0.18)] lg:hidden"
      >
        <nav aria-label="Mobile" className="container-content py-4">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href} className="border-b border-divider">
                <Link
                  href={item.href}
                  onClick={close}
                  className="block py-4 text-lg font-medium text-ink no-underline hover:text-brand-label"
                >
                  {item.label}
                </Link>
                {item.label === "Services" && (
                  <ul className="-mt-1 grid gap-0.5 pb-3 pl-1">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          onClick={close}
                          className="flex items-center gap-3 rounded-[12px] px-2 py-2.5 text-base text-ink no-underline hover:bg-surface hover:text-ink"
                        >
                          <ServiceGlyph name={s.icon} size={18} className="text-brand-label" />
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-3 pb-2 sm:flex-row sm:items-center">
            <Link href="/#contact" onClick={close} className={`${buttonStyles.gold} px-6 py-3.5 text-base`}>
              Book a call
            </Link>
            <a
              href={site.contact.phoneHref}
              className="py-3 text-center text-base font-medium text-ink no-underline sm:px-4"
            >
              Call {site.contact.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
