"use client";

import { useEffect, useRef } from "react";
import { RESUME, TITLES } from "@/lib/data";

const META = [
  "6+ yrs enterprise",
  ".NET · AI · Cloud",
  "FinTech · Healthcare",
  "Lagos, NG",
];

export function Hero({
  titleIndex,
  statusOpen,
  reduceMotion = false,
}: {
  titleIndex: number;
  statusOpen: boolean;
  reduceMotion?: boolean;
}) {
  const parallaxRef = useRef<HTMLDivElement>(null);

  // Subtle scroll parallax — portrait drifts slower than the text for depth.
  useEffect(() => {
    if (reduceMotion) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        parallaxRef.current?.style.setProperty(
          "--py",
          `${Math.min(y * 0.08, 64)}px`
        );
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [reduceMotion]);

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-[120px] pb-20"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[length:64px_64px] bg-[linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_90%_70%_at_50%_35%,#000_30%,transparent_80%)] [-webkit-mask-image:radial-gradient(ellipse_90%_70%_at_50%_35%,#000_30%,transparent_80%)]"
      />
      <div
        aria-hidden
        className="absolute top-[-10%] left-1/2 h-[620px] w-[900px] -translate-x-1/2 animate-pulse-glow bg-[radial-gradient(ellipse_at_center,rgba(79,140,255,.16),transparent_62%)] blur-[30px]"
      />

      <div className="relative mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-14 px-8 lg:grid-cols-[1.55fr_1fr] lg:gap-10">
        {/* ---------- left: content ---------- */}
        <div className="min-w-0">
          <div
            data-reveal
            className="reveal mb-[34px] inline-flex items-center gap-[10px] rounded-full border border-white/[.09] bg-white/[.02] px-[14px] py-[7px] font-mono text-[12px] tracking-[.05em] text-muted"
          >
            {statusOpen && (
              <span className="h-[7px] w-[7px] animate-blink rounded-full bg-online shadow-[0_0_8px_rgba(63,208,122,.8)]" />
            )}
            Open to Senior &amp; Architect roles
          </div>

          <h1
            data-reveal
            style={{ transitionDelay: ".06s" }}
            className="reveal display-hero mb-[30px]"
          >
            <span className="block">Building</span>
            <span className="block">enterprise</span>
            <span className="block">software</span>
            <span className="serif-italic block text-white">that scales.</span>
          </h1>

          <div
            data-reveal
            style={{ transitionDelay: ".14s" }}
            className="reveal mb-9 flex flex-col gap-[6px]"
          >
            <span className="text-[15px] font-medium tracking-[.02em] text-dim">
              Weyinmi Madamedon
            </span>
            <span
              key={titleIndex}
              className="swap-in text-[clamp(28px,3.2vw,36px)] font-medium leading-[1.1] tracking-[-.015em] text-accent"
            >
              {TITLES[titleIndex]}
            </span>
          </div>

          <p
            data-reveal
            style={{ transitionDelay: ".2s" }}
            className="reveal lede mb-10"
          >
            Designing enterprise software, intelligent systems, and scalable
            cloud platforms that solve complex business problems.
          </p>

          <div
            data-reveal
            style={{ transitionDelay: ".24s" }}
            className="reveal flex flex-wrap items-center gap-[14px]"
          >
            <a href="#work" className="btn btn-primary px-6 py-[14px]">
              View Projects →
            </a>
            <a href={RESUME} download className="btn btn-ghost px-6 py-[14px]">
              Download Résumé ↓
            </a>
          </div>

          <div
            data-reveal
            style={{ transitionDelay: ".32s" }}
            className="reveal mt-[46px] flex flex-wrap gap-[22px] font-mono text-[12px] tracking-[.04em] text-faint"
          >
            {META.map((m, i) => (
              <span key={m} className="contents">
                <span>{m}</span>
                {i < META.length - 1 && (
                  <span className="text-[#23262c]">/</span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* ---------- right: portrait ---------- */}
        <div
          data-reveal
          style={{ transitionDelay: ".4s" }}
          className="reveal flex justify-center lg:justify-end"
        >
          <div
            ref={parallaxRef}
            style={{ transform: "translateY(var(--py,0px))" }}
            className="w-full max-w-[260px] will-change-transform sm:max-w-[280px] lg:max-w-[336px]"
          >
            <div className="group relative transition-transform duration-500 ease-out hover:-translate-y-[3px]">
              {/* ambient blue glow */}
              <div
                aria-hidden
                className="absolute -inset-7 -z-10 rounded-[44px] bg-[radial-gradient(circle_at_50%_42%,rgba(79,140,255,.32),transparent_70%)] blur-2xl"
              />
              {/* faint engineering grid */}
              <div
                aria-hidden
                className="absolute -inset-5 -z-10 rounded-[32px] bg-[length:22px_22px] bg-[linear-gradient(rgba(126,166,232,.10)_1px,transparent_1px),linear-gradient(90deg,rgba(126,166,232,.10)_1px,transparent_1px)] opacity-70 [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_35%,transparent_78%)] [-webkit-mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_35%,transparent_78%)]"
              />
              {/* thin architectural lines */}
              <div
                aria-hidden
                className="absolute -left-5 top-1/2 -z-10 h-px w-[calc(100%+2.5rem)] bg-gradient-to-r from-transparent via-accent/25 to-transparent"
              />
              <div
                aria-hidden
                className="absolute left-1/2 -top-5 -z-10 h-[calc(100%+2.5rem)] w-px bg-gradient-to-b from-transparent via-accent/20 to-transparent"
              />

              {/* gradient frame + glass border */}
              <div className="portrait-frame rounded-[24px] p-[1.5px] shadow-[0_34px_90px_-34px_rgba(0,0,0,.85)]">
                <img
                  src="/portfolio-pics.png"
                  alt="Portrait of Weyinmi Madamedon"
                  width={336}
                  height={336}
                  className="block aspect-square w-full rounded-[22px] object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden
        className="absolute bottom-[30px] left-1/2 flex -translate-x-1/2 animate-float-y flex-col items-center gap-2 font-mono text-[10px] tracking-[.2em] text-[#3a3e45]"
      >
        SCROLL<span className="text-[14px]">↓</span>
      </div>
    </section>
  );
}
