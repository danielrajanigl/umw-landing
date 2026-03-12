import { SEO } from "../components/SEO"
import { ApplicationInfo } from "../components/ApplicationInfo"
import { BachelorProfile } from "../components/BachelorProfile"
import { BachelorCTA } from "../components/BachelorCTA"
import { WhatsAppCTA } from "../components/WhatsAppCTA"

export function Application() {
  return (
    <main>
      <SEO
        title="Bewerbung Bachelor Umweltschutztechnik | EnviroTech"
        description="Bewerben Sie sich für den Bachelor-Studiengang Umweltschutztechnik. Alle Informationen zu Bewerbungsverfahren, Fristen und Voraussetzungen."
        url="https://was-ist-uschi.de/bewerbung"
      />
      <BachelorProfile />
      <ApplicationInfo />
      <BachelorCTA />
      <WhatsAppCTA floating={true} />
    </main>
  )
}




