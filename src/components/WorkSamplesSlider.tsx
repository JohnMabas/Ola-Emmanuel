"use client";

import Image from "next/image";
import { workSamples } from "@/data/workSamples";

// Duplicate the array so the loop is seamless
const slides = [...workSamples, ...workSamples];

export default function WorkSamplesSlider() {
  return (
    <section id="work-samples" className="py-16 md:py-24 overflow-hidden bg-background">
      <div className="container mx-auto max-w-6xl px-6 mb-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <span className="text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase">
            Sample of my work
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight text-right md:max-w-xl">
            A look at what I&apos;ve built
          </h2>
        </div>
      </div>

      {/* Slider track — no container, full bleed */}
      <div className="relative w-full">
        {/* Left fade */}
        <div
          className="absolute left-0 top-0 h-full w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, var(--background), transparent)" }}
        />
        {/* Right fade */}
        <div
          className="absolute right-0 top-0 h-full w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, var(--background), transparent)" }}
        />

        {/* Scrolling track */}
        <div
          className="flex gap-5"
          style={{
            width: "max-content",
            animation: "slideLeft 30s linear infinite",
          }}
        >
          {slides.map((sample, i) => (
            <div
              key={i}
              className="relative shrink-0 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              style={{
                width: "320px",
                height: "210px",
                border: "1px solid var(--border)",
              }}
            >
              <Image
                src={sample.src}
                alt={sample.alt}
                fill
                className="object-cover"
                sizes="320px"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Keyframe animation injected via style tag */}
      <style>{`
        @keyframes slideLeft {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
