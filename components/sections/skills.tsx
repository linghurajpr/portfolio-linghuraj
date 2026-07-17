'use client'

import { motion } from 'framer-motion'
import { Braces, Boxes, BrainCircuit, Sparkles, Wrench } from 'lucide-react'
import { skillGroups } from '@/lib/portfolio-data'
import { SectionHeading } from '@/components/section-heading'

const icons = [Braces, Boxes, BrainCircuit, Sparkles, Wrench]

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Skills"
        title="A full-stack AI toolkit"
        description="From research and model development to shipping production-grade applications."
      />

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = icons[i % icons.length]
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/40 p-6 transition-colors hover:border-primary/40"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 size-24 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl border border-border/60 bg-background/60 text-primary">
                  <Icon className="size-5" />
                </span>
                <h3 className="text-base font-semibold">{group.category}</h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-border/50 bg-background/50 px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors group-hover:text-foreground/90"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
