"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { achievements, certifications } from "@/data";

export default function AchievementsSection() {
  return (
    <section id="achievements" className="py-24 md:py-32 px-6 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <span className="text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase">
            04 — Accomplishments
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight text-right md:max-w-lg">
            Some of my achievements
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {achievements.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="bg-card rounded-2xl p-6 shadow-md"
              style={{ border: "1px solid var(--border)" }}
            >
              <div className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                0{i + 1}
              </div>
              <p className="text-muted-foreground leading-relaxed text-pretty">{item}</p>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <h3 className="text-xl font-bold text-foreground">Certifications &amp; Internships</h3>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-card rounded-2xl p-5 flex items-center gap-4 hover:shadow-lg transition-shadow shadow-md"
              style={{ border: "1px solid var(--border)" }}
            >
              <div className="bg-secondary w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
                <Award size={18} className="text-foreground" />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">{cert.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{cert.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
