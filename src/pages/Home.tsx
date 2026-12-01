import { Hero } from "@/components/Hero"
import { Clients } from "@/components/Clients"

// The landing page is just the tree scene and the client meadow. Everything
// else lives on its own page (Shop, Refills, Services, About, Contact), and
// the tree's fruit lead there.
export function Home() {
  return (
    <>
      <Hero />
      <div id="explore" className="scroll-mt-20">
        <Clients />
      </div>
    </>
  )
}
