"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";

const socialPages = [
  {
    platform: "Facebook",
    handle: "Loadnaija",
    url: "https://www.facebook.com/profile.php?id=61592507247148",
    description:
      "The official Loadnaija Facebook page — sharing Nigeria's latest news, job opportunities, crypto updates, education tips and entertainment with a growing community.",
    avatar: "https://graph.facebook.com/61592507247148/picture?type=large",
    color: "#1877F2",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
  {
    platform: "Instagram",
    handle: "@loadnaija",
    url: "https://www.instagram.com/loadnaija",
    description:
      "Follow Loadnaija on Instagram for daily Nigerian news highlights, trending topics, job posts and entertainment content served in bite-sized visual format.",
    avatar: "/images/social/instagram-loadnaija.jpg",
    color: "#E1306C",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    ),
  },
  {
    platform: "YouTube",
    handle: "@loadnaija",
    url: "https://youtube.com/@loadnaija",
    description:
      "The Loadnaija YouTube channel — video content covering Nigerian news, lifestyle, tech reviews, job guides and educational resources for Nigerians at home and abroad.",
    avatar: "https://yt3.googleusercontent.com/ytc/AIdro_m0K1Q9Q9Q9Q9Q9Q9Q9Q9Q9Q9Q9Q9Q9Q9Q9Q9Q9=s176-c-k-c0x00ffffff-no-rj",
    color: "#FF0000",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
  {
    platform: "TikTok",
    handle: "@loadnaija",
    url: "https://www.tiktok.com/@loadnaija",
    description:
      "Loadnaija on TikTok — short-form video content on trending Nigerian news, viral stories, job tips and entertainment delivered fast and straight to your feed.",
    avatar: "/images/social/tiktok-loadnaija.jpg",
    color: "#000000",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.19 8.19 0 004.79 1.52V6.76a4.85 4.85 0 01-1.03-.07z"/>
      </svg>
    ),
  },
];

export default function SocialPagesSection() {
  return (
    <section id="social" className="py-24 md:py-32 px-6">
      <div className="container mx-auto max-w-6xl">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <span className="text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase">
            Social Pages
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight text-right md:max-w-xl">
            Pages I&apos;m managing
          </h2>
        </div>

        {/* 4-card grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {socialPages.map((page) => (
            <a
              key={page.platform}
              href={page.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col bg-card rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              style={{ border: "1px solid var(--border)" }}
            >
              {/* Top colour band + avatar */}
              <div
                className="relative h-20 flex items-end px-5 pb-0"
                style={{ backgroundColor: page.color }}
              >
                {/* Platform icon top-right */}
                <div className="absolute top-3 right-4 text-white opacity-80">
                  {page.icon}
                </div>

                {/* Avatar sitting on the boundary */}
                <div
                  className="relative w-14 h-14 rounded-full overflow-hidden translate-y-7 ring-4 ring-card bg-secondary shrink-0"
                >
                  <Image
                    src={page.avatar}
                    alt={`${page.platform} profile`}
                    fill
                    className="object-cover"
                    sizes="56px"
                    unoptimized
                    onError={(e) => {
                      // fallback to initials if image fails
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                  {/* Fallback initial */}
                  <div
                    className="absolute inset-0 flex items-center justify-center text-lg font-bold text-white"
                    style={{ backgroundColor: page.color }}
                  >
                    {page.platform[0]}
                  </div>
                </div>
              </div>

              {/* Card body */}
              <div className="pt-10 px-5 pb-5 flex flex-col flex-1">
                {/* Handle */}
                <p className="text-xs text-muted-foreground font-medium mb-0.5">
                  {page.handle}
                </p>
                <h3 className="text-base font-bold text-foreground mb-3">
                  {page.platform}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 text-pretty">
                  {page.description}
                </p>

                {/* Visit link */}
                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-foreground group-hover:gap-2.5 transition-all">
                  <span>Visit Page</span>
                  <ExternalLink size={12} />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
