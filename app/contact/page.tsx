import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { ContactInfo } from "@/components/contact-info"

export const metadata = {
  title: "Contact | Vendoza",
  description:
    "Get in touch with Vendoza. We'd love to hear from you about travel, agriculture, or partnership opportunities.",
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-24 bg-background">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Contact</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl text-balance">
                Let's Start a Conversation
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Whether you're interested in our travel services, agricultural solutions, or exploring partnership
                opportunities—we're here to help.
              </p>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-5">
              <div className="lg:col-span-3">
                <ContactForm />
              </div>
              <div className="lg:col-span-2">
                <ContactInfo />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
