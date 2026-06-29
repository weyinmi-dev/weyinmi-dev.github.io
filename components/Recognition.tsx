export function Recognition() {
  return (
    <section className="mx-auto max-w-[1200px] px-8 py-[110px]">
      <div
        data-reveal
        className="recognition reveal relative grid grid-cols-[auto_1fr] items-center gap-9 overflow-hidden rounded-[20px] border border-accent/[.22] bg-[linear-gradient(120deg,#0d1119,#0a0c10_65%)] px-[44px] py-12"
      >
        <div
          aria-hidden
          className="absolute top-[-40%] right-[-5%] h-[380px] w-[380px] bg-[radial-gradient(circle,rgba(79,140,255,.14),transparent_65%)] blur-[10px]"
        />
        <div className="relative flex h-32 w-32 flex-col items-center justify-center rounded-full border border-accent/40 bg-accent/[.07]">
          <div className="font-serif text-[44px] italic leading-none text-ink">2nd</div>
          <div className="mt-[2px] font-mono text-[9.5px] tracking-[.2em] text-accent-soft">PLACE</div>
        </div>
        <div className="relative">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-[.16em] text-accent">
            Recognition · Microsoft · 2026
          </div>
          <h3 className="mb-[14px] text-[clamp(24px,2.8vw,34px)] font-semibold leading-[1.1] tracking-[-.025em] text-ink">
            Microsoft AI Skills Week Hackathon — First Runner-Up
          </h3>
          <p className="max-w-[680px] text-[15.5px] leading-[1.65] text-muted">
            2nd-place winner for designing and developing an AI-powered Telco Pilot for managing and
            optimizing Network Operation Centres — applying intelligent automation to real
            telecommunications operations.
          </p>
        </div>
      </div>
    </section>
  );
}
