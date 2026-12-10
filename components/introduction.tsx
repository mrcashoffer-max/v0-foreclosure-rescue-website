import Image from "next/image"
import { Play } from "lucide-react"

export function Introduction() {
  return (
    <div className="mx-auto w-full max-w-md">
      <div className="relative hidden overflow-hidden rounded-3xl md:block">
        <Image src="/beige-blazer.jpg" alt="Chris Scott, Texas real estate investor" width={640} height={640}
          priority className="aspect-square w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 to-transparent px-6 pt-20 pb-5 text-white">
          <p className="text-xl font-semibold">Chris Scott</p>
          <p className="text-sm">Official Home Solutions · Dallas, TX</p>
        </div>
      </div>
      <details className="md:mt-4">
        <summary className="flex cursor-pointer list-none items-center gap-3 text-sm font-medium text-primary hover:underline">
          <span className="grid size-9 place-items-center rounded-full bg-teal-100"><Play className="size-4 fill-current" aria-hidden /></span>
          Meet Chris in 30 seconds · Silent video
        </summary>
        <video className="mt-3 aspect-square w-full rounded-xl" poster="/beige-blazer.jpg" controls playsInline preload="none"
          aria-label="Introduction to Chris Scott and Home Rescue Texas" src="/meet-chris.mp4" />
        <details className="mt-2 text-sm text-muted-foreground">
          <summary className="cursor-pointer">Read the introduction</summary>
          <p className="mt-2">I’m Chris Scott, a Texas real estate investor. If my letter caught you off guard,
            I understand. You don’t have to tell me everything. Start with what you want to protect.
            If you want to stay, we can talk about questions for your lender. If you want to sell,
            I may make an offer. You decide. Our conversation is free.</p>
        </details>
      </details>
    </div>
  )
}
