import { Globe, Heart, Lightbulb, Shield } from "lucide-react"

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We continuously seek new ways to improve experiences and outcomes for our clients and communities.",
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "Transparency and honesty guide every decision we make, building trust with all stakeholders.",
  },
  {
    icon: Globe,
    title: "Sustainability",
    description: "Environmental responsibility is woven into our operations, from travel to farming practices.",
  },
  {
    icon: Shield,
    title: "Excellence",
    description: "We hold ourselves to the highest standards in service delivery and operational performance.",
  },
]

export function AboutValues() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Our Values</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            The Principles That Guide Us
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div key={value.title} className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <value.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{value.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
