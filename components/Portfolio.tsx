"use client";

import { usePortfolioFx } from "@/lib/usePortfolioFx";
import { Loader } from "./Loader";
import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { Metrics } from "./Metrics";
import { Projects } from "./Projects";
import { Architecture } from "./Architecture";
import { Experience } from "./Experience";
import { Expertise } from "./Expertise";
import AwardShowcase from "./AwardShowcase";
import { Contact } from "./Contact";

export default function Portfolio({
  showLoader = true,
  reduceMotion: reduceMotionProp = false,
  statusOpen = true,
}: {
  showLoader?: boolean;
  reduceMotion?: boolean;
  statusOpen?: boolean;
}) {
  const { percent, loaderDone, titleIndex, wordIndex, reduceMotion, rootRef } = usePortfolioFx(
    showLoader,
    reduceMotionProp
  );

  return (
    <div
      ref={rootRef}
      className={`relative min-h-screen bg-bg ${reduceMotion ? "reduce-motion" : ""}`}
    >
      {showLoader && !reduceMotion && (
        <Loader percent={percent} loaderDone={loaderDone} wordIndex={wordIndex} />
      )}
      <Nav />
      <Hero titleIndex={titleIndex} statusOpen={statusOpen} reduceMotion={reduceMotion} />
      <Metrics />
      <Projects />
      <Architecture />
      <Experience />
      <Expertise />
      <AwardShowcase />
      <Contact />
    </div>
  );
}
