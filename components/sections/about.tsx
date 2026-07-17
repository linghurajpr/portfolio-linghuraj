import { GraduationCap, Sparkles } from 'lucide-react'
import { about, profile } from '@/lib/portfolio-data'
import { SectionHeading } from '@/components/section-heading'
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion'

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading eyebrow="About" title={about.headline} />

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="space-y-5">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="text-pretty text-lg leading-relaxed text-muted-foreground">
              {p}
            </p>
          ))}

          <div className="flex flex-wrap gap-3 pt-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/40 px-4 py-2 text-sm">
              <GraduationCap className="size-4 text-primary" />
              MSc AI Systems · EPITA, France
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/40 px-4 py-2 text-sm">
              <Sparkles className="size-4 text-primary" />
              {profile.location}
            </div>
          </div>
        </Reveal>

        <StaggerGroup className="grid grid-cols-2 gap-3 self-start">
          {about.interests.map((interest) => (
            <StaggerItem
              key={interest}
              className="rounded-xl border border-border/60 bg-card/40 p-4 text-sm font-medium text-foreground/90 transition-colors hover:border-primary/40 hover:bg-card"
            >
              {interest}
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
