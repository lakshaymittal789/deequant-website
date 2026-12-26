import Image from "next/image";
import { books, site } from "@/config/site";
import { images } from "@/lib/images";
import { ArrowIcon } from "../icons";
import { buttonStyles, reveal } from "../ui";

export function Publications() {
  return (
    <section id="publications" aria-labelledby="publications-title" className="container-content pt-24 sm:pt-32">
      <div className="max-w-[720px]" {...reveal()}>
        <p className="text-base font-semibold text-brand-label">By {site.ceo.name}</p>
        <h2 id="publications-title" className="mt-3 text-section">
          Publications
        </h2>
        <p className="mt-5 text-lead-sm text-muted">
          Decades of advising families on their money, distilled into plain-language guides on retirement and
          credit.
        </p>
      </div>

      <ul className="mt-12 grid gap-6 lg:grid-cols-2">
        {books.map((book, i) => (
          <li key={book.title} {...reveal(i + 1)}>
            <article className="group lift flex h-full flex-col gap-8 rounded-card border border-border bg-surface p-7 shadow-card sm:flex-row sm:items-center sm:p-9">
              <div className="flex justify-center sm:block">
                <div className="relative w-[148px] shrink-0 transition-transform duration-500 ease-out [transform:perspective(900px)_rotateY(-12deg)] group-hover:[transform:perspective(900px)_rotateY(-3deg)_translateY(-4px)] sm:w-[164px]">
                  <Image
                    src={images[book.cover]}
                    alt={`Cover of ${book.title} by ${site.ceo.name}`}
                    sizes="164px"
                    placeholder="blur"
                    className="block h-auto w-full rounded-r-[6px] rounded-l-[2px] shadow-[0_2px_4px_rgb(26_23_20/0.2),0_24px_40px_-18px_rgb(59_34_8/0.6)]"
                  />
                  {/* Spine crease. */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-[9px] rounded-l-[2px] bg-gradient-to-r from-black/30 via-white/15 to-transparent"
                  />
                </div>
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <p className="text-sm font-semibold tracking-[0.06em] text-brand-label uppercase">{book.topic}</p>
                <h3 className="mt-2 text-[clamp(1.5rem,2.2vw,1.85rem)] leading-[1.1] font-semibold tracking-[-0.03em]">
                  {book.title}
                </h3>
                <p className="mt-1.5 text-base font-medium text-brand-brown">{book.subtitle}</p>
                <p className="mt-4 text-[15px] leading-[1.6] text-muted">{book.blurb}</p>
                <div className="mt-6">
                  <a
                    href={book.amazonHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${buttonStyles.gold} px-6 py-3 text-[16px]`}
                  >
                    Buy on Amazon
                    <ArrowIcon size={18} />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
