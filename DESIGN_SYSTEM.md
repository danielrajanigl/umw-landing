# EnviroTech Design System

## 🎯 Zielgruppe & Konzept
**Zielgruppe:** Generation Z (18-25 Jahre)  
**Thema:** Umweltschutztechnik, Nachhaltigkeit, Innovation  
**Design-Stil:** Modern, Fresh, Bold, mit Glasmorphism & Micro-Interactions

---

## 🎨 Farbpalette

### Brand Colors
```css
/* Primary - Emerald Green (Nachhaltigkeit, Natur) */
--primary: #10b981;
--primary-dark: #34d399;

/* Secondary - Cyan (Technologie, Innovation) */
--secondary: #06b6d4;
--secondary-dark: #22d3ee;

/* Accent - Bright Cyan (Energie, Dynamik) */
--accent: #22d3ee;
--accent-dark: #06b6d4;
```

### Background Colors
```css
/* Light Mode */
--background: #fafbfc;
--card: #ffffff;
--muted: #f1f5f9;

/* Dark Mode */
--background-dark: #0a0f1c;
--card-dark: #1e293b;
--muted-dark: #1e293b;
```

### Gradienten (Hero-Element)
```css
/* Primärer Button-Gradient */
background: linear-gradient(to right, #10b981, #06b6d4);

/* Text-Gradient für Headlines */
background: linear-gradient(to right, #10b981, #06b6d4, #22d3ee);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
```

---

## 📝 Typografie

### Font Stack
```css
font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

### Größen & Gewichte
```css
/* Headlines - Bold & Large */
h1: 3.5rem (56px) - 7rem (112px) mobile → desktop
    font-weight: 700
    line-height: 1.2
    letter-spacing: -0.02em

h2: 2.5rem (40px) - 4rem (64px)
    font-weight: 700
    line-height: 1.3
    letter-spacing: -0.01em

h3: 1.875rem (30px)
    font-weight: 600
    line-height: 1.4

/* Body Text */
p: 1.125rem (18px)
   font-weight: 400
   line-height: 1.7
```

**GenZ-Tip:** Große, mutige Headlines mit negativem Letter-Spacing für modernen Look!

---

## 🔲 Border Radius

```css
/* Sehr weich und modern */
--radius-sm: 0.75rem (12px)
--radius-md: 1rem (16px)
--radius-lg: 1rem (16px)
--radius-xl: 1.25rem (20px)
--radius-2xl: 1.5rem (24px)
--radius-3xl: 1.875rem (30px)

/* Komponenten */
Buttons: 1rem - 1.5rem
Cards: 1.875rem - 2rem
Inputs: 0.75rem - 1rem
Icons: 1rem - 1.5rem
```

---

## ✨ Effekte & Animationen

### Glasmorphism
```css
backdrop-filter: blur(16px);
background: rgba(255, 255, 255, 0.8);
border: 1px solid rgba(255, 255, 255, 0.1);
```

**Verwendung:** Header, floating cards, overlays

### Hover-Animationen
```css
/* Scale Effect */
transition: transform 300ms ease;
&:hover { transform: scale(1.05); }

/* Translate Y (Cards) */
transition: transform 300ms ease;
&:hover { transform: translateY(-0.5rem); }

/* Translate X (Icons) */
transition: transform 300ms ease;
&:hover { transform: translateX(0.25rem); }

/* Opacity (Buttons) */
transition: opacity 300ms ease;
&:hover { opacity: 0.9; }
```

### Animierte Blobs (Hero-Section)
```css
/* Background Blobs */
width: 24rem (384px);
height: 24rem (384px);
background: rgba(16, 185, 129, 0.2);
border-radius: 9999px;
filter: blur(3rem);
animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
```

---

## 🧩 Komponenten-Patterns

### Buttons
```tsx
/* Primary Button */
<Button className="rounded-2xl bg-gradient-to-r from-primary to-secondary 
                   hover:opacity-90 transition-all hover:scale-105">
  
/* Sizes */
default: h-10 (2.5rem), px-4
lg: h-12 (3rem), px-6
```

### Cards
```tsx
<div className="rounded-3xl bg-card border border-border p-8
                hover:border-primary/50 hover:shadow-2xl 
                hover:-translate-y-2 transition-all duration-300">
```

### Icon Boxes
```tsx
/* Feature Icons */
<div className="size-14 rounded-2xl bg-gradient-to-br from-primary to-secondary
                flex items-center justify-center shadow-lg">
  <Icon className="size-7 text-white" />
</div>
```

### Input Fields
```tsx
<Input className="rounded-xl border-2 focus:border-primary transition-colors" />
```

### Floating Cards (mit Glassmorphism)
```tsx
<div className="bg-card/90 backdrop-blur-xl border border-border 
                rounded-2xl p-6 shadow-xl">
```

---

## 📐 Spacing System

```css
/* Section Padding */
py-24 (6rem / 96px) - Standard für Sections

/* Container */
container mx-auto px-6

/* Gaps */
gap-4 (1rem) - Standard
gap-6 (1.5rem) - Medium
gap-8 (2rem) - Large
gap-12 (3rem) - XLarge
```

---

## 📱 Responsive Breakpoints

```css
sm: 640px
md: 768px   /* Tablet */
lg: 1024px  /* Desktop */
xl: 1280px
2xl: 1536px
```

**Pattern:**
```tsx
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
```

---

## 🎭 Feature-Gradienten

Jede Feature-Kategorie hat ihren eigenen Gradient:

```css
Nachhaltigkeit:    from-green-400 to-emerald-600
Energie:           from-yellow-400 to-orange-600
Global:            from-blue-400 to-cyan-600
Kreislauf:         from-teal-400 to-green-600
Forschung:         from-purple-400 to-pink-600
Community:         from-pink-400 to-rose-600
```

---

## 🌓 Dark Mode

Implementierung über `.dark` Klasse auf `<html>`:

```tsx
// Toggle Implementation
document.documentElement.classList.toggle("dark");
```

Alle Farben passen sich automatisch an via CSS Custom Properties.

---

## 💡 Best Practices

### GenZ-Appeal Faktoren:
1. **Bold Headlines** - Große Schrift, negative Letter-Spacing
2. **Gradienten** - Überall wo es passt (Buttons, Text, Icons)
3. **Glassmorphism** - Für modernen, cleanen Look
4. **Micro-Interactions** - Alles reagiert auf Hover
5. **Emojis** - Strategisch eingesetzt für Persönlichkeit (🌱⚡🎓♻️)
6. **Weiche Rundungen** - Nichts Eckiges, alles 1rem+
7. **Luftiger Whitespace** - Viel Platz zwischen Elementen

### Performance:
- `backdrop-blur` nur auf sichtbaren Elementen
- Animationen mit `transform` statt `position`
- `transition-all` vermeiden, spezifische Properties angeben

### Accessibility:
- Kontrast-Ratio mindestens 4.5:1
- Focus-States mit `ring-*` Klassen
- Semantisches HTML (h1, h2, nav, etc.)

---

## 🚀 Cursor-Anpassungen

### Farben ändern:
```css
/* In /styles/globals.css */
--primary: #NEUE_FARBE;
--secondary: #NEUE_FARBE;
```

### Typography anpassen:
```css
/* H1 größer machen */
h1 { font-size: 4rem; } /* statt 3.5rem */
```

### Radius anpassen:
```css
--radius: 1.5rem; /* statt 1rem für weichere Kanten */
```

### Spacing ändern:
```tsx
/* Mehr Abstand zwischen Sections */
className="py-32" // statt py-24
```

---

## 📦 Komponenten-Übersicht

```
/components
├── Header.tsx         - Fixed Header mit Glassmorphism
├── Hero.tsx          - Hero mit animierten Blobs
├── Features.tsx      - 6 Feature Cards mit Motion
├── StudyProgram.tsx  - Timeline + Image Grid
├── Career.tsx        - Karriere-Cards + Partner-Logos
├── Contact.tsx       - Formular + Floating Cards
└── Footer.tsx        - 4-Spalten Footer
```

---

## 🎯 Quick-Start für Cursor

```bash
# Farbe ändern
"Ändere --primary zu #059669 (dunkleres Grün)"

# Typography
"Mach alle h1 Headlines 20% größer"

# Spacing
"Füge mehr Whitespace zwischen den Sections ein"

# Komponenten
"Füge eine neue Section 'Team' zwischen Career und Contact ein"

# Dark Mode
"Optimiere die Dark Mode Farben für besseren Kontrast"
```

---

**Version:** 1.0  
**Letzte Aktualisierung:** Dezember 2024  
**Figma Make:** EnviroTech Umweltschutztechnik
