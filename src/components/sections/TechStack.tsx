import { motion } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";

const stack = ["ClickHouse", "RudderStack", "Claude AI", "Supabase", "dub.co"];

export function TechStack() {
  return (
    <section className="border-b border-white/10 py-12">
      <div className="section-shell">
        <Reveal>
          <div className="rounded-xl border border-white/10 bg-zinc-950/75 p-4">
            <p className="mono text-[11px] uppercase tracking-[0.12em] text-zinc-300">
              Product integrations
            </p>
            <div className="mono mt-3 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-zinc-500">
              {stack.map((item, index) => (
                <motion.span
                  key={item}
                  className="rounded-md border border-white/10 bg-black px-2.5 py-1 transition-colors hover:border-[#00E87B]/40 hover:text-zinc-200"
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.25, delay: index * 0.04 }}
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
