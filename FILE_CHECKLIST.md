# 📋 Datei-Checkliste für Cursor

## Kopiere diese Dateien 1:1 aus Figma Make

### ✅ Core Files

#### 1. `/src/styles/globals.css`
- [ ] Komplett kopiert
- [ ] Alle CSS Custom Properties vorhanden
- [ ] Dark Mode Variablen enthalten
- [ ] Typography Styles vorhanden
- [ ] In `main.tsx` importiert

#### 2. `/src/App.tsx`
```tsx
import { Header } from "./components/Header";
import { VideoHero } from "./components/VideoHero";
import { ImpactStats } from "./components/ImpactStats";
import { StudentStories } from "./components/StudentStories";
import { LifestyleGallery } from "./components/LifestyleGallery";
import { Features } from "./components/Features";
import { StudyProgram } from "./components/StudyProgram";
import { Career } from "./components/Career";
import { SocialProof } from "./components/SocialProof";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <VideoHero />
        <ImpactStats />
        <StudentStories />
        <Features />
        <LifestyleGallery />
        <StudyProgram />
        <Career />
        <SocialProof />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
```

### ✅ UI Components (in `/src/components/ui/`)

#### 3. `button.tsx`
- [ ] Variants: default, outline, ghost
- [ ] Sizes: default, lg, icon
- [ ] TypeScript interfaces
- [ ] forwardRef implementiert

#### 4. `input.tsx`
- [ ] TypeScript interface
- [ ] className Support
- [ ] forwardRef implementiert

### ✅ Figma Components (in `/src/components/figma/`)

#### 5. `ImageWithFallback.tsx`
- [ ] **WICHTIG: NICHT ÄNDERN! Geschützte Datei**
- [ ] Kopiere 1:1 aus Figma Make
- [ ] Fallback Logik vorhanden
- [ ] TypeScript types

### ✅ Main Components (in `/src/components/`)

#### 6. `Header.tsx`
- [ ] Fixed positioning
- [ ] Dark Mode Toggle
- [ ] Navigation Links
- [ ] Mobile Menu Button
- [ ] Glassmorphism Effect

#### 7. `VideoHero.tsx`
- [ ] 2-Spalten Layout
- [ ] Video Preview Cards
- [ ] Play Buttons
- [ ] Live Stats
- [ ] Badges
- [ ] Motion Animations
- [ ] ImageWithFallback verwendet

#### 8. `ImpactStats.tsx`
- [ ] 4 Stats Grid
- [ ] AnimatedNumber Component
- [ ] Icons aus lucide-react
- [ ] Gradienten pro Card
- [ ] Bottom Callout
- [ ] Motion Animations

#### 9. `StudentStories.tsx`
- [ ] 3 Student Cards
- [ ] Instagram-Style Layout
- [ ] Quote Bubbles
- [ ] Likes & Handles
- [ ] Social Media CTA
- [ ] Motion Animations
- [ ] ImageWithFallback verwendet

#### 10. `LifestyleGallery.tsx`
- [ ] Masonry/Grid Layout
- [ ] 6 Gallery Items
- [ ] Hover Overlays
- [ ] Likes & Comments
- [ ] Upload CTA
- [ ] Motion Animations
- [ ] ImageWithFallback verwendet

#### 11. `Features.tsx`
- [ ] 6 Feature Cards
- [ ] Icons mit Gradienten
- [ ] Hover Effects
- [ ] Motion Animations

#### 12. `StudyProgram.tsx`
- [ ] Timeline Component
- [ ] Semester Details
- [ ] Image Grid
- [ ] Motion Animations
- [ ] ImageWithFallback verwendet

#### 13. `Career.tsx`
- [ ] Career Cards
- [ ] Gehalt-Informationen
- [ ] Partner Logos
- [ ] Hover Effects
- [ ] Motion Animations

#### 14. `SocialProof.tsx`
- [ ] Review Cards
- [ ] Masonry Layout
- [ ] Platform Badges
- [ ] Star Ratings
- [ ] Social Proof Stats
- [ ] Motion Animations

#### 15. `Contact.tsx`
- [ ] Contact Form
- [ ] Input Validation
- [ ] Floating Cards
- [ ] Social Links
- [ ] Button imports

#### 16. `Footer.tsx`
- [ ] 4-Spalten Layout
- [ ] Social Media Icons
- [ ] Navigation Links
- [ ] Copyright

### ✅ Config Files

#### 17. `vite.config.ts`
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

#### 18. `package.json`
```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "motion": "^10.18.0",
    "lucide-react": "latest"
  },
  "devDependencies": {
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.4",
    "typescript": "~5.6.2",
    "vite": "^6.0.1",
    "tailwindcss": "^4.0.0",
    "@tailwindcss/vite": "^4.0.0"
  }
}
```

#### 19. `tsconfig.json`
- [ ] Standard React + TS Config
- [ ] Paths konfiguriert (wenn nötig)

### ✅ Documentation

#### 20. `design-tokens.json`
- [ ] Alle Farben
- [ ] Typography
- [ ] Spacing
- [ ] Komponenten-Specs

#### 21. `DESIGN_SYSTEM.md`
- [ ] Vollständige Dokumentation
- [ ] Code-Beispiele
- [ ] Cursor-Prompts

---

## 🎯 Import-Pfade Check

Stelle sicher, dass alle Imports korrekt sind:

```tsx
// ✅ Richtig
import { Button } from "./components/ui/button"
import { Input } from "./components/ui/input"
import { ImageWithFallback } from "./components/figma/ImageWithFallback"
import { Header } from "./components/Header"
import { motion } from "motion/react"

// ❌ Falsch
import { Button } from "@/components/ui/button" // Pfad-Alias nicht konfiguriert
import { motion } from "framer-motion" // Alte Library
```

---

## 🔍 Schnellcheck-Commands für Cursor

### Alle Imports prüfen:
```
Prüfe alle Komponenten auf korrekte Import-Pfade.
Liste alle Fehler auf.
```

### Fehlende Dependencies:
```
Analysiere package.json und alle Komponenten.
Welche Dependencies fehlen?
```

### TypeScript Errors:
```
Finde alle TypeScript-Fehler im Projekt und fixe sie.
```

### Tailwind Check:
```
Stelle sicher dass globals.css korrekt in main.tsx importiert ist
und alle Tailwind-Variablen verfügbar sind.
```

---

## 📊 Komplettheit-Check

### Phase 1: Setup ✅
- [ ] Projekt erstellt
- [ ] Dependencies installiert
- [ ] Tailwind konfiguriert
- [ ] Vite läuft

### Phase 2: Core Files ✅
- [ ] globals.css
- [ ] App.tsx
- [ ] main.tsx
- [ ] vite.config.ts

### Phase 3: UI Components ✅
- [ ] Button
- [ ] Input
- [ ] ImageWithFallback

### Phase 4: Layout Components ✅
- [ ] Header
- [ ] Footer

### Phase 5: Content Components ✅
- [ ] VideoHero
- [ ] ImpactStats
- [ ] StudentStories
- [ ] LifestyleGallery
- [ ] Features
- [ ] StudyProgram
- [ ] Career
- [ ] SocialProof
- [ ] Contact

### Phase 6: Polish ✅
- [ ] Alle Animationen funktionieren
- [ ] Dark Mode funktioniert
- [ ] Responsive auf Mobile
- [ ] Alle Bilder laden
- [ ] Keine Console Errors

---

## 🚨 Häufige Fehler

### 1. "motion is not defined"
**Fix:**
```bash
npm install motion
```
Dann in Komponenten:
```tsx
import { motion } from "motion/react"
```

### 2. "ImageWithFallback not found"
**Fix:**
Stelle sicher dass die Datei existiert:
```
src/components/figma/ImageWithFallback.tsx
```

### 3. "Tailwind classes not working"
**Fix in Cursor:**
```
@vite.config.ts Prüfe ob @tailwindcss/vite Plugin korrekt ist
@main.tsx Prüfe ob globals.css importiert ist
```

### 4. "Button is not a component"
**Fix:**
```
@button.tsx Stelle sicher dass default export vorhanden ist
Oder nutze named export: export function Button
```

---

## ✨ Final Check

Führe das aus:

```bash
npm run dev
```

Öffne Browser → http://localhost:5173

**Prüfe:**
- [ ] Seite lädt ohne Errors
- [ ] Header ist sichtbar & fixed
- [ ] VideoHero zeigt Bilder
- [ ] Animationen beim Scrollen
- [ ] Dark Mode Toggle funktioniert
- [ ] Alle Sections sind da
- [ ] Footer ist sichtbar
- [ ] Mobile sieht gut aus (DevTools)

---

**Wenn alles ✅ ist → Du hast die Website erfolgreich repliziert! 🎉**

Bei Problemen → Cursor Chat mit @FILE_CHECKLIST.md
