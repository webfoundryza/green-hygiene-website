import { Hero } from "@/components/Hero"
import { Clients } from "@/components/Clients"
import { Services } from "@/components/Services"
import { TrustBar } from "@/components/TrustBar"
import { Contact } from "@/components/Contact"

export function Home() {
  return (
    <>
      <Hero />
      <Clients />
      <Services />
      <div className="mx-auto max-w-[1440px] px-5 pb-4 sm:px-8">
        <TrustBar />
      </div>
      <Contact />
    </>
  )
}
