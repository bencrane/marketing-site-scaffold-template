import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type LoopNode = {
  title: string;
  description: string;
};

const loopNodes: LoopNode[] = [
  {
    title: "Signal Detection",
    description:
      "Track buying signals including hiring events, intent data, and engagement shifts.",
  },
  {
    title: "Audience Building",
    description:
      "Assemble and refresh audiences from live signals instead of static uploaded lists.",
  },
  {
    title: "Asset Generation",
    description:
      "Generate campaign assets tailored to segment intent and product narrative.",
  },
  {
    title: "Campaign Launch",
    description:
      "Configure channel launch plans with approval controls and deployment checkpoints.",
  },
  {
    title: "Performance Analytics",
    description:
      "Monitor platform, campaign, and time-series performance from one analytics layer.",
  },
  {
    title: "Revenue Attribution",
    description:
      "Connect spend to opportunities and closed-won outcomes through CRM attribution.",
  },
];

export function CoreLoop() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActive((prev) => (prev + 1) % loopNodes.length);
    }, 1700);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section id="product" className="section-space border-b border-white/10">
      <div className="section-shell">
        <Reveal>
          <p className="eyebrow">Product workflow</p>
          <h2 className="section-title max-w-4xl">
            How campaigns move through the application.
          </h2>
        </Reveal>

        <Reveal className="mt-8 rounded-2xl border border-white/10 bg-zinc-950/70 p-5 md:p-7">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
            {loopNodes.map((node, index) => {
              const isActive = index === active;
              const isComplete = index <= active;
              return (
                <motion.button
                  key={node.title}
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  className={cn(
                    "relative rounded-xl border px-4 py-4 text-left transition-colors",
                    isActive
                      ? "border-[#00E87B]/70 bg-[#052012]"
                      : "border-white/10 bg-black/40",
                  )}
                  animate={{ y: isActive ? -3 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                      Step {index + 1}
                    </span>
                    <span
                      className={cn(
                        "h-2.5 w-2.5 rounded-full border",
                        isComplete
                          ? "border-[#00E87B] bg-[#00E87B]"
                          : "border-zinc-600 bg-zinc-800",
                      )}
                    />
                  </div>
                  <p className="text-sm font-semibold text-zinc-100">{node.title}</p>
                  {index < loopNodes.length - 1 && (
                    <div className="pointer-events-none absolute -right-3 top-1/2 hidden h-[1px] w-4 -translate-y-1/2 xl:block">
                      <div
                        className={cn(
                          "h-full w-full",
                          isComplete ? "bg-[#00E87B]" : "bg-zinc-700",
                        )}
                      />
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {loopNodes.map((node, index) => (
            <Reveal key={node.title} delay={index * 0.03}>
              <article
                className={cn(
                  "h-full rounded-xl border p-4",
                  active === index
                    ? "border-[#00E87B]/40 bg-[#04180f]"
                    : "border-white/10 bg-zinc-950/55",
                )}
              >
                <h3 className="text-sm font-semibold text-zinc-100">{node.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {node.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
