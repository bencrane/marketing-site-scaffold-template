export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/70">
      <div className="section-shell flex flex-col gap-3 py-8 text-xs text-zinc-500 md:flex-row md:items-center md:justify-between">
        <p>PaidEdge © 2026</p>
        <div className="flex items-center gap-5">
          <a
            className="transition-colors hover:text-zinc-300"
            href="mailto:founders@paidedge.io"
          >
            founders@paidedge.io
          </a>
          <a className="transition-colors hover:text-zinc-300" href="#">
            Docs
          </a>
          <a className="transition-colors hover:text-zinc-300" href="#">
            Privacy
          </a>
        </div>
      </div>
    </footer>
  );
}
