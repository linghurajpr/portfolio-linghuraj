import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Github, ExternalLink, Target, Lightbulb, Layers, Cpu, TriangleAlert, Trophy } from "lucide-react"
import { projects } from "@/lib/portfolio-data"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion"

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return { title: "Project Not Found" }
  return {
    title: project.title,
    description: project.overview,
  }
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) notFound()

  const sections: { title: string; icon: typeof Target; content: string | string[] }[] = [
    { title: "Problem", icon: Target, content: project.problem },
    { title: "Solution", icon: Lightbulb, content: project.solution },
    { title: "Architecture", icon: Layers, content: project.architecture },
    { title: "Challenges", icon: TriangleAlert, content: project.challenges },
    { title: "Results", icon: Trophy, content: project.results },
  ]

  return (
    <article className="mx-auto max-w-4xl px-6 pb-24 pt-28 md:pt-32">
      <Link
        href="/#projects"
        className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to projects
      </Link>

      <Reveal>
        {project.badge && (
          <span className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            {project.badge}
          </span>
        )}
        <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">{project.title}</h1>
        <p className="mt-4 text-pretty text-lg text-muted-foreground">{project.tagline}</p>

        {(project.period || project.context) && (
          <p className="mt-3 text-sm text-muted-foreground">
            {[project.period, project.context].filter(Boolean).join(' · ')}
          </p>
        )}

        {(project.github || project.demo) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.github && (
              <Button asChild>
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" />
                  GitHub
                </a>
              </Button>
            )}
            {project.demo && (
              <Button asChild variant="outline">
                <a href={project.demo} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Live Demo
                </a>
              </Button>
            )}
          </div>
        )}
      </Reveal>

      <Reveal delay={0.1}>
        <div className="relative mt-10 aspect-video overflow-hidden rounded-2xl border border-border">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              className="object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
              priority
            />
          ) : (
            <div className="grid size-full place-items-center bg-gradient-to-br from-primary/20 via-background to-secondary/20">
              <div className="text-center">
                <Cpu className="mx-auto size-12 text-primary/80" />
                <p className="mt-3 font-medium text-foreground/80">{project.title}</p>
              </div>
            </div>
          )}
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-10 rounded-2xl border border-border bg-card/50 p-6 md:p-8">
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Overview</h2>
          <p className="mt-3 text-pretty leading-relaxed text-foreground/90">{project.overview}</p>
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        <div className="mt-8">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-muted-foreground">
            <Cpu className="h-4 w-4 text-primary" />
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-border bg-secondary/50 px-3 py-1.5 text-sm text-foreground/90"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {sections.map((section, i) => (
          <Reveal key={section.title} delay={0.05 * i}>
            <div className="h-full rounded-2xl border border-border bg-card/50 p-6">
              <h2 className="mb-4 flex items-center gap-2 text-base font-semibold">
                <section.icon className="h-5 w-5 text-primary" />
                {section.title}
              </h2>
              {Array.isArray(section.content) ? (
                <ul className="space-y-2.5">
                  {section.content.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-foreground/80">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-pretty text-sm leading-relaxed text-foreground/80">{section.content}</p>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </article>
  )
}
