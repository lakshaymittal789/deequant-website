import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckList, GlyphTile, ItemCards, Pillars } from "@/components/ServiceBlocks";
import { PhoneIcon, ServiceGlyph } from "@/components/icons";
import { buttonStyles, reveal } from "@/components/ui";
import { getService, services } from "@/config/services";
import { site } from "@/config/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: `${service.tagline.join(" ")} ${service.summary}`,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: `${service.title} | ${site.name}`, url: `/services/${service.slug}` },
  };
}

// Extra regulatory notes shown on specific pages. DRAFT – review with legal.
const notes: Record<string, string> = {
  "wealth-management": site.compliance.riskDisclaimer,
  "fund-raising":
    "Loan approval, interest rates and terms are at the sole discretion of the lending bank or NBFC.",
  "risk-management":
    "Insurance is the subject matter of solicitation. Please read policy documents carefully before buying.",
};

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug);
  const contactHref = `/?service=${service.slug}#contact`;

  return (
    <>
      {/* Hero */}
      <section className="container-content pt-8 sm:pt-12">
        <nav aria-label="Breadcrumb" className="text-sm text-subtle">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="text-subtle hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/#services" className="text-subtle hover:text-ink">
                Services
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">
              {service.label}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div className="motion-safe:animate-hero-in">
            <p className="inline-flex items-center gap-2 text-[15px] font-semibold text-brand-label">
              <ServiceGlyph name={service.icon} size={20} />
              Services
            </p>
            <h1 className="mt-4 text-section">{service.title}</h1>
            <p className="mt-6 text-[clamp(1.375rem,2.4vw,1.875rem)] leading-[1.2] font-semibold tracking-[-0.025em] text-brand-brown">
              {service.tagline.join(" ")}
            </p>
            {service.intro?.map((para) => (
              <p key={para} className="mt-5 max-w-[58ch] text-lead-sm text-muted">
                {para}
              </p>
            ))}
            {service.keywords && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {service.keywords.map((k) => (
                  <li key={k} className="rounded-pill bg-surface px-4 py-2 text-sm font-semibold text-ink">
                    {k}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href={contactHref} className={`${buttonStyles.primary} px-8 py-4 text-[17px]`}>
                Book a consultation
              </Link>
              <a
                href={site.contact.phoneHref}
                className={`${buttonStyles.white} border border-border px-7 py-4 text-[17px]`}
              >
                <PhoneIcon size={18} />
                Call {site.contact.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="rounded-panel bg-panel-blue p-6 shadow-panel sm:p-9" {...reveal(1)}>
            <div className="rounded-card bg-white p-6 shadow-card sm:p-7">
              <p className="text-sm font-semibold tracking-[0.08em] text-subtle uppercase">At a glance</p>
              <ul className="mt-4 divide-y divide-divider">
                {service.primary.items.slice(0, 6).map((item) => (
                  <li key={item.title} className="flex items-center gap-3 py-3 first:pt-1 last:pb-0">
                    <GlyphTile item={item} size="sm" />
                    <span className="text-[15px] font-semibold">{item.title}</span>
                  </li>
                ))}
              </ul>
              {service.primary.items.length > 6 && (
                <p className="mt-4 text-sm text-subtle">
                  +{service.primary.items.length - 6} more below
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Primary list */}
      <section aria-labelledby="primary-title" className="container-content pt-20 sm:pt-28">
        <h2 id="primary-title" className="text-[clamp(1.875rem,3.6vw,2.75rem)] leading-[1.05] font-semibold tracking-[-0.035em]" {...reveal()}>
          {service.primary.heading}
        </h2>
        <div className="mt-10">
          <ItemCards items={service.primary.items} />
        </div>
      </section>

      {/* Highlight band (e.g. lender network) */}
      {service.highlight && (
        <section className="container-content pt-16 sm:pt-20" aria-label="Our network">
          <div
            className="grid items-center gap-8 rounded-panel bg-ceo-dark p-8 text-ceo-text shadow-panel sm:p-12 lg:grid-cols-[1.2fr_1fr]"
            {...reveal()}
          >
            <div>
              <p className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em]">
                {service.highlight.title}
              </p>
              {service.highlight.body && <p className="mt-3 text-lg text-ceo-meta">{service.highlight.body}</p>}
            </div>
            {service.highlight.points && <CheckList points={service.highlight.points} tone="dark" />}
          </div>
        </section>
      )}

      {/* Secondary list */}
      {service.secondary && (
        <section aria-labelledby="secondary-title" className="container-content pt-20 sm:pt-28">
          <h2 id="secondary-title" className="text-[clamp(1.875rem,3.6vw,2.75rem)] leading-[1.05] font-semibold tracking-[-0.035em]" {...reveal()}>
            {service.secondary.heading}
          </h2>
          <div className="mt-10">
            <ItemCards items={service.secondary.items} columns={2} />
          </div>
        </section>
      )}

      {/* Audience */}
      {service.audience && (
        <section aria-labelledby="audience-title" className="container-content pt-20 sm:pt-28">
          <div className="rounded-panel bg-panel-blue-light p-8 sm:p-12" {...reveal()}>
            <h2 id="audience-title" className="text-2xl font-semibold tracking-[-0.02em]">
              {service.audience.heading}
            </h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {service.audience.groups.map((g) => (
                <li key={g} className="rounded-pill bg-white px-5 py-2.5 text-base font-semibold shadow-soft">
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Quote + pillars */}
      <section className="container-content pt-20 sm:pt-28" aria-label="Our approach">
        {service.quote && (
          <figure className="mb-12 border-l-4 border-gold pl-6 sm:pl-10" {...reveal()}>
            <blockquote className="text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.15] font-semibold tracking-[-0.03em]">
              {service.quote.text.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </blockquote>
            {service.quote.sub && <figcaption className="mt-4 text-lg text-muted">{service.quote.sub}</figcaption>}
          </figure>
        )}
        <div {...reveal(1)}>
          <Pillars pillars={service.pillars} />
        </div>
        {notes[service.slug] && (
          <p className="mt-6 max-w-[90ch] text-[13px] leading-[1.6] text-subtle">{notes[service.slug]}</p>
        )}
      </section>

      {/* CTA */}
      <section className="container-content pt-20 sm:pt-28" aria-labelledby="cta-title">
        <div
          className="flex flex-wrap items-center justify-between gap-8 rounded-panel bg-panel-blue p-8 shadow-panel sm:p-14"
          {...reveal()}
        >
          <div className="max-w-[40ch]">
            <h2 id="cta-title" className="text-contact">
              Talk to Our Team about {service.label}.
            </h2>
          </div>
          <div className="flex w-full max-w-[340px] flex-col gap-3">
            <Link href={contactHref} className={`${buttonStyles.primary} px-7 py-[18px] text-lg`}>
              Book a consultation
            </Link>
            <a
              href={site.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonStyles.white} px-7 py-[18px] text-lg`}
            >
              Message on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      {/* Other services */}
      <section aria-labelledby="others-title" className="container-content pt-20 sm:pt-28">
        <h2 id="others-title" className="text-2xl font-semibold tracking-[-0.02em]" {...reveal()}>
          Explore our other services
        </h2>
        <ul className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(min(250px,100%),1fr))] gap-4">
          {others.map((s, i) => (
            <li key={s.slug} {...reveal(i)}>
              <Link
                href={`/services/${s.slug}`}
                className="lift group flex h-full flex-col rounded-card border border-border bg-white p-6 text-ink no-underline shadow-soft hover:text-ink"
              >
                <GlyphTile item={s} />
                <span className="mt-4 text-lg font-semibold">{s.label}</span>
                <span className="mt-1.5 text-[15px] leading-[1.55] text-muted">{s.summary}</span>
                <span className="mt-4 text-[15px] font-semibold text-brand-brown">
                  Learn more <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
