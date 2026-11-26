"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data";

export default function HeroSection() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="relative w-full pt-32 pb-20 flex flex-col items-center justify-center min-h-screen bg-background overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 flex flex-col items-center text-center">

        {/* Greeting badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 px-6 py-2.5 bg-secondary/60 backdrop-blur-md border border-border rounded-full mb-8"
        >
          <span className="text-lg">👋</span>
          <span className="text-sm font-semibold text-foreground">Hey, I&apos;m Ola</span>
        </motion.div>

        {/* Heading — full width, big, exactly like real site */}
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-[family-name:var(--font-jost)] font-bold text-foreground tracking-[-0.03em] leading-[1.1] md:leading-[1] max-w-[1200px] mx-auto mb-8 text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem]"
        >
          I build practical{" "}
          <br className="hidden md:block" />
          <span className="font-serif italic font-medium tracking-normal text-muted-foreground">
            digital solutions
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto font-medium mb-12 leading-relaxed px-4"
        >
          Full-Stack Web Developer &amp; Digital Professional building
          database-driven applications and AI-powered systems.
          <br className="hidden md:block" />
          Got a project in mind? Let&apos;s build something great together.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-5 mb-14"
        >
          <button
            onClick={() => scrollTo("projects")}
            className="flex items-center gap-3 px-8 py-4 bg-foreground text-background rounded-full text-sm font-bold tracking-wide hover:opacity-90 transition-all shadow-xl cursor-pointer"
          >
            VIEW MY WORK
            <ArrowUpRight size={16} />
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="flex items-center gap-3 px-8 py-4 bg-transparent text-foreground rounded-full text-sm font-bold tracking-wide hover:bg-secondary/50 transition-all cursor-pointer"
            style={{ border: "1px solid var(--border)" }}
          >
            GET IN TOUCH
          </button>
        </motion.div>

        {/* Bottom row: available-for-work | code block | latest project */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="w-full relative flex flex-col md:flex-row items-center md:items-end justify-center md:justify-between max-w-[1200px] mx-auto mt-4 px-4 md:px-0 gap-8 md:gap-0"
        >
          {/* Available for work — left */}
          <div className="flex items-center gap-3 z-30 md:mb-12 md:pl-4">
            <div className="relative flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#00c853]" style={{ border: "2px solid var(--background)" }} />
            </div>
            <span className="text-sm md:text-base font-bold text-foreground tracking-tight">
              Available for work
            </span>
          </div>

          {/* Code block — center */}
          <div className="relative w-full md:w-[55%] mx-auto z-10 group">
            <div className="relative bg-[#111111] rounded-3xl p-8 shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]">
              <pre className="font-mono text-xs md:text-sm text-[#d4d4d4] overflow-x-auto leading-7">
                <span style={{ color: "#60a5fa" }}>const </span>
                <span style={{ color: "#e2e8f0" }}>developer</span>
                <span style={{ color: "#a3a3a3" }}> = {"{"}{"\n"}</span>
                <span style={{ color: "#a3a3a3" }}>{"  "}name: </span>
                <span style={{ color: "#86efac" }}>&quot;Ola Emmanuel Gomise&quot;</span>
                <span style={{ color: "#a3a3a3" }}>,{"\n"}</span>
                <span style={{ color: "#a3a3a3" }}>{"  "}role: </span>
                <span style={{ color: "#86efac" }}>&quot;Full-Stack Developer&quot;</span>
                <span style={{ color: "#a3a3a3" }}>,{"\n"}</span>
                <span style={{ color: "#a3a3a3" }}>{"  "}stack: </span>
                <span style={{ color: "#fbbf24" }}>[{"\n"}</span>
                <span style={{ color: "#86efac" }}>{"    "}&quot;PHP&quot;</span>
                <span style={{ color: "#a3a3a3" }}>, </span>
                <span style={{ color: "#86efac" }}>&quot;Python&quot;</span>
                <span style={{ color: "#a3a3a3" }}>,{"\n"}</span>
                <span style={{ color: "#86efac" }}>{"    "}&quot;MySQL&quot;</span>
                <span style={{ color: "#a3a3a3" }}>, </span>
                <span style={{ color: "#86efac" }}>&quot;Flask&quot;</span>
                <span style={{ color: "#a3a3a3" }}>,{"\n"}</span>
                <span style={{ color: "#86efac" }}>{"    "}&quot;WordPress&quot;</span>
                <span style={{ color: "#a3a3a3" }}>, </span>
                <span style={{ color: "#86efac" }}>&quot;JS&quot;</span>
                <span style={{ color: "#fbbf24" }}>{"\n  ]"}</span>
                <span style={{ color: "#a3a3a3" }}>,{"\n"}</span>
                <span style={{ color: "#a3a3a3" }}>{"  "}passion: </span>
                <span style={{ color: "#86efac" }}>&quot;Building solutions&quot;</span>
                <span style={{ color: "#a3a3a3" }}>{"\n};"}</span>
              </pre>

              {/* Social icons — left side of code block (like real site) */}
              <div className="absolute -left-4 bottom-8 hidden md:flex flex-col items-center gap-3 py-5 px-2.5 bg-[#222222] rounded-xl" style={{ border: "2px solid var(--background)" }}>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-8 h-8 rounded-2xl flex items-center justify-center text-white hover:text-black hover:bg-white transition-all duration-300"
                  style={{ border: "1px solid #444" }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                    <rect width="4" height="12" x="2" y="9"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  aria-label="Email"
                  className="w-8 h-8 rounded-2xl flex items-center justify-center text-white hover:text-black hover:bg-white transition-all duration-300"
                  style={{ border: "1px solid #444" }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2"/>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Latest project card removed */}
        </motion.div>
      </div>
    </section>
  );
}
