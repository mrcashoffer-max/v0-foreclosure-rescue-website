import { Hero } from "@/components/hero"
import { DidYouGetALetter } from "@/components/did-you-get-a-letter"
import { Trust } from "@/components/trust"
import { HowItWorks } from "@/components/how-it-works"
import { OptionsPreview } from "@/components/options-preview"
import { GuidesPreview } from "@/components/guides-preview"
import { StoriesPreview } from "@/components/stories-preview"
import { FreeHelp } from "@/components/free-help"
import { Proceeds } from "@/components/proceeds"
import { FinalCta } from "@/components/final-cta"

export default function Page() {
  return (
    <>
      <Hero />
      <FreeHelp />
      <DidYouGetALetter />
      <Trust />
      <Proceeds />
      <HowItWorks />
      <OptionsPreview />
      <StoriesPreview />
      <GuidesPreview />
      <FinalCta />
    </>
  )
}
