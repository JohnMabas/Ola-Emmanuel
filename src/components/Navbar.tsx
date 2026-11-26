"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig, navLinks } from "@/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setOpen(false);
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ══ FIXED HEADER ══ */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled && !open
            ? "bg-background/90 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            className="font-[family-name:var(--font-jost)] text-base md:text-lg font-bold tracking-tight text-foreground relative z-50"
          >
            &lt;Ola Emmanuel/&gt;
          </Link>

          {/* Hamburger button — always visible on ALL screen sizes */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="relative z-50 flex flex-col justify-center items-center w-10 h-10 cursor-pointer focus:outline-none"
          >
            {/* Top line */}
            <span
              style={{
                display: "block",
                width: "28px",
                height: "2px",
                backgroundColor: "var(--foreground)",
                borderRadius: "2px",
                transition: "transform 0.4s ease, opacity 0.3s ease",
                transform: open ? "translateY(5px) rotate(45deg)" : "translateY(0) rotate(0)",
                marginBottom: "5px",
              }}
            />
            {/* Bottom line */}
            <span
              style={{
                display: "block",
                width: "28px",
                height: "2px",
                backgroundColor: "var(--foreground)",
                borderRadius: "2px",
                transition: "transform 0.4s ease, opacity 0.3s ease",
                transform: open ? "translateY(-2px) rotate(-45deg)" : "translateY(0) rotate(0)",
              }}
            />
          </button>
        </div>
      </header>

      {/* ══ FULL-SCREEN OVERLAY ══
          Closed: slides up out of view (-translate-y-full) + invisible
          Open:   slides down into view (translate-y-0) + visible
      */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100dvh",
          backgroundColor: "var(--background)",
          zIndex: 40,
          display: "flex",
          flexDirection: "column",
          transition: "transform 0.7s ease, opacity 0.7s ease",
          transform: open ? "translateY(0)" : "translateY(-100%)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
        }}
      >
        <div className="flex flex-col h-full w-full justify-center items-center px-6 md:px-20 pt-24 pb-10">

          {/* Nav links */}
          <nav className="flex flex-col items-center justify-center gap-5 md:gap-7 grow">
            {navLinks.map(({ href, label }, i) => (
              <button
                key={href}
                onClick={() => scrollTo(href)}
                className="font-[family-name:var(--font-jost)] font-medium uppercase tracking-tighter text-foreground hover:text-muted-foreground cursor-pointer"
                style={{
                  fontSize: "clamp(2rem, 7vw, 4rem)",
                  transition: "transform 0.6s ease, opacity 0.6s ease, color 0.3s ease",
                  transform: open ? "translateY(0)" : "translateY(2rem)",
                  opacity: open ? 1 : 0,
                  transitionDelay: open ? `${i * 70 + 100}ms` : "0ms",
                }}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Bottom: email left + social icons right */}
          <div
            className="w-full flex flex-col md:flex-row justify-between items-center md:items-end gap-6"
            style={{
              transition: "transform 0.6s ease, opacity 0.6s ease",
              transform: open ? "translateY(0)" : "translateY(2rem)",
              opacity: open ? 1 : 0,
              transitionDelay: open ? `${navLinks.length * 70 + 150}ms` : "0ms",
            }}
          >
            {/* Email */}
            <div className="flex flex-col items-center md:items-start gap-0.5">
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-base md:text-lg font-bold text-foreground hover:text-muted-foreground transition-colors"
              >
                {siteConfig.email}
              </a>
              <span className="text-xs md:text-sm text-muted-foreground font-medium">
                Send a Message
              </span>
            </div>

            {/* Social circles */}
            <div className="flex gap-3">
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground hover:scale-110 transition-all duration-300"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect width="4" height="12" x="2" y="9"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Email"
                className="w-11 h-11 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground hover:scale-110 transition-all duration-300"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </a>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
