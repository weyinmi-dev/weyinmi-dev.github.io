import { Eyebrow } from "./ui";

function NodeBox({
  label,
  sub,
  accent,
}: {
  label: string;
  sub: string;
  accent?: boolean;
}) {
  return (
    <div className={`flex flex-col ${accent ? "node node-accent" : "node"}`}>
      {label}
      <span
        className={`text-[9.5px] ${accent ? "text-accent-soft" : "text-faint"}`}
      >
        {sub}
      </span>
    </div>
  );
}

function Blueprint({
  delay,
  fig,
  title,
  caption,
  children,
}: {
  delay: number;
  fig: string;
  title: string;
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <div
      data-reveal
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
      className="reveal relative overflow-hidden rounded-2xl border border-white/[.08] bg-blueprint p-7"
    >
      <div className="absolute inset-0 bg-[length:22px_22px] bg-[linear-gradient(rgba(255,255,255,.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.018)_1px,transparent_1px)]" />
      <div className="relative">
        <div className="mb-[6px] font-mono text-[11px] tracking-[.1em] text-accent">
          {fig}
        </div>
        <h3 className="mb-[22px] text-[18px] font-semibold text-ink">
          {title}
        </h3>
        {children}
        <div className="mt-5 border-t border-dashed border-white/10 pt-[14px] font-mono text-[10.5px] tracking-[.06em] text-faint">
          {caption}
        </div>
      </div>
    </div>
  );
}

export function Architecture() {
  return (
    <section
      id="architecture"
      className="scroll-mt-20 border-t border-white/[.06] bg-panel"
    >
      <div className="mx-auto max-w-[1200px] px-8 pt-[120px] pb-[110px]">
        <div data-reveal className="reveal mb-[52px] max-w-[760px]">
          <Eyebrow>System Design · 02</Eyebrow>
          <h2 className="section-title">
            Enterprise <span className="serif-italic text-white">Architecture</span>
          </h2>
          <p className="mt-[18px] text-[16px] leading-[1.6] text-muted">
            How the systems actually fit together — data flow, boundaries, and
            the patterns that keep them fast and reliable at scale.
          </p>
        </div>

        <div className="bp-grid grid grid-cols-2 gap-5">
          <Blueprint
            delay={0}
            fig="FIG.01 — REAL-TIME MARKET DATA"
            title="Real-time stock market updates"
            caption="WebSocket · push-based · no polling · sub-second latency"
          >
            <div className="flex flex-wrap items-center gap-[9px]">
              <NodeBox label="Market Feed" sub="ticks" />
              <span className="arrow">→</span>
              <NodeBox label="Ingestion" sub="normalize" />
              <span className="arrow">→</span>
              <NodeBox label="SignalR Hub" sub="fan-out" accent />
              <span className="arrow">→</span>
              <NodeBox label="Clients" sub="live UI" />
            </div>
          </Blueprint>

          <Blueprint
            delay={0.08}
            fig="FIG.02 — PAYMENT RAILS"
            title="Payment processing systems"
            caption="idempotent · webhooks · high-throughput · regulation-compliant"
          >
            <div className="flex flex-wrap items-center gap-[9px]">
              <span className="node">Client</span>
              <span className="arrow">→</span>
              <span className="node">API Gateway</span>
              <span className="arrow">→</span>
              <span className="node node-accent">Payment Service</span>
            </div>
            <div className="mt-[10px] flex flex-wrap items-center gap-[9px] pl-[18px]">
              <span className="font-mono text-faint">↳</span>
              <span className="node node-sm">Bank Adapters</span>
              <span className="arrow">→</span>
              <span className="node node-sm">Ledger DB</span>
            </div>
          </Blueprint>

          <Blueprint
            delay={0}
            fig="FIG.03 — RETRIEVAL-AUGMENTED"
            title="AI-powered conversational systems"
            caption="RAG · grounded context · Semantic Kernel orchestration"
          >
            <div className="flex flex-wrap items-center gap-[9px]">
              <span className="node">User</span>
              <span className="arrow">→</span>
              <span className="node">Chat API</span>
              <span className="arrow">→</span>
              <span className="node node-accent">
                Orchestrator
                <span className="text-accent-soft">
                  {" "}
                  · Microsoft Agentic Framework / SK
                </span>
              </span>
            </div>
            <div className="mt-[10px] flex flex-wrap items-center gap-[9px] pl-[18px]">
              <span className="font-mono text-faint">↳</span>
              <span className="node node-sm">Retriever</span>
              <span className="arrow">→</span>
              <span className="node node-sm">Vector Store</span>
              <span className="arrow">+</span>
              <span className="node node-sm">LLM · OpenAI</span>
            </div>
          </Blueprint>

          <Blueprint
            delay={0.08}
            fig="FIG.04 — EVENT-DRIVEN"
            title="Distributed enterprise applications"
            caption="CQRS · event-driven · containerized · Kubernetes"
          >
            <div className="flex flex-wrap items-center gap-[9px]">
              <span className="node">Web · Blazor</span>
              <span className="arrow">→</span>
              <span className="node">API</span>
              <span className="arrow">→</span>
              <span className="node node-accent">Message Bus</span>
            </div>
            <div className="mt-[10px] flex flex-wrap items-center gap-[9px] pl-[18px]">
              <span className="font-mono text-faint">↳</span>
              <span className="node node-sm">Service ×N</span>
              <span className="arrow">→</span>
              <span className="node node-sm">SQL · Postgres</span>
            </div>
          </Blueprint>
        </div>
      </div>
    </section>
  );
}
