"use client"

import Link from "next/link"
import { useState } from "react"
import { Input } from "@/components/ui/input"

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 0,
})

const fields = [
  ["value", "Estimated market sale price", "300,000"],
  ["offer", "Potential cash offer", "265,000"],
  ["payoff", "Mortgage payoff", "180,000"],
  ["liens", "Other liens and unpaid taxes", "0"],
  ["marketCosts", "Market sale expenses", "18,000"],
  ["cashCosts", "Cash sale expenses", "2,000"],
  ["variation", "Possible change in costs, plus or minus", "1,000"],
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

function proceeds(price: number | null, debt: number, costs: number, variation: number) {
  if (price == null) return "Enter a price"
  const low = Math.round(price - debt - costs - variation)
  const high = Math.round(price - debt - Math.max(0, costs - variation))
  if (low === high) return low < 0 ? dollars.format(-low) + " shortfall" : dollars.format(low)
  if (high < 0) return dollars.format(-high) + " to " + dollars.format(-low) + " shortfall"
  if (low < 0) return dollars.format(-low) + " shortfall to " + dollars.format(high) + " left"
  return dollars.format(low) + " to " + dollars.format(high)
}

export function Proceeds() {
  const [values, setValues] = useState<Amounts>({})
  const invalid = fields.filter(([key]) => Number.isNaN(amount(values[key])))
  const payoff = amount(values.payoff)
  const debt = (payoff ?? 0) + (amount(values.liens) ?? 0)
  const variation = amount(values.variation) ?? 0
  const estimates = [
    ["Traditional sale", "value", "marketCosts"],
    ["Cash offer", "offer", "cashCosts"],
  ] as const

  return (
    <section id="proceeds" className="scroll-mt-16 border-y border-border bg-secondary/50">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16 lg:py-16">
        <div>
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">What could I walk away with?</h2>
          <p className="mt-4 leading-relaxed">Compare a traditional sale with a cash offer. Your numbers stay in this browser. No contact details needed.</p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Use the full payoff amount. Count each debt once. Include repairs, commissions and closing costs you’d pay for each sale.
            Enter zero for any cost you don’t expect.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Each estimate subtracts payoff, other debts and expenses from the sale price.
            Enter a possible change in expenses to see a range for both sales. Costs can’t go below zero.
            A shortfall means the sale may leave money owed. Actual proceeds may differ.
          </p>
          <Link href="/options#sell" className="mt-5 inline-block font-medium text-primary underline underline-offset-4">Explore ways to sell</Link>
        </div>
        <div className="rounded-3xl border border-border bg-card p-5 sm:p-7">
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map(([key, label, example]) => {
              const error = invalid.some(([field]) => field === key)
              return (
                <label key={key} className={key === "variation" ? "text-sm font-medium sm:col-span-2" : "flex flex-col justify-end text-sm font-medium"}>
                  {label} ($){key === "variation" && " (optional)"}
                  <Input className="mt-2 h-11" inputMode="decimal" autoComplete="off"
                    placeholder={`e.g. ${example}`} value={values[key] ?? ""} aria-invalid={error}
                    onChange={event => setValues({ ...values, [key]: event.target.value })} />
                  {error && <span className="mt-1 text-sm text-destructive">Enter a positive amount or 0, with up to two decimals.</span>}
                </label>
              )
            })}
          </div>
          <div aria-live="polite" className="mt-6 space-y-3 rounded-2xl bg-teal-950 p-5 text-white">
            {estimates.map(([label, key, expense]) => {
              const costs = amount(values[expense])
              let result = "Enter payoff, other debts and sale expenses"
              if (invalid.length) result = "Check the highlighted amounts"
              else if (payoff !== null && amount(values.liens) !== null && costs !== null) {
                result = proceeds(amount(values[key]), debt, costs, variation)
              }
              return (
                <div key={key}>
                  <p className="text-sm text-teal-100">{label} · estimated proceeds</p>
                  <p className="mt-1 text-lg font-semibold tabular-nums">{result}</p>
                </div>
              )
            })}
          </div>
          <div className="mt-5 flex flex-wrap justify-between gap-3 text-sm font-medium text-primary underline underline-offset-4">
            <button type="button" onClick={() => setValues({})}>Clear numbers</button>
            <a href="#consultation">Talk through the numbers with Chris</a>
          </div>
        </div>
      </div>
    </section>
  )
}
