import { projects } from '@/lib/portfolio-data'
import { SectionHeading } from '@/components/section-heading'
import { ProjectCard } from '@/components/project-card'

export function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects that ship intelligence"
          description="Applied projects across computer vision, generative AI, NLP, and practical software systems."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
