"use client";

import { motion } from "framer-motion";
import { skills } from "@/data";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 md:py-32 px-6 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <span className="text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase">
            06 — My Toolkit
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight text-right md:max-w-lg">
            Technologies I build with
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((cat, i) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="bg-card rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all shadow-md"
              style={{ border: "1px solid var(--border)" }}
            >
              <h3 className="text-sm font-bold uppercase tracking-wide text-muted-foreground mb-4">
                {cat.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="flex items-center gap-2 pl-2.5 pr-4 py-2 bg-secondary rounded-full text-sm font-medium text-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-foreground/40" />
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
