"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { Eyebrow } from "./ui";

/* ----------------------------------------------------------------------------
 * Types — fully reusable: pass any images / content via props.
 * -------------------------------------------------------------------------- */
export type AwardImage = {
  src: string;
  alt: string;
  /** shown if `src` fails to load (e.g. real photo not added yet) */
  fallback?: string;
};

/** swap to the fallback slide once, if the real file is missing */
function onImgError(e: React.SyntheticEvent<HTMLImageElement>, fallback?: string) {
  const el = e.currentTarget;
  if (fallback && el.src !== fallback) el.src = fallback;
}

export type AwardShowcaseProps = {
  images?: AwardImage[];
  place?: string;
  event?: string;
  title?: string;
  cardSummary?: string;
  description?: string;
  techBadges?: string[];
  achievementBadges?: string[];
  projectSummary?: string;
};

/* ----------------------------------------------------------------------------
 * Placeholder slides — inline SVG data URIs so the gallery looks complete
 * before real event photos are dropped in. Swap `images` prop to replace.
 * -------------------------------------------------------------------------- */
function slide(n: number, caption: string): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='760' viewBox='0 0 1200 760'>
    <defs>
      <linearGradient id='bg' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' stop-color='#0c1118'/>
        <stop offset='1' stop-color='#090b0f'/>
      </linearGradient>
      <radialGradient id='glow' cx='32%' cy='24%' r='72%'>
        <stop offset='0' stop-color='#4f8cff' stop-opacity='0.34'/>
        <stop offset='1' stop-color='#4f8cff' stop-opacity='0'/>
      </radialGradient>
      <pattern id='grid' width='40' height='40' patternUnits='userSpaceOnUse'>
        <path d='M40 0H0V40' fill='none' stroke='#4f8cff' stroke-opacity='0.06' stroke-width='1'/>
      </pattern>
    </defs>
    <rect width='1200' height='760' fill='url(#bg)'/>
    <rect width='1200' height='760' fill='url(#grid)'/>
    <rect width='1200' height='760' fill='url(#glow)'/>
    <text x='72' y='130' font-family='monospace' font-size='22' letter-spacing='6' fill='#7ea6e8'>MICROSOFT · AI SKILLS WEEK · 2026</text>
    <text x='68' y='430' font-family='monospace' font-size='280' font-weight='700' fill='#11151c'>0${n}</text>
    <text x='74' y='670' font-family='sans-serif' font-size='40' font-weight='600' fill='#e9ebee'>${caption}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Real photos live in /public/awards (see that folder's README for filenames).
// Each falls back to a placeholder slide until the file is added.
const DEFAULT_IMAGES: AwardImage[] = [
  { src: "/awards/01-ceremony.jpg", fallback: slide(1, "Award ceremony — first runner-up"), alt: "Award ceremony: receiving the second-place prize at Microsoft AI Skills Week Hackathon 2026" },
  { src: "/awards/02-team.jpg", fallback: slide(2, "The team at the finals"), alt: "Project team presenting at the AI Skills Week Hackathon finals" },
  { src: "/awards/03-demo.jpg", fallback: slide(3, "Telco NOC AI pilot demo"), alt: "Live demo of the AI-powered Telco Network Operations Centre pilot" },
  { src: "/awards/04-architecture.jpg", fallback: slide(4, "Solution architecture walkthrough"), alt: "Walking judges through the solution architecture on stage" },
  { src: "/awards/05-winners.jpg", fallback: slide(5, "Closing keynote & winners"), alt: "Winners announced during the closing keynote" },
];

const DEFAULTS: Required<Omit<AwardShowcaseProps, "images">> = {
  place: "2nd Place",
  event: "AI Skills Week Hackathon 2026",
  title: "Microsoft AI Skills Week Hackathon",
  cardSummary:
    "First runner-up for an AI-powered Telco Network Operations Centre — intelligent automation applied to real telecom operations.",
  description:
    "Over an intense build week we formed a small cross-functional team and shipped an end-to-end AI pilot from scratch. We scoped the problem, designed the architecture, split the work, and integrated continuously — pairing on the hard parts and demoing daily. Out of a competitive field of finalists, the solution took second place.",
  techBadges: ["AI", "Azure", "OpenAI", ".NET", "React", "Cloud", "Team Collaboration"],
  achievementBadges: ["🏆 2nd Place", "Microsoft", "Hackathon Finalist"],
  projectSummary:
    "An AI-powered Telco Network Operations Centre that monitors network health, triages incidents, and recommends remediations in natural language. By turning raw telemetry and alarms into ranked, explainable actions, it cuts mean-time-to-resolution and lets NOC engineers focus on the incidents that matter most.",
};

/* ----------------------------------------------------------------------------
 * Public component
 * -------------------------------------------------------------------------- */
export default function AwardShowcase(props: AwardShowcaseProps) {
  const images = props.images?.length ? props.images : DEFAULT_IMAGES;
  const data = { ...DEFAULTS, ...props };
  const [open, setOpen] = useState(false);

  return (
    <section id="recognition" className="mx-auto max-w-[1200px] scroll-mt-20 px-8 py-[110px]">
      <div data-reveal className="reveal mb-[44px] max-w-[760px]">
        <Eyebrow>Recognition · Microsoft</Eyebrow>
        <h2 className="section-title">
          Award <span className="serif-italic text-white">Recognition</span>
        </h2>
      </div>

      <AwardCard data={data} onOpen={() => setOpen(true)} />

      <AnimatePresence>
        {open && (
          <AwardModal
            images={images}
            data={data}
            onClose={() => setOpen(false)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Card — entirely clickable, premium hover state
 * -------------------------------------------------------------------------- */
function AwardCard({
  data,
  onOpen,
}: {
  data: Required<Omit<AwardShowcaseProps, "images">>;
  onOpen: () => void;
}) {
  return (
    <div
      data-reveal
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className="award-card reveal group relative grid cursor-pointer grid-cols-1 items-center justify-items-center gap-7 overflow-hidden rounded-[20px] border border-accent/[.22] bg-[linear-gradient(120deg,#0d1119,#0a0c10_65%)] px-7 py-10 text-center transition-transform duration-300 ease-out hover:-translate-y-[4px] focus-visible:-translate-y-[4px] focus-visible:outline-none md:grid-cols-[auto_1fr_auto] md:gap-9 md:px-[44px] md:py-12 md:text-left"
    >
      {/* soft blue glow on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at 70% 30%, rgba(79,140,255,.16), transparent 70%)",
        }}
      />
      {/* medal */}
      <div className="relative flex h-32 w-32 flex-col items-center justify-center rounded-full border border-accent/40 bg-accent/[.07]">
        <div className="font-serif text-[44px] italic leading-none text-ink">2nd</div>
        <div className="mt-[2px] font-mono text-[9.5px] tracking-[.2em] text-accent-soft">
          PLACE
        </div>
      </div>

      {/* details */}
      <div className="relative min-w-0">
        <div className="mb-3 flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[.16em] text-accent md:justify-start">
          <MicrosoftLogo className="h-[14px] w-[14px]" />
          Recognition · Microsoft · 2026
        </div>
        <h3 className="mb-[14px] text-[clamp(24px,2.8vw,34px)] font-semibold leading-[1.1] tracking-[-.025em] text-ink">
          {data.place} — {data.title}
        </h3>
        <p className="mb-4 max-w-[680px] text-[15.5px] leading-[1.65] text-muted">
          {data.cardSummary}
        </p>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[.12em] text-faint">
          {data.event.toUpperCase()}
        </span>
      </div>

      {/* CTA indicator */}
      <div className="relative hidden flex-col items-end gap-3 self-stretch md:flex">
        <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10.5px] tracking-[.12em] text-faint">
          CLICK TO VIEW EVENT
        </span>
        <span className="mt-auto inline-flex translate-y-1 items-center gap-1 text-[14px] font-medium text-accent opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          View Story ↗
        </span>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Modal — case-study layout, focus-trapped, keyboard + swipe aware
 * -------------------------------------------------------------------------- */
function AwardModal({
  images,
  data,
  onClose,
}: {
  images: AwardImage[];
  data: Required<Omit<AwardShowcaseProps, "images">>;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [lightbox, setLightbox] = useState(false);

  const go = useCallback(
    (next: number) => {
      setDir(next > index ? 1 : -1);
      setIndex((next + images.length) % images.length);
    },
    [index, images.length]
  );

  // lock body scroll + restore focus on close
  useEffect(() => {
    const prevFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      prevFocused?.focus?.();
    };
  }, []);

  // keyboard: esc, arrows, focus trap
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        if (lightbox) setLightbox(false);
        else onClose();
        return;
      }
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
      if (e.key === "Tab") {
        const root = panelRef.current;
        if (!root) return;
        const focusables = root.querySelectorAll<HTMLElement>(
          'a[href],button:not([disabled]),input,[tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index, lightbox, onClose]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > 120 && info.velocity.y > 0) onClose();
  };

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
        onClick={onClose}
        aria-hidden
      />

      {/* panel */}
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${data.place} — ${data.title}`}
        tabIndex={-1}
        drag={reduce ? false : "y"}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.4 }}
        onDragEnd={onDragEnd}
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
        transition={{ type: "spring", stiffness: 320, damping: 32 }}
        className="relative flex max-h-[92vh] w-full max-w-[1200px] flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[#0a0c10] shadow-[0_40px_120px_-30px_rgba(0,0,0,.9)] outline-none md:grid md:grid-cols-[60%_40%]"
      >
        {/* close */}
        <button
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-black/40 text-[15px] text-dim backdrop-blur transition-colors hover:border-white/25 hover:text-white"
        >
          ✕
        </button>

        {/* left: gallery */}
        <Gallery
          images={images}
          index={index}
          dir={dir}
          reduce={!!reduce}
          onSelect={(i) => go(i)}
          onPrev={() => go(index - 1)}
          onNext={() => go(index + 1)}
          onZoom={() => setLightbox(true)}
        />

        {/* right: details (scrollable) */}
        <div className="flex max-h-[40vh] flex-col gap-6 overflow-y-auto border-t border-white/[.06] p-7 md:max-h-none md:border-l md:border-t-0 md:p-9">
          <div>
            <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.16em] text-accent">
              <MicrosoftLogo className="h-[14px] w-[14px]" />
              {data.event}
            </div>
            <h3 className="text-[clamp(26px,3vw,38px)] font-semibold leading-[1.08] tracking-[-.025em] text-ink-bright">
              {data.place}
              <span className="block text-[.62em] font-medium text-muted">
                {data.title}
              </span>
            </h3>
          </div>

          {/* achievement badges */}
          <div className="flex flex-wrap gap-2">
            {data.achievementBadges.map((b) => (
              <span
                key={b}
                className="rounded-full border border-accent/30 bg-accent/[.10] px-3 py-[6px] text-[12.5px] font-medium text-accent-pale"
              >
                {b}
              </span>
            ))}
          </div>

          <p className="text-[15px] leading-[1.7] text-muted">{data.description}</p>

          {/* project summary */}
          <div className="rounded-[14px] border border-white/[.07] bg-white/[.02] p-5">
            <div className="mb-2 font-mono text-[10.5px] uppercase tracking-[.16em] text-accent">
              Project — Telco NOC AI Pilot
            </div>
            <p className="text-[14px] leading-[1.65] text-dim">
              {data.projectSummary}
            </p>
          </div>

          {/* tech badges */}
          <div>
            <div className="mb-[10px] font-mono text-[10.5px] uppercase tracking-[.16em] text-faint">
              Stack
            </div>
            <div className="flex flex-wrap gap-[7px]">
              {data.techBadges.map((t) => (
                <span key={t} className="chip chip-sm">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* immersive lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[210] flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(false)}
          >
            <motion.img
              key={index}
              src={images[index].src}
              alt={images[index].alt}
              initial={reduce ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, ease: [0.16, 0.84, 0.44, 1] }}
              onError={(e) => onImgError(e, images[index].fallback)}
              className="max-h-[92vh] max-w-[94vw] rounded-[14px] object-contain"
            />
            <button
              aria-label="Close fullscreen"
              className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-black/50 text-white"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ----------------------------------------------------------------------------
 * Gallery — featured image, thumbnails, prev/next, zoom-on-change
 * -------------------------------------------------------------------------- */
function Gallery({
  images,
  index,
  dir,
  reduce,
  onSelect,
  onPrev,
  onNext,
  onZoom,
}: {
  images: AwardImage[];
  index: number;
  dir: number;
  reduce: boolean;
  onSelect: (i: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onZoom: () => void;
}) {
  return (
    <div className="flex flex-col gap-3 bg-[#08090c] p-4 sm:p-5">
      {/* featured */}
      <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-white/[.07] bg-black">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.img
            key={index}
            src={images[index].src}
            alt={images[index].alt}
            custom={dir}
            initial={
              reduce ? { opacity: 0 } : { opacity: 0, scale: 1.06, x: dir * 28 }
            }
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.02, x: dir * -28 }}
            transition={{ duration: 0.4, ease: [0.16, 0.84, 0.44, 1] }}
            onClick={onZoom}
            onError={(e) => onImgError(e, images[index].fallback)}
            className="absolute inset-0 h-full w-full cursor-zoom-in object-cover"
          />
        </AnimatePresence>

        {/* prev / next */}
        <button
          onClick={onPrev}
          aria-label="Previous image"
          className="absolute left-3 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-black/50 text-white backdrop-blur transition hover:border-white/30 hover:bg-black/70"
        >
          ‹
        </button>
        <button
          onClick={onNext}
          aria-label="Next image"
          className="absolute right-3 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-black/50 text-white backdrop-blur transition hover:border-white/30 hover:bg-black/70"
        >
          ›
        </button>

        {/* counter */}
        <div className="absolute bottom-3 right-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[11px] text-dim backdrop-blur">
          {index + 1} / {images.length}
        </div>
      </div>

      {/* thumbnails */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => onSelect(i)}
            aria-label={`View image ${i + 1}`}
            aria-current={i === index}
            className={`relative h-[58px] w-[88px] flex-shrink-0 overflow-hidden rounded-[9px] border transition ${
              i === index
                ? "border-accent ring-1 ring-accent/50"
                : "border-white/10 opacity-60 hover:opacity-100"
            }`}
          >
            <img
              src={img.src}
              alt=""
              aria-hidden
              onError={(e) => onImgError(e, img.fallback)}
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

/* simple Microsoft mark */
function MicrosoftLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 23 23" className={className} aria-hidden>
      <rect width="10" height="10" x="1" y="1" fill="#f25022" />
      <rect width="10" height="10" x="12" y="1" fill="#7fba00" />
      <rect width="10" height="10" x="1" y="12" fill="#00a4ef" />
      <rect width="10" height="10" x="12" y="12" fill="#ffb900" />
    </svg>
  );
}
