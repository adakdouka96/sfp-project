# Solter Services – Website

Professionelle Dienstleister-Website für **Solter Services** in Braunschweig.

## Voraussetzungen

- Node.js (Version 18 oder höher)
- npm oder yarn

## Installation & Start

```bash
# 1. Abhängigkeiten installieren
npm install
# oder
yarn install

# 2. Entwicklungsserver starten
npm run dev
# oder
yarn dev
```

Die Website ist dann unter **http://localhost:3000** erreichbar.

## Produktion (Build)

```bash
npm run build
npm run start
```

## Umgebungsvariablen (.env)

```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=solter_db
NEXT_PUBLIC_BASE_URL=http://localhost:3000
CORS_ORIGINS=*
```

Für Produktionsbetrieb `NEXT_PUBLIC_BASE_URL` auf Ihre echte Domain setzen.

## Projektstruktur

- `app/page.js` – Hauptseite (alle Inhalte)
- `app/layout.js` – HTML-Wrapper + Metadaten (SEO)
- `app/globals.css` – Globale Styles
- `components/sfp/Logo.jsx` – Solter Logo
- `components/ui/` – UI-Komponenten (shadcn/ui)
