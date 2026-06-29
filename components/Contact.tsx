import { RESUME } from "@/lib/data";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/[.06] bg-panel"
    >
      <div
        aria-hidden
        className="absolute bottom-[-30%] left-1/2 h-[560px] w-[900px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(79,140,255,.12),transparent_62%)] blur-[30px]"
      />
      <div className="relative mx-auto max-w-[1200px] px-8 pt-[130px] pb-[90px] text-center">
        <div
          data-reveal
          className="reveal mb-7 inline-flex items-center gap-[11px] font-mono text-[12px] uppercase tracking-[.18em] text-accent"
        >
          <span className="eyebrow-line" />
          Contact · 05
          <span className="eyebrow-line" />
        </div>

        <h2
          data-reveal
          style={{ transitionDelay: ".06s" }}
          className="reveal mb-6 text-[clamp(40px,6.5vw,92px)] font-semibold leading-none tracking-[-.035em] text-ink-bright"
        >
          Let&apos;s build systems
          <br />
          that <span className="serif-italic">scale</span>.
        </h2>

        <p
          data-reveal
          style={{ transitionDelay: ".12s" }}
          className="reveal mx-auto mb-10 max-w-[560px] text-[18px] leading-[1.7] text-muted"
        >
          Open to senior engineering, architecture, and AI roles. If you&apos;re building something
          complex, let&apos;s talk.
        </p>

        <div
          data-reveal
          style={{ transitionDelay: ".18s" }}
          className="reveal mb-14 flex flex-wrap justify-center gap-[14px]"
        >
          <a href="mailto:weyinmi.e.madamedon@gmail.com" className="btn btn-primary px-[26px] py-[15px]">
            Email me →
          </a>
          <a href="https://github.com/weyinmi-dev" target="_blank" rel="noopener" className="btn btn-ghost px-[26px] py-[15px]">
            GitHub ↗
          </a>
          <a href="https://linkedin.com/in/weyinmi-madamedon" target="_blank" rel="noopener" className="btn btn-ghost px-[26px] py-[15px]">
            LinkedIn ↗
          </a>
          <a href={RESUME} download className="btn btn-ghost px-[26px] py-[15px]">
            Résumé ↓
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[.07] pt-8 font-mono text-[12px] text-faint">
          <span>© 2026 Weyinmi Madamedon</span>
          <span className="flex items-center gap-2">
            <span className="h-[7px] w-[7px] rounded-full bg-online shadow-[0_0_8px_rgba(63,208,122,.8)]" />
            Available · Lagos, NG (UTC+1)
          </span>
          <span>Architect · Engineer · Innovate</span>
        </div>
      </div>
    </section>
  );
}
