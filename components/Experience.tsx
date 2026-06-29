import { EXPERIENCE } from "@/lib/data";
import { Eyebrow } from "./ui";

export function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-[1200px] scroll-mt-20 px-8 pt-[120px] pb-[110px]"
    >
      <div data-reveal className="reveal mb-[60px] max-w-[760px]">
        <Eyebrow>Trajectory · 03</Eyebrow>
        <h2 className="section-title">
          Professional <span className="serif-italic text-white">Experience</span>
        </h2>
      </div>

      <div className="relative pl-[34px]">
        <div className="absolute top-2 bottom-2 left-[5px] w-px bg-[linear-gradient(180deg,#4f8cff,rgba(79,140,255,.15))]" />
        {EXPERIENCE.map((x, i) => (
          <div
            key={x.company}
            data-reveal
            className={`reveal relative ${i === EXPERIENCE.length - 1 ? "" : "mb-[42px]"}`}
          >
            <span
              className={`absolute top-[5px] left-[-33px] h-[11px] w-[11px] rounded-full ${
                x.filled
                  ? "bg-accent shadow-[0_0_0_4px_rgba(79,140,255,.15),0_0_12px_rgba(79,140,255,.6)]"
                  : "border-2 border-accent bg-[#12151b]"
              }`}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h3 className="text-[21px] font-semibold text-ink">
                {x.role}{" "}
                <span className="font-medium text-accent">· {x.company}</span>
              </h3>
              <span className="font-mono text-[12px] text-muted">{x.when}</span>
            </div>
            <p className="mt-3 max-w-[780px] text-[15px] leading-[1.65] text-muted">
              {x.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
