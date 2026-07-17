'use client'

import { motion } from 'framer-motion'
import { GraduationCap, MapPin } from 'lucide-react'
import { education } from '@/lib/portfolio-data'
import { SectionHeading } from '@/components/section-heading'

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Education"
        title="Academic journey"
        description="A foundation in Information Technology, advancing into specialized AI research."
      />

      <div className="mt-12 max-w-3xl">
        <ol className="relative border-l border-border/60 pl-8">
          {education.map((item, i) => (
            <motion.li
              key={item.degree}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative pb-12 last:pb-0"
            >
              <span
                className={`absolute -left-[41px] grid size-6 place-items-center rounded-full border ${
                  item.current
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-muted-foreground'
                }`}
              >
                <GraduationCap className="size-3.5" />
              </span>

              <div className="rounded-2xl border border-border/60 bg-card/40 p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold tracking-tight">{item.degree}</h3>
                  {item.note && (
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                      {item.note}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-primary">{item.field}</p>
                <p className="mt-3 text-sm font-medium text-foreground/90">{item.institution}</p>
                {item.location && (
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="size-3.5" />
                    {item.location}
                  </p>
                )}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
