"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "@/data";

export default function EducationSection() {
  return (
    <section id="education" className="py-24 md:py-32 px-6">
      <div className="container mx-auto max-w-6xl">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <span className="text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase">
            07 — Education
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight text-right md:max-w-lg">
            Academic background
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-card rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all shadow-md"
              style={{ border: "1px solid var(--border)" }}
            >
              <div className="bg-secondary w-12 h-12 rounded-xl flex items-center justify-center mb-5">
                <GraduationCap size={22} className="text-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-1">{edu.degree}</h3>
              <p className="text-sm text-muted-foreground mb-3">{edu.institution}</p>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-muted-foreground">{edu.duration}</span>
                {edu.result && (
                  <span className="text-xs text-muted-foreground">— {edu.result}</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
