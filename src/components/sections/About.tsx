import Image from "next/image";
import { about } from "@/config/site";
import { images } from "@/lib/images";
import { reveal } from "../ui";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="container-content flex flex-wrap items-start gap-x-16 gap-y-12 pt-24 sm:pt-32"
    >
      <div className="min-w-0 flex-[1_1_360px]" {...reveal()}>
        <h2 id="about-title" className="text-section">
          About DeeQuant
        </h2>
        <Image
          src={images.logoFull}
          alt="DeeQuant Wealth Catalysts logo"
          sizes="240px"
          className="mt-10 block h-auto w-[240px] max-w-full"
        />
      </div>
      <div className="min-w-0 flex-[999_1_480px]" {...reveal(1)}>
        <p className="text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.15] font-semibold tracking-[-0.03em] text-brand-brown">
          {about.tagline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <p className="mt-6 text-about font-medium tracking-[-0.01em]">{about.intro}</p>
        <p className="mt-5 text-[17px] leading-[1.65] text-muted">{about.body}</p>
        <figure className="mt-10 flex gap-5 rounded-card bg-ceo-dark p-6 text-ceo-text shadow-card sm:p-8">
          <span aria-hidden="true" className="text-5xl leading-none font-semibold text-gold">
            “
          </span>
          <div>
            <figcaption className="text-sm font-semibold tracking-[0.08em] text-gold uppercase">
              Our purpose
            </figcaption>
            <blockquote className="mt-2 text-lg leading-[1.55] text-ceo-body">{about.purpose}</blockquote>
          </div>
        </figure>
        <ul className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-8">
          {about.values.map((v) => (
            <li key={v.title}>
              <h3 className="text-[19px] font-semibold">{v.title}</h3>
              <p className="mt-2 text-base leading-[1.6] text-muted">{v.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-[15px] font-semibold text-subtle">{about.motto}</p>
      </div>
    </section>
  );
}
