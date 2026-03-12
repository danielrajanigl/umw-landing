import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Moon, Sun, Menu, X } from 'lucide-react'
import { Button } from './ui/button'
import { trackEvent } from '../lib/analytics'

export function Header() {
  const [isDark, setIsDark] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains('dark')
    setIsDark(isDarkMode)
  }, [])

  const toggleDarkMode = () => {
    document.documentElement.classList.toggle('dark')
    setIsDark(!isDark)
  }

  const navLinks = [
    { label: 'Bachelor', href: '/bachelor' },
    { label: 'Studienverlauf', href: '/studienverlauf' },
    { label: 'Studienweg', href: '/studienweg' },
    { label: 'Bewerbung', href: '/bewerbung' },
    { label: 'Kontakt', href: '/kontakt' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">🌱</span>
            <span className="text-xl font-bold gradient-text">Umweltschutztechnik Uni Stuttgart</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-gray-700 dark:text-gray-300 hover:text-[#10b981] transition-colors font-medium ${
                  location.pathname === link.href ? 'text-[#10b981]' : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl hover:bg-white/10 transition-colors"
              aria-label="Toggle dark mode"
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-gray-700" />
              )}
            </button>

            {/* CTA Button */}
            <Link 
              to="/guide"
              onClick={() => trackEvent('guide_cta_click', { source: 'header', location: 'desktop' })}
            >
              <Button className="hidden md:inline-flex">
                Studienführer 📚
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-6 border-t border-white/10 mt-4 pt-4">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-gray-700 dark:text-gray-300 hover:text-[#10b981] transition-colors font-medium py-2 ${
                    location.pathname === link.href ? 'text-[#10b981]' : ''
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link 
                to="/guide" 
                onClick={() => {
                  setIsMobileMenuOpen(false)
                  trackEvent('guide_cta_click', { source: 'header', location: 'mobile' })
                }}
              >
                <Button className="mt-4 w-full">
                  Studienführer 📚
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

