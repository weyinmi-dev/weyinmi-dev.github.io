import { DOMAINS } from "@/lib/data";
import { Eyebrow } from "./ui";

export function Expertise() {
  return (
    <section id="expertise" className="scroll-mt-20 border-t border-white/[.06] bg-panel">
      <div className="mx-auto max-w-[1200px] px-8 pt-[120px] pb-[110px]">
        <div data-reveal className="reveal mb-[52px] max-w-[760px]">
          <Eyebrow>Capability · 04</Eyebrow>
          <h2 className="section-title">
            Technical <span className="serif-italic text-white">Expertise</span>
          </h2>
        </div>

        <div className="domains-grid grid grid-cols-3 gap-5">
          {DOMAINS.map((d, i) => (
            <div
              key={d.code}
              data-reveal
              style={{ transitionDelay: `${(i % 3) * 0.06}s` }}
              className="domain reveal"
            >
              <div className="mb-[14px] font-mono text-[11px] text-accent">{d.code}</div>
              <h3 className="mb-[10px] text-[19px] font-semibold text-ink">{d.title}</h3>
              <p className="mb-[18px] text-[14px] leading-[1.55] text-muted">{d.desc}</p>
              <div className="flex flex-wrap gap-[7px]">
                {d.tags.map((t) => (
                  <span key={t} className="chip chip-sm">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
