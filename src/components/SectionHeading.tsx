"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  number: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ number, title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="mb-14"
    >
      {/* Number label — matches aromedev.xyz "03 — Featured Projects" style */}
      <p className="text-xs text-[#444] font-mono tracking-widest uppercase mb-4">
        {number} — {subtitle ?? title}
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold text-[#ededed] leading-tight">
        {title}
      </h2>
    </motion.div>
  );
}
