import { WORDS } from "@/lib/data";

export function Loader({
  percent,
  loaderDone,
  wordIndex,
}: {
  percent: number;
  loaderDone: boolean;
  wordIndex: number;
}) {
  return (
    <div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-10 bg-bg transition-opacity duration-700 ease-[cubic-bezier(.16,.84,.44,1)]"
      style={{ opacity: loaderDone ? 0 : 1, pointerEvents: loaderDone ? "none" : "auto" }}
    >
      <div className="absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,rgba(79,140,255,.12),transparent_65%)] blur-[20px]" />

      <div className="relative font-serif italic leading-none tracking-[-.01em] text-ink text-[clamp(44px,8vw,86px)]">
        <span key={wordIndex} className="swap-in">
          {WORDS[wordIndex]}
        </span>
      </div>

      <div className="relative flex w-[min(320px,72vw)] flex-col items-center gap-[14px]">
        <div className="h-px w-full overflow-hidden bg-white/10">
          <div
            className="h-full bg-accent shadow-[0_0_12px_rgba(79,140,255,.7)] transition-[width] duration-150 ease-linear"
            style={{ width: `${percent}%` }}
          />
        </div>
        <div className="flex w-full justify-between font-mono text-[11px] uppercase tracking-[.16em] text-faint">
          <span>Loading</span>
          <span className="text-muted">{percent}%</span>
        </div>
      </div>
    </div>
  );
}
