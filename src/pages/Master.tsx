import { SEO } from "../components/SEO"
import { VideoHero } from "../components/VideoHero"
import { Career } from "../components/Career"
import { SocialProof } from "../components/SocialProof"
import { Features } from "../components/Features"
import { Contact } from "../components/Contact"
import { MasterCTA } from "../components/MasterCTA"

export function Master() {
  return (
    <main>
      <SEO
        title="Master Umweltschutztechnik | Karriere-Fokus | EnviroTech"
        description="Master-Studium für deine Karriere. 78k€ Durchschnittsgehalt, 98% Job-Vermittlung. Jetzt bewerben!"
        url="https://was-ist-uschi.de/master"
      />
      <VideoHero />
      <Career />
      <SocialProof />
      <Features />
      <MasterCTA />
      <Contact />
    </main>
  )
}

