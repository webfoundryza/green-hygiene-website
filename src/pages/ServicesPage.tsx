import { ServicesIntro } from "@/components/ServicesIntro"
import { Services } from "@/components/Services"
import { TrustBar } from "@/components/TrustBar"

export function ServicesPage() {
  return (
    <>
      <ServicesIntro />
      <Services />
      <div className="mx-auto max-w-[1440px] px-4 pb-28 sm:px-8 sm:pb-36">
        <TrustBar />
      </div>
    </>
  )
}
