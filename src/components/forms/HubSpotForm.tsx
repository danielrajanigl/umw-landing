import { useEffect, useRef } from 'react'
import { trackEvent } from '../../lib/analytics'

interface HubSpotFormProps {
  portalId: string
  formId: string
  region?: string
  target?: string
  className?: string
}

export function HubSpotForm({ 
  portalId, 
  formId, 
  region = 'eu1',
  target = `hubspot-form-${formId}`,
  className = ''
}: HubSpotFormProps) {
  const formRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Load HubSpot Forms API
    const script = document.createElement('script')
    script.src = `https://js.hsforms.net/forms/v2.js`
    script.async = true
    document.head.appendChild(script)

    script.onload = () => {
      if (window.hbspt && formRef.current) {
        window.hbspt.forms.create({
          portalId,
          formId,
          target: `#${target}`,
          region,
          css: '',
          cssClass: 'hubspot-form-custom',
          onFormReady: ($form: any) => {
            // Track form view
            trackEvent('hubspot_form_view', { form_id: formId })
          },
          onFormSubmit: ($form: any) => {
            // Track form submission
            trackEvent('hubspot_form_submit', { form_id: formId })
          }
        })
      }
    }

    return () => {
      // Cleanup
      if (formRef.current) {
        formRef.current.innerHTML = ''
      }
    }
  }, [portalId, formId, region, target])

  return (
    <div 
      ref={formRef}
      id={target}
      className={className}
    />
  )
}

// TypeScript declaration for HubSpot
declare global {
  interface Window {
    hbspt?: {
      forms: {
        create: (config: any) => void
      }
    }
  }
}

