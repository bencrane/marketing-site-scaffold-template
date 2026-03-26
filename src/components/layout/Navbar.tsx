import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="section-shell flex h-16 items-center justify-between">
        <div className="mono text-sm font-semibold tracking-wide text-zinc-100">
          PaidEdge
        </div>
        <nav className="hidden items-center gap-6 text-sm text-zinc-400 md:flex">
          <a className="transition-colors hover:text-zinc-100" href="#product">
            Workflow
          </a>
          <a className="transition-colors hover:text-zinc-100" href="#capabilities">
            Modules
          </a>
          <a className="transition-colors hover:text-zinc-100" href="#how-it-works">
            Architecture
          </a>
        </nav>
        <Button
          size="sm"
          className="h-9 rounded-lg bg-[#00E87B] px-4 text-[13px] font-semibold text-black hover:bg-[#00d16e]"
          onClick={() => {
            window.location.href = "mailto:founders@paidedge.io";
          }}
        >
          Request Access
        </Button>
      </div>
    </header>
  );
}
