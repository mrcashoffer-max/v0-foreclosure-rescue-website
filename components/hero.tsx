import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CalendarClock, House, MessageCircle, Phone, Signpost, Wallet } from "lucide-react"
import { site } from "@/lib/site"
import { Introduction } from "@/components/introduction"

const paths = [
  { title: "I want to keep my home", href: "/options#keep", icon: House },
  { title: "I want to sell and protect my equity", href: "#proceeds", icon: Wallet },
  { title: "My auction is coming up", href: "/auction", icon: CalendarClock },
  { title: "I don’t know where to start", href: "/options#finder", icon: Signpost },
]

export function Hero() {
  return (
    <section id="top" className="border-b border-border">
      <Link href="/auction" className="block bg-amber-100/80 text-amber-950 hover:bg-amber-100">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-4 py-3 text-sm">
          <CalendarClock aria-hidden className="size-5 shrink-0" />
          <span>Have an auction date? <strong className="underline underline-offset-4">See what to do today</strong></span>
          <ArrowRight aria-hidden className="size-4 shrink-0" />
        </div>
      </Link>
      <div className="mx-auto grid max-w-6xl items-center gap-7 px-5 py-8 md:grid-cols-[1.35fr_1fr] md:gap-10 md:py-14 lg:gap-16">
        <div>
          <h1 className="text-balance text-[2.2rem] leading-[1.07] font-semibold tracking-tight sm:text-5xl lg:text-[3.55rem]">
            Facing foreclosure in Texas? <span className="text-primary">You may still have time and options.</span>
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed">
            Whether you’re hoping to stay or wondering where you’d go next, you can start
            with one question, even if you haven’t opened every letter yet.
          </p>
          <div id="advisor" className="mt-5 flex scroll-mt-24 items-center gap-3">
            <Image src="/beige-blazer.jpg" alt="Chris Scott" width={60} height={60}
              className="size-15 rounded-full object-cover md:hidden" priority />
            <p className="max-w-lg text-pretty leading-relaxed text-muted-foreground">
              I’m <Link href="/about" className="font-semibold text-foreground underline underline-offset-4">Chris Scott</Link>,
              a Texas real estate investor. I’ll help you explore ways to stay or sell.
              If you decide to sell, I may offer to buy your home.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/options#finder" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 font-medium text-white hover:bg-teal-800">
              Show me my options <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a href={site.phoneHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 font-medium hover:bg-secondary">
              <Phone className="size-4 text-primary" aria-hidden /> Talk to Chris privately
            </a>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium text-primary">
            <a href={site.smsHref} className="inline-flex items-center gap-2 hover:underline"><MessageCircle className="size-4" aria-hidden /> Text Chris</a>
            <a href="#consultation" className="underline underline-offset-4">Request a callback</a>
          </div>
        </div>
        <Introduction />
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-10">
        <h2 className="mb-4 text-2xl font-semibold tracking-tight">What matters most to you right now?</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {paths.map(({ title, href, icon: Icon }) => (
            <Link key={href} href={href} className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 font-medium transition-colors hover:border-primary hover:bg-teal-50/60">
              <Icon aria-hidden className="size-6 shrink-0 text-primary" />
              {title}
              <ArrowRight aria-hidden className="ml-auto size-4 shrink-0 text-primary" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
