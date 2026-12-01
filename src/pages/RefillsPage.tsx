import { Refills } from "@/components/Refills"
import { RefillsShowcase } from "@/components/RefillsShowcase"

// The dark "orchard at night" showcase (refill card + planner) opens the
// page; the full catalogue follows.
export function RefillsPage() {
  return (
    <>
      <RefillsShowcase headingLevel="h1" />
      <Refills />
    </>
  )
}
