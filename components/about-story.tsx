export function AboutStory() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <img src="/modern-corporate-team-meeting-in-bright-office-wit.jpg" alt="Vendoza team" className="h-full w-full object-cover" />
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">Our Story</h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Vendoza began as a bold idea: what if we could create positive impact across seemingly different
                industries by applying the same principles of excellence, sustainability, and human connection?
              </p>
              <p>
                Today, our two subsidiaries—Vendoza Travels and Vendoza Farms—embody this vision. While one opens doors
                to new cultures and educational opportunities, the other nurtures the land to provide sustainable food
                solutions.
              </p>
              <p>
                Together, they represent our commitment to enriching lives, whether through the transformative power of
                travel or the fundamental importance of quality agriculture.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
