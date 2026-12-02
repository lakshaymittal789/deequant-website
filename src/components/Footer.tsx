import Link from "next/link";
import { services } from "@/config/services";
import { footerNav, site } from "@/config/site";
import { Value, Wordmark } from "./ui";

const heading = "text-sm font-semibold tracking-[0.08em] text-subtle uppercase";
const link = "block py-1.5 text-[15px] text-ink no-underline hover:text-brand-label";

export function Footer() {
  const { contact, compliance } = site;
  return (
    <footer className="container-content pt-24 pb-12">
      <div className="grid gap-10 border-b border-border pb-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.8fr_1.3fr] lg:gap-12">
        <div>
          <Wordmark size="sm" />
          <p className="mt-5 max-w-[32ch] text-[15px] leading-[1.6] text-muted">{site.aboutLine}</p>
        </div>
        <nav aria-label="Services">
          <p className={heading}>Services</p>
          <ul className="mt-4">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className={link}>
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Footer">
          <p className={heading}>Company</p>
          <ul className="mt-4">
            {footerNav
              .filter((item) => item.label !== "Services")
              .map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
        <div>
          <p className={heading}>Contact</p>
          <address className="mt-4 text-[15px] leading-[1.7] text-muted not-italic">
            <a href={contact.phoneHref} className="block">
              {contact.phoneDisplay}
            </a>
            <a href={contact.phone2Href} className="block">
              {contact.phone2Display}
            </a>
            <a href={`mailto:${contact.email}`} className="block break-all">
              {contact.email}
            </a>
            <span className="mt-3 block">
              <Value>{contact.address}</Value>
            </span>
          </address>
        </div>
      </div>
      <p className="mt-7 max-w-[90ch] text-[13px] leading-[1.6] text-subtle">
        {compliance.riskDisclaimer} <Value>{compliance.registration}</Value>
      </p>
      <p className="mt-3 text-[13px] text-subtle">
        © {site.copyrightYear} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
