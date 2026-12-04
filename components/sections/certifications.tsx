import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import { certifications } from '@/lib/portfolio-data'
import { SectionHeading } from '@/components/section-heading'

export function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Certifications"
        title="Continuous learning, verified"
        description="Professional credentials across AI, agents, cloud infrastructure, and observability."
      />

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
        {certifications.map((certification) => (
          <article
            key={certification.credentialId}
            className="rounded-2xl border border-border/60 bg-card/40 p-6"
          >
            <div className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                <BadgeCheck className="size-5" />
              </span>
              <div>
                <h3 className="font-semibold leading-snug">{certification.title}</h3>
                <p className="mt-1 text-sm text-primary">{certification.issuer}</p>
              </div>
            </div>

            <p className="mt-4 text-sm text-muted-foreground">
              Issued {certification.issued}
              {certification.expires ? ` · Expires ${certification.expires}` : ''}
            </p>
            {certification.description && (
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {certification.description}
              </p>
            )}
            <p className="mt-3 break-all font-mono text-xs text-muted-foreground/80">
              Credential ID: {certification.credentialId}
            </p>
            <a
              href={certification.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              Verify credential
              <ArrowUpRight className="size-4" />
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
