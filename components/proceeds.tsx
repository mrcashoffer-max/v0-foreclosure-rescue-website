"use client"

import Link from "next/link"
import { useState } from "react"
import { MessageCircle } from "lucide-react"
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

function formatAmount(input: HTMLInputElement, inputType: string) {
  const raw = input.value
  const plain = raw.replaceAll(",", "")
  if (!/^\$?\d{1,14}(?:\.\d{0,2})?$/.test(plain)) return raw
  if (inputType === "insertFromPaste" && Number.isNaN(amount(raw))) return raw

  const [whole, fraction] = plain.split(".")
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
  const formatted = fraction === undefined ? grouped : grouped + "." + fraction
  if (formatted === raw) return raw

  // Keep the caret beside the same digits when separators move.
  const before = raw.slice(0, input.selectionStart ?? raw.length)
  let caret = before.replaceAll(",", "").length
  for (let i = 0; i < caret; i++) {
    if (formatted[i] === ",") caret++
  }
  if (inputType === "deleteContentForward" && formatted[caret] === ",") caret++
  input.value = formatted
  input.setSelectionRange(caret, caret)
  return formatted
}

function amount(raw = "") {
  const value = raw.trim().replace(/^[$]/, "")
  if (!value) return null
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{0,2})?$/.test(value)) return NaN
  const number = Number(value.replaceAll(",", ""))
  return Number.isSafeInteger(Math.round(number * 100)) ? number : NaN
}

const costExamples = [
  { label: "Traditional sale", percent: 9, assumption: "Includes agent commissions and closing costs." },
  { label: "Direct cash sale", percent: 0, assumption: "Assumes the buyer pays all standard closing costs." },
]

function balance(value: number) {
  const rounded = Math.round(Math.abs(value))
  return value < 0 && rounded > 0 ? dollars.format(rounded) + " shortfall" : dollars.format(rounded)
}

function EquityResult({ price, equity }: { price: number; equity: number }) {
  const shortfall = equity < 0
  const debt = price - equity
  const total = Math.max(price, debt)
  const covered = Math.min(price, debt)
  const headline = shortfall ? "Estimated shortfall" : "You could have"

  return (
    <div className="text-center">
      <p className="text-sm text-teal-100">{headline}</p>
      <p className="my-1 text-4xl font-semibold tracking-tight tabular-nums [overflow-wrap:anywhere] sm:text-5xl">
        {dollars.format(Math.abs(equity))}
      </p>
      <p className="text-sm text-teal-100">
        {shortfall ? "still owed before selling costs" : "in equity before selling costs"}
      </p>
      <div aria-hidden="true" className="mt-5 flex h-3 overflow-hidden rounded-full bg-white/60">
        <div className="shrink-0" style={{ width: `${(covered / total) * 100}%` }} />
        <div className={shortfall ? "flex-1 bg-amber-300" : "flex-1 bg-teal-300"} />
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2 text-left text-sm tabular-nums [overflow-wrap:anywhere]">
        <div>
          <span className="text-teal-100">{shortfall ? "Sale price" : "You owe"}</span>
          <p className="font-medium">{dollars.format(covered)}</p>
        </div>
        <div className={shortfall ? "text-right text-amber-300" : "text-right text-teal-300"}>
          <span>{shortfall ? "Shortfall" : "Your equity"}</span>
          <p className="font-medium">{dollars.format(Math.abs(equity))}</p>
        </div>
      </div>
    </div>
  )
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
  const equity = ready ? Math.round((price - payoff - liens) * 100) / 100 : null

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
                    onChange={event => {
                      const value = formatAmount(event.currentTarget, (event.nativeEvent as InputEvent).inputType)
                      setValues({ ...values, [key]: value })
                    }}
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
            {equity === null || price === null ? (
              <>
                <p className="text-sm text-teal-100">Estimated equity before selling costs</p>
                <p className="mt-1">{invalid.length ? "Check the highlighted amounts." : "Enter all three amounts to see your estimate."}</p>
              </>
            ) : (
              <EquityResult price={price} equity={equity} />
            )}
          </div>
          {equity !== null && price !== null && (
            <details className="mt-4 rounded-xl border border-border p-4 text-sm">
              <summary className="cursor-pointer font-semibold text-primary">What might I keep after selling costs?</summary>
              <p className="mt-3 text-muted-foreground">
                Both examples use your sale price of {dollars.format(price)} and already deduct
                the payoff, liens and unpaid taxes you entered.
              </p>
              {costExamples.map(({ label, percent, assumption }) => {
                const costs = price * percent / 100
                return (
                  <div key={label} className="mt-3 border-t border-border pt-3">
                    <p className="font-medium">{label}</p>
                    <p className="mt-1 text-muted-foreground">Seller costs ({percent}%) · {dollars.format(costs)}</p>
                    <p className="mt-1 text-muted-foreground">{assumption}</p>
                    <p className="mt-1 text-base font-semibold">Estimated net · {balance(equity - costs)}</p>
                  </div>
                )
              })}
              <p className="mt-3 text-muted-foreground">
                Actual offers and fees vary. Check each offer for any extra costs you’d pay.
              </p>
            </details>
          )}
          {equity !== null && (
            <div className="mt-5 text-center">
              <p className="text-pretty font-medium">
                {equity > 0
                  ? "Want to see how much you could actually walk away with?"
                  : "Want to talk through your options if the sale won’t cover everything?"}
              </p>
              <a href="#consultation" className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 font-medium text-primary-foreground hover:bg-teal-800">
                <MessageCircle className="size-5" aria-hidden="true" />
                Talk to Chris
              </a>
            </div>
          )}
          <div className="mt-4 flex flex-wrap justify-between gap-3 text-sm font-medium text-primary underline underline-offset-4">
            <button type="button" onClick={() => setValues({})}>Clear numbers</button>
            {equity === null && <a href="#consultation">Talk through the numbers with Chris</a>}
          </div>
        </div>
      </div>
    </section>
  )
}
