import Link from "next/link";
import { services, type Service } from "@/config/services";
import { ServiceTabs } from "../ServiceTabs";
import { ItemList } from "../ServiceBlocks";
import { buttonStyles, reveal } from "../ui";

function ServicePanel({ service }: { service: Service }) {
  return (
    <div className="grid gap-8 rounded-hero border border-border bg-white p-6 shadow-card sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
      <div className="flex flex-col">
        <p className="text-[15px] font-semibold text-brand-label">{service.title}</p>
        <h3 className="mt-3 text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.05] font-semibold tracking-[-0.035em]">
          {service.tagline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h3>
        {service.intro?.map((para) => (
          <p key={para} className="mt-5 text-[17px] leading-[1.6] text-muted">
            {para}
          </p>
        ))}
        {!service.intro && <p className="mt-5 text-[17px] leading-[1.6] text-muted">{service.summary}</p>}
        {service.highlight && (
          <p className="mt-5 rounded-card-sm bg-panel-blue-light px-5 py-4 text-[15px] leading-snug">
            <strong className="font-semibold">{service.highlight.title}</strong> {service.highlight.body}
          </p>
        )}
        <div className="mt-auto flex flex-wrap gap-3 pt-8">
          <Link href={`/services/${service.slug}`} className={`${buttonStyles.primary} px-6 py-3.5 text-base`}>
            <span className="sm:hidden">
              Learn more<span className="sr-only"> about {service.label}</span>
            </span>
            <span className="max-sm:hidden">Explore {service.label}</span>
            <span aria-hidden="true">→</span>
          </Link>
          <Link
            href={`/?service=${service.slug}#contact`}
            className={`${buttonStyles.white} border border-border px-6 py-3.5 text-base`}
          >
            Discuss with us
          </Link>
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold tracking-[0.08em] text-subtle uppercase">{service.primary.heading}</p>
        <div className="mt-5">
          <ItemList items={service.primary.items} />
        </div>
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="container-content pt-24 sm:pt-32">
      <h2 id="services-title" className="text-section" {...reveal()}>
        Everything your money needs, in one place.
      </h2>
      <p className="mt-6 max-w-[56ch] text-[19px] leading-[1.55] text-muted" {...reveal(1)}>
        One strategic partner for wealth management, investments, business finance, risk management
        and family office services.
      </p>
      <div className="mt-12" {...reveal(2)}>
        <ServiceTabs
          tabs={services.map((s) => ({ id: s.slug, label: s.label, icon: s.icon }))}
          panels={services.map((s) => (
            <ServicePanel key={s.slug} service={s} />
          ))}
        />
      </div>
    </section>
  );
}
