"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import Link from "next/link"
import { profile, projects, skillGroups, education, patents, about } from "@/lib/portfolio-data"

type Line = { type: "input" | "output"; text: string }

const PROMPT = "guest@linghuraj ~ %"

function buildResponse(raw: string): string[] {
  const cmd = raw.trim().toLowerCase()

  switch (cmd) {
    case "help":
      return [
        "Available commands:",
        "  about       Who is Linghuraj?",
        "  projects    List featured projects",
        "  skills      Technical skill stack",
        "  resume      Open the resume page",
        "  education   Academic background",
        "  patents     Filed patents",
        "  github      Open GitHub profile",
        "  linkedin    Open LinkedIn profile",
        "  contact     How to get in touch",
        "  clear       Clear the terminal",
        "  help        Show this list",
      ]
    case "about":
      return [`${profile.name} — ${profile.role}`, "", about.paragraphs[0]]
    case "projects":
      return [
        "Featured projects:",
        ...projects.map((p, i) => `  ${i + 1}. ${p.title}${p.badge ? `  [${p.badge}]` : ""}`),
        "",
        "Tip: visit /projects/<slug> for full details.",
      ]
    case "skills":
      return skillGroups.flatMap((g) => [`${g.category}:`, `  ${g.skills.join(", ")}`, ""])
    case "education":
      return education.map(
        (e) => `${e.degree} — ${e.institution}${e.location ? `, ${e.location}` : ""}${e.note ? ` (${e.note})` : ""}`,
      )
    case "patents":
      return patents.flatMap((p) => [`${p.title}`, `  ${p.number} · ${p.status}`, ""])
    case "contact":
      return [`Email:    ${profile.email}`, `GitHub:   ${profile.socials.github}`, `LinkedIn: ${profile.socials.linkedin}`]
    case "resume":
      return ["__NAV__/resume"]
    case "github":
      return [`__EXT__${profile.socials.github}`]
    case "linkedin":
      return [`__EXT__${profile.socials.linkedin}`]
    case "clear":
      return ["__CLEAR__"]
    case "":
      return []
    default:
      return [`command not found: ${raw}. Type "help" to see available commands.`]
  }
}

const WELCOME: Line[] = [
  { type: "output", text: `${profile.name} — Interactive Terminal` },
  { type: "output", text: `Type "help" to get started. Type "clear" to reset.` },
  { type: "output", text: "" },
]

export function Terminal() {
  const [lines, setLines] = useState<Line[]>(WELCOME)
  const [input, setInput] = useState("")
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  const focusInput = useCallback(() => inputRef.current?.focus(), [])

  useEffect(() => {
    focusInput()
  }, [focusInput])

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight })
  }, [lines])

  function run(raw: string) {
    const response = buildResponse(raw)

    if (response[0] === "__CLEAR__") {
      setLines([])
      return
    }
    if (response[0]?.startsWith("__NAV__")) {
      const path = response[0].replace("__NAV__", "")
      window.location.href = path
      return
    }
    if (response[0]?.startsWith("__EXT__")) {
      const url = response[0].replace("__EXT__", "")
      window.open(url, "_blank", "noopener,noreferrer")
      setLines((prev) => [...prev, { type: "input", text: raw }, { type: "output", text: `Opening ${url} ...` }])
      return
    }

    setLines((prev) => [
      ...prev,
      { type: "input", text: raw },
      ...response.map((text) => ({ type: "output" as const, text })),
    ])
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (input.trim()) {
      setHistory((prev) => [input, ...prev])
    }
    setHistoryIndex(-1)
    run(input)
    setInput("")
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowUp") {
      e.preventDefault()
      const next = Math.min(historyIndex + 1, history.length - 1)
      if (history[next] !== undefined) {
        setHistoryIndex(next)
        setInput(history[next])
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      const next = historyIndex - 1
      if (next < 0) {
        setHistoryIndex(-1)
        setInput("")
      } else {
        setHistoryIndex(next)
        setInput(history[next])
      }
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4 sm:p-8">
      <div className="w-full max-w-3xl overflow-hidden rounded-xl border border-border bg-[#0c0c0e] shadow-2xl">
        {/* Title bar */}
        <div className="flex items-center gap-2 border-b border-border/60 bg-[#161618] px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="flex-1 text-center font-mono text-xs text-muted-foreground">
            {profile.name.toLowerCase().replace(/\s+/g, "-")} — zsh
          </span>
          <Link href="/" className="font-mono text-xs text-muted-foreground transition-colors hover:text-foreground">
            exit
          </Link>
        </div>

        {/* Body */}
        <div
          ref={bodyRef}
          onClick={focusInput}
          className="h-[70vh] cursor-text overflow-y-auto p-4 font-mono text-sm leading-relaxed"
        >
          {lines.map((line, i) => (
            <div key={i} className="whitespace-pre-wrap break-words">
              {line.type === "input" ? (
                <span>
                  <span className="text-primary">{PROMPT}</span> <span className="text-foreground">{line.text}</span>
                </span>
              ) : (
                <span className="text-foreground/75">{line.text}</span>
              )}
            </div>
          ))}

          <form onSubmit={onSubmit} className="flex items-center gap-2">
            <span className="shrink-0 text-primary">{PROMPT}</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              className="flex-1 bg-transparent text-foreground caret-primary outline-none"
              aria-label="Terminal input"
            />
          </form>
        </div>
      </div>
    </div>
  )
}
