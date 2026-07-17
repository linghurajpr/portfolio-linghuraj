import { cn } from '@/lib/utils'
import { Reveal } from '@/components/motion'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}) {
  return (
    <Reveal className={cn(align === 'center' && 'text-center', className)}>
      {eyebrow && (
        <div
          className={cn(
            'mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-primary',
            align === 'center' && 'justify-center',
          )}
        >
          <span className="h-px w-6 bg-primary/50" />
          {eyebrow}
        </div>
      )}
      <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground',
            align === 'center' && 'mx-auto',
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}
