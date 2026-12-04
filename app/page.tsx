import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Skills } from "@/components/sections/skills"
import { Certifications } from "@/components/sections/certifications"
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
      <Certifications />
      <Projects />
      <Patents />
      <Education />
      <GithubSection />
      <Contact />
    </>
  )
}
