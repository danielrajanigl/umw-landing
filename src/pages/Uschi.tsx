import { useEffect } from 'react'
import { trackEvent } from '../lib/analytics'
import { SEO } from '../components/SEO'
import { UschiHero } from '../components/UschiHero'
import { WhatsAppCTA } from '../components/WhatsAppCTA'
import { ImpactStats } from '../components/ImpactStats'
import { StudentStories } from '../components/StudentStories'

export function Uschi() {
  useEffect(() => {
    trackEvent('uschi_page_view')
  }, [])

  return (
    <main className="min-h-screen">
      <SEO
        title="Was ist USCHI? | Die coolste Uni für Umweltschutztechnik 🌱"
        description="USCHI = Umweltschutztechnik. Die coolste Uni für nachhaltige Technologie. No cap. Jetzt bewerben! 🚀"
        url="https://was-ist-uschi.de/uschi"
      />
      <UschiHero />
      <ImpactStats />
      <StudentStories />
      <WhatsAppCTA floating={true} />
    </main>
  )
}

