"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "What technologies do you work with?",
    a: "PHP, Python, and JavaScript on the backend; HTML, CSS, Bootstrap, and WordPress on the frontend; MySQL for data; and Flask for AI/ML applications.",
  },
  {
    q: "Do you build AI or machine learning applications?",
    a: "Yes — I have built an AI-powered plant disease detection system using TensorFlow and Flask, and I'm experienced in integrating ML models into web applications.",
  },
  {
    q: "What does working with you look like?",
    a: "A discovery conversation to understand the goal, a plan covering scope and architecture, then iterative development with regular check-ins until launch — and support afterward.",
  },
  {
    q: "Can you work with an existing codebase?",
    a: "Absolutely. I'm comfortable stepping into an existing project, understanding the structure, and contributing effectively — whether that means fixing bugs, adding features, or improving performance.",
  },
  {
    q: "Can you manage and improve an existing website?",
    a: "Yes. I have years of experience managing WordPress sites — SEO optimization, content management, maintenance, and troubleshooting.",
  },
  {
    q: "What if I'm not sure exactly what I need?",
    a: "That's fine — start with a conversation. I'll help you turn a rough idea into a clear, concrete scope before any code is written.",
  },
  {
    q: "How long does a typical project take?",
    a: "It depends on scope. A focused feature or small site can take a few weeks; a full application typically runs 4–10 weeks. I'll give a real estimate after understanding your requirements.",
  },
  {
    q: "How do I get started?",
    a: "Reach out through the contact section below with a brief description of your project and I'll get back to you.",
  },
];

export default function FaqsSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faqs" className="py-24 md:py-32 px-6 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12">

          {/* Left — sticky heading */}
          <div className="lg:sticky lg:top-32 self-start">
            <span className="text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase mb-4 block">
              08 — FAQs
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              Have questions? I&apos;ve answered a few
            </h2>
          </div>

          {/* Right — accordion card */}
          <div
            className="bg-card rounded-2xl overflow-hidden"
            style={{ border: "1px solid var(--border)" }}
          >
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              const isLast = i === faqs.length - 1;
              return (
                <div
                  key={i}
                  style={
                    !isLast
                      ? { borderBottom: "1px solid var(--border)" }
                      : undefined
                  }
                  className="px-6"
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left cursor-pointer"
                  >
                    <span className="font-semibold text-foreground">{faq.q}</span>
                    <span className="shrink-0 w-7 h-7 rounded-full bg-secondary flex items-center justify-center">
                      {isOpen ? (
                        <Minus size={14} className="text-foreground" />
                      ) : (
                        <Plus size={14} className="text-foreground" />
                      )}
                    </span>
                  </button>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                      transition: "grid-template-rows 0.3s ease",
                    }}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 text-muted-foreground leading-relaxed text-pretty">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
