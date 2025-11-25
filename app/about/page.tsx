import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about-hero"
import { AboutStory } from "@/components/about-story"
import { AboutValues } from "@/components/about-values"
import { AboutVision } from "@/components/about-vision"
import { CTASection } from "@/components/cta-section"

export const metadata = {
  title: "About | Vendoza",
  description: "Learn about Vendoza's story, values, and vision for connecting travel and agriculture.",
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <AboutHero />
        <AboutStory />
        <AboutValues />
        <AboutVision />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
