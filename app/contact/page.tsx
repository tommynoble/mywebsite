import type { Metadata } from "next"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with product designer Thomas Boye Asante.",
}

export default function ContactPage() {
  return (
    <div
      className="flex min-h-dvh flex-col"
      style={{ background: "var(--contact-gradient)" }}
    >
      <ContactSection />
      <Footer compact />
    </div>
  )
}
