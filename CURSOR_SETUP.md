# 🚀 EnviroTech Website - Cursor Setup Guide

## Schritt-für-Schritt Anleitung für Cursor AI

### 1️⃣ Projekt Setup

```bash
# Neues React + Vite Projekt erstellen
npm create vite@latest envirotech-website -- --template react-ts
cd envirotech-website

# Dependencies installieren
npm install

# Tailwind CSS installieren
npm install -D tailwindcss@next @tailwindcss/vite@next
npm install motion lucide-react
```

### 2️⃣ Tailwind CSS v4 Setup

**Erstelle `/src/styles/globals.css`:**
```css
@import "tailwindcss";

/* Kopiere ALLE Inhalte aus der existierenden globals.css */
```

**Erstelle `vite.config.ts`:**
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

**In `src/main.tsx` importieren:**
```typescript
import './styles/globals.css'
```

### 3️⃣ Projekt-Struktur kopieren

Erstelle folgende Ordnerstruktur:

```
envirotech-website/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button.tsx
│   │   │   └── input.tsx
│   │   ├── figma/
│   │   │   └── ImageWithFallback.tsx (NICHT ÄNDERN - geschützt!)
│   │   ├── Header.tsx
│   │   ├── VideoHero.tsx
│   │   ├── ImpactStats.tsx
│   │   ├── StudentStories.tsx
│   │   ├── LifestyleGallery.tsx
│   │   ├── Features.tsx
│   │   ├── StudyProgram.tsx
│   │   ├── Career.tsx
│   │   ├── SocialProof.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   └── main.tsx
├── design-tokens.json
├── DESIGN_SYSTEM.md
└── package.json
```

### 4️⃣ Dateien mit Cursor kopieren

#### Option A: Manuell kopieren (empfohlen für Verständnis)

1. Öffne Cursor
2. Erstelle die Ordnerstruktur wie oben
3. Kopiere **jede Datei einzeln** aus Figma Make
4. Achte auf korrekte Imports!

#### Option B: Mit Cursor AI automatisieren

**Öffne Cursor und nutze diesen Prompt:**

```
Ich möchte die EnviroTech Website aus Figma Make replizieren.

Bitte erstelle:
1. Die komplette Ordnerstruktur (siehe CURSOR_SETUP.md)
2. Kopiere alle Komponenten-Dateien
3. Setup Tailwind CSS v4
4. Importiere alle Dependencies

Achte besonders auf:
- ImageWithFallback Component (geschützt, nicht ändern)
- motion/react statt framer-motion
- lucide-react für Icons
- Korrekte Import-Pfade

Verwende die Design Tokens aus design-tokens.json
```

### 5️⃣ Wichtige Komponenten

#### ImageWithFallback (GESCHÜTZT - NICHT ÄNDERN!)
Diese Komponente ist bereits perfekt implementiert:
```tsx
// src/components/figma/ImageWithFallback.tsx
// Diese Datei NIEMALS ändern oder neu erstellen!
```

#### UI Components erstellen

**button.tsx:**
```bash
# In Cursor prompt:
"Erstelle eine Button-Komponente mit Variants (default, outline, ghost) 
basierend auf den Design Tokens. Nutze Tailwind CSS."
```

**input.tsx:**
```bash
# In Cursor prompt:
"Erstelle eine Input-Komponente mit Focus-States und Border-Radius 
aus den Design Tokens."
```

### 6️⃣ Dependencies prüfen

Stelle sicher, dass alle Packages installiert sind:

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

### 7️⃣ Bilder einbinden

Die Website nutzt Unsplash-Bilder. Diese URLs sind bereits in den Komponenten:

```tsx
// Beispiel aus StudentStories.tsx
image: "https://images.unsplash.com/photo-1722289164975-213ad7a6efee?..."
```

**Eigene Bilder nutzen:**
```bash
# In Cursor prompt:
"Ersetze alle Unsplash-URLs in [Komponente] mit lokalen Bildern 
aus /public/images/[name].jpg"
```

### 8️⃣ Cursor-spezifische Features nutzen

#### Design Tokens automatisch anwenden:

```
@design-tokens.json Ändere die Primary-Farbe zu #059669 
und update alle Komponenten entsprechend
```

#### Komponente erweitern:

```
@StudentStories.tsx Füge 3 weitere Student Stories hinzu 
basierend auf dem existierenden Pattern
```

#### Responsive optimieren:

```
@LifestyleGallery.tsx Optimiere das Grid-Layout für Mobile 
(1 Spalte), Tablet (2 Spalten), Desktop (3 Spalten)
```

#### Dark Mode testen:

```
Teste alle Komponenten im Dark Mode und optimiere 
die Kontraste gemäß DESIGN_SYSTEM.md
```

### 9️⃣ Häufige Cursor-Prompts

#### Neue Section hinzufügen:
```
Erstelle eine neue Section "Team" zwischen Career und SocialProof.
- Zeige 6 Team-Member Cards im Grid
- Nutze die Design Tokens für Farben
- Style wie die anderen Sections mit Gradienten
- Füge Motion-Animationen hinzu
```

#### Komponente anpassen:
```
@VideoHero.tsx Ändere:
1. Headline zu "Rette die Welt 🌍"
2. Mach die Stats größer (text-4xl statt text-3xl)
3. Füge einen dritten Stat "92% Jobgarantie" hinzu
```

#### Farben ändern:
```
Ändere das komplette Farbschema:
- Primary: #059669 (dunkleres Grün)
- Secondary: #0891b2 (dunkleres Cyan)
- Update globals.css UND alle Komponenten
```

#### Content ersetzen:
```
@StudentStories.tsx Ersetze alle Placeholder-Texte 
mit echten Testimonials. Behalte die Struktur bei.
```

### 🔟 Testing & Launch

```bash
# Development Server starten
npm run dev

# Build für Production
npm run build

# Preview Production Build
npm run preview
```

### ✅ Checkliste für Cursor

- [ ] Projekt-Setup komplett
- [ ] Alle Dependencies installiert
- [ ] globals.css mit Design Tokens eingebunden
- [ ] Alle Komponenten erstellt
- [ ] ImageWithFallback funktioniert
- [ ] Buttons & Inputs funktionieren
- [ ] Motion-Animationen laufen
- [ ] Dark Mode funktioniert
- [ ] Responsive auf Mobile getestet
- [ ] Alle Bilder laden
- [ ] Build läuft ohne Errors

---

## 🎯 Pro-Tipps für Cursor

### 1. File References nutzen
```
@App.tsx @Header.tsx @VideoHero.tsx 
Optimiere die Performance dieser drei Komponenten
```

### 2. Design System als Kontext
```
@DESIGN_SYSTEM.md @design-tokens.json 
Erstelle eine neue Feature-Card mit diesen Guidelines
```

### 3. Pattern wiederholen
```
@StudentStories.tsx Erstelle eine ähnliche Komponente 
"AlumniSuccess" mit dem gleichen Layout-Pattern
```

### 4. Batch-Updates
```
In allen Komponenten: Ändere border-radius von 1rem zu 1.5rem
```

### 5. Code Review
```
Review @VideoHero.tsx für Performance-Optimierungen 
und Best Practices
```

---

## 🚨 Wichtige Hinweise

### NICHT ÄNDERN:
- `/components/figma/ImageWithFallback.tsx` (geschützte Datei)

### IMMER PRÜFEN:
- Import-Pfade (relative Pfade!)
- Image URLs (Unsplash vs. lokale Bilder)
- Tailwind-Klassen (v4 Syntax)
- Motion imports: `motion/react` nicht `framer-motion`

### BEI PROBLEMEN:
1. Prüfe Console Errors
2. Checke Import-Pfade
3. Stelle sicher dass Tailwind lädt
4. Prüfe ob motion/react installiert ist

---

## 📚 Weitere Cursor-Befehle

### Komponente debuggen:
```
@VideoHero.tsx Der Play-Button funktioniert nicht. 
Finde und fixe den Bug.
```

### Performance optimieren:
```
Analysiere alle Komponenten und optimiere:
- Unnötige Re-Renders vermeiden
- Images lazy loaden
- Animationen optimieren
```

### Accessibility verbessern:
```
Prüfe alle Komponenten auf Accessibility:
- Keyboard Navigation
- Screen Reader Support
- ARIA Labels
- Focus States
```

---

**Viel Erfolg! 🚀**

Bei Fragen nutze Cursor mit: `@DESIGN_SYSTEM.md Wie mache ich [X]?`
