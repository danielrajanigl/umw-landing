import { SEO } from "../components/SEO"
import { StudyContent } from "../components/StudyContent"
import { StudyStructure } from "../components/StudyStructure"
import { StudyProgram as StudyProgramComponent } from "../components/StudyProgram"
import { SkillsInterests } from "../components/SkillsInterests"
import { ExpectationCheck } from "../components/ExpectationCheck"
import { WhyUniStuttgart } from "../components/WhyUniStuttgart"
import { StudySupport } from "../components/StudySupport"
import { StudyAbroad } from "../components/StudyAbroad"
import { WhatsAppCTA } from "../components/WhatsAppCTA"

export function StudyProgramPage() {
  return (
    <main>
      <SEO
        title="Studienverlauf Umweltschutztechnik | EnviroTech"
        description="Detaillierte Informationen zum Studienverlauf, Studieninhalten und Studienaufbau des Bachelor-Studiengangs Umweltschutztechnik."
        url="https://was-ist-uschi.de/studienverlauf"
      />
      <StudyContent />
      <StudyStructure />
      <StudyProgramComponent />
      <SkillsInterests />
      <ExpectationCheck />
      <WhyUniStuttgart />
      <StudySupport />
      <StudyAbroad />
      <WhatsAppCTA floating={true} />
    </main>
  )
}




