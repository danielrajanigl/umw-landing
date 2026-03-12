import { type ReactNode } from 'react'
import { trackEvent } from '../lib/analytics'

interface ExternalLinkProps {
  href: string
  children: ReactNode
  source: string
  className?: string
  [key: string]: any
}

export function ExternalLink({ href, children, source, className = '', ...props }: ExternalLinkProps) {
  const handleClick = () => {
    trackEvent('external_application_click', {
      source,
      url: href
    })
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={className}
      {...props}
    >
      {children}
    </a>
  )
}

