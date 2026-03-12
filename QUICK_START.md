# ⚡ Quick Start - EnviroTech in 5 Minuten

## Für absolute Cursor-Anfänger

### 1. Cursor installieren
- Download: https://cursor.sh
- Installieren & Account erstellen

### 2. Neues Projekt erstellen

**Terminal öffnen (in Cursor: `Cmd/Ctrl + J`)**

```bash
# React + TypeScript Projekt
npm create vite@latest envirotech -- --template react-ts
cd envirotech
npm install
```

### 3. Tailwind CSS v4 installieren

```bash
npm install -D tailwindcss@next @tailwindcss/vite@next
npm install motion lucide-react
```

### 4. Cursor AI nutzen (Der Magic Part! ✨)

**Drücke `Cmd/Ctrl + L` für Cursor Chat**

Kopiere diesen Prompt:

```
Ich möchte die EnviroTech Website bauen. Bitte hilf mir:

1. Setup Tailwind CSS v4 mit vite.config.ts
2. Erstelle die Ordnerstruktur:
   - src/components/ui/
   - src/components/figma/
   - src/styles/

3. Erstelle src/styles/globals.css mit diesem Design System:

Farben:
- Primary: #10b981 (Emerald Green)
- Secondary: #06b6d4 (Cyan)
- Accent: #22d3ee (Bright Cyan)
- Dark Mode Support

Komponenten brauchen:
- Border Radius: 1rem - 2rem (sehr rund)
- Glasmorphism: backdrop-blur-xl
- Gradienten: from-primary to-secondary
- Animationen: hover scale & translate

4. Importiere globals.css in main.tsx
```

### 5. ImageWithFallback Component erstellen

**Cursor Prompt:**

```
Erstelle src/components/figma/ImageWithFallback.tsx

Eine Image-Komponente die:
- Props wie <img> Tag akzeptiert
- Fallback zu Placeholder bei Fehler
- className Support hat
- TypeScript types hat
```

### 6. UI Components erstellen

**Cursor Prompt:**

```
Erstelle src/components/ui/button.tsx

Button Component mit:
- Variants: default (gradient primary to secondary), outline, ghost
- Sizes: default, lg, icon
- Border-radius: 1rem - 1.5rem
- Hover: scale-105, opacity-90
- TypeScript + React
```

**Dann für Input:**

```
Erstelle src/components/ui/input.tsx

Input Component mit:
- Rounded-xl borders
- Focus state mit primary color
- TypeScript types
```

### 7. Header Component

**Cursor Prompt:**

```
Erstelle src/components/Header.tsx

Fixed Header mit:
- Logo: 🌱 EnviroTech
- Navigation: Studium, Stories, Lifestyle, Karriere
- Dark Mode Toggle Button
- CTA Button: "Join us! 🚀"
- Glassmorphism: backdrop-blur-xl, bg-background/80
- Mobile: Hamburger Menu
```

### 8. VideoHero Component

**Cursor Prompt:**

```
Erstelle src/components/VideoHero.tsx mit motion/react

Hero Section mit:
- Grid: 2 Spalten (Content | Video Preview)
- Headline: "Save the Planet 🌍"
- Gradient Text: from-primary to-secondary
- Badges: "No. 1 Green Tech Uni", "98% würden weiterempfehlen"
- Stats: 523 Studierende, +45% Growth
- Video Card mit Play Button
- Floating Badge: "100% Real - No Cap"
- Motion Animationen beim Scroll

Nutze ImageWithFallback für Bilder
Unsplash URL: https://images.unsplash.com/photo-1758270704534-fd9715bffc0e?w=1080
```

### 9. Weitere Komponenten (eine nach der anderen!)

#### ImpactStats:

```
Erstelle src/components/ImpactStats.tsx

Stats Section mit:
- 4 Cards im Grid
- Animierte Zahlen (count up effect)
- Icons: TrendingUp, Award, Zap, Target
- Stats: 98% Job-Vermittlung, 78.000€ Gehalt, 250+ Partner, 94% Weiterempfehlung
- Gradienten pro Card
- Motion Animations
```

#### StudentStories:

```
Erstelle src/components/StudentStories.tsx

Instagram-Style Stories mit:
- 3 Student Cards im Grid
- Jede Card: Bild, Name, Quote, Instagram Handle, Likes
- Hover: scale up
- Gradient overlays
- CTA: Social Media Follow Buttons
- Motion Scroll Animations

Students:
1. Lisa, 22 - "Von 'Umwelt ist wichtig' zu 'Ich baue die Zukunft'"
2. Max, 24 - "Nach Bachelor direkt Job-Angebote"
3. Zara, 21 - "Passion + gutes Gehalt = Win-win"
```

#### LifestyleGallery:

```
Erstelle src/components/LifestyleGallery.tsx

Instagram Grid Gallery:
- 3 Spalten Masonry Grid
- 6 Bilder: Campus Festival, Projekt Night, Lab Life, etc.
- Hover: Gradient Overlay + Likes/Comments
- Each Card: Title, Subtitle, Emoji
- Bottom CTA: "Upload Content 📸"
```

### 10. App.tsx zusammenbauen

**Cursor Prompt:**

```
Update src/App.tsx

Importiere und render alle Komponenten in Reihenfolge:
1. Header
2. VideoHero
3. ImpactStats
4. StudentStories
5. LifestyleGallery

Jede Section hat py-24 bis py-32 spacing
```

### 11. Starten!

```bash
npm run dev
```

Öffne http://localhost:5173

---

## 🎨 Weitere Komponenten hinzufügen

Nutze den gleichen Pattern für:

### Features Section:
```
@design-tokens.json Erstelle Features.tsx

6 Feature Cards:
- Nachhaltigkeit 🌱
- Energie ⚡
- Global 🌍
- Kreislauf ♻️
- Forschung 💡
- Community 🤝

Jede mit eigenem Gradient aus design-tokens.json
```

### SocialProof:
```
Erstelle SocialProof.tsx

Reviews von:
- Instagram, TikTok, Reddit, LinkedIn
- Masonry Grid Layout
- Jeder Review: Avatar (Emoji), Username, Platform, Quote, Rating
- Sprache: GenZ-Style ("literally", "no cap", "unreal")
```

### Career Section:
```
Erstelle Career.tsx

Karriere Cards:
- Job-Rollen: Solar Engineer, Wind Analyst, etc.
- Gehalt-Range
- Hover: Scale & Shadow
- Partner Logos Grid
```

---

## 🔧 Troubleshooting

### Problem: Tailwind Styles nicht sichtbar

**Cursor Prompt:**
```
Tailwind funktioniert nicht. Prüfe:
1. Ist globals.css in main.tsx importiert?
2. Ist @tailwindcss/vite in vite.config.ts?
3. Ist tailwindcss@next installiert?

Fixe die Config.
```

### Problem: Motion funktioniert nicht

```bash
# Stelle sicher:
npm install motion

# Import muss sein:
import { motion } from "motion/react"
# NICHT: from "framer-motion"
```

### Problem: Bilder laden nicht

**Cursor Prompt:**
```
Bilder laden nicht. Stelle sicher dass:
1. ImageWithFallback korrekt importiert ist
2. Unsplash URLs vollständig sind
3. img Tag durch ImageWithFallback ersetzt ist
```

---

## 💡 Cursor Pro-Tipps

### 1. Multi-File Edit:
```
@Header.tsx @Footer.tsx 
Ändere die Logo-Farbe von primary zu #059669 in beiden Dateien
```

### 2. Component aus anderem kopieren:
```
@StudentStories.tsx 
Erstelle AlumniStories.tsx mit gleichem Pattern aber andere Daten
```

### 3. Design konsistent halten:
```
@design-tokens.json 
Alle neuen Komponenten sollen diese Tokens nutzen
```

### 4. Schnell iterieren:
```
Mach die Headlines in VideoHero 20% größer
```

```
Füge mehr Emojis in ImpactStats hinzu
```

```
Ändere Button-Text zu "Los geht's! 🔥"
```

---

## ✅ Fertig!

Du hast jetzt eine komplette GenZ-Website mit:
- ✅ Modernes Design
- ✅ Emotionale Inhalte
- ✅ Videos & Bilder
- ✅ Animationen
- ✅ Dark Mode
- ✅ Responsive
- ✅ Social Proof

**Next Steps:**
- Eigene Bilder einfügen
- Content anpassen
- Mehr Sections hinzufügen
- Deploy auf Vercel/Netlify

---

## 🚀 Deploy (Bonus)

```bash
# Bauen
npm run build

# Vercel (empfohlen)
npm install -g vercel
vercel

# Oder Netlify
npm install -g netlify-cli
netlify deploy
```

---

**Viel Erfolg! Bei Fragen → Cursor Chat öffnen und fragen! 💪**
