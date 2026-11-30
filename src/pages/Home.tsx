import { Hero } from "@/components/Hero"
import { Clients } from "@/components/Clients"
import { Services } from "@/components/Services"
import { ShopTeaser } from "@/components/ShopTeaser"
import { RefillsShowcase } from "@/components/RefillsShowcase"
import { AboutSection } from "@/components/AboutSection"
import { TrustBar } from "@/components/TrustBar"
import { Contact } from "@/components/Contact"

export function Home() {
  return (
    <>
      <Hero />
      <Clients />
      <Services />
      <ShopTeaser />
      <RefillsShowcase />
      <AboutSection />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <TrustBar />
      </div>
      <Contact />
    </>
  )
}
