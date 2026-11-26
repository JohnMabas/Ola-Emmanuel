"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/data";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 md:py-32 px-6">
      <div className="container mx-auto max-w-6xl">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase">
            03 — Work Experience
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight text-right md:max-w-lg">
            Where I&apos;ve built things
          </h2>
        </div>

        {/* Timeline — exact aromedev.xyz structure */}
        <div className="relative pl-10 md:pl-14">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-6 top-2 bottom-2 w-px bg-secondary" />

          <div className="space-y-8">
            {experience.map((job, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative"
              >
                {/* Icon circle on timeline */}
                <div className="absolute -left-10 md:-left-14 top-1 w-8 h-8 rounded-full bg-secondary shadow-sm flex items-center justify-center">
                  <Briefcase size={14} className="text-muted-foreground" />
                </div>

                {/* Card */}
                <div className="bg-card rounded-2xl p-6 hover:shadow-lg transition-shadow shadow-md" style={{ border: "1px solid var(--border)" }}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {job.title}
                      <span className="text-muted-foreground"> · {job.company}</span>
                    </h3>
                    <span className="text-sm text-muted-foreground">{job.duration}</span>
                  </div>
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    {job.location}
                  </span>
                  <ul className="mt-3 space-y-2">
                    {job.responsibilities.map((r, j) => (
                      <li
                        key={j}
                        className="text-muted-foreground leading-relaxed text-pretty pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-muted-foreground/40"
                      >
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
