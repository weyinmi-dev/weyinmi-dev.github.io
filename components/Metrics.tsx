import { METRICS } from "@/lib/data";

export function Metrics() {
  return (
    <section className="border-y border-white/[.06] bg-panel">
      <div className="metrics-grid mx-auto grid max-w-[1200px] grid-cols-4">
        {METRICS.map((m, i) => (
          <div
            key={m.label}
            data-reveal
            style={{ transitionDelay: `${i * 0.08}s` }}
            className="reveal border-r border-white/[.06] px-8 py-[42px]"
          >
            <div className="text-[clamp(38px,5vw,64px)] font-semibold leading-none tracking-[-.04em] text-ink">
              {m.big}
              <span className="text-accent">{m.suffix}</span>
            </div>
            <div className="mt-2 text-[13px] text-muted">{m.label}</div>
          </div>
        ))}
        <div data-reveal style={{ transitionDelay: ".24s" }} className="reveal px-8 py-[42px]">
          <div className="font-serif text-[clamp(34px,4.4vw,56px)] font-normal italic leading-[1.05] tracking-[-.01em] text-ink">
            Enterprise
          </div>
          <div className="mt-2 text-[13px] text-muted">Scale systems, concept to production</div>
        </div>
      </div>
    </section>
  );
}
