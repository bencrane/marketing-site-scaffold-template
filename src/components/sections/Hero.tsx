import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function Hero() {
  return (
    <section className="section-space border-b border-white/10">
      <div className="section-shell">
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr,0.9fr]">
          <div>
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              Paid media platform for demand gen teams
            </motion.p>
            <motion.h1
              className="max-w-3xl text-5xl font-semibold tracking-tight text-zinc-100 md:text-7xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              The operating system for paid demand generation.
            </motion.h1>
            <motion.p
              className="mt-5 max-w-3xl text-[17px] leading-relaxed text-zinc-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Build better audiences, generate campaign assets with AI, launch
              faster, and see exactly which campaigns create pipeline and revenue.
            </motion.p>
            <motion.div
              className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <Button
                className="h-11 rounded-lg bg-[#00E87B] px-6 text-[14px] font-semibold text-black hover:bg-[#00d16e]"
                onClick={() => {
                  window.location.href = "mailto:founders@paidedge.io";
                }}
              >
                Request Product Access
              </Button>
              <p className="mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                Private beta for B2B demand gen teams
              </p>
            </motion.div>
          </div>
          <Reveal className="rounded-xl border border-white/10 bg-zinc-950/70 p-5">
            <p className="mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
              In-product outcomes
            </p>
            <div className="mt-4 space-y-3 text-sm text-zinc-300">
              <p className="rounded-lg border border-white/10 bg-black/60 px-4 py-3">
                Launch campaigns from one workspace instead of switching between 5-10
                disconnected tools.
              </p>
              <p className="rounded-lg border border-white/10 bg-black/60 px-4 py-3">
                Measure campaign performance by opportunity pipeline and closed-won
                revenue, not just CTR and CPL.
              </p>
              <p className="rounded-lg border border-white/10 bg-black/60 px-4 py-3">
                Generate audience-specific assets in-app with AI and ship faster with
                review controls.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
