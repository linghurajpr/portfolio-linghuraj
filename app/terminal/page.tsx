import type { Metadata } from "next"
import { Terminal } from "@/components/terminal"

export const metadata: Metadata = {
  title: "Terminal",
  description: "A hidden interactive terminal.",
  robots: { index: false, follow: false },
}

export default function TerminalPage() {
  return <Terminal />
}
