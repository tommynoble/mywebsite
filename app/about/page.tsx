import type { Metadata } from "next"
import { AboutSection } from "@/components/about-section"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Thomas Boye Asante, a product designer in Fredericksburg, Virginia. Explore his work at the Indian Health Service, Nurse.org and YenDidii.",
}

export default function AboutPage() {
  return (
    <div className="bg-white">
      <AboutSection />
      <Footer />
    </div>
  )
}
