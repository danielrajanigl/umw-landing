# Environment Variables Setup

Erstelle eine `.env` Datei im Root-Verzeichnis mit folgenden Variablen:

```env
# Google Tag Manager Container ID
VITE_GTM_ID=GTM-XXXXXXX

# Meta Pixel ID (Facebook/Instagram)
VITE_META_PIXEL_ID=123456789012345

# TikTok Pixel ID
VITE_TIKTOK_PIXEL_ID=C1234567890ABCDEF1234567890ABCDEF

# LinkedIn Insight Tag Partner ID
VITE_LINKEDIN_PARTNER_ID=123456

# HubSpot Portal ID (for forms)
VITE_HUBSPOT_PORTAL_ID=12345678

# HubSpot Form ID (for guide download)
VITE_HUBSPOT_FORM_ID=abc123-def456-ghi789

# WhatsApp Business Number (for CTA)
VITE_WHATSAPP_NUMBER=49123456789

# WhatsApp Message (pre-filled)
VITE_WHATSAPP_MESSAGE=Hallo! Ich interessiere mich für Umweltschutztechnik.
```

## Wichtig:
- Alle Variablen müssen mit `VITE_` beginnen (Vite Requirement)
- Die `.env` Datei sollte NICHT ins Git committed werden
- Für Production: Setze die Variablen in deinem Hosting-Provider (Vercel, Netlify, etc.)

