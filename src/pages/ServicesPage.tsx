import { ServicesIntro } from "@/components/ServicesIntro"
import { Services } from "@/components/Services"
import { TrustBar } from "@/components/TrustBar"
import { ForestCta } from "@/components/PageParts"

export function ServicesPage() {
  return (
    <>
      <ServicesIntro />
      <Services />
      <div className="mx-auto max-w-[1200px] space-y-10 px-4 pb-36 sm:px-8 sm:pb-44">
        <TrustBar />
        <ForestCta
          title="Ready for a cleaner, greener washroom?"
          body="Tell us about your premises and we'll build a tailored, cost-conscious hygiene programme around it."
        />
      </div>
    </>
  )
}
