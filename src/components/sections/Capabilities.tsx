import { motion } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";

const capabilities = [
  {
    title: "Signal-Based Audiences",
    body: "Build actionable audiences from live triggers: hiring changes, executive departures, funding events, site visits, LinkedIn engagement, and CRM lookalikes.",
  },
  {
    title: "AI Campaign Assets",
    body: "Generate lead magnets, landing pages, ad copy, document ads, video scripts, case studies, and campaign collateral per audience and objective.",
  },
  {
    title: "Chat-Driven Campaign Builder",
    body: "Describe the campaign intent in natural language. The system assembles audience logic, assets, and launch configuration. You review and approve.",
  },
  {
    title: "Cross-Platform Analytics",
    body: "Track LinkedIn, Google, and Meta performance in one technical surface with platform-level and campaign-level drilldowns.",
  },
  {
    title: "Revenue Attribution",
    body: "Connect ad click to form fill, lead, opportunity, and closed-won revenue. Measure cost per opportunity and cost per closed-won by campaign.",
  },
  {
    title: "Competitor Ad Intelligence",
    body: "Monitor competitor ads across channels: newly launched creatives, sustained winners, and retired assets that indicate strategy shifts.",
  },
];

export function Capabilities() {
  return (
    <section id="capabilities" className="section-space border-b border-white/10">
      <div className="section-shell">
        <Reveal>
          <p className="eyebrow">Product modules</p>
          <h2 className="section-title max-w-4xl">
            Core modules in the PaidEdge application.
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability, index) => (
            <Reveal key={capability.title} delay={index * 0.04}>
              <motion.article
                className="group h-full rounded-xl border border-white/10 bg-zinc-950/70 p-5"
                whileHover={{ borderColor: "rgba(0,232,123,0.45)", y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <p className="mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 group-hover:text-zinc-400">
                  Capability {index + 1}
                </p>
                <h3 className="mt-2 text-base font-semibold text-zinc-100">
                  {capability.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {capability.body}
                </p>
                <div className="mt-4 rounded-md border border-white/10 bg-black/55 p-3">
                  <p className="mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                    UI preview
                  </p>
                  <div className="mt-2 space-y-1.5">
                    <div className="h-1.5 w-full rounded bg-zinc-800" />
                    <div className="h-1.5 w-10/12 rounded bg-zinc-800" />
                    <div className="h-1.5 w-8/12 rounded bg-[#00E87B]/60" />
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
