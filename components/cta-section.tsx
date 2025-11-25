import { Button } from "@/components/ui/button"
import Link from "next/link"

export function CTASection() {
  return (
    <section className="py-24 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-balance">Ready to Partner With Us?</h2>
        <p className="mt-4 text-lg text-primary-foreground/80 leading-relaxed">
          Whether you're planning your next adventure or looking to revolutionize your agricultural practices, we're
          here to help you succeed.
        </p>
        <div className="mt-10">
          <Button asChild size="lg" variant="secondary" className="min-w-[180px]">
            <Link href="/contact">Contact Us Today</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
