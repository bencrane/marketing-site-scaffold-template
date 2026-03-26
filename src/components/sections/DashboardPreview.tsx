import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const metricCards = [
  { label: "Attributed Pipeline", value: "$2.14M", delta: "+18.2% MoM" },
  { label: "Attributed Revenue", value: "$768K", delta: "+11.4% MoM" },
  { label: "Blended CAC", value: "$9,420", delta: "-7.1% MoM" },
  { label: "Won Rate", value: "24.8%", delta: "+2.3 pts" },
];

const campaigns = [
  {
    name: "Exec Movers - Mid-Market",
    spend: "$31,200",
    pipeline: "$462,000",
    revenue: "$156,000",
    roas: "5.0x",
  },
  {
    name: "Series B Intent - Security",
    spend: "$22,450",
    pipeline: "$289,000",
    revenue: "$94,000",
    roas: "4.2x",
  },
  {
    name: "Lookalike Retargeting - Q2",
    spend: "$11,980",
    pipeline: "$0",
    revenue: "$0",
    roas: "0.0x",
  },
  {
    name: "AI Data Platform ABM",
    spend: "$18,310",
    pipeline: "$214,000",
    revenue: "$71,000",
    roas: "3.9x",
  },
];

export function DashboardPreview() {
  return (
    <section className="section-space border-b border-white/10">
      <div className="section-shell">
        <Reveal>
          <p className="eyebrow">Product preview</p>
          <h2 className="section-title max-w-4xl">
            Campaign operating view with spend, pipeline, revenue, and decision
            clarity in one dashboard.
          </h2>
        </Reveal>

        <Reveal className="mt-8">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
            <div className="border-b border-white/10 px-4 py-3 md:px-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                  Performance command center
                </p>
                <p className="mono text-xs text-zinc-400">Last 30 days</p>
              </div>
            </div>

            <div className="grid gap-3 p-4 md:grid-cols-4 md:p-6">
              {metricCards.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-lg border border-white/10 bg-black/55 p-3"
                >
                  <p className="mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                    {metric.label}
                  </p>
                  <p className="mono mt-2 text-2xl font-semibold text-zinc-100">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs text-[#00E87B]">{metric.delta}</p>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto px-4 pb-4 md:px-6 md:pb-6">
              <table className="w-full min-w-[720px] border-collapse overflow-hidden rounded-lg border border-white/10 text-sm">
                <thead className="bg-zinc-950">
                  <tr className="mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                    <th className="px-3 py-2 text-left font-medium">Campaign</th>
                    <th className="px-3 py-2 text-right font-medium">Spend</th>
                    <th className="px-3 py-2 text-right font-medium">Pipeline</th>
                    <th className="px-3 py-2 text-right font-medium">Revenue</th>
                    <th className="px-3 py-2 text-right font-medium">ROAS</th>
                  </tr>
                </thead>
                <tbody>
                  {campaigns.map((campaign) => (
                    <tr
                      key={campaign.name}
                      className="border-t border-white/10 bg-black/45 text-zinc-300"
                    >
                      <td className="px-3 py-2.5 text-zinc-200">{campaign.name}</td>
                      <td className="mono px-3 py-2.5 text-right">{campaign.spend}</td>
                      <td className="mono px-3 py-2.5 text-right">{campaign.pipeline}</td>
                      <td className="mono px-3 py-2.5 text-right">{campaign.revenue}</td>
                      <td
                        className={cn(
                          "mono px-3 py-2.5 text-right",
                          campaign.roas === "0.0x"
                            ? "text-zinc-500"
                            : "text-[#00E87B]",
                        )}
                      >
                        {campaign.roas}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
