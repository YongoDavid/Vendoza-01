import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/aerial-view-of-lush-green-farmland-meeting-ocean-c.jpg" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-foreground/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-background sm:text-5xl lg:text-6xl text-balance">
          Innovation That Connects
          <br />
          <span className="text-background/80">Worlds & Harvests Dreams</span>
        </h1>
        <p className="mt-6 text-lg text-background/80 max-w-2xl mx-auto leading-relaxed">
          Vendoza bridges the gap between exploration and cultivation. Through our subsidiaries, we empower travelers to
          discover new horizons and farmers to nurture sustainable futures.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="min-w-[160px]">
            <Link href="/about">
              Discover Our Story
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="min-w-[160px] bg-background/10 border-background/30 text-background hover:bg-background/20 hover:text-background"
          >
            <Link href="/portfolio">View Portfolio</Link>
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-background/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-background/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}
