import { SEO } from "../components/SEO"
import { VideoHero } from "../components/VideoHero"
import { ImpactStats } from "../components/ImpactStats"
import { StudentStories } from "../components/StudentStories"
import { Features } from "../components/Features"
import { BachelorProfile } from "../components/BachelorProfile"
import { MasterCareer } from "../components/MasterCareer"
import { CareerMessage } from "../components/CareerMessage"
import { Career } from "../components/Career"
import { BachelorCTA } from "../components/BachelorCTA"
import { WhatsAppCTA } from "../components/WhatsAppCTA"
import { Link } from "react-router-dom"
import { Button } from "../components/ui/button"
import { ArrowRight, GraduationCap, FileText } from "lucide-react"
import { motion } from "motion/react"

export function Bachelor() {
  return (
    <main>
      <SEO
        title="Bachelor Umweltschutztechnik | EnviroTech"
        description="Starte dein Bachelor-Studium in Umweltschutztechnik. Alle Infos zu Studieninhalten, Bewerbung und Karrierechancen."
        url="https://was-ist-uschi.de/bachelor"
      />
      <VideoHero />
      <BachelorProfile />
      <ImpactStats />
      <StudentStories />
      <Features />
      
      {/* Quick Links */}
      <section className="py-24 px-6 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Mehr{' '}
              <span className="gradient-text">Informationen</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Detaillierte Informationen zu Studienverlauf, Bewerbung und Kontakt
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-3xl p-8 bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-[#10b981] to-[#06b6d4] flex items-center justify-center mb-4 shadow-lg">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Studienverlauf</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Detaillierte Informationen zum Studienaufbau, Modulen und Studieninhalten
              </p>
              <Link to="/studienverlauf">
                <Button className="w-full">
                  Zum Studienverlauf
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-3xl p-8 bg-gradient-to-br from-[#06b6d4]/10 to-[#10b981]/10 border border-[#06b6d4]/20 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-[#06b6d4] to-[#10b981] flex items-center justify-center mb-4 shadow-lg">
                <FileText className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Bewerbung</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Alle Informationen zum Bewerbungsverfahren, Fristen und Voraussetzungen
              </p>
              <Link to="/bewerbung">
                <Button className="w-full">
                  Zur Bewerbung
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="rounded-3xl p-8 bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-[#10b981] to-[#06b6d4] flex items-center justify-center mb-4 shadow-lg">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Kontakt</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Haben Sie Fragen? Kontaktieren Sie uns gerne
              </p>
              <Link to="/kontakt">
                <Button className="w-full">
                  Zum Kontakt
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <CareerMessage />
      <MasterCareer />
      <Career />
      <BachelorCTA />
      <WhatsAppCTA floating={true} />
    </main>
  )
}

