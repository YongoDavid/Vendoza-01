import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PortfolioHero } from "@/components/portfolio-hero"
import { PortfolioServices } from "@/components/portfolio-services"
import { PortfolioGallery } from "@/components/portfolio-gallery"
import { CTASection } from "@/components/cta-section"

export const metadata = {
  title: "Portfolio | Vendoza",
  description: "Explore the services and showcase of Vendoza Travels and Vendoza Farms.",
}

export default function PortfolioPage() {
  return (
    <>
      <Header />
      <main>
        <PortfolioHero />
        <PortfolioServices />
        <PortfolioGallery />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
