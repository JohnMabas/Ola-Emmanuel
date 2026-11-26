"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";

function LinkedInIcon({ size = 20 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
    </svg>
  );
}
import { siteConfig } from "@/data";

type FormState = { name: string; email: string; subject: string; message: string };

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error((await res.json()).error || "Failed");
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  const links = [
    { icon: <LinkedInIcon size={20} />, label: "LinkedIn", href: siteConfig.linkedin },
    { icon: <Mail size={20} />, label: "Email", href: `mailto:${siteConfig.email}` },
    { icon: <Phone size={20} />, label: "Phone", href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
    { icon: <MapPin size={20} />, label: "Jos, Plateau State, Nigeria", href: null },
  ];

  return (
    <section id="contact" className="pt-24 md:pt-32">
      <div className="container mx-auto max-w-6xl px-6">
        <span className="text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase mb-4 block">
          09 — Contact Me
        </span>

        <div className="grid lg:grid-cols-2 gap-12 items-end pb-16">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-foreground tracking-tight leading-[1.05] mb-6">
              Let&apos;s work together
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-md text-pretty mb-8">
              Have a project, an opportunity or an idea you&apos;d like to discuss? I&apos;d love to hear from you.
            </p>

            <div className="space-y-3">
              {links.map((item) => (
                <div key={item.label} className="flex items-center gap-4 text-foreground group">
                  <div className="bg-secondary p-3 rounded-xl shadow-sm group-hover:shadow-md transition-shadow">
                    {item.icon}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="font-medium hover:text-muted-foreground transition-colors"
                    >
                      {item.label === "Email" ? siteConfig.email
                        : item.label === "Phone" ? siteConfig.phone
                        : item.label === "LinkedIn" ? "emmanuel-ola-576288175"
                        : item.label}
                    </a>
                  ) : (
                    <span className="font-medium text-muted-foreground">{item.label}</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="text-xs text-muted-foreground mb-1.5 block">Full Name</label>
                  <input id="name" name="name" type="text" value={form.name} onChange={handleChange} required
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-card shadow-sm rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:shadow-md transition-shadow"
                    style={{ border: "1px solid var(--border)" }} />
                </div>
                <div>
                  <label htmlFor="email" className="text-xs text-muted-foreground mb-1.5 block">Email</label>
                  <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-card shadow-sm rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:shadow-md transition-shadow"
                    style={{ border: "1px solid var(--border)" }} />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="text-xs text-muted-foreground mb-1.5 block">Subject</label>
                <input id="subject" name="subject" type="text" value={form.subject} onChange={handleChange} required
                  placeholder="What's this about?"
                  className="w-full px-4 py-3 bg-card shadow-sm rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:shadow-md transition-shadow"
                  style={{ border: "1px solid var(--border)" }} />
              </div>
              <div>
                <label htmlFor="message" className="text-xs text-muted-foreground mb-1.5 block">Message</label>
                <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} required
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 bg-card shadow-sm rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:shadow-md transition-shadow resize-none"
                  style={{ border: "1px solid var(--border)" }} />
              </div>

              {status === "success" && (
                <p className="text-sm text-green-500 p-3 bg-green-500/10 shadow-sm rounded-xl">
                  Message sent! I&apos;ll get back to you soon.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-red-500 p-3 bg-red-500/10 shadow-sm rounded-xl">
                  {errorMsg || "Failed to send. Please email directly."}
                </p>
              )}

              <button type="submit" disabled={status === "sending"}
                className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer shadow-lg">
                {status === "sending" ? <><Loader2 size={15} className="animate-spin" /> Sending...</> : <><Send size={15} /> Send Message</>}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
