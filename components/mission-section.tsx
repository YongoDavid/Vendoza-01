export function MissionSection() {
  const pillars = [
    {
      number: "01",
      title: "Global Connectivity",
      description:
        "Bridging cultures through meaningful travel experiences and study abroad programs that transform perspectives.",
    },
    {
      number: "02",
      title: "Sustainable Growth",
      description:
        "Pioneering agricultural practices that nourish communities while respecting and preserving our natural resources.",
    },
  ]

  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Our Mission</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl text-balance">
            Two Pillars, One Vision
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="border border-border p-8 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <span className="text-5xl font-light text-muted-foreground/50">{pillar.number}</span>
              <h3 className="mt-4 text-xl font-semibold text-foreground">{pillar.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
