import { SEO } from "../components/SEO"
import { Contact as ContactComponent } from "../components/Contact"
import { WhyUniStuttgart } from "../components/WhyUniStuttgart"
import { WhatsAppCTA } from "../components/WhatsAppCTA"

export function ContactPage() {
  return (
    <main>
      <SEO
        title="Kontakt | EnviroTech"
        description="Kontaktieren Sie uns für Fragen zum Studium Umweltschutztechnik. Wir helfen Ihnen gerne weiter."
        url="https://was-ist-uschi.de/kontakt"
      />
      <ContactComponent />
      <WhyUniStuttgart />
      <WhatsAppCTA floating={true} />
    </main>
  )
}




