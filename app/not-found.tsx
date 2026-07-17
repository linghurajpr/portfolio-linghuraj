import Link from "next/link"
import { Home, TerminalSquare } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_30%,color-mix(in_oklch,var(--primary)_14%,transparent),transparent_60%)]" />
      <p className="font-mono text-sm tracking-widest text-primary">ERROR 404</p>
      <h1 className="mt-4 text-balance text-6xl font-semibold tracking-tight md:text-8xl">Lost in latent space</h1>
      <p className="mt-6 max-w-md text-pretty text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist. It may have been moved, or perhaps it never converged.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg">
          <Link href="/">
            <Home className="mr-2 h-4 w-4" />
            Back home
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/terminal">
            <TerminalSquare className="mr-2 h-4 w-4" />
            Open terminal
          </Link>
        </Button>
      </div>
    </div>
  )
}
