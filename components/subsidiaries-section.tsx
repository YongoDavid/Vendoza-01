import { Button } from "@/components/ui/button"
import { ArrowUpRight, Plane, Leaf } from "lucide-react"

const subsidiaries = [
  {
    name: "Vendoza Travels",
    tagline: "Explore. Learn. Transform.",
    description:
      "Your gateway to unforgettable travel experiences and life-changing study abroad programs. We connect dreamers with destinations that inspire growth and cultural understanding.",
    highlights: ["Curated Travel Packages", "Study Abroad Programs", "Cultural Immersion", "24/7 Support"],
    icon: Plane,
    href: "#",
    bgColor: "bg-[color:var(--travels)]",
    image: "/travelers-exploring-ancient-temple-ruins-at-golden.jpg",
  },
  {
    name: "Vendoza Farms",
    tagline: "Cultivate. Sustain. Thrive.",
    description:
      "Leading the agricultural revolution with innovative farming solutions that prioritize sustainability, quality, and community impact. From seed to harvest, we grow with purpose.",
    highlights: ["Organic Produce", "Sustainable Practices", "Farm-to-Table", "Agricultural Innovation"],
    icon: Leaf,
    href: "#",
    bgColor: "bg-[color:var(--farms)]",
    image: "/modern-sustainable-farm-with-crops-and-greenhouse-.jpg",
  },
]

export function SubsidiariesSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Our Subsidiaries</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl text-balance">
            Two Industries, Infinite Possibilities
          </h2>
        </div>

        <div className="mt-16 space-y-16">
          {subsidiaries.map((sub, index) => (
            <div
              key={sub.name}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
            >
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                  <img src={sub.image || "/placeholder.svg"} alt={sub.name} className="h-full w-full object-cover" />
                  <div className={`absolute top-4 left-4 ${sub.bgColor} text-background p-2 rounded-full`}>
                    <sub.icon className="h-5 w-5" />
                  </div>
                </div>
              </div>

              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <h3 className="text-2xl font-semibold text-foreground">{sub.name}</h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">{sub.tagline}</p>
                <p className="mt-4 text-muted-foreground leading-relaxed">{sub.description}</p>

                <ul className="mt-6 grid grid-cols-2 gap-3">
                  {sub.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-2 text-sm text-foreground">
                      <div className={`h-1.5 w-1.5 rounded-full ${sub.bgColor}`} />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Button asChild variant="outline" className="group bg-transparent">
                    <a href={sub.href} target="_blank" rel="noopener noreferrer">
                      Visit {sub.name}
                      <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
