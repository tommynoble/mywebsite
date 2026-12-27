import { HeroSection } from "@/components/hero-section"
import { FeaturedWork } from "@/components/featured-work"
import styles from "./home.module.css"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <div className={styles.portfolio}>
        <FeaturedWork />
        <Footer />
      </div>
    </div>
  )
}