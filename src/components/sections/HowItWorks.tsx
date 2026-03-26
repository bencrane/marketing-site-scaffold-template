import { Reveal } from "@/components/ui/reveal";

const modules = [
  {
    label: "Audience Engine",
    value:
      "Build and refresh signal-based segments from hiring, funding, intent, CRM, and engagement data.",
  },
  {
    label: "Asset Studio",
    value:
      "Generate campaign assets per audience: landing pages, ad copy, document ads, scripts, and briefs.",
  },
  {
    label: "Launch Orchestrator",
    value:
      "Approve and deploy campaign configurations across channels from one workflow.",
  },
  {
    label: "Attribution Graph",
    value:
      "Map click -> form fill -> lead -> opportunity -> closed-won revenue for each campaign.",
  },
];

const specs = [
  {
    label: "Connected Platforms",
    value: "CRM, ad channels, website events, and competitor feed",
  },
  {
    label: "Onboarding Wizard",
    value:
      "Connect CRM -> Connect ad platforms -> Install site snippet -> Upload brand context -> Configure competitors",
  },
  {
    label: "In-App Outputs",
    value:
      "Audience segments, generated campaign assets, launch-ready configurations, and attributed revenue analytics",
  },
  {
    label: "Time to Value",
    value: "2 weeks to instrument, 30 days to first attributed pipeline data",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section-space border-b border-white/10">
      <div className="section-shell">
        <div className="grid gap-6 lg:grid-cols-[0.85fr,1.15fr]">
          <Reveal className="rounded-2xl border border-white/10 bg-zinc-950/70 p-6">
            <p className="eyebrow">Inside the software</p>
            <h2 className="section-title">Product walkthrough in one screen</h2>
            <div className="mt-6 space-y-3">
              {modules.map((module) => (
                <div
                  key={module.label}
                  className="rounded-lg border border-white/10 bg-black/45 p-4"
                >
                  <p className="mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                    {module.label}
                  </p>
                  <p className="mt-2 text-sm text-zinc-300">{module.value}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/55">
            {specs.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.04}>
                <div className="grid gap-2 px-5 py-4 md:grid-cols-[230px,1fr] md:gap-6 md:px-6">
                  <p className="mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">
                    {item.label}
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-300">{item.value}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-4 rounded-xl border border-[#00E87B]/30 bg-[#04170f] p-4">
            <p className="mono text-[10px] uppercase tracking-[0.14em] text-[#84f7bc]">
              Setup status
            </p>
            <div className="mt-2 grid gap-2 text-xs text-zinc-200 md:grid-cols-2">
              <p className="rounded border border-[#00E87B]/30 px-2 py-1">CRM connected</p>
              <p className="rounded border border-[#00E87B]/30 px-2 py-1">LinkedIn connected</p>
              <p className="rounded border border-[#00E87B]/30 px-2 py-1">Snippet installed</p>
              <p className="rounded border border-white/15 px-2 py-1 text-zinc-300">
                Competitor set in progress
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
