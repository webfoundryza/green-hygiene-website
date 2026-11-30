import { Refills } from "@/components/Refills"
import { RefillsShowcase } from "@/components/RefillsShowcase"

export function RefillsPage() {
  return (
    <>
      <Refills />
      <div id="planner">
        <RefillsShowcase showIntro={false} heading="Plan your refills" nextFill="#0f2a17" />
      </div>
    </>
  )
}
