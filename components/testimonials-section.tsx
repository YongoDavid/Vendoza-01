import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "Vendoza Travels made my study abroad experience seamless. From planning to arrival, their attention to detail was exceptional.",
    author: "Sarah Mitchell",
    role: "Study Abroad Student",
    company: "Vendoza Travels",
  },
  {
    quote:
      "Partnering with Vendoza Farms transformed our supply chain. Their sustainable practices align perfectly with our values.",
    author: "David Chen",
    role: "Restaurant Owner",
    company: "Vendoza Farms",
  },
  {
    quote:
      "The Vendoza team truly understands innovation. Their dual-industry expertise brought fresh perspectives to our collaboration.",
    author: "Elena Rodriguez",
    role: "Business Consultant",
    company: "Vendoza Group",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Testimonials</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl text-balance">
            What Our Partners Say
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card border-border">
              <CardContent className="p-8">
                <Quote className="h-8 w-8 text-primary/30" />
                <blockquote className="mt-4 text-foreground leading-relaxed">"{testimonial.quote}"</blockquote>
                <div className="mt-6 border-t border-border pt-6">
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  <p className="text-xs text-muted-foreground/70 mt-1">{testimonial.company}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
