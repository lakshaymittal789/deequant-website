import { steps } from "@/config/site";
import { reveal } from "../ui";

export function HowWeWork() {
  return (
    <section id="how" aria-labelledby="how-title" className="container-content pt-24 sm:pt-32">
      <h2 id="how-title" className="text-section" {...reveal()}>
        How we work with you
      </h2>
      <ol className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-6">
        {steps.map((step, i) => (
          <li key={step.title} className="relative pt-5" {...reveal(i)}>
            <span aria-hidden="true" className="rule-grow absolute inset-x-0 top-0 h-0.5 bg-ink" />
            <div className="text-[15px] font-semibold text-brand-label">Step {i + 1}</div>
            <h3 className="mt-2 text-[22px] font-semibold">{step.title}</h3>
            <p className="mt-2.5 text-base leading-[1.6] text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
