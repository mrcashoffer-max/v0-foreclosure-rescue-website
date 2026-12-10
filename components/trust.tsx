import Link from "next/link"
import { trustQuestions } from "@/lib/faqs"
import { site } from "@/lib/site"

export function Trust() {
  return (
    <section id="trust" className="mx-auto grid max-w-6xl scroll-mt-20 gap-8 px-5 py-12 lg:grid-cols-[1fr_1.45fr] lg:gap-14">
      <div>
        <h2 className="text-balance text-3xl font-semibold tracking-tight">How do I know I can trust you?</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">A letter about your home can feel personal. It’s fair to ask who sent it and what they stand to gain.</p>
        <div className="mt-6 rounded-2xl border border-border bg-card p-5 text-sm leading-relaxed">
          <p className="text-base font-semibold">Official Home Solutions</p>
          <Link href="/about" className="font-medium text-primary underline">Chris Scott · Texas real estate investor</Link>
          <address className="my-3 not-italic">325 N Saint Paul St, Suite 3100<br />Dallas, TX 75201</address>
          <a className="block text-primary underline" href={site.phoneHref}>{site.phone}</a>
          <a className="text-primary underline" href={`mailto:${site.email}`}>{site.email}</a>
          <p className="mt-3">If a message looks suspicious, contact us here to verify it before sharing information.</p>
          <Link className="mt-3 inline-block font-medium text-primary underline" href="/terms">View business details and terms</Link>
        </div>
      </div>
      <div className="divide-y divide-border border-y border-border">
        {trustQuestions.map(({ question, answer }) => (
          <details key={question} className="py-4">
            <summary className="cursor-pointer font-medium marker:text-primary">{question}</summary>
            <p className="mt-3 leading-relaxed text-muted-foreground">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
