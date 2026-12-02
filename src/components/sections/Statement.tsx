import { portfolio } from "@/config/sample-portfolio";
import { reveal } from "../ui";

type Holding = { name: string; note: string; value: string };

function HoldingList({ title, items }: { title: string; items: Holding[] }) {
  return (
    <div className="rounded-card bg-white p-5 shadow-card sm:p-7">
      <h3 className="text-lg font-semibold">{title}</h3>
      <ul className="mt-3">
        {items.map((h) => (
          <li
            key={h.name}
            className="flex justify-between gap-3 border-b border-divider py-3.5 last:border-b-0"
          >
            <div>
              <div className="text-[15px] font-semibold">{h.name}</div>
              <div className="text-[13px] text-subtle">{h.note}</div>
            </div>
            <div className="text-right text-[15px] font-semibold whitespace-nowrap">{h.value}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Statement() {
  return (
    <section aria-labelledby="statement-title">
      <div className="container-content pt-6" {...reveal()}>
        <h2 id="statement-title" className="text-statement">
          You built the wealth.
          <br />
          We keep it working.
        </h2>
        <p className="mt-7 max-w-[46ch] text-lead-sm text-muted">
          Money gets invested on time. Plans are reviewed and adjusted as life changes. Your family
          knows exactly where everything stands, so you can focus on the life you are building.
        </p>
      </div>

      <div className="container-content mt-14" {...reveal()}>
        <div
          role="group"
          aria-label="Sample portfolio dashboard (illustration only)"
          className="flex flex-wrap gap-6 rounded-panel bg-panel-blue p-[clamp(16px,3vw,48px)] shadow-panel"
        >
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-5">
            <div className="rounded-card bg-white p-5 shadow-card sm:p-8">
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-base font-semibold text-brand-label">Total portfolio</span>
                <span className="rounded-pill bg-surface px-2.5 py-1 text-[13px] text-subtle">
                  Sample view
                </span>
              </div>
              <div className="mt-2 text-figure font-semibold tracking-[-0.03em]">{portfolio.total}</div>
              <div className="mt-1 text-[15px]">
                <span className="font-semibold text-chip-green">Plan active</span>{" "}
                <span className="text-subtle">Updated today</span>
              </div>
              <dl className="mt-6 flex flex-wrap gap-x-12 gap-y-4 text-[15px]">
                <div>
                  <dt className="text-subtle">Managed by DeeQuant</dt>
                  <dd className="mt-1 font-semibold">{portfolio.managed}</dd>
                </div>
                <div>
                  <dt className="text-subtle">Held elsewhere</dt>
                  <dd className="mt-1 font-semibold">{portfolio.elsewhere}</dd>
                </div>
              </dl>
              <svg
                viewBox="0 0 600 200"
                role="img"
                aria-label="Sample chart showing portfolio value rising steadily over the year"
                className="mt-7 block h-auto w-full overflow-visible"
              >
                {[40, 100, 160].map((y) => (
                  <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="#EEEBE7" strokeWidth="1" />
                ))}
                <polyline
                  className="chart-line"
                  pathLength={1}
                  fill="none"
                  stroke="var(--color-chart)"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  points={portfolio.chartPoints}
                />
                <circle className="chart-pulse" cx="600" cy="40" r="6" fill="var(--color-chart)" opacity="0.25" />
                <circle cx="600" cy="40" r="3" fill="var(--color-chart)" />
              </svg>
              <div aria-hidden="true" className="mt-5 flex flex-wrap gap-1 text-sm font-semibold sm:gap-2">
                {portfolio.ranges.map((r) => (
                  <span
                    key={r}
                    className={`rounded-pill px-2.5 py-2 sm:px-3.5 ${r === portfolio.activeRange ? "bg-ink text-white" : ""}`}
                  >
                    {r}
                  </span>
                ))}
              </div>
            </div>

            <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-4">
              {portfolio.quickActions.map((a) => (
                <li key={a.title} className="lift rounded-card-sm bg-white px-[22px] py-5 shadow-soft">
                  <div className="text-base font-semibold">{a.title}</div>
                  <div className="mt-1 text-sm text-subtle">{a.body}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-5">
            <HoldingList title="Managed by DeeQuant" items={portfolio.managedHoldings} />
            <HoldingList title="Held elsewhere" items={portfolio.elsewhereHoldings} />
          </div>
        </div>
      </div>
    </section>
  );
}
