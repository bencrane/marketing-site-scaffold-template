import { Reveal } from "@/components/ui/reveal";

export function Problem() {
  return (
    <section className="section-space border-b border-white/10">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr]">
          <Reveal>
            <p className="eyebrow">The problem</p>
            <h2 className="section-title max-w-2xl">
              Fragmented tooling breaks campaign intelligence.
            </h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-zinc-300">
              Demand gen teams need software that closes the loop from audience signal
              to revenue outcome. Today that workflow is split across enrichment
              tools, ad platforms, creative tools, and CRM reports.
            </p>
          </Reveal>
          <Reveal className="rounded-xl border border-white/10 bg-zinc-950/65 p-4">
            <p className="mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
              Product view: before vs after
            </p>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <div className="rounded-lg border border-white/10 bg-black/55 p-3">
                <p className="mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                  Before
                </p>
                <div className="mt-2 space-y-2 text-xs text-zinc-400">
                  <p className="rounded border border-white/10 px-2 py-1">Clay audience export</p>
                  <p className="rounded border border-white/10 px-2 py-1">Canva creative draft</p>
                  <p className="rounded border border-white/10 px-2 py-1">LinkedIn + Meta setup</p>
                  <p className="rounded border border-white/10 px-2 py-1">Spreadsheet reporting</p>
                  <p className="rounded border border-white/10 px-2 py-1">Salesforce attribution check</p>
                </div>
              </div>
              <div className="rounded-lg border border-[#00E87B]/30 bg-[#03150d] p-3">
                <p className="mono text-[10px] uppercase tracking-[0.12em] text-[#84f7bc]">
                  In PaidEdge
                </p>
                <div className="mt-2 space-y-2 text-xs text-zinc-200">
                  <p className="rounded border border-[#00E87B]/30 px-2 py-1">Signal feed</p>
                  <p className="rounded border border-[#00E87B]/30 px-2 py-1">Audience builder</p>
                  <p className="rounded border border-[#00E87B]/30 px-2 py-1">Asset generation</p>
                  <p className="rounded border border-[#00E87B]/30 px-2 py-1">Launch review</p>
                  <p className="rounded border border-[#00E87B]/30 px-2 py-1">Revenue attribution panel</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
