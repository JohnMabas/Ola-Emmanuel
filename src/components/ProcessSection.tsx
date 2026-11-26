"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "DISCOVERY & REQUIREMENTS",
    body: "I start by understanding the problem, the users, and the constraints — technical and business — before writing a line of code.",
  },
  {
    num: "02",
    title: "ARCHITECTURE & PLANNING",
    body: "Data models, API contracts, and system architecture get mapped out up front so the build scales without costly rewrites later.",
  },
  {
    num: "03",
    title: "DEVELOPMENT & IMPLEMENTATION",
    body: "Clean, tested, incremental commits. Frontend and backend built in parallel and integrated continuously.",
  },
  {
    num: "04",
    title: "TESTING & QA",
    body: "Manual and automated checks across the critical paths, plus edge cases specific to the domain — data integrity, authentication, and core user flows.",
  },
  {
    num: "05",
    title: "DEPLOYMENT & ITERATION",
    body: "A feedback loop with real usage data to keep improving the product after launch, not just at handoff.",
  },
];

export default function ProcessSection() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="process" className="py-24 md:py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left — heading + description */}
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase mb-4 block">
              05 — Process
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-8">
              My way of getting things done
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4 text-pretty">
              I build software with precision, clarity, and intent.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4 text-pretty">
              Every decision is grounded in real requirements, aligned with the product goal, and executed to a high technical standard.
            </p>
            <p className="text-muted-foreground leading-relaxed text-pretty">
              From first discovery call to post-launch iteration, I follow a structured process that turns ambiguous ideas into shipped, working software.
            </p>
          </div>

          {/* Right — accordion */}
          <div className="space-y-3">
            {steps.map((step, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={step.num}
                  className="bg-card rounded-2xl overflow-hidden"
                  style={{ border: "1px solid var(--border)" }}
                >
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="w-full flex items-center justify-between gap-4 p-6 text-left cursor-pointer"
                  >
                    <span className="font-semibold text-foreground">
                      <span className="text-muted-foreground mr-2">{step.num}</span>
                      {step.title}
                    </span>
                    <span className="shrink-0 w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                      {isOpen ? (
                        <X size={16} className="text-foreground" />
                      ) : (
                        <Plus size={16} className="text-foreground" />
                      )}
                    </span>
                  </button>
                  {/* Animated expand */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                      transition: "grid-template-rows 0.3s ease",
                    }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-muted-foreground leading-relaxed text-pretty">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
