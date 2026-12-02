import Image from "next/image";
import { site } from "@/config/site";
import { images } from "@/lib/images";
import { buttonStyles } from "../ui";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="container-content flex flex-wrap items-center gap-12 pt-10 pb-20 sm:pt-[72px] sm:pb-24"
    >
      <div className="min-w-0 flex-[1_1_480px] motion-safe:animate-hero-in">
        <h1 id="hero-title" className="text-display">
          Your wealth, thoughtfully managed.
        </h1>
        <p className="mt-8 max-w-[34ch] text-lead text-muted">
          We bring your investments, insurance, taxes and family goals into one clear plan, guided
          personally by a Chartered Wealth Manager® (USA).
        </p>
        <div className="mt-11 flex flex-wrap items-center gap-6">
          <a href="#contact" className={`${buttonStyles.primary} px-9 py-5 text-lg`}>
            Book a consultation
          </a>
          <div className="flex items-center gap-3">
            <Image
              src={images.ceo}
              alt={site.ceo.name}
              width={52}
              height={52}
              sizes="52px"
              className="size-[52px] rounded-full border-[3px] border-white object-cover shadow-[0_0_0_1px_var(--color-border),var(--shadow-soft)]"
            />
            <span className="text-[15px] leading-[1.35] text-ink">
              Speak directly with
              <br />
              {site.ceo.name}
            </span>
          </div>
        </div>
      </div>
      <div className="min-w-0 flex-[1_1_440px]">
        <Image
          src={images.family}
          alt="A smiling family of four sitting together"
          sizes="(min-width: 1200px) 560px, (min-width: 1024px) 46vw, calc(100vw - 48px)"
          fetchPriority="high"
          loading="eager"
          className="block h-auto w-full rounded-hero shadow-photo"
        />
      </div>
    </section>
  );
}
