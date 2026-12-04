'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, Award, Cpu } from 'lucide-react'
import type { Project } from '@/lib/portfolio-data'

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/40 transition-all duration-300 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="grid size-full place-items-center bg-gradient-to-br from-primary/20 via-background to-secondary/20">
              <div className="flex flex-col items-center gap-3 px-6 text-center">
                <Cpu className="size-10 text-primary/80" />
                <span className="text-sm font-medium text-foreground/80">{project.title}</span>
              </div>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
          {project.badge && (
            <div className="glass absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-border/60 px-3 py-1 text-xs font-medium">
              <Award className="size-3 text-primary" />
              {project.badge}
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold tracking-tight text-balance">
              {project.title}
            </h3>
            <ArrowUpRight className="mt-1 size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
          </div>
          <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
            {project.tagline}
          </p>
          {(project.period || project.context) && (
            <p className="mt-3 text-xs text-muted-foreground">
              {[project.period, project.context].filter(Boolean).join(' · ')}
            </p>
          )}
          <div className="mt-5 flex flex-wrap gap-2 pt-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border/50 bg-background/50 px-2 py-0.5 font-mono text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
