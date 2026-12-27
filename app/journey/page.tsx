import type { Metadata } from "next"
import { JourneySection } from "@/components/journey-section"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Journey",
  description:
    "Thomas Boye Asante’s path from IT support at Samsung and Hisense to product design at Indian Health Service and Nurse.org.",
}

export default function JourneyPage() {
  return (
    <div className="bg-white">
      <JourneySection />
      <Footer />
    </div>
  )
}
