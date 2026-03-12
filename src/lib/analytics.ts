/**
 * Central Analytics & Tracking Utility
 * Supports: GTM, GA4, Meta Pixel, TikTok Pixel, LinkedIn Insight Tag
 * DSGVO-compliant: Only loads tracking scripts after user consent
 */

type ConsentPreferences = {
  necessary: boolean
  analytics: boolean
  marketing: boolean
}

let trackingInitialized = false

declare global {
  interface Window {
    dataLayer?: any[]
    gtag?: (...args: any[]) => void
    fbq?: ((...args: any[]) => void) & { q?: any[][]; l?: number }
    ttq?: {
      load: (id: string) => void
      page: () => void
      identify: (properties: any) => void
      track: (event: string, properties?: any) => void
    }
    _linkedin_partner_id?: string
    lintrk?: ((...args: any[]) => void) & { q?: any[][] }
  }
}

/**
 * Check if user has given consent for analytics/marketing
 */
export function hasConsent(): boolean {
  const consent = localStorage.getItem('cookie-consent')
  if (!consent) return false
  
  try {
    const prefs = JSON.parse(consent) as ConsentPreferences
    return prefs.analytics === true || prefs.marketing === true
  } catch {
    return false
  }
}

/**
 * Get consent preferences
 */
export function getConsentPreferences(): ConsentPreferences | null {
  const consent = localStorage.getItem('cookie-consent')
  if (!consent) return null
  
  try {
    return JSON.parse(consent) as ConsentPreferences
  } catch {
    return null
  }
}

// Initialize Google Tag Manager
export function initGTM(containerId: string) {
  if (!containerId) return

  // GTM Script
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${containerId}`
  document.head.appendChild(script)

  // GTM NoScript
  const noscript = document.createElement('noscript')
  noscript.innerHTML = `<iframe src="https://www.googletagmanager.com/ns.html?id=${containerId}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`
  document.body.insertBefore(noscript, document.body.firstChild)

  // Initialize dataLayer
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    'gtm.start': new Date().getTime(),
    event: 'gtm.js'
  })
}

// Initialize Meta Pixel (Facebook/Instagram)
export function initMetaPixel(pixelId: string) {
  if (!pixelId) return

  if (!window.fbq) {
    const fbq = function(...args: any[]) { (fbq as any).q.push(args) } as any
    fbq.q = [] as any[]
    fbq.l = +new Date()
    window.fbq = fbq
  }

  const script = document.createElement('script')
  script.async = true
  script.src = `https://connect.facebook.net/en_US/fbevents.js`
  document.head.appendChild(script)

  window.fbq?.('init', pixelId)
  window.fbq?.('track', 'PageView')
}

// Initialize TikTok Pixel
export function initTikTokPixel(pixelId: string) {
  if (!pixelId) return

  window.ttq = window.ttq || {
    load: () => {},
    page: () => {},
    identify: () => {},
    track: () => {}
  }

  const script = document.createElement('script')
  script.async = true
  script.src = `https://analytics.tiktok.com/i18n/pixel/events.js`
  script.onload = () => {
    window.ttq?.load(pixelId)
    window.ttq?.page()
  }
  document.head.appendChild(script)
}

// Initialize LinkedIn Insight Tag
export function initLinkedInTag(partnerId: string) {
  if (!partnerId) return

  window._linkedin_partner_id = partnerId
  if (!window.lintrk) {
    const lintrk = function(...args: any[]) { (lintrk as any).q.push(args) } as any
    lintrk.q = [] as any[]
    window.lintrk = lintrk
  }

  const script = document.createElement('script')
  script.async = true
  script.src = `https://snap.licdn.com/li.lms-analytics/insight.min.js`
  document.head.appendChild(script)
}

/**
 * Universal Event Tracking Function
 * Sends events to all configured tracking platforms
 * Only tracks if user has given consent
 */
export function trackEvent(eventName: string, properties?: Record<string, any>) {
  // Check consent before tracking
  const prefs = getConsentPreferences()
  if (!prefs) {
    // No consent given yet - only track necessary events
    if (eventName === 'cookie_consent_accepted') {
      // Allow tracking consent events
    } else {
      return
    }
  }

  // Check if event requires marketing consent
  const marketingEvents = ['video_play', 'video_complete', 'uschi_page_view', 'uschi_cta_click']
  const requiresMarketing = marketingEvents.includes(eventName)
  
  if (requiresMarketing && !prefs?.marketing) {
    return // Don't track marketing events without consent
  }

  const eventData = {
    event: eventName,
    ...properties,
    timestamp: new Date().toISOString()
  }

  // Google Tag Manager / GA4 (Analytics)
  if (prefs?.analytics) {
    if (window.dataLayer) {
      window.dataLayer.push(eventData)
    }

    if (window.gtag) {
      window.gtag('event', eventName, properties)
    }
  }

  // Meta Pixel (Marketing)
  if (prefs?.marketing && window.fbq) {
    window.fbq('trackCustom', eventName, properties)
  }

  // TikTok Pixel (Marketing)
  if (prefs?.marketing && window.ttq?.track) {
    window.ttq.track(eventName, properties)
  }

  // LinkedIn Insight Tag (Marketing)
  if (prefs?.marketing && window.lintrk) {
    window.lintrk('track', { conversion_id: eventName, ...properties })
  }

  // Console log for development
  if (import.meta.env.DEV) {
    console.log('📊 Track Event:', eventName, properties, { consent: prefs })
  }
}

/**
 * Track Page View
 */
export function trackPageView(pageName: string, additionalData?: Record<string, any>) {
  trackEvent('page_view', {
    page_name: pageName,
    page_url: window.location.pathname,
    ...additionalData
  })

  // Meta Pixel PageView
  if (window.fbq) {
    window.fbq('track', 'PageView')
  }

  // TikTok Pixel PageView
  if (window.ttq?.page) {
    window.ttq.page()
  }
}

/**
 * Initialize all tracking scripts
 * Only loads scripts if user has given consent
 */
export function initTracking() {
  if (trackingInitialized) return
  
  const prefs = getConsentPreferences()
  if (!prefs) {
    // No consent yet - don't initialize
    return
  }

  const gtmId = import.meta.env.VITE_GTM_ID
  const metaPixelId = import.meta.env.VITE_META_PIXEL_ID
  const tiktokPixelId = import.meta.env.VITE_TIKTOK_PIXEL_ID
  const linkedInId = import.meta.env.VITE_LINKEDIN_PARTNER_ID

  // Analytics (GTM/GA4) - requires analytics consent
  if (prefs.analytics && gtmId) {
    initGTM(gtmId)
  }

  // Marketing Pixels - require marketing consent
  if (prefs.marketing) {
    if (metaPixelId) initMetaPixel(metaPixelId)
    if (tiktokPixelId) initTikTokPixel(tiktokPixelId)
    if (linkedInId) initLinkedInTag(linkedInId)
  }

  trackingInitialized = true
}

