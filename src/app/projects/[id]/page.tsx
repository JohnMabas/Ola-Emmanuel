import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { projects } from "@/data";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Ola Emmanuel Gomise`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const emoji =
    project.id === "plant-disease-detection"
      ? "🌿"
      : project.id === "election-situation-room"
      ? "🗳️"
      : "🏍️";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
        >
          <ArrowLeft size={15} />
          Back to projects
        </Link>

        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs text-muted-foreground font-mono bg-secondary shadow-sm px-2.5 py-1 rounded-lg">
              {project.category}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {project.title}
          </h1>
          <p className="text-muted-foreground leading-relaxed text-lg">
            {project.description}
          </p>
        </div>

        {/* Image placeholder */}
        <div className="h-64 sm:h-80 bg-secondary shadow-md rounded-2xl flex items-center justify-center mb-10">
          <div className="text-center">
            <span className="text-5xl">{emoji}</span>
            <p className="text-xs text-muted-foreground mt-3">{project.title}</p>
          </div>
        </div>

        {/* Technologies */}
        <div className="mb-10">
          <h2 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wide">
            Technologies Used
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-sm bg-secondary text-muted-foreground rounded-full shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Features */}
        <div>
          <h2 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wide">
            Key Features
          </h2>
          <ul className="space-y-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-3 text-sm text-muted-foreground"
              >
                <CheckCircle size={15} className="text-muted-foreground shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 pt-8 shadow-[inset_0_1px_0_0_oklch(93%_0_0)]">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={15} />
            Back to all projects
          </Link>
        </div>
      </div>
    </div>
  );
}
