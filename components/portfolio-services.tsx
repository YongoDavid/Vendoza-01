import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plane, GraduationCap, Globe2, Leaf, Tractor, Apple } from "lucide-react"

const travelsServices = [
  {
    icon: Plane,
    title: "Travel Packages",
    description: "Curated travel experiences to destinations worldwide, from adventure tours to cultural immersions.",
  },
  {
    icon: GraduationCap,
    title: "Study Abroad",
    description: "Comprehensive study abroad programs partnered with top international universities.",
  },
  {
    icon: Globe2,
    title: "Corporate Travel",
    description: "End-to-end business travel management for organizations of all sizes.",
  },
]

const farmsServices = [
  {
    icon: Leaf,
    title: "Organic Produce",
    description: "Premium organic fruits and vegetables grown using sustainable farming methods.",
  },
  {
    icon: Tractor,
    title: "Agri-Consulting",
    description: "Expert agricultural consulting to help farms optimize yield and sustainability.",
  },
  {
    icon: Apple,
    title: "Farm-to-Table",
    description: "Direct partnerships with restaurants and retailers for fresh, local produce.",
  },
]

export function PortfolioServices() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Vendoza Travels */}
        <div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-[color:var(--travels)] flex items-center justify-center">
              <Plane className="h-5 w-5 text-[color:var(--travels-foreground)]" />
            </div>
            <h2 className="text-2xl font-semibold text-foreground">Vendoza Travels</h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {travelsServices.map((service) => (
              <Card key={service.title} className="bg-card border-border">
                <CardHeader>
                  <service.icon className="h-8 w-8 text-[color:var(--travels)]" />
                  <CardTitle className="mt-4">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Vendoza Farms */}
        <div className="mt-20">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-[color:var(--farms)] flex items-center justify-center">
              <Leaf className="h-5 w-5 text-[color:var(--farms-foreground)]" />
            </div>
            <h2 className="text-2xl font-semibold text-foreground">Vendoza Farms</h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {farmsServices.map((service) => (
              <Card key={service.title} className="bg-card border-border">
                <CardHeader>
                  <service.icon className="h-8 w-8 text-[color:var(--farms)]" />
                  <CardTitle className="mt-4">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
