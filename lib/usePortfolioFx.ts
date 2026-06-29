"use client";

import { useEffect, useRef, useState } from "react";
import { TITLES, WORDS } from "./data";

export function usePortfolioFx(showLoader: boolean, reduceMotionProp: boolean) {
  const [percent, setPercent] = useState(0);
  const [loaderDone, setLoaderDone] = useState(false);
  const [titleIndex, setTitleIndex] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(reduceMotionProp);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rm =
      reduceMotionProp ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    setReduceMotion(rm);
    const root = rootRef.current;

    let io: IntersectionObserver | null = null;
    const initReveal = () => {
      if (!root) return;
      const els = root.querySelectorAll<HTMLElement>("[data-reveal]");
      if (rm) {
        els.forEach((el) => el.setAttribute("data-shown", "1"));
        return;
      }
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.setAttribute("data-shown", "1");
              io?.unobserve(e.target);
            }
          });
        },
        { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
      );
      els.forEach((el) => io!.observe(el));
    };

    let titleTimer: ReturnType<typeof setInterval> | undefined;
    const afterLoad = () => {
      if (!rm) {
        titleTimer = setInterval(
          () => setTitleIndex((i) => (i + 1) % TITLES.length),
          2600
        );
      }
      initReveal();
    };

    let seen = false;
    try {
      seen = !!sessionStorage.getItem("wm_loaded_v2");
    } catch {}

    const show = showLoader && !rm;
    if (!show || seen) {
      setPercent(100);
      setLoaderDone(true);
      afterLoad();
      return () => {
        clearInterval(titleTimer);
        io?.disconnect();
      };
    }

    // loader animation
    const start = performance.now();
    let raf = 0;
    let finishTO: ReturnType<typeof setTimeout> | undefined;
    const wordTimer = setInterval(
      () => setWordIndex((i) => (i + 1) % WORDS.length),
      650
    );
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 2100);
      setPercent(Math.round((1 - Math.pow(1 - t, 2)) * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        clearInterval(wordTimer);
        try {
          sessionStorage.setItem("wm_loaded_v2", "1");
        } catch {}
        finishTO = setTimeout(() => {
          setLoaderDone(true);
          afterLoad();
        }, 480);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(wordTimer);
      clearInterval(titleTimer);
      clearTimeout(finishTO);
      io?.disconnect();
    };
  }, [showLoader, reduceMotionProp]);

  return { percent, loaderDone, titleIndex, wordIndex, reduceMotion, rootRef };
}
