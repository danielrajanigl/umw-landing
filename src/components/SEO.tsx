import { useEffect } from 'react'

interface SEOProps {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: string
  siteName?: string
}

export function SEO({
  title = 'EnviroTech - Umweltschutztechnik Studium',
  description = 'Studiere Umweltschutztechnik und werde Teil der Lösung. Die beste Uni für nachhaltige Technologie. 🌱',
  image = 'https://images.unsplash.com/photo-1758270704534-fd9715bffc0e?w=1200',
  url = typeof window !== 'undefined' ? window.location.href : '',
  type = 'website',
  siteName = 'EnviroTech'
}: SEOProps) {
  useEffect(() => {
    // Update document title
    document.title = title

    // Update or create meta tags
    const updateMetaTag = (name: string, content: string, attribute: string = 'name') => {
      let element = document.querySelector(`meta[${attribute}="${name}"]`) as HTMLMetaElement
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, name)
        document.head.appendChild(element)
      }
      element.setAttribute('content', content)
    }

    // Basic Meta Tags
    updateMetaTag('description', description)
    updateMetaTag('viewport', 'width=device-width, initial-scale=1.0')

    // OpenGraph Tags
    updateMetaTag('og:title', title, 'property')
    updateMetaTag('og:description', description, 'property')
    updateMetaTag('og:image', image, 'property')
    updateMetaTag('og:url', url, 'property')
    updateMetaTag('og:type', type, 'property')
    updateMetaTag('og:site_name', siteName, 'property')

    // Twitter Card Tags
    updateMetaTag('twitter:card', 'summary_large_image')
    updateMetaTag('twitter:title', title)
    updateMetaTag('twitter:description', description)
    updateMetaTag('twitter:image', image)

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', url)
  }, [title, description, image, url, type, siteName])

  return null
}

