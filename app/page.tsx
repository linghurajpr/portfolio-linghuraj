import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Skills } from "@/components/sections/skills"
import { Projects } from "@/components/sections/projects"
import { Patents } from "@/components/sections/patents"
import { Education } from "@/components/sections/education"
import { GithubSection } from "@/components/sections/github"
import { Contact } from "@/components/sections/contact"

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Patents />
      <Education />
      <GithubSection />
      <Contact />
    </>
  )
}
