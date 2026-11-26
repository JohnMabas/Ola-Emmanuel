"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { siteConfig } from "@/data";

export default function AboutSection() {
  const paragraphs = siteConfig.about.split("\n\n").filter(Boolean);

  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div className="container mx-auto max-w-6xl">

        {/* Section label */}
        <span className="text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase mb-4 block">
          01 — About Me
        </span>

        {/* Two-column grid matching aromedev.xyz exactly */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* LEFT: Text + stats + CV button */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-8 leading-tight">
              The story behind the code
            </h2>

            <div className="space-y-4">
              {paragraphs.map((p, i) => (
                <p key={i} className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            {/* Stats */}
            {/* shadow-based divider replaces border-t */}
            <div className="mt-10 pt-8 shadow-[inset_0_1px_0_0_oklch(93%_0_0)]">
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-foreground">4+</div>
                  <div className="text-sm text-muted-foreground mt-1">Years of experience</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-foreground">3</div>
                  <div className="text-sm text-muted-foreground mt-1">Production apps built</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-foreground">15+</div>
                  <div className="text-sm text-muted-foreground mt-1">Technologies used</div>
                </div>
              </div>
            </div>

            {/* Download CV */}
            <div className="mt-8">
              <a
                href={siteConfig.cv}
                download
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-foreground text-background text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity"
              >
                <Download size={15} />
                Download CV
              </a>
            </div>
          </motion.div>

          {/* RIGHT: Photo — exact aromedev.xyz: aspect-[4/5] rounded-3xl with gradient overlay */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:sticky lg:top-32"
          >
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden bg-secondary">
              <Image
                src="/images/profile.jpg"
                alt="Ola Emmanuel Gomise"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
              />
              {/* Gradient overlay at bottom — exact aromedev.xyz style */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6 pt-16">
                <p className="text-white font-semibold text-lg">{siteConfig.name}</p>
                <p className="text-white/70 text-sm">{siteConfig.title}</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
