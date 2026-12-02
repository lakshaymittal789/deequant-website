import Image from "next/image";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import { familyPlan, familySecurity, reviewMeeting, type ChipTone } from "@/config/sample-portfolio";
import { images } from "@/lib/images";
import { ArrowIcon, ClockIcon } from "../icons";
import { Chip, reveal } from "../ui";

function Frame({ step, children }: { step: number; children: ReactNode }) {
  return (
    <li className="rounded-panel-sm bg-panel-blue-light p-[clamp(16px,3vw,40px)]" {...reveal(step)}>
      <div className="lift h-full rounded-card-sm bg-white p-5 shadow-card sm:p-7">{children}</div>
    </li>
  );
}

function StatusList({ title, rows }: { title: string; rows: { label: string; status: string; tone: ChipTone }[] }) {
  return (
    <>
      <h3 className="border-b border-divider pb-4 text-lg font-semibold text-brand-label">{title}</h3>
      <ul>
        {rows.map((r) => (
          <li
            key={r.label}
            className="flex items-center justify-between gap-2 border-b border-divider py-4 last:border-b-0 last:pb-0"
          >
            <span className="font-medium">{r.label}</span>
            <Chip tone={r.tone}>{r.status}</Chip>
          </li>
        ))}
      </ul>
    </>
  );
}

export function PlanCards() {
  return (
    <section aria-label="Sample client plan" className="container-content mt-8">
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
        <Frame step={0}>
          <StatusList title="Family wealth plan" rows={familyPlan} />
        </Frame>

        <Frame step={1}>
          <h3 className="text-lg font-semibold text-brand-label">Your review meeting</h3>
          <p className="mt-[18px] text-xl font-semibold">{reviewMeeting.when}</p>
          <p className="mt-2.5 flex flex-wrap items-center gap-2.5 border-b border-divider pb-5 text-base">
            <ClockIcon size={22} className="text-ink" />
            <span>{reviewMeeting.duration}</span>
            <Image
              src={images.ceo}
              alt=""
              width={26}
              height={26}
              sizes="26px"
              className="size-[26px] rounded-full object-cover"
            />
            <span className="font-semibold">{site.ceo.shortName}</span>
          </p>
          <p className="mt-5 font-semibold">We will cover:</p>
          <ul className="mt-3 flex flex-col gap-3.5">
            {reviewMeeting.agenda.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <ArrowIcon size={20} strokeWidth={2.2} className="shrink-0 text-chart" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Frame>

        <Frame step={2}>
          <StatusList title="Family security" rows={familySecurity} />
        </Frame>
      </ul>
      <p className="mx-1 mt-4 text-[13px] text-subtle">{site.compliance.sampleDataNote}</p>
    </section>
  );
}
