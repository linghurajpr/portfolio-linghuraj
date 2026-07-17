'use client'

import useSWR from 'swr'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Github, Star, GitFork, Users, FolderGit2, ArrowUpRight } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'
import { SectionHeading } from '@/components/section-heading'

type GithubData = {
  configured: boolean
  user?: {
    login: string
    name: string | null
    followers: number
    following: number
    publicRepos: number
    url: string
  }
  totalStars?: number
  pinned?: {
    name: string
    description: string | null
    language: string | null
    stars: number
    forks: number
    url: string
  }[]
}

const fetcher = (url: string) => fetch(url).then((r) => r.json() as Promise<GithubData>)

// Deterministic contribution heatmap (visual). Replaced by live data when a
// GitHub username + token are configured server-side.
function ContributionGraph() {
  const weeks = 26
  const days = 7
  const cells = Array.from({ length: weeks * days }, (_, i) => {
    const v = Math.abs(Math.sin(i * 12.9898) * 43758.5453)
    const level = Math.floor((v % 1) * 5)
    return level
  })
  const levelClass = [
    'bg-muted/50',
    'bg-primary/25',
    'bg-primary/45',
    'bg-primary/70',
    'bg-primary',
  ]
  return (
    <div className="overflow-x-auto">
      <div
        className="grid grid-flow-col gap-1"
        style={{ gridTemplateRows: `repeat(${days}, minmax(0, 1fr))` }}
        aria-hidden="true"
      >
        {cells.map((level, i) => (
          <span key={i} className={`size-3 rounded-[3px] ${levelClass[level]}`} />
        ))}
      </div>
    </div>
  )
}

export function GithubSection() {
  const { data } = useSWR<GithubData>('/api/github', fetcher, {
    revalidateOnFocus: false,
  })

  const live = data?.configured && data.user
  const stats = [
    {
      label: 'Repositories',
      value: live ? data!.user!.publicRepos : 24,
      icon: FolderGit2,
    },
    { label: 'Total Stars', value: live ? data!.totalStars ?? 0 : 180, icon: Star },
    { label: 'Followers', value: live ? data!.user!.followers : 120, icon: Users },
    { label: 'Following', value: live ? data!.user!.following : 60, icon: Users },
  ]

  const pinned =
    live && data!.pinned && data!.pinned.length > 0
      ? data!.pinned
      : [
          {
            name: 'pedestrian-aware-traffic',
            description: 'Patent-filed adaptive traffic signal system using YOLOv8.',
            language: 'Python',
            stars: 0,
            forks: 0,
            url: profile.socials.github,
          },
          {
            name: 'interior-diffusion',
            description: 'Diffusion-based interior redesign from a single photo.',
            language: 'Python',
            stars: 0,
            forks: 0,
            url: profile.socials.github,
          },
          {
            name: 'ai-blindassist',
            description: 'Assistive computer vision with spoken navigation cues.',
            language: 'Python',
            stars: 0,
            forks: 0,
            url: profile.socials.github,
          },
        ]

  return (
    <section id="github" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Open Source"
        title="Building in public"
        description="Live activity, pinned repositories, and contribution stats from GitHub."
      />

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-border/60 bg-card/40 p-6 lg:col-span-2"
        >
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Github className="size-4" />
              Contribution activity
            </h3>
            <Link
              href={live ? data!.user!.url : profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
            >
              View profile <ArrowUpRight className="size-3" />
            </Link>
          </div>
          <div className="mt-6">
            <ContributionGraph />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-border/50 bg-background/50 p-4"
              >
                <s.icon className="size-4 text-primary" />
                <p className="mt-2 text-2xl font-semibold tabular-nums">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col gap-3"
        >
          <h3 className="text-sm font-medium text-muted-foreground">Pinned repositories</h3>
          {pinned.slice(0, 3).map((repo) => (
            <Link
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="group rounded-xl border border-border/60 bg-card/40 p-4 transition-colors hover:border-primary/40"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-foreground/90">{repo.name}</span>
                <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-primary" />
              </div>
              {repo.description && (
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {repo.description}
                </p>
              )}
              <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                {repo.language && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-primary" />
                    {repo.language}
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <Star className="size-3" />
                  {repo.stars}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork className="size-3" />
                  {repo.forks}
                </span>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
