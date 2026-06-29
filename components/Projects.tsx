import { Eyebrow, Tags } from "./ui";

const HEAD =
  "relative h-[140px] overflow-hidden border-b border-white/[.06] bg-[#0b0e13]";
const NUM =
  "absolute top-4 left-5 font-mono text-[12px] tracking-[.12em] text-accent";
const TAG =
  "absolute top-[14px] right-[18px] rounded-md border border-white/10 px-[9px] py-1 font-mono text-[11px] tracking-[.1em] text-faint";
const BODY = "flex flex-1 flex-col gap-4 px-7 pt-[26px] pb-[30px]";
const H3 = "text-2xl font-semibold tracking-[-.02em] text-ink";
const P = "text-[16px] leading-[1.6] text-muted";

export function Projects() {
  return (
    <section
      id="work"
      className="mx-auto max-w-[1200px] scroll-mt-[90px] px-8 pt-[130px] pb-[110px]"
    >
      <div data-reveal className="reveal mb-[52px]">
        <Eyebrow>Featured Work · 01</Eyebrow>
        <h2 className="section-title">
          Featured <span className="serif-italic text-white">Projects</span>
        </h2>
      </div>

      <div className="grid-12 grid grid-cols-12 gap-5">
        {/* 01 */}
        <article data-reveal className="card reveal col-span-7">
          <div className={HEAD}>
            <div className="absolute inset-0 bg-[length:26px_26px] bg-[linear-gradient(rgba(79,140,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(79,140,255,.08)_1px,transparent_1px)]" />
            <div className={NUM}>01</div>
            <div className={TAG}>HEALTHCARE</div>
          </div>
          <div className={BODY}>
            <h3 className={H3}>Patient Record Management System</h3>
            <p className={P}>
              A clinical platform connecting patients with healthcare
              professionals for coordinated, informed treatment — secure
              records, role-based access, and clean clinical workflows.
            </p>
            <Tags items={["ASP.NET Core", "React", "PostgreSQL", "Tailwind"]} />
          </div>
        </article>

        {/* 02 */}
        <article
          data-reveal
          style={{ transitionDelay: ".08s" }}
          className="card reveal col-span-5"
        >
          <div className={`${HEAD} flex items-end px-[18px] pb-4`}>
            <svg
              viewBox="0 0 260 70"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full opacity-90"
            >
              <polyline
                points="0,55 30,48 55,52 85,30 110,38 140,18 170,26 200,12 235,20 260,8"
                fill="none"
                stroke="#4f8cff"
                strokeWidth="1.6"
              />
              <polyline
                points="0,60 30,55 55,58 85,42 110,48 140,32 170,38 200,26 235,33 260,22"
                fill="none"
                stroke="rgba(79,140,255,.3)"
                strokeWidth="1.2"
              />
            </svg>
            <div className={NUM}>02</div>
            <div className={TAG}>REAL-TIME</div>
          </div>
          <div className={BODY}>
            <h3 className={H3}>Stocks Feed API</h3>
            <p className={P}>
              Live market-price streaming with sub-second updates and zero
              client polling — SignalR hubs over persistent WebSocket
              connections broadcasting to many concurrent clients.
            </p>
            <Tags items={["C#", "SignalR", "WebSockets"]} />
          </div>
        </article>

        {/* 03 */}
        <article data-reveal className="card reveal col-span-5">
          <div className={HEAD}>
            <div className="absolute inset-0 bg-[length:18px_18px] bg-[radial-gradient(rgba(79,140,255,.16)_1px,transparent_1.4px)]" />
            <div className={NUM}>03</div>
            <div className={TAG}>PAYMENTS</div>
          </div>
          <div className={BODY}>
            <h3 className={H3}>Payment Service Integration Library</h3>
            <p className={P}>
              A reusable, regulation-compliant integration library powering
              local-bank payments at high throughput — modular adapters and
              idempotent processing impacting 1M+ users.
            </p>
            <Tags items={["C#", "SQL Server", "Azure"]} />
          </div>
        </article>

        {/* 04 */}
        <article
          data-reveal
          style={{ transitionDelay: ".08s" }}
          className="card reveal col-span-7"
        >
          <div className={`${HEAD} flex items-center gap-2 px-6`}>
            <div className={NUM}>04</div>
            <div className={TAG}>AI</div>
            <div className="mt-[14px] flex w-full flex-col gap-[7px]">
              <div className="self-start rounded-[8px_8px_8px_2px] border border-white/[.08] bg-white/[.05] px-[10px] py-[6px] font-mono text-[10.5px] text-dim">
                how do I scale this?
              </div>
              <div className="self-end rounded-[8px_8px_2px_8px] border border-accent/30 bg-accent/[.12] px-[10px] py-[6px] font-mono text-[10.5px] text-accent-pale">
                Partition by region, cache hot reads…
              </div>
            </div>
          </div>
          <div className={BODY}>
            <h3 className={H3}>AI Chat Bot</h3>
            <p className={P}>
              A conversational assistant that processes user input and returns
              relevant, contextual responses through the OpenAI API — a
              natural-language interface over business workflows.
            </p>
            <Tags items={["React", "OpenAI API", "REST API"]} />
          </div>
        </article>

        {/* 05 feature */}
        <article
          data-reveal
          className="card-feature reveal feature-split-grid col-span-12 grid grid-cols-[1.15fr_1fr]"
        >
          <div className="flex flex-col justify-center gap-[18px] px-10 py-[38px]">
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[.1em] text-faint">
              <span className="text-accent">05</span> · QUANT / FINTECH ·
              FEATURED
            </div>
            <h3 className="text-[clamp(26px,3vw,38px)] font-semibold leading-[1.05] tracking-[-.025em] text-ink">
              Algorithmic Trading Systems
            </h3>
            <p className="max-w-[480px] text-[15.5px] leading-[1.65] text-muted">
              50+ algorithmic trading systems for automated market analysis and
              execution. High-performance trade algorithms and quantitative
              models, validated against large volumes of live market data to
              drive trading performance and operational efficiency.
            </p>
            <div className="mt-[6px] flex flex-wrap gap-2">
              {[
                "C#",
                "Quant Modeling",
                ".NET",
                "MQL4",
                "MQL5",
                "Pinescript",
                "cTrader",
                "High-Performance",
              ].map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="relative min-h-[240px] overflow-hidden border-l border-white/[.06] bg-[#0a0d12]">
            <div className="absolute inset-0 bg-[length:30px_30px] bg-[linear-gradient(rgba(79,140,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(79,140,255,.06)_1px,transparent_1px)]" />
            <svg
              viewBox="0 0 360 240"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient id="g05" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="rgba(79,140,255,.28)" />
                  <stop offset="1" stopColor="rgba(79,140,255,0)" />
                </linearGradient>
              </defs>
              <path
                d="M0,170 L40,150 L70,162 L110,120 L150,138 L190,90 L230,108 L270,60 L310,82 L360,40 L360,240 L0,240 Z"
                fill="url(#g05)"
              />
              <polyline
                points="0,170 40,150 70,162 110,120 150,138 190,90 230,108 270,60 310,82 360,40"
                fill="none"
                stroke="#4f8cff"
                strokeWidth="2"
              />
            </svg>
            <div className="absolute bottom-[18px] left-5 font-mono text-[10.5px] tracking-[.1em] text-faint">
              EXECUTION ENGINE · BACKTESTED · LIVE
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
