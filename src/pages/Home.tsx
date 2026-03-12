import { SEO } from "../components/SEO"
import { VideoHero } from "../components/VideoHero"
import { ImpactStats } from "../components/ImpactStats"
import { StudentStories } from "../components/StudentStories"
import { LifestyleGallery } from "../components/LifestyleGallery"
import { Features } from "../components/Features"
import { StudyProgram } from "../components/StudyProgram"
import { Career } from "../components/Career"
import { SocialProof } from "../components/SocialProof"
import { Contact } from "../components/Contact"

export function Home() {
  return (
    <main>
      <SEO
        title="EnviroTech - Umweltschutztechnik Studium | Rette die Welt 🌍"
        description="Studiere Umweltschutztechnik an der besten Green Tech Uni. 98% würden weiterempfehlen. Jetzt bewerben! 🚀"
        url="https://was-ist-uschi.de"
      />
      <VideoHero />
      <ImpactStats />
      <StudentStories />
      <Features />
      <LifestyleGallery />
      <StudyProgram />
      <Career />
      <SocialProof />
      <Contact />
    </main>
  )
}

