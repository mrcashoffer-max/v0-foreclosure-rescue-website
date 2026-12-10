"use client"

import { startTransition, useActionState, useEffect, useState } from "react"
import { isValidPhone, phoneHint } from "@/lib/phone"
import { submitLead, type LeadState } from "@/app/actions/leads"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { CheckCircle2, ShieldCheck } from "lucide-react"
import { site } from "@/lib/site"

const initialState: LeadState = { ok: false, message: "" }

export function LeadForm({ source = "final-cta" }: { source?: string }) {
  const [state, formAction, pending] = useActionState(submitLead, initialState)
  const [phoneError, setPhoneError] = useState(false)

  useEffect(() => {
    if (state.message) {
      if (state.ok) {
        toast.success(state.message)
      } else {
        toast.error(state.message)
      }
    }
  }, [state])

  if (state.ok) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8 text-center">
        <CheckCircle2 className="size-12 text-primary" aria-hidden="true" />
        <h3 className="text-xl font-semibold text-card-foreground">Request received</h3>
        <p className="text-pretty text-muted-foreground leading-relaxed">{state.message}</p>
        <p className="text-sm text-muted-foreground">
          Prefer to talk now? Call{" "}
          <a href={site.phoneHref} className="font-medium text-primary hover:underline">
            {site.phone}
          </a>
        </p>
      </div>
    )
  }

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        event.preventDefault()
        if (pending) return
        const form = event.currentTarget
        const data = new FormData(form)
        if (!isValidPhone(String(data.get("phone") ?? ""))) {
          setPhoneError(true)
          form.querySelector<HTMLInputElement>("#phone")?.focus()
          return
        }
        // Dispatch without a native form reset so a delivery failure preserves every field.
        startTransition(() => formAction(data))
      }}
      className="flex flex-col gap-4"
    >
      <input type="hidden" name="source" value={source} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">First name</Label>
          <Input id="name" name="name" placeholder="Jane" required autoComplete="given-name" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="(469) 555-0100"
            required
            autoComplete="tel"
            aria-invalid={phoneError || undefined}
            aria-describedby={phoneError ? "phone-error" : undefined}
            onChange={(event) => {
              if (phoneError && isValidPhone(event.target.value)) setPhoneError(false)
            }}
          />
          {phoneError && <p id="phone-error" role="alert" className="text-sm text-destructive">{phoneHint}</p>}
        </div>
      </div>
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">How would you like us to reach you?</legend>
        <div className="grid grid-cols-2 gap-3">
          {["Call", "Text"].map(method => (
            <label key={method} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-input px-4 has-checked:border-primary has-checked:bg-teal-50">
              <input type="radio" name="preference" value={method} required className="size-4 accent-primary" />
              {method} me
            </label>
          ))}
        </div>
      </fieldset>
      {source === "auction" && (
        <div className="flex flex-col gap-2">
          <Label htmlFor="auctionDate">Auction date (if known)</Label>
          <Input id="auctionDate" name="auctionDate" type="date" />
        </div>
      )}
      <p className="text-xs leading-relaxed text-muted-foreground">
        By requesting a reply, you agree that Official Home Solutions may contact you about this request.
        For texts, message and data rates may apply. Reply STOP to opt out.
      </p>
      {state.message && <p role="alert" className="text-sm text-destructive">{state.message}</p>}
      <Button type="submit" size="lg" className="w-full text-base" disabled={pending}>
        {pending ? "Sending..." : "Request a private conversation"}
      </Button>
      <p className="flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
        <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
        <span>
          You’re in control. No obligation to sell. We never sell your information.{" "}
          <a className="underline underline-offset-2" href={site.privacyPolicyUrl} target="_blank" rel="noopener noreferrer">
            Privacy policy (opens in a new tab)
          </a>
        </span>
      </p>
    </form>
  )
}
