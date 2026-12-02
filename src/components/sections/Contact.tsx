import { site } from "@/config/site";
import { PhoneIcon } from "../icons";
import { buttonStyles, reveal } from "../ui";
import { ContactForm } from "../ContactForm";

export function Contact() {
  const { contact } = site;
  return (
    <section id="contact" aria-labelledby="contact-title" className="container-content pt-24 sm:pt-32">
      <div className="flex flex-wrap gap-10 rounded-panel bg-panel-blue p-[clamp(20px,6vw,80px)] shadow-panel lg:gap-16" {...reveal()}>
        <div className="flex min-w-0 flex-[1_1_380px] flex-col">
          <h2 id="contact-title" className="text-contact">
            Let’s plan your next step together.
          </h2>
          <p className="mt-6 max-w-[40ch] text-[19px] leading-[1.55] text-panel-text">
            Book your first consultation. No paperwork, no obligation, just a clear view of where
            you stand.
          </p>
          <div className="mt-10 flex max-w-[380px] flex-col gap-3.5">
            <a href={contact.phoneHref} className={`${buttonStyles.primary} px-7 py-[22px] text-[19px]`}>
              <PhoneIcon size={22} />
              Call {contact.phoneDisplay}
            </a>
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonStyles.white} px-7 py-5 text-lg`}
            >
              Message on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="py-2.5 text-center text-[17px] font-medium break-all text-ink underline-offset-4 hover:text-ink hover:underline"
            >
              {contact.email}
            </a>
          </div>
          <address className="mt-8 max-w-[380px] border-t border-ink/10 pt-6 text-[15px] leading-[1.6] text-panel-text not-italic">
            <span className="block font-semibold text-ink">Visit our office</span>
            {contact.address}
            <span className="mt-3 block">
              Also on{" "}
              <a href={contact.phone2Href} className="font-semibold">
                {contact.phone2Display}
              </a>
            </span>
          </address>
        </div>

        <div className="min-w-0 flex-[1_1_420px]">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
