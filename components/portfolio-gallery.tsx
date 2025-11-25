const showcaseItems = [
  {
    title: "Mediterranean Study Tour",
    category: "Vendoza Travels",
    image: "/students-studying-abroad-in-mediterranean-coastal-.jpg",
  },
  {
    title: "Sustainable Greenhouse",
    category: "Vendoza Farms",
    image: "/modern-sustainable-greenhouse-with-organic-vegetab.jpg",
  },
  {
    title: "Cultural Immersion Program",
    category: "Vendoza Travels",
    image: "/travelers-experiencing-local-culture-at-traditiona.jpg",
  },
  {
    title: "Harvest Season",
    category: "Vendoza Farms",
    image: "/farmers-harvesting-fresh-organic-produce-in-golden.jpg",
  },
]

export function PortfolioGallery() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Showcase</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Highlights From Our Work
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {showcaseItems.map((item, index) => (
            <div key={index} className="group relative aspect-[3/2] overflow-hidden rounded-lg">
              <img
                src={item.image || "/placeholder.svg"}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <p className="text-xs font-medium uppercase tracking-wider text-background/70">{item.category}</p>
                <h3 className="mt-1 text-lg font-semibold text-background">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
