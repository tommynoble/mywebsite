import type { Metadata } from "next"
import { CaseStudiesSection } from "@/components/case-studies-section"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Work",
  description: "Selected product design case studies by Thomas Boye Asante.",
}

export default function WorkPage() {
  return (
    <div>
      <CaseStudiesSection />
      <Footer />
    </div>
  )
}