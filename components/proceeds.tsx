"use client"

import Link from "next/link"
import { useState } from "react"
import { Input } from "@/components/ui/input"

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 0,
})

const fields = [
  ["price", "What would you like to sell your home for?", "$300,000"],
  ["payoff", "Mortgage payoff", "$180,000"],
  ["liens", "Other liens and unpaid taxes", "$0"],
] as const

type Field = typeof fields[number][0]
type Amounts = Partial<Record<Field, string>>

function amount(raw = "") {
  const value = raw.trim().replace(/^[$]/, "")
  if (!value) return null
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{0,2})?$/.test(value)) return NaN
  const number = Number(value.replaceAll(",", ""))
  return Number.isSafeInteger(Math.round(number * 100)) ? number : NaN
}

const costExamples = [
  { label: "Traditional sale", percent: 6 },
  { label: "Direct cash sale", percent: 2 },
]

function balance(value: number) {
  const rounded = Math.round(Math.abs(value))
  return value < 0 && rounded > 0 ? dollars.format(rounded) + " shortfall" : dollars.format(rounded)
}

export function Proceeds() {
  const [values, setValues] = useState<Amounts>({})
  const price = amount(values.price)
  const payoff = amount(values.payoff)
  const liens = amount(values.liens)
  const invalid = fields.filter(([key]) => {
    const value = amount(values[key])
    return Number.isNaN(value) || (key === "price" && value === 0)
  })
  const ready = price !== null && payoff !== null && liens !== null && invalid.length === 0
  const equity = ready ? price - payoff - liens : null

  return (
    <section id="proceeds" className="scroll-mt-16 border-y border-border bg-secondary/50">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16 lg:py-16">
        <div>
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">What could I walk away with?</h2>
          <p className="mt-4 leading-relaxed">
            Enter three numbers to see how much equity you could have at your sale price.
            Your numbers stay in this browser.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Enter $0 for debts you don’t have. Leave out any taxes or liens already included in your payoff.
          </p>
          <Link href="/options#sell" className="mt-5 inline-block font-medium text-primary underline underline-offset-4">Explore ways to sell</Link>
        </div>
        <div className="rounded-3xl border border-border bg-card p-5 sm:p-7">
          <div className="grid gap-4">
            {fields.map(([key, label, example]) => {
              const error = invalid.some(([field]) => field === key)
              return (
                <label key={key} className="text-sm font-medium">
                  {label}
                  <Input
                    className="mt-2 h-11 text-base"
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder={example}
                    value={values[key] ?? ""}
                    aria-invalid={error}
                    onChange={event => setValues({ ...values, [key]: event.target.value })}
                  />
                  {error && (
                    <span className="mt-1 block text-sm text-destructive">
                      {key === "price" ? "Enter a sale price above $0." : "Enter a dollar amount of $0 or more."}
                    </span>
                  )}
                </label>
              )
            })}
          </div>
          <div aria-live="polite" className="mt-5 rounded-2xl bg-teal-950 p-5 text-white">
            <p className="text-sm text-teal-100">Estimated equity before selling costs</p>
            {equity === null ? (
              <p className="mt-1">{invalid.length ? "Check the highlighted amounts." : "Enter all three amounts to see your estimate."}</p>
            ) : (
              <>
                <p className="mt-1 text-3xl font-semibold tabular-nums">{balance(equity)}</p>
                {equity < 0 && <p className="mt-2 text-sm">At this price, the sale wouldn’t cover all your debts.</p>}
              </>
            )}
          </div>
          {equity !== null && price !== null && (
            <details className="mt-4 rounded-xl border border-border p-4 text-sm">
              <summary className="cursor-pointer font-semibold text-primary">What might I keep after selling costs?</summary>
              <p className="mt-3 text-muted-foreground">
                Both examples use your price of {dollars.format(price)}. Actual offers and fees vary.
              </p>
              {costExamples.map(({ label, percent }) => {
                const costs = price * percent / 100
                return (
                  <div key={label} className="mt-3 border-t border-border pt-3">
                    <p className="font-medium">{label}</p>
                    <p className="mt-1 text-muted-foreground">{percent}% example costs · {dollars.format(costs)}</p>
                    <p className="mt-1 text-base font-semibold">Estimated net · {balance(equity - costs)}</p>
                  </div>
                )
              })}
              <p className="mt-3 text-muted-foreground">
                The traditional example includes agent fees and closing costs. The direct cash example
                assumes closing costs only. Repairs and concessions could reduce either amount.
              </p>
            </details>
          )}
          <div className="mt-5 flex flex-wrap justify-between gap-3 text-sm font-medium text-primary underline underline-offset-4">
            <button type="button" onClick={() => setValues({})}>Clear numbers</button>
            <a href="#consultation">Talk through the numbers with Chris</a>
          </div>
        </div>
      </div>
    </section>
  )
}
