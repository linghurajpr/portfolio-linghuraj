'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, Download, Github, Linkedin } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'
import { Typewriter } from '@/components/typewriter'

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh items-center overflow-hidden pt-24"
    >
      {/* Ambient background */}
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-primary/15 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[380px] w-[380px] rounded-full bg-secondary/10 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/40 px-3 py-1 text-xs text-muted-foreground"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/70" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            Available for AI engineering roles & research
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg text-muted-foreground sm:text-xl"
          >
            <span className="text-foreground">{profile.role}</span>
            <span className="text-border">/</span>
            <span className="font-mono text-primary">
              <Typewriter words={[...profile.taglines]} />
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground"
          >
            I build intelligent systems that see, understand, and act — spanning
            computer vision, generative AI, and machine learning. Two patents filed,
            and an MSc in AI Systems ahead at EPITA, France.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              View Projects
              <ArrowUpRight className="size-4" />
            </Link>
            <Link
              href={profile.resumeUrl}
              className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/40 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-border hover:bg-card"
            >
              <Download className="size-4" />
              Download Resume
            </Link>
            <div className="flex items-center gap-2">
              <Link
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex size-10 items-center justify-center rounded-full border border-border/70 bg-card/40 text-muted-foreground transition-colors hover:text-foreground"
              >
                <Github className="size-4" />
              </Link>
              <Link
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex size-10 items-center justify-center rounded-full border border-border/70 bg-card/40 text-muted-foreground transition-colors hover:text-foreground"
              >
                <Linkedin className="size-4" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Profile photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-primary/40 via-secondary/20 to-primary/10 opacity-70 blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-border/70 bg-card p-1.5">
            <div className="relative overflow-hidden rounded-[1.4rem]">
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width={640}
                height={640}
                priority
                className="aspect-square w-full object-cover"
              />
              <div className="absolute inset-0 rounded-[1.4rem] ring-1 ring-inset ring-white/10" />
            </div>
          </div>
          <div className="glass absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-border/60 px-4 py-2 text-xs">
            <span className="font-semibold text-foreground">2</span>
            <span className="text-muted-foreground">Patents filed</span>
            <span className="h-3 w-px bg-border" />
            <span className="font-semibold text-foreground">EPITA</span>
            <span className="text-muted-foreground">Incoming MSc</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
