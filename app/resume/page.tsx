import type { Metadata } from "next"
import Link from "next/link"
import {
  Download,
  Github,
  Linkedin,
  Mail,
  GraduationCap,
  FolderGit2,
  Award,
  Sparkles,
  BadgeCheck,
  ExternalLink,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/motion"
import {
  profile,
  education,
  projects,
  patents,
  achievements,
  skillGroups,
  certifications,
} from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name}, ${profile.role}.`,
}

function Block({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Award
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="rounded-2xl border border-border bg-card/50 p-6 md:p-8">
      <h2 className="mb-5 flex items-center gap-2.5 text-lg font-semibold">
        <Icon className="h-5 w-5 text-primary" />
        {title}
      </h2>
      {children}
    </section>
  )
}

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl px-6 pb-24 pt-28 md:pt-32">
      <Reveal>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">{profile.name}</h1>
            <p className="mt-2 text-lg text-muted-foreground">
              {profile.role} · {profile.specialties.join(" · ")}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{profile.location}</p>
          </div>
          <Button asChild size="lg">
            <a href={profile.resumeUrl} download>
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </a>
          </Button>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild variant="outline" size="sm">
            <a href={`mailto:${profile.email}`}>
              <Mail className="mr-2 h-4 w-4" />
              {profile.email}
            </a>
          </Button>
          <Button asChild variant="outline" size="sm">
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" />
              GitHub
            </a>
          </Button>
          <Button asChild variant="outline" size="sm">
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin className="mr-2 h-4 w-4" />
              LinkedIn
            </a>
          </Button>
        </div>
      </Reveal>

      <div className="mt-10 space-y-6">
        <Reveal delay={0.05}>
          <Block icon={GraduationCap} title="Education">
            <ol className="relative space-y-6 border-l border-border pl-6">
              {education.map((edu) => (
                <li key={edu.degree} className="relative">
                  <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-primary bg-background" />
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-medium">{edu.degree}</h3>
                    {edu.note && (
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                        {edu.note}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {edu.institution}
                    {edu.location ? ` · ${edu.location}` : ""}
                  </p>
                </li>
              ))}
            </ol>
          </Block>
        </Reveal>

        <Reveal delay={0.1}>
          <Block icon={Sparkles} title="Technical Skills">
            <div className="space-y-4">
              {skillGroups.map((group) => (
                <div key={group.category}>
                  <h3 className="mb-2 text-sm font-medium text-foreground/90">{group.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-border bg-secondary/40 px-2.5 py-1 text-xs text-foreground/80"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Block>
        </Reveal>

        <Reveal delay={0.15}>
          <Block icon={FolderGit2} title="Projects">
            <div className="space-y-5">
              {projects.map((project) => (
                <div key={project.slug}>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={`/projects/${project.slug}`} className="font-medium hover:text-primary">
                      {project.title}
                    </Link>
                    {project.badge && <span className="text-xs text-muted-foreground">· {project.badge}</span>}
                  </div>
                  {(project.period || project.context) && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {[project.period, project.context].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{project.overview}</p>
                  <p className="mt-1 text-xs text-muted-foreground/80">{project.techStack.join(" · ")}</p>
                </div>
              ))}
            </div>
          </Block>
        </Reveal>

        <Reveal delay={0.18}>
          <Block icon={BadgeCheck} title="Certifications">
            <div className="space-y-4">
              {certifications.map((certification) => (
                <div key={certification.credentialId}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-medium">{certification.title}</h3>
                    <span className="text-xs text-muted-foreground">
                      {certification.issued}
                      {certification.expires ? ` · Expires ${certification.expires}` : ""}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
                    <span className="break-all">
                      {certification.issuer} · ID: {certification.credentialId}
                    </span>
                    <a
                      href={certification.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:underline"
                    >
                      Verify <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </Block>
        </Reveal>

        <Reveal delay={0.2}>
          <Block icon={Award} title="Patents & Achievements">
            <div className="space-y-3">
              {patents.map((patent) => (
                <div key={patent.number} className="flex gap-2.5 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span className="text-foreground/85">
                    <span className="font-medium">{patent.title}</span> — {patent.number} ({patent.status})
                  </span>
                </div>
              ))}
              {achievements.map((achievement) => (
                <div key={achievement} className="flex gap-2.5 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span className="text-foreground/85">{achievement}</span>
                </div>
              ))}
            </div>
          </Block>
        </Reveal>
      </div>
    </div>
  )
}
