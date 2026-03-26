import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function CTA() {
  return (
    <section className="section-space">
      <div className="section-shell">
        <Reveal>
          <div className="rounded-2xl border border-[#00E87B]/30 bg-[linear-gradient(120deg,rgba(0,232,123,0.12),rgba(0,0,0,0.2))] p-8 md:p-10">
            <p className="eyebrow text-zinc-300">Next step</p>
            <h2 className="max-w-3xl text-3xl leading-tight tracking-tight text-zinc-100 md:text-4xl">
              Want access to the PaidEdge product?
            </h2>
            <p className="mt-4 max-w-2xl text-sm text-zinc-300">
              Request a workspace and we will share product access details, setup
              requirements, and integration steps.
            </p>
            <div className="mt-5 rounded-lg border border-white/15 bg-black/40 p-4">
              <p className="mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                Demo workspace includes
              </p>
              <div className="mt-2 grid gap-2 text-xs text-zinc-300 md:grid-cols-2">
                <p className="rounded border border-white/10 px-2 py-1">Live signal feed</p>
                <p className="rounded border border-white/10 px-2 py-1">Audience builder</p>
                <p className="rounded border border-white/10 px-2 py-1">Asset generation panel</p>
                <p className="rounded border border-white/10 px-2 py-1">Revenue attribution dashboard</p>
              </div>
            </div>
            <motion.div
              className="mt-7"
              whileHover={{ x: 3 }}
              transition={{ duration: 0.18 }}
            >
              <Button
                className="h-11 rounded-lg bg-[#00E87B] px-6 text-[14px] font-semibold text-black hover:bg-[#00d16e]"
                onClick={() => {
                  window.location.href = "mailto:founders@paidedge.io";
                }}
              >
                Request Workspace Access
              </Button>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
