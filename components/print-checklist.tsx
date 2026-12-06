"use client"

import { Printer } from "lucide-react"
import { Button } from "@/components/ui/button"

export function PrintChecklist() {
  return (
    <Button type="button" variant="outline" className="self-start print:hidden" onClick={() => window.print()}>
      <Printer aria-hidden="true" />
      Print this checklist
    </Button>
  )
}
