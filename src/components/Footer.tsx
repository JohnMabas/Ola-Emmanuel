import { Mail } from "lucide-react";
import { siteConfig } from "@/data";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#000", color: "#fff" }}>
      <div className="container mx-auto max-w-6xl px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">

        {/* Logo */}
        <span className="font-[family-name:var(--font-jost)] font-bold tracking-tight" style={{ color: "#fff" }}>
          &lt;Ola Emmanuel/&gt;
        </span>

        {/* Social icon circles */}
        <div className="flex gap-4">
          {/* LinkedIn */}
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
            style={{ border: "1px solid rgba(255,255,255,0.25)", color: "#fff" }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect width="4" height="12" x="2" y="9"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>
          </a>

          {/* Email */}
          <a
            href={`mailto:${siteConfig.email}`}
            aria-label="Email"
            className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
            style={{ border: "1px solid rgba(255,255,255,0.25)", color: "#fff" }}
          >
            <Mail size={16} />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
          © {YEAR} {siteConfig.name}. All rights reserved.
        </p>

      </div>
    </footer>
  );
}
