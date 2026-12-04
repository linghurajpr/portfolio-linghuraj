import Link from "next/link";
import { Linkedin, Mail } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { profile } from "@/lib/portfolio-data";

const footerLinks = [
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Certifications", href: "/#certifications" },
  { label: "Patents", href: "/#patents" },
  { label: "Education", href: "/#education" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-sm">
          <Link
            href="/#home"
            className="flex items-center gap-2 text-sm font-semibold"
          >
            <span className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground font-mono text-xs">
              LP
            </span>
            {profile.name}
          </Link>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {profile.role} focused on Computer Vision, Generative AI, LLMs, and
            Intelligent Automation.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* GitHub */}
          <Link
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition-colors hover:text-foreground"
          >
            <FaGithub className="size-4" />
          </Link>

          {/* LinkedIn */}
          <Link
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Linkedin className="size-4" />
          </Link>

          {/* Email */}
          <Link
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Mail className="size-4" />
          </Link>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>

          
        </div>
      </div>
    </footer>
  );
}