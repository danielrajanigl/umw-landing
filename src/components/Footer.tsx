import { Link } from 'react-router-dom'
import { Instagram, Twitter, Linkedin, Youtube } from 'lucide-react'

const footerLinks = {
  studium: [
    { label: 'Bachelor', href: '/bachelor', isRouter: true },
    { label: 'Studienverlauf', href: '/studienverlauf', isRouter: true },
    { label: 'Bewerbung', href: '/bewerbung', isRouter: true },
    { label: 'Master', href: '/master', isRouter: true },
  ],
  campus: [
    { label: 'Events', href: '/events', isRouter: true },
    { label: 'Quiz', href: '/quiz', isRouter: true },
    { label: 'USCHI', href: '/uschi', isRouter: true },
    { label: 'Studienführer', href: '/guide', isRouter: true },
  ],
  karriere: [
    { label: 'Job-Möglichkeiten', href: '/bachelor', isRouter: true },
    { label: 'Partner', href: '/bachelor', isRouter: true },
    { label: 'Alumni', href: '/bachelor', isRouter: true },
    { label: 'Karriereberatung', href: '/kontakt', isRouter: true },
  ],
  kontakt: [
    { label: 'Kontakt', href: '/kontakt', isRouter: true },
    { label: 'Impressum', href: '#', isRouter: false },
    { label: 'Datenschutz', href: '#', isRouter: false },
    { label: 'AGB', href: '#', isRouter: false },
  ],
}

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
]

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16 px-6">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🌱</span>
              <span className="text-2xl font-bold gradient-text">EnviroTech</span>
            </Link>
            <p className="text-gray-400 mb-6">
              Die beste Uni für Umweltschutztechnik. 
              Studiere mit uns und rette die Welt! 🌍
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-xl bg-gray-800 hover:bg-[#10b981] flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Studium */}
          <div>
            <h3 className="font-bold text-lg mb-4">Studium</h3>
            <ul className="space-y-2">
              {footerLinks.studium.map((link, index) => (
                <li key={index}>
                  {link.isRouter ? (
                    <Link
                      to={link.href}
                      className="text-gray-400 hover:text-[#10b981] transition-colors"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-[#10b981] transition-colors"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Campus */}
          <div>
            <h3 className="font-bold text-lg mb-4">Campus</h3>
            <ul className="space-y-2">
              {footerLinks.campus.map((link, index) => (
                <li key={index}>
                  {link.isRouter ? (
                    <Link
                      to={link.href}
                      className="text-gray-400 hover:text-[#10b981] transition-colors"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-[#10b981] transition-colors"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Karriere */}
          <div>
            <h3 className="font-bold text-lg mb-4">Karriere</h3>
            <ul className="space-y-2">
              {footerLinks.karriere.map((link, index) => (
                <li key={index}>
                  {link.isRouter ? (
                    <Link
                      to={link.href}
                      className="text-gray-400 hover:text-[#10b981] transition-colors"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-[#10b981] transition-colors"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2024 EnviroTech. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6 text-sm">
            {footerLinks.kontakt.map((link, index) => (
              link.isRouter ? (
                <Link
                  key={index}
                  to={link.href}
                  className="text-gray-400 hover:text-[#10b981] transition-colors"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={index}
                  href={link.href}
                  className="text-gray-400 hover:text-[#10b981] transition-colors"
                >
                  {link.label}
                </a>
              )
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

