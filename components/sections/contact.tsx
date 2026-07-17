'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Download, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'
import { SectionHeading } from '@/components/section-heading'

export function Contact() {
  return (
    <section id="contact" className="relative py-24">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-72 max-w-4xl -translate-y-1/2 rounded-full bg-primary/10 blur-[130px]" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Connect"
          description="I'm always open to AI engineering opportunities, research collaborations, and innovative projects."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 rounded-2xl border border-border/60 bg-card/40 p-8 text-center"
        >
          <Mail className="mx-auto h-10 w-10 text-primary" />

          <h3 className="mt-4 text-2xl font-semibold">
            Reach Out Directly
          </h3>

          <p className="mt-3 text-muted-foreground">
            Feel free to contact me through email or connect with me on GitHub and LinkedIn.
          </p>

          <Link
            href={`mailto:${profile.email}`}
            className="mt-6 inline-flex items-center gap-2 text-lg font-medium text-primary hover:underline"
          >
            <Mail className="h-5 w-5" />
            {profile.email}
          </Link>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={profile.resumeUrl}
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 hover:bg-secondary"
            >
              <Download className="h-4 w-4" />
              Resume
            </Link>

            <Link
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 hover:bg-secondary"
            >
              <Github className="h-4 w-4" />
              GitHub
            </Link>

            <Link
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 hover:bg-secondary"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}