import Link from "next/link"
import { MessageCircle, Phone } from "lucide-react"
import { FreeHelp } from "@/components/free-help"
import { LeadForm } from "@/components/lead-form"
import { site } from "@/lib/site"

export const metadata = { title: "My home has an auction date. What can I do today?" }

export default function AuctionPage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-start gap-8 px-5 pt-9 lg:grid-cols-[1.35fr_1fr] lg:gap-14 lg:pt-14">
        <div>
          <p className="font-medium text-primary">Texas foreclosure sale notice</p>
          <h1 className="mt-3 text-balance text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">Have an auction date? Start with one call today.</h1>
          <p className="mt-5 text-lg leading-relaxed">It’s a lot to take in. Keep your notice in front of you. You can read these questions straight from your screen.</p>
          <p className="my-5 rounded-xl bg-amber-100/80 p-4 leading-relaxed text-amber-950">
            Contacting us won’t pause a sale. If the date is close, don’t wait for a callback.
          </p>
          <ol className="ml-5 list-decimal space-y-5 leading-relaxed marker:font-semibold marker:text-primary">
            <li><strong>Confirm the date and time.</strong> Call the company on your mortgage statement.
              For a tax sale, contact the tax office listed on your notice. Ask, “Is the sale still scheduled? Who can confirm any change in writing?”</li>
            <li><strong>Ask what’s still possible.</strong> “What can I do today? What documents or payments would you need, and by what time?” Write down the name, answer and deadline.</li>
            <li><strong>Get independent help.</strong> Call a <a href="tel:+18889954673" className="font-medium text-primary underline">housing counselor at 1-888-995-4673</a> or
              {" "}<a className="font-medium text-primary underline" href="https://www.texasbar.com/AM/Template.cfm?Section=LRIS_Online_Referral_Form">find a Texas attorney</a> for legal questions.</li>
          </ol>
          <div className="mt-6 flex flex-wrap gap-4 font-medium text-primary underline underline-offset-4">
            <Link href="/resources/before-the-auction-checklist">Before the auction checklist</Link>
            <a href="https://www.consumerfinance.gov/ask-cfpb/if-i-cant-pay-my-mortgage-loan-what-are-my-options-en-268/">Read the CFPB guide</a>
          </div>
        </div>
        <aside className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-7">
          <h2 className="text-2xl font-semibold tracking-tight">Want to talk it through?</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">I’m Chris Scott, a Texas real estate investor. I may offer to buy your home if you’re interested. You can ask questions for free.</p>
          <div className="my-5 flex flex-wrap gap-3">
            <a href={site.phoneHref} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-4 font-medium text-white"><Phone className="size-4" aria-hidden />Call {site.phone}</a>
            <a href={site.smsHref} className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-border px-4 font-medium text-primary"><MessageCircle className="size-4" aria-hidden />Text Chris</a>
          </div>
          <h3 className="mb-4 border-t border-border pt-5 font-semibold">Or request a private reply</h3>
          <LeadForm source="auction" />
        </aside>
      </section>
      <FreeHelp />
    </>
  )
}
