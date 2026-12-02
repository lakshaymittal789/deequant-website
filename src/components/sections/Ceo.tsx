import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { images } from "@/lib/images";
import { CheckIcon, PhoneIcon } from "../icons";
import { buttonStyles, reveal } from "../ui";

export function Ceo() {
  const { ceo, contact } = site;
  return (
    <section id="ceo" aria-labelledby="ceo-title" className="container-content pt-24 sm:pt-32">
      <div className="group flex flex-wrap overflow-clip rounded-panel bg-ceo-dark text-ceo-text shadow-panel" {...reveal()}>
        {/* Portrait in a fixed frame so a long bio never stretches (and crops) the photo. */}
        <div className="min-w-0 flex-[1_1_380px] p-[clamp(16px,2.5vw,32px)] pb-0 md:pb-[clamp(16px,2.5vw,32px)]">
          <div className="relative aspect-square overflow-hidden rounded-card bg-ceo-panel sm:aspect-[4/5] md:sticky md:top-28">
            <Image
              src={images.ceo}
              alt={`Portrait of ${ceo.name}`}
              fill
              sizes="(min-width: 1200px) 400px, (min-width: 900px) 36vw, calc(100vw - 80px)"
              placeholder="blur"
              className="object-cover object-[50%_20%] transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
            />
          </div>
        </div>
        <div className="flex min-w-0 flex-[999_1_460px] flex-col justify-center p-[clamp(28px,5vw,72px)]">
          <p className="text-base font-semibold text-gold">Meet our CEO</p>
          <h2 id="ceo-title" className="mt-3.5 text-ceo">
            {ceo.name}
          </h2>
          <p className="mt-3 text-lg text-ceo-meta">{ceo.role}</p>
          <p className="mt-2 text-base font-semibold text-gold">{ceo.qualifications}</p>
          {ceo.bio.map((para, i) => (
            <p
              key={i}
              className={`${i === 0 ? "mt-8" : "mt-[18px]"} max-w-[52ch] text-lg leading-[1.65] text-ceo-body`}
            >
              {para}
            </p>
          ))}
          <ul className="mt-8 grid max-w-[60ch] gap-3 border-t border-white/10 pt-7 sm:grid-cols-2">
            {ceo.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-[15px] leading-snug text-ceo-body">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-gold text-gold-ink">
                  <CheckIcon size={12} strokeWidth={3} />
                </span>
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/#contact" className={`${buttonStyles.gold} px-[30px] py-4 text-[17px]`}>
              Book time with {ceo.shortName}
            </Link>
            <a href={contact.phoneHref} className={`${buttonStyles.outlineDark} px-7 py-[15px] text-[17px]`}>
              <PhoneIcon size={18} />
              Call {contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
