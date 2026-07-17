'use client'

import { motion } from 'framer-motion'
import { Award, FileCheck2 } from 'lucide-react'
import { patents } from '@/lib/portfolio-data'
import { SectionHeading } from '@/components/section-heading'

export function Patents() {
  return (
    <section id="patents" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Patents"
        title="Protected innovations"
        description="Applied AI research formalized into filed patents."
      />

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {patents.map((patent, i) => (
          <motion.article
            key={patent.number}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/40 p-7"
          >
            <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-primary/10 blur-3xl" />
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                <Award className="size-3" />
                Patent
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 px-3 py-1 text-xs text-muted-foreground">
                <FileCheck2 className="size-3 text-primary" />
                {patent.status}
              </span>
            </div>
            <h3 className="mt-5 text-xl font-semibold tracking-tight text-balance">
              {patent.title}
            </h3>
            <p className="mt-1 font-mono text-sm text-primary">{patent.number}</p>
            <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
              {patent.description}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
