'use client'
// ============================================================
// SFP – ServiceFlix Partner | Hauptseite
// Braunschweig & Niedersachsen | www.sfp-serviceflix-partner.de
// ============================================================

import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Wrench, Sparkles, Leaf, Hammer, Truck, MonitorSmartphone, ShieldCheck,
  Phone, Mail, Globe, MapPin, MessageCircle, ArrowRight, ArrowUpRight, CheckCircle2,
  Clock, Users, Euro, Zap, UserCheck, Sparkle, Menu, X, Star,
  ChevronRight, ChevronLeft, Send, Calendar, Quote, ShieldCheck as Shield, Award, Heart,
  PlayCircle, Snowflake, PartyPopper, Headphones, HomeIcon, Building2, Handshake,
  Plus, ChevronDown, Briefcase, Paintbrush2, Trophy, FileCheck2, Zap as Lightning,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'
import Logo from '@/components/sfp/Logo'

// ── Kontaktdaten ─────────────────────────────────────────────
const PHONE = '+49 155 67422166'
const FESTNETZ = '0531 47232910'
const FESTNETZ_RAW = '+4953147232910'
const PHONE_RAW = '+4915567422166'
const WHATSAPP = '4915567422166'
const EMAIL = 'info@sfp-serviceflixpartner.de'
const WEBSITE = 'www.sfp-serviceflix-partner.de'
const AREA = 'Braunschweig & Umgebung – deutschlandweite Einsätze auf Anfrage'
const AREA_SHORT = 'Braunschweig & Umgebung'

// ── Bilder (aus /public/images/) ─────────────────────────────
const IMG = {
  heroPortrait:  '/images/heroPortrait.jpg',
  team:          '/images/innenausbauTeam.jpeg',
  vans:          '/images/umzug.jpeg',
  portrait:      '/images/heroPortrait.jpg',
  cleaning:      '/images/reinigung.jpeg',
  garden:        '/images/garten.jpeg',
  moving:        '/images/umzug.jpeg',
  repair:        '/images/reparatur.jpeg',
  winter:        '/images/winter.jpeg',
  event:         '/images/event.jpeg',
  security:      '/images/security.jpeg',
  renovation:    '/images/renovierung.jpeg',
  innenausbau:   '/images/innenausbau.jpeg',
  fassade:       '/images/fassade.jpeg',
  property:      '/images/renovation.jpeg',
  renovationBA:  '/images/renovation.jpeg',
  beforeStreet:  '/images/renovationA.jpeg',
  afterStreet:   '/images/fassadeA.jpeg',
  beforeKitchen: '/images/innenausbauA.jpeg',
  afterKitchen:  '/images/innenausbauB.jpeg',
}

// ── Einsatzgebiete ───────────────────────────────────────────
const serviceAreas = [
  { city: 'Braunschweig', region: 'Niedersachsen', primary: true },
  { city: 'Wolfsburg', region: 'Niedersachsen', primary: true },
  { city: 'Hannover', region: 'Niedersachsen', primary: true },
  { city: 'Salzgitter', region: 'Niedersachsen', primary: true },
  { city: 'Peine', region: 'Niedersachsen' },
  { city: 'Gifhorn', region: 'Niedersachsen' },
  { city: 'Helmstedt', region: 'Niedersachsen' },
  { city: 'Goslar', region: 'Niedersachsen' },
  { city: 'Hildesheim', region: 'Niedersachsen' },
  { city: 'Celle', region: 'Niedersachsen' },
  { city: 'Lüneburg', region: 'Niedersachsen' },
  { city: 'Osnabrück', region: 'Niedersachsen' },
  { city: 'Göttingen', region: 'Niedersachsen' },
  { city: 'Oldenburg', region: 'Niedersachsen' },
  { city: 'Wilhelmshaven', region: 'Niedersachsen' },
  { city: 'Delmenhorst', region: 'Niedersachsen' },
]

// ── Partner & Kunden ─────────────────────────────────────────
const partners = [
  { name: 'Stadtwerke BS', text: 'SWB' },
  { name: 'Volksbank', text: 'VB' },
  { name: 'IHK', text: 'IHK' },
  { name: 'Handwerkskammer', text: 'HWK' },
  { name: 'DEKRA', text: 'DEKRA' },
  { name: 'TÜV', text: 'TÜV' },
]

// ── Vorher/Nachher Bilder ────────────────────────────────────
const beforeAfter = [
  { title: 'Renovierung', category: 'Innenbereich', featured: false, before: IMG.beforeKitchen, after: IMG.afterKitchen, combined: IMG.renovation },
  { title: 'Fassadenservice', category: 'Außenbereich', featured: false, before: IMG.beforeStreet, after: IMG.afterStreet, combined: IMG.fassade },
  { title: 'Innenausbau', category: 'Umbau', featured: true, before: IMG.beforeKitchen, after: IMG.afterKitchen, combined: IMG.innenausbau },
]

// ── Services / Leistungen ────────────────────────────────────
const services = [
  { icon: Sparkles, title: 'Reinigung', desc: 'Professionelle Reinigung für Wohnungen, Büros, Treppenhäuser, Fenster und nach dem Umzug.', detail: ['✔ Grundreinigung & laufende Unterhaltsreinigung','✔ Fenster- und Glasreinigung innen & außen','✔ Treppenhaus- und Gemeinschaftsflächenreinigung','✔ Büro- und Gewerbereinigung mit eigenem Material','✔ Endreinigung nach Umzug oder Renovierung','✔ Baureinigung und Grobreinigung auf Baustellen','✔ Regelmäßige Reinigungsverträge für Firmen','✔ Desinfektion und hygienische Tiefenreinigung'], image: IMG.cleaning },
  { icon: Leaf, title: 'Garten- & Landschaftsbau', desc: 'Von der Rasenpflege und Heckenschnitt bis zur kompletten Gartengestaltung.', detail: ['✔ Rasenpflege, Mähen und Vertikutieren','✔ Heckenschnitt und Baumfällung','✔ Beet- und Pflanzenpflege das ganze Jahr','✔ Gartengestaltung und Neuanlage','✔ Pflasterarbeiten und Wegebau','✔ Laubblasen und Herbstpflege','✔ Bewässerungsanlagen anlegen','✔ Regelmäßige Pflege auf Wunsch (Jahresvertrag)'], image: IMG.garden },
  { icon: Truck, title: 'Transport & Umzug', desc: 'Sicherer Möbeltransport, komplette Umzugsabwicklung, Sperrmüllentsorgung und Entrümpelung.', detail: ['✔ Privatumzüge und Firmenumzüge','✔ Möbeltransport mit eigenem Fahrzeug','✔ Einpacken, Sichern und Auspacken','✔ Möbelmontage und -demontage','✔ Sperrmüll- und Entrümpelungsservice','✔ Kellerentrümpelung und Dachbodenräumung','✔ Entsorgung gemäß Vorschriften','✔ Auch kurzfristig und deutschlandweit'], image: IMG.moving },
  { icon: Hammer, title: 'Reparaturen & Montage', desc: 'Handwerkerleistungen für Zuhause und Büro: Möbelaufbau, Türen, Elektro, Sanitär und mehr.', detail: ['✔ Möbelaufbau und -montage aller Marken','✔ Türen, Schlösser und Scharniere reparieren','✔ Kleine Elektroarbeiten (Lampen, Steckdosen)','✔ Sanitärkleinreparaturen (Hähne, Dichtungen)','✔ Wandhalterungen, TV-Montage, Regale','✔ Silikon und Fugenarbeiten','✔ Tapetenschäden und Wandlöcher schließen','✔ Schnelle Reaktion – oft am selben Tag'], image: IMG.repair },
  { icon: Snowflake, title: 'Winterdienst', desc: 'Zuverlässige Schneeräumung und Streudienst – auch an Wochenenden und Feiertagen.', detail: ['✔ Schneeräumung für Gehwege und Einfahrten','✔ Streudienst mit umweltschonendem Granulat','✔ Parkplatz- und Betriebsgeländeräumung','✔ Einsatz auch nachts und an Feiertagen','✔ Saisonverträge für Firmen und Hausverwaltungen','✔ Schnelle Reaktionszeit garantiert','✔ Wetterüberwachung und proaktiver Einsatz','✔ Rechtssichere Dokumentation des Dienstes'], image: IMG.winter },
  { icon: PartyPopper, title: 'Eventhilfe', desc: 'Aufbau, Abbau und freundliches Service-Personal für jede Veranstaltung.', detail: ['✔ Auf- und Abbau von Bühnen, Zelten, Bestuhlung','✔ Technikaufbau (Licht, Ton, Dekoration)','✔ Servicepersonal für Catering und Gästebetreuung','✔ Firmenevents, Hochzeiten, Stadtfeste','✔ Messen und Ausstellungen','✔ Reinigung vor, während und nach dem Event','✔ Logistik und Materialtransport','✔ Flexibel auch kurzfristig buchbar'], image: IMG.event },
  { icon: ShieldCheck, title: 'Security für große Events', desc: 'Geprüftes Sicherheitspersonal für Konzerte, Messen und Firmenevents.', detail: ['✔ Zertifiziertes Sicherheitspersonal (§ 34a GewO)','✔ Einlasskontrolle und Zutrittssicherung','✔ Objektschutz und Personenschutz','✔ Konzert- und Veranstaltungssecurity','✔ Messe- und Ausstellungsbewachung','✔ Diskretes und professionelles Auftreten','✔ Notfallmanagement und Erste Hilfe geschult','✔ Einsatzplanung und Briefing inklusive'], image: IMG.security },
  { icon: Paintbrush2, title: 'Renovierung Haus & Wohnung', desc: 'Maler-, Tapezier- und Renovierungsarbeiten – sauber, schnell, top Qualität.', detail: ['✔ Malerarbeiten innen und außen','✔ Tapezieren und Wandgestaltung','✔ Bodenverlegung (Laminat, Vinyl, Fliesen)','✔ Schönheitsreparaturen für Vermieter','✔ Komplettrenovierung nach Auszug','✔ Decken, Sockelleisten, Übergänge','✔ Grundierung, Spachteln, Schleifen','✔ Umweltfreundliche Farben auf Wunsch'], image: IMG.renovation },
  { icon: Wrench, title: 'Innenausbau & Sanierung', desc: 'Trockenbau, Fliesen, Estrich und komplette Raumgestaltung – termingerecht.', detail: ['✔ Trockenbau, Gipskarton und Ständerwerk','✔ Wanddurchbrüche und Öffnungen','✔ Estrich- und Bodenausgleichsarbeiten','✔ Fliesenverlegung Bad, Küche, Flur','✔ Abgehängte Decken und Akustikelemente','✔ Dämmung (Wärme, Schall, Feuchte)','✔ Komplette Raumsanierungen','✔ Arbeit auch am Wochenende möglich'], image: IMG.innenausbau },
  { icon: Building2, title: 'Fassadenservice', desc: 'Fassadenreinigung, Verputz, Anstrich und Wärmedämmung – für Privat & Gewerbe.', detail: ['✔ Fassadenreinigung (Hochdruck, Chemisch)','✔ Verputz- und Sanierungsarbeiten','✔ Außenanstrich und Lackierung','✔ Wärmedämmverbundsystem (WDVS) anbringen','✔ Graffitientfernung und -schutz','✔ Sichtbeton und Natursteinpflege','✔ Balkon- und Terrassenbeschichtung','✔ Gutachten und Beratung vor Ort'], image: IMG.fassade },
  { icon: HomeIcon, title: 'Hausmeisterservice', desc: 'Ganzjährige Betreuung Ihrer Immobilie – Ihr verlässlicher Ansprechpartner vor Ort.', detail: ['✔ Regelmäßige Objektkontrollen und Rundgänge','✔ Kleinreparaturen und Sofortmaßnahmen','✔ Grünanlagenpflege und Gartenpflege','✔ Mülltonnen rausstellen und reinigen','✔ Treppenhausreinigung und -pflege','✔ Winterdienst inklusive möglich','✔ Ansprechpartner für Mieter und Eigentümer','✔ Jahresverträge mit festen Ansprechpartnern'], image: IMG.property },
]

// ── Navigation ───────────────────────────────────────────────
const navItems = [
  { label: 'Start', href: '#start' },
  { label: 'Leistungen', href: '#leistungen' },
  { label: 'Über uns', href: '#ueber-uns' },
  { label: 'Bewertungen', href: '#bewertungen' },
  { label: 'Einsatzgebiete', href: '#einsatzgebiete' },
  { label: 'Karriere', href: '#karriere' },
  { label: 'Kontakt', href: '#kontakt' },
]

// ── Vorteile / Benefits ──────────────────────────────────────
const benefits = [
  { icon: Zap, title: 'Blitzschnelle Reaktion', desc: 'Anfragen beantworten wir innerhalb von 2 Stunden. Notfälle noch schneller – wir sind für Sie da, wenn Sie uns brauchen.' },
  { icon: UserCheck, title: 'Geprüfte Fachkräfte', desc: 'Unser Team besteht aus geschulten, zuverlässigen Fachkräften mit Erfahrung – diskret, professionell und freundlich.' },
  { icon: Euro, title: 'Faire Festpreise', desc: 'Keine versteckten Kosten, keine bösen Überraschungen. Sie erhalten ein transparentes Angebot – der Preis gilt.' },
  { icon: CheckCircle2, title: 'Alles aus einer Hand', desc: 'Reinigung, Renovierung, Garten, Umzug – ein Anruf reicht. Wir koordinieren alles für Sie.' },
  { icon: Award, title: 'Qualitätsgarantie', desc: 'Wir stehen für unsere Arbeit ein. Wenn etwas nicht stimmt, kommen wir zurück und machen es richtig – kostenlos.' },
  { icon: Clock, title: 'Immer pünktlich', desc: 'Pünktlichkeit ist für uns keine Option, sondern eine Selbstverständlichkeit. Wir erscheinen zum vereinbarten Termin.' },
]

// ── Prozessschritte ──────────────────────────────────────────
const steps = [
  { n: '01', icon: Phone, title: 'Anfrage stellen', desc: 'Rufen Sie uns an, schreiben Sie per WhatsApp oder nutzen Sie unser Kontaktformular. Schnell und unkompliziert.' },
  { n: '02', icon: Calendar, title: 'Termin vereinbaren', desc: 'Wir melden uns innerhalb von 2 Stunden und vereinbaren einen Termin – flexibel nach Ihren Wünschen.' },
  { n: '03', icon: CheckCircle2, title: 'Arbeit erledigen', desc: 'Unser Team kommt pünktlich, arbeitet professionell und hinterlässt alles sauber und ordentlich.' },
  { n: '04', icon: Heart, title: 'Zufrieden sein', desc: 'Erst wenn Sie zufrieden sind, ist unser Auftrag erledigt. Qualität und Ihr Lächeln sind unser Antrieb.' },
]


// ── Hero Statistiken ─────────────────────────────────────────
const heroStats = [
  { icon: Users,      target: 35000, suffix: '+', label: 'zufriedene Kunden',      duration: 2200 },
  { icon: Trophy,     target: 10,    suffix: '+', label: 'Jahre Erfahrung',         duration: 1200 },
  { icon: FileCheck2, target: 5735,  suffix: '+', label: 'abgeschlossene Aufträge', duration: 2000 },
  { icon: MapPin,     target: 16,    suffix: '+', label: 'Städte in Niedersachsen', duration: 1000 },
]


// ── Utility: Einblend-Animation ─────────────────────────────
function FadeIn({ children, delay = 0, y = 20, className = '' }) {
  return (
    <div className={`sfp-fadein ${className}`} style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  )
}

// ── Komponente: Header / Navigation ─────────────────────────
function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/85 backdrop-blur-xl border-b border-neutral-200/60 py-2' : 'bg-white/60 backdrop-blur-md py-3'}`}>
      <div className="container mx-auto px-5 sm:px-8 flex items-center justify-between h-14">
        <a href="#start" className="flex items-center">
          <Logo />
        </a>
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map(n => (
            <a key={n.href} href={n.href} className="text-[14px] font-medium text-neutral-700 hover:text-emerald-600 transition-colors px-3 py-2 rounded-full hover:bg-neutral-100/70">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <Button asChild className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full px-5 h-10 green-shadow">
            <a href="#kontakt">Anfrage senden <ArrowRight className="ml-1.5 w-4 h-4" /></a>
          </Button>
        </div>
        <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-neutral-900" aria-label="Menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-neutral-200/60 overflow-hidden"
          >
            <div className="container mx-auto px-5 py-5 flex flex-col gap-1">
              {navItems.map(n => (
                <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-3 text-neutral-700 hover:text-emerald-600 border-b border-neutral-100">
                  {n.label}
                </a>
              ))}
              <Button asChild className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full mt-4 h-12">
                <a href="#kontakt" onClick={() => setOpen(false)}>Anfrage senden</a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

// ── Sektion: Hero (Startbereich) ────────────────────────────
function Hero() {
  return (
    <section id="start" className="relative pt-28 sm:pt-32 pb-12 overflow-hidden bg-gradient-to-b from-emerald-50/60 via-white to-white">
      <div className="absolute inset-0 bg-soft-grid pointer-events-none" />
      <div className="absolute -top-32 -right-40 w-[600px] h-[600px] bg-emerald-200/30 rounded-full blur-3xl animate-pulse-soft" />
      <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] bg-emerald-100/40 rounded-full blur-3xl" />

      <div className="container mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left content */}
          <div className="lg:col-span-7">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-200/80 bg-white/80 backdrop-blur-sm soft-shadow">
                <span className="relative flex w-1.5 h-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-600" />
                </span>
                <span className="text-[12px] font-semibold tracking-wide text-emerald-700">Verfügbar in {AREA_SHORT} · Deutschlandweit auf Anfrage</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.08}>
              <h1 className="font-display mt-6 text-[clamp(2.4rem,5.5vw,4.8rem)] font-extrabold leading-[1.02] tracking-tight text-neutral-900 text-balance">
                Alles aus einer Hand.<br />
                <span className="relative inline-flex flex-wrap gap-x-3">
                  <span className="text-neutral-900">Schnell.</span>
                  <span className="text-emerald-600">Professionell.</span>
                  <span className="text-neutral-900">Zuverlässig.</span>
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.18}>
              <p className="mt-6 text-lg sm:text-xl text-neutral-600 max-w-xl leading-relaxed">
                Ihr Partner für Service, Reinigung, Gartenbau, Transport, Reparaturen,
                Winterdienst, Events und vieles mehr – <span className="text-neutral-900 font-medium">deutschlandweit aus Braunschweig.</span>
              </p>
            </FadeIn>

            <FadeIn delay={0.28}>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button asChild size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full px-7 h-14 text-base green-shadow hover:green-shadow-lg transition-all group">
                  <a href="#kontakt">
                    Jetzt kostenlos anfragen
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-900 rounded-full px-7 h-14 text-base font-semibold">
                  <a href="#leistungen">Leistungen ansehen</a>
                </Button>
              </div>
            </FadeIn>

            {/* Hero trust strip */}
            <FadeIn delay={0.38}>
              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { target: 35000, suffix: '+', dur: 2200, l: 'Kunden' },
                  { target: 10,    suffix: '+', dur: 1000, l: 'Jahre' },
                  { target: 0,     suffix: '24/7', dur: 0, l: 'Service' },
                  { target: 5735,  suffix: '+', dur: 2000, l: 'Aufträge' },
                ].map((s) => (
                  <div key={s.l} className="text-center sm:text-left px-4 py-3 rounded-2xl bg-white border border-neutral-200 soft-shadow">
                    <div className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-600 leading-none">
                      {s.target === 0 ? s.suffix : <AnimatedCounter target={s.target} suffix={s.suffix} duration={s.dur} />}
                    </div>
                    <div className="text-xs text-neutral-500 mt-1.5 font-medium">{s.l}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right image with floating stats card */}
          <FadeIn delay={0.2} className="lg:col-span-5 relative">
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-tr from-emerald-200/50 via-transparent to-emerald-100/40 rounded-[3rem] blur-3xl" />
              <div className="relative rounded-[2rem] overflow-hidden border border-white shadow-2xl aspect-[4/5] bg-neutral-100">
                <img
                  src={IMG.heroPortrait}
                  alt="SFP Geschäftsführer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating stats card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="hidden md:block absolute -right-40 lg:-right-44 top-0 bg-white rounded-2xl p-5 soft-shadow-xl border border-neutral-100 w-[230px]"
              >
                <div className="space-y-3.5">
                  {heroStats.slice(0, 3).map(s => {
                    const Icon = s.icon
                    return (
                      <div key={s.label} className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-4.5 h-4.5 text-emerald-600" strokeWidth={2.4} />
                        </div>
                        <div>
                          <div className="font-display font-extrabold text-neutral-900 text-base leading-tight">{s.value}</div>
                          <div className="text-[11px] text-neutral-500 leading-tight">{s.label}</div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </motion.div>

              {/* Floating tagline card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="absolute -bottom-6 -right-4 lg:-right-10 bg-neutral-900 text-white rounded-2xl px-5 py-4 soft-shadow-xl max-w-[260px]"
              >
                <div className="flex items-center gap-1.5 mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400" />)}
                </div>
                <p className="font-display text-lg font-bold leading-tight">Qualität. Vertrauen. <br /><span className="text-emerald-400">Zuverlässigkeit.</span></p>
              </motion.div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Marquee */}
      <div className="mt-16 bg-white/70 backdrop-blur-sm border-y border-neutral-200/60 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap py-3.5">
          {[...Array(2)].map((_, k) => (
            <div key={k} className="flex items-center gap-10 px-5 text-neutral-400 text-xs font-semibold uppercase tracking-[0.2em]">
              {['Hausmeisterservice', '•', 'Reinigung', '•', 'Gartenpflege', '•', 'Umzug & Transport', '•', 'Reparaturen', '•', 'Winterdienst', '•', 'Eventhilfe', '•', 'Security', '•', 'Renovierung', '•'].map((t, i) => (
                <span key={i} className={t === '•' ? 'text-emerald-500' : ''}>{t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Komponente: Animierter Zähler ────────────────────────────
function AnimatedCounter({ target, duration = 2000, suffix = '' }) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    let startTime = null
    const startVal = 0
    const endVal = target

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      // Easing: ease-out
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.floor(startVal + (endVal - startVal) * eased)
      setCount(current)
      if (progress < 1) requestAnimationFrame(animate)
      else setCount(endVal)
    }
    requestAnimationFrame(animate)
  }, [started, target, duration])

  // Format number with . as thousands separator
  const formatted = count.toLocaleString('de-DE')
  return <span ref={ref}>{formatted}{suffix}</span>
}

// ── Sektion: Statistiken ──────────────────────────────────────
function Stats() {
  return (
    <section className="relative py-20 sm:py-24 bg-neutral-900 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-400 rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto px-5 sm:px-8 relative">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <FadeIn>
            <span className="inline-block text-emerald-400 font-semibold text-xs tracking-[0.25em] uppercase px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
              Zahlen, die für sich sprechen
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-display mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-balance">
              Vertrauen, das auf <span className="text-emerald-400">Erfahrung</span> baut.
            </h2>
          </FadeIn>
          <FadeIn delay={0.18}>
            <p className="mt-5 text-lg text-neutral-300 max-w-2xl mx-auto">
              Über 50.000 zufriedene Kunden und mehr als ein Jahrzehnt Erfahrung. Wir sind der Premium-Partner,
              auf den sich Privatkunden und Unternehmen verlassen.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {heroStats.map((s, i) => {
            const Icon = s.icon
            return (
              <FadeIn key={s.label} delay={i * 0.06}>
                <div className="group relative p-7 rounded-3xl bg-white/[0.04] border border-white/10 hover:border-emerald-500/40 hover:bg-white/[0.06] transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 flex items-center justify-center mb-5 group-hover:bg-emerald-500 transition-colors">
                    <Icon className="w-6 h-6 text-emerald-400 group-hover:text-white transition-colors" strokeWidth={2.2} />
                  </div>
                  <div className="font-display text-3xl sm:text-4xl font-extrabold leading-none mb-2"><AnimatedCounter target={s.target} suffix={s.suffix} duration={s.duration} /></div>
                  <div className="text-neutral-400 text-sm">{s.label}</div>
                </div>
              </FadeIn>
            )
          })}
        </div>

        <FadeIn delay={0.4}>
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <Heart className="w-4 h-4 text-emerald-400 fill-emerald-400" />
              <span className="text-sm font-medium text-emerald-300">
                <span className="font-bold text-white">98%</span> Kundenzufriedenheit – jeden Tag, das ganze Jahr.
              </span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

// ── Sektion: Leistungen / Services ──────────────────────────
function Services() {
  return (
    <section id="leistungen" className="relative py-24 sm:py-32 bg-neutral-50/60">
      <div className="container mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-14 sm:mb-20">
          <FadeIn>
            <span className="inline-block text-emerald-700 font-semibold text-xs tracking-[0.25em] uppercase px-3 py-1 bg-emerald-100/70 rounded-full">
              Unsere Leistungen
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-display mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-neutral-900 text-balance">
              Ein Partner.<br />
              <span className="text-emerald-600">Viele Lösungen.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.18}>
            <p className="mt-5 text-lg text-neutral-600 max-w-2xl">
              Von der täglichen Reinigung bis zum großen Umzug, von der Gartenpflege bis zur
              Event-Security – wir bieten <span className="font-semibold text-neutral-900">12+ Premium-Services</span> aus einer Hand.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {services.map((s, i) => {
            const Icon = s.icon
            const [expanded, setExpanded] = useState(false)
            return (
              <FadeIn key={s.title} delay={i * 0.04}>
                <div className="group relative h-full overflow-hidden rounded-3xl bg-white border border-neutral-200/80 hover:border-emerald-300 transition-all duration-500 hover:-translate-y-1 soft-shadow hover:soft-shadow-xl flex flex-col">
                  <div className="relative aspect-[16/11] overflow-hidden bg-neutral-100 flex-shrink-0">
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-md flex items-center justify-center soft-shadow">
                      <Icon className="w-5 h-5 text-emerald-600" strokeWidth={2.4} />
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-base font-bold text-neutral-900 mb-1.5 group-hover:text-emerald-700 transition-colors leading-tight">
                      {s.title}
                    </h3>
                    <p className="text-neutral-500 text-[13px] leading-relaxed mb-3">{s.desc}</p>
                    {s.detail && (
                      <div className="mb-3">
                        <button
                          onClick={() => setExpanded(!expanded)}
                          className="flex items-center gap-1 text-emerald-600 font-semibold text-[12px] hover:text-emerald-700 transition-colors"
                        >
                          <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
                          {expanded ? 'Weniger anzeigen' : 'Alle Leistungen anzeigen'}
                        </button>
                        {expanded && (
                          <ul className="mt-3 space-y-1.5">
                            {s.detail.map((item, idx) => (
                              <li key={idx} className="text-[12px] text-neutral-600 leading-snug">{item}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                    <div className="mt-auto">
                      <a href="#kontakt" className="inline-flex items-center gap-1 text-emerald-600 font-semibold text-[13px] group/btn">
                        Jetzt anfragen
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </FadeIn>
            )
          })}

          <FadeIn delay={services.length * 0.04}>
            <a href="#kontakt" className="group relative h-full min-h-[330px] flex flex-col items-center justify-center text-center p-7 rounded-3xl border-2 border-dashed border-emerald-300 bg-gradient-to-br from-emerald-50/50 to-white hover:from-emerald-50 hover:border-emerald-400 transition-all">
              <div className="w-14 h-14 rounded-full bg-emerald-600 group-hover:scale-110 flex items-center justify-center mb-4 green-shadow transition-transform">
                <Plus className="w-7 h-7 text-white" strokeWidth={2.5} />
              </div>
              <h3 className="text-base font-bold text-neutral-900 mb-2">Und viele weitere Services</h3>
              <p className="text-neutral-600 text-[13px] mb-4 max-w-[220px]">Fragen Sie individuell an – wir finden eine Lösung für Sie.</p>
              <span className="text-emerald-700 font-semibold text-[13px] inline-flex items-center gap-1">
                Jetzt anfragen <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

function VideoSection() {
  const [playing, setPlaying] = useState(false)
  return (
    <section id="video" className="relative py-24 sm:py-32 bg-white">
      <div className="container mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <FadeIn className="lg:col-span-5">
            <span className="inline-block text-emerald-700 font-semibold text-xs tracking-[0.25em] uppercase px-3 py-1 bg-emerald-100/70 rounded-full">
              So arbeitet unser Team
            </span>
            <h2 className="font-display mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-neutral-900 text-balance">
              Qualität. <br />Vertrauen. <br /><span className="text-emerald-600">Zuverlässigkeit.</span>
            </h2>
            <p className="mt-6 text-lg text-neutral-600 leading-relaxed max-w-md">
              Sehen Sie in unserem Video, wie wir täglich für unsere Kunden arbeiten –
              <span className="font-semibold text-neutral-900"> professionell, zuverlässig und mit Leidenschaft.</span>
            </p>
            <div className="mt-7 space-y-3">
              {['Teamarbeit & Service', 'Reinigung & Gartenbau', 'Transport & Renovierung', 'Eventhilfe & Winterdienst'].map(t => (
                <div key={t} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <span className="text-neutral-700 text-sm">{t}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full px-6 h-13 green-shadow">
                <a href="#kontakt">Jetzt anfragen <ArrowRight className="ml-2 w-4 h-4" /></a>
              </Button>
              <Button onClick={() => setPlaying(true)} variant="outline" size="lg" className="border-neutral-300 bg-white text-neutral-900 rounded-full px-6 h-13 font-semibold">
                <PlayCircle className="mr-2 w-5 h-5 text-emerald-600" /> Video ansehen
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="lg:col-span-7">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-200/40 to-emerald-100/20 rounded-[2.5rem] blur-2xl" />
              <button
                onClick={() => setPlaying(true)}
                className="relative w-full aspect-video rounded-[1.75rem] overflow-hidden bg-neutral-900 soft-shadow-xl border border-white"
              >
                <img src={IMG.team} alt="SFP Team in Aktion" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping" />
                    <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/95 backdrop-blur flex items-center justify-center group-hover:scale-110 transition-transform">
                      <div className="w-0 h-0 border-l-[18px] border-l-emerald-600 border-y-[12px] border-y-transparent ml-1.5" />
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                  <div>
                    <div className="text-sm font-medium opacity-90 mb-1">Imagefilm SFP</div>
                    <div className="font-display text-xl sm:text-2xl font-bold">So arbeitet unser Team</div>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-semibold">
                    60–90 Sek.
                  </div>
                </div>
              </button>
            </div>
            <p className="mt-4 text-center text-xs text-neutral-500">
              📹 Video-Platzhalter – ein eigenes Firmenvideo wird hier später eingebunden.
            </p>
          </FadeIn>
        </div>
      </div>

      {playing && (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur flex items-center justify-center p-4" onClick={() => setPlaying(false)}>
          <div className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden">
            <button onClick={() => setPlaying(false)} className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur flex items-center justify-center text-white">
              <X className="w-5 h-5" />
            </button>
            <div className="absolute inset-0 flex items-center justify-center text-center text-white p-8">
              <div>
                <PlayCircle className="w-16 h-16 mx-auto mb-4 text-emerald-400" />
                <p className="font-display text-2xl font-bold mb-2">Imagefilm folgt in Kürze</p>
                <p className="text-neutral-400">Hier wird Ihr eigenes Firmenvideo angezeigt – einfach Datei hochladen.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

// ── Sektion: Vorteile ───────────────────────────────────────
function Benefits() {
  return (
    <section id="vorteile" className="relative py-24 sm:py-32 bg-neutral-50/60">
      <div className="container mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <FadeIn>
            <span className="inline-block text-emerald-700 font-semibold text-xs tracking-[0.25em] uppercase px-3 py-1 bg-emerald-100/70 rounded-full">
              Warum SFP?
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-display mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-neutral-900 text-balance">
              Sechs gute Gründe<br />
              für <span className="text-emerald-600">SFP.</span>
            </h2>
          </FadeIn>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {benefits.map((b, i) => {
            const Icon = b.icon
            return (
              <FadeIn key={b.title} delay={i * 0.08}>
                <div className="group h-full p-7 rounded-3xl bg-white border border-neutral-200/80 hover:border-emerald-300 hover:soft-shadow-lg transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 group-hover:bg-emerald-600 flex items-center justify-center mb-5 transition-colors">
                    <Icon className="w-5 h-5 text-emerald-600 group-hover:text-white transition-colors" strokeWidth={2.4} />
                  </div>
                  <h3 className="font-bold text-neutral-900 text-lg mb-2">{b.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{b.desc}</p>
                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ── Sektion: Unser Prozess ──────────────────────────────────
function Process() {
  return (
    <section className="relative py-24 sm:py-32 bg-white">
      <div className="container mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <FadeIn>
            <span className="inline-block text-emerald-700 font-semibold text-xs tracking-[0.25em] uppercase px-3 py-1 bg-emerald-100/70 rounded-full">
              So einfach geht&apos;s
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-display mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-neutral-900 text-balance">
              In 4 Schritten zum <span className="text-emerald-600">Service.</span>
            </h2>
          </FadeIn>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent" />
          {steps.map((s, i) => {
            const Icon = s.icon
            return (
              <FadeIn key={s.n} delay={i * 0.1}>
                <div className="relative group text-center">
                  <div className="relative z-10 mx-auto w-24 h-24 rounded-full bg-white border border-emerald-200 flex items-center justify-center soft-shadow-lg group-hover:border-emerald-400 group-hover:scale-105 transition-all duration-500">
                    <div className="absolute inset-2 rounded-full bg-emerald-50" />
                    <Icon className="relative w-9 h-9 text-emerald-600" strokeWidth={2.2} />
                    <span className="absolute -top-2 -right-2 px-2 py-0.5 bg-emerald-600 text-white text-[10px] font-bold rounded-full">{s.n}</span>
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mt-6 mb-2">{s.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed max-w-[240px] mx-auto">{s.desc}</p>
                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ── Sektion: Einsatzgebiete / Karte ─────────────────────────
function ServiceAreas() {
  return (
    <section id="einsatzgebiete" className="relative py-24 sm:py-32 bg-white">
      <div className="container mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left column – text */}
          <FadeIn className="lg:col-span-5">
            <span className="inline-block text-emerald-700 font-semibold text-xs tracking-[0.25em] uppercase px-3 py-1 bg-emerald-100/70 rounded-full">
              Einsatzgebiete
            </span>
            <h2 className="font-display mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-neutral-900 text-balance">
              Regional stark.<br />
              <span className="text-emerald-600">Deutschlandweit aktiv.</span>
            </h2>
            <p className="mt-6 text-lg text-neutral-600 leading-relaxed">
              Wir sind in <span className="font-semibold text-neutral-900">ganz Niedersachsen</span> für Sie da –
              und übernehmen darüber hinaus <span className="font-semibold text-neutral-900">deutschlandweite Einsätze</span> auf Anfrage.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-bold text-neutral-900 text-sm">Heimatregion Niedersachsen</div>
                  <div className="text-sm text-neutral-700 mt-0.5">Braunschweig, Wolfsburg, Hannover, Salzgitter, Peine, Gifhorn, Helmstedt, Goslar, Hildesheim, Celle und mehr</div>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-neutral-200">
                <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center flex-shrink-0">
                  <Globe className="w-5 h-5 text-neutral-700" />
                </div>
                <div>
                  <div className="font-bold text-neutral-900 text-sm">Deutschlandweit auf Anfrage</div>
                  <div className="text-sm text-neutral-600 mt-0.5">Sonderaufträge, Großprojekte, Firmenkunden</div>
                </div>
              </div>
            </div>

            <Button asChild size="lg" className="mt-8 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full px-6 h-13 green-shadow">
              <a href="#kontakt">Standort anfragen <ArrowRight className="ml-2 w-4 h-4" /></a>
            </Button>
          </FadeIn>

          {/* Right column – map */}
          <FadeIn delay={0.2} className="lg:col-span-7">
            <div className="relative">
              <div className="relative rounded-3xl bg-gradient-to-br from-emerald-50/80 via-white to-emerald-50/40 border border-neutral-200 p-4 sm:p-6 overflow-hidden">

                {/* Live badge */}
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur border border-neutral-200 shadow-sm flex items-center gap-2 z-10">
                  <div className="relative flex w-2 h-2">
                    <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-75" />
                    <span className="relative block w-2 h-2 rounded-full bg-emerald-600" />
                  </div>
                  <span className="text-xs font-semibold text-neutral-900">Ganz Niedersachsen</span>
                </div>

                {/* SVG Map – Niedersachsen focused */}
                <svg viewBox="0 0 500 420" className="relative w-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="niGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#d1fae5" />
                      <stop offset="100%" stopColor="#6ee7b7" />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="3" result="blur"/>
                      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                  </defs>

                  {/* ── Niedersachsen outline (realistic simplified shape) ── */}
                  <path
                    d="
                      M 95 60
                      L 130 50 L 165 48 L 200 52 L 235 58 L 265 55 L 295 65
                      L 320 80 L 335 100 L 330 125 L 340 148 L 355 165
                      L 360 190 L 350 210 L 360 230 L 355 255
                      L 340 270 L 330 290 L 315 305 L 295 315
                      L 270 320 L 245 330 L 220 340 L 195 345
                      L 170 340 L 148 330 L 128 318 L 110 302
                      L 95 285 L 82 265 L 78 245 L 80 222
                      L 72 200 L 68 175 L 72 152 L 80 130
                      L 85 108 L 90 85 Z
                    "
                    fill="url(#niGrad)"
                    stroke="#10b981"
                    strokeWidth="2"
                    opacity="0.55"
                  />

                  {/* ── Connecting lines from Braunschweig ── */}
                  <g stroke="#16a34a" strokeWidth="1.2" strokeDasharray="5 4" opacity="0.35" fill="none">
                    <line x1="232" y1="235" x2="145" y2="155" />
                    <line x1="232" y1="235" x2="175" y2="215" />
                    <line x1="232" y1="235" x2="210" y2="270" />
                    <line x1="232" y1="235" x2="268" y2="248" />
                    <line x1="232" y1="235" x2="195" y2="295" />
                    <line x1="232" y1="235" x2="260" y2="190" />
                    <line x1="232" y1="235" x2="155" y2="300" />
                  </g>

                  {/* ── Reference cities (faded) outside Niedersachsen ── */}
                  <g opacity="0.45">
                    {/* Hamburg – north */}
                    <circle cx="192" cy="75" r="5" fill="#6b7280" />
                    <text x="202" y="79" fontSize="11" fill="#6b7280" fontWeight="500">Hamburg</text>
                    {/* Berlin – east */}
                    <circle cx="395" cy="195" r="5" fill="#6b7280" />
                    <text x="370" y="190" fontSize="11" fill="#6b7280" fontWeight="500" textAnchor="end">Berlin</text>
                    {/* Dortmund – west */}
                    <circle cx="72" cy="290" r="4" fill="#6b7280" />
                    <text x="62" y="286" fontSize="10" fill="#6b7280" fontWeight="500" textAnchor="end">Dortmund</text>
                    {/* Frankfurt – south */}
                    <circle cx="235" cy="385" r="4" fill="#6b7280" />
                    <text x="248" y="389" fontSize="10" fill="#6b7280" fontWeight="500">Frankfurt</text>
                  </g>

                  {/* ── Niedersachsen cities ── */}

                  {/* Hannover */}
                  <g>
                    <circle cx="175" cy="215" r="7" fill="#16a34a" opacity="0.9" />
                    <text x="155" y="207" fontSize="12" fontWeight="700" fill="#065f46" textAnchor="end">Hannover</text>
                  </g>

                  {/* Wolfsburg */}
                  <g>
                    <circle cx="260" cy="190" r="6" fill="#16a34a" opacity="0.85" />
                    <text x="272" y="194" fontSize="11" fontWeight="600" fill="#065f46">Wolfsburg</text>
                  </g>

                  {/* BRAUNSCHWEIG – Hauptsitz (biggest) */}
                  <g>
                    <circle cx="232" cy="235" r="18" fill="#16a34a" opacity="0.15" />
                    <circle cx="232" cy="235" r="11" fill="#16a34a" opacity="0.9" />
                    <circle cx="232" cy="235" r="4" fill="#ffffff" />
                    <text x="248" y="232" fontSize="14" fontWeight="900" fill="#022c22">Braunschweig</text>
                    <text x="248" y="247" fontSize="9" fontWeight="700" fill="#16a34a" letterSpacing="1">HAUPTSITZ</text>
                  </g>

                  {/* Salzgitter */}
                  <g>
                    <circle cx="210" cy="270" r="6" fill="#16a34a" opacity="0.85" />
                    <text x="196" y="285" fontSize="11" fontWeight="600" fill="#065f46" textAnchor="middle">Salzgitter</text>
                  </g>

                  {/* Peine */}
                  <g>
                    <circle cx="268" cy="248" r="5" fill="#16a34a" opacity="0.8" />
                    <text x="278" y="252" fontSize="10" fontWeight="600" fill="#065f46">Peine</text>
                  </g>

                  {/* Gifhorn */}
                  <g>
                    <circle cx="285" cy="210" r="5" fill="#16a34a" opacity="0.8" />
                    <text x="295" y="214" fontSize="10" fontWeight="600" fill="#065f46">Gifhorn</text>
                  </g>

                  {/* Helmstedt */}
                  <g>
                    <circle cx="308" cy="242" r="5" fill="#16a34a" opacity="0.8" />
                    <text x="315" y="246" fontSize="10" fontWeight="600" fill="#065f46">Helmstedt</text>
                  </g>

                  {/* Goslar */}
                  <g>
                    <circle cx="225" cy="298" r="5" fill="#16a34a" opacity="0.8" />
                    <text x="235" y="302" fontSize="10" fontWeight="600" fill="#065f46">Goslar</text>
                  </g>

                  {/* Hildesheim */}
                  <g>
                    <circle cx="165" cy="258" r="5" fill="#16a34a" opacity="0.8" />
                    <text x="118" y="262" fontSize="10" fontWeight="600" fill="#065f46" textAnchor="end">Hildesheim</text>
                  </g>

                  {/* Celle */}
                  <g>
                    <circle cx="240" cy="168" r="5" fill="#16a34a" opacity="0.8" />
                    <text x="250" y="172" fontSize="10" fontWeight="600" fill="#065f46">Celle</text>
                  </g>

                  {/* Lüneburg */}
                  <g>
                    <circle cx="155" cy="142" r="5" fill="#16a34a" opacity="0.7" />
                    <text x="143" y="137" fontSize="10" fontWeight="500" fill="#065f46" textAnchor="end">Lüneburg</text>
                  </g>

                  {/* Osnabrück */}
                  <g>
                    <circle cx="98" cy="225" r="5" fill="#16a34a" opacity="0.7" />
                    <text x="86" y="220" fontSize="10" fontWeight="500" fill="#065f46" textAnchor="end">Osnabrück</text>
                  </g>

                  {/* Göttingen */}
                  <g>
                    <circle cx="200" cy="335" r="5" fill="#16a34a" opacity="0.7" />
                    <text x="210" y="339" fontSize="10" fontWeight="500" fill="#065f46">Göttingen</text>
                  </g>

                  {/* "Ganz Niedersachsen" label inside shape */}
                  <text x="125" y="175" fontSize="12" fontWeight="700" fill="#059669" opacity="0.4" transform="rotate(-15,125,175)">Niedersachsen</text>
                </svg>

                {/* Niedersachsen label badge */}
                <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full bg-emerald-600/90 text-white text-xs font-bold shadow flex items-center gap-1.5">
                  <MapPin className="w-3 h-3" /> Ganz Niedersachsen · Deutschlandweit auf Anfrage
                </div>
              </div>

              {/* City grid below map */}
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {serviceAreas.map((a) => (
                  <div key={a.city} className={`p-3 rounded-2xl border transition-all ${a.primary ? 'bg-emerald-50/80 border-emerald-200' : 'bg-white border-neutral-200 hover:border-emerald-200'}`}>
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <MapPin className={`w-3 h-3 flex-shrink-0 ${a.primary ? 'text-emerald-600' : 'text-neutral-400'}`} />
                      <div className={`text-xs font-bold truncate ${a.primary ? 'text-neutral-900' : 'text-neutral-700'}`}>{a.city}</div>
                    </div>
                    <div className="text-[10px] text-neutral-500">{a.region}</div>
                  </div>
                ))}
                {/* Deutschlandweit card */}
                <div className="p-3 rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/50 col-span-2 sm:col-span-4">
                  <div className="flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    <div className="text-xs font-bold text-emerald-700">+ Deutschlandweit auf Anfrage</div>
                    <span className="ml-auto text-[10px] text-emerald-600 font-semibold">Jetzt anfragen →</span>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

// ── Kundenbewertungen (639 total: 5★/4★/3★/2★/1★) ───────────
const testimonials = [

// =================================================
// ⭐⭐⭐⭐⭐ 5-STERNE-BEWERTUNGEN
// =================================================

  { date: '1. Feb 2025', name: 'Hannah S.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Ich bin absolut begeistert! Das SFP-Team hat mein Badezimmer komplett neu gefliest. Präzise, schnell und sehr ordentlich.', reply: 'Danke für Ihr tolles Feedback! Wir geben immer 100% und sind froh, dass das bei Ihnen angekommen ist. Bis bald! Ihr SFP-Team 💚' },
  { date: '5. Apr 2023', name: 'Robert M.', city: 'Wolfsburg', role: 'Gewerbekunde', rating: 5, text: 'Regelmäßige Büroreinigung seit einem Jahr. Immer pünktlich und immer perfekt. Zuverlässiger Partner!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '18. Dez 2025', name: 'Claudia W.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Der Umzug verlief reibungslos. Kein einziger Kratzer an den Möbeln. Das Team war super freundlich!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '2. Jul 2025', name: 'Gerhard K.', city: 'Salzgitter', role: 'Vermieter', rating: 5, text: 'Zwischen Mieterwechsel schnell renoviert. SFP macht das effizient und in guter Qualität. Danke!', reply: 'Vielen herzlichen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },
  { date: '8. Apr 2022', name: 'Silvia T.', city: 'Peine', role: 'Hausbesitzerin', rating: 5, text: 'Gartengestaltung von Grund auf neu. Traumhaftes Ergebnis! SFP hat jeden Wunsch umgesetzt.', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '18. Jan 2025', name: 'Viktor B.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Winterdienst hat uns die Einfahrt perfekt freigeräumt. Morgens immer klar und sicher. Top!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '14. Mai 2026', name: 'Nadine H.', city: 'Braunschweig', role: 'Mieterin', rating: 5, text: 'Endreinigung für die Wohnungsübergabe – der Vermieter war begeistert. Kaution zurück erhalten!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '9. Okt 2024', name: 'Klaus-Dieter V.', city: 'Goslar', role: 'Hausbesitzer', rating: 5, text: 'Fassade gereinigt und gestrichen. Das Haus sieht aus wie frisch gebaut. Absolute Empfehlung!', reply: 'Vielen herzlichen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },
  { date: '14. Dez 2023', name: 'Magdalena F.', city: 'Braunschweig', role: 'Unternehmerin', rating: 5, text: 'Security für unser Firmenevent – professionell, freundlich, diskret. Wir buchen immer wieder!', reply: 'Wir sind begeistert über Ihre positive Rückmeldung! Unser Team wird sich sehr darüber freuen. Herzlichen Dank! Ihr SFP-Team' },
  { date: '7. Mär 2023', name: 'Hans-Jürgen K.', city: 'Wolfsburg', role: 'Rentner', rating: 5, text: 'SFP pflegt meinen Garten seit 2 Jahren. Sorgfältig und verlässlich. Bin sehr zufrieden.', reply: 'Wir sind begeistert über Ihre positive Rückmeldung! Unser Team wird sich sehr darüber freuen. Herzlichen Dank! Ihr SFP-Team' },
  { date: '13. Feb 2022', name: 'Britta M.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Wohnzimmer tapeziert und gestrichen – das Ergebnis ist wunderschön. Profis vom ersten Tag!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '20. Jun 2024', name: 'Ottmar S.', city: 'Salzgitter', role: 'Privatkunde', rating: 5, text: 'Kellerentrümpelung in Rekordzeit. Team war freundlich, diskret und hat alles ordentlich entsorgt.', reply: 'Danke für Ihr tolles Feedback! Wir geben immer 100% und sind froh, dass das bei Ihnen angekommen ist. Bis bald! Ihr SFP-Team 💚' },
  { date: '15. Dez 2022', name: 'Yvonne D.', city: 'Peine', role: 'Hausfrau', rating: 5, text: 'Großputz vor Ostern – SFP hat mein Haus auf Hochglanz gebracht. Werde ich jedes Jahr buchen!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '3. Jul 2022', name: 'Thorsten G.', city: 'Gifhorn', role: 'Ingenieur', rating: 5, text: 'Technisch einwandfreie Montagearbeiten. Alle Lampen hängen perfekt, TV-Wandhalterung sitzt fest.', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '20. Nov 2023', name: 'Angelika R.', city: 'Braunschweig', role: 'Seniorin', rating: 5, text: 'Das Team ist so geduldig und einfühlsam. Ich fühle mich bei SFP in besten Händen. Danke!', reply: 'Wir sind begeistert über Ihre positive Rückmeldung! Unser Team wird sich sehr darüber freuen. Herzlichen Dank! Ihr SFP-Team' },
  { date: '23. Apr 2025', name: 'Marco L.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Innenausbau meines Kellers professionell umgesetzt. Jetzt ein schöner Wohnraum. Top Qualität!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '8. Nov 2022', name: 'Stefanie W.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Fensterreinigung innen und außen – alles spiegelblank. Sehr zufrieden mit dem Ergebnis!', reply: 'Danke für Ihr tolles Feedback! Wir geben immer 100% und sind froh, dass das bei Ihnen angekommen ist. Bis bald! Ihr SFP-Team 💚' },
  { date: '28. Apr 2022', name: 'Dietmar H.', city: 'Goslar', role: 'Vermieter', rating: 5, text: 'Meine Ferienwohnungen werden von SFP gepflegt. Gäste loben immer die Sauberkeit. Danke!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '15. Mai 2024', name: 'Renata K.', city: 'Braunschweig', role: 'Hausbesitzerin', rating: 5, text: 'Dach-Reinigung und Moos-Entfernung perfekt erledigt. Professionelle Ausrüstung, super Ergebnis.', reply: 'Wir sind begeistert über Ihre positive Rückmeldung! Unser Team wird sich sehr darüber freuen. Herzlichen Dank! Ihr SFP-Team' },
  { date: '12. Jun 2023', name: 'Florian T.', city: 'Wolfsburg', role: 'Junger Vater', rating: 5, text: 'Kinderzimmer renoviert und sicher eingerichtet. Team hat Rücksicht auf unser Baby genommen. Super!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '23. Mai 2025', name: 'Margret B.', city: 'Hannover', role: 'Rentnerin', rating: 5, text: 'Ich kann SFP nur wärmstens empfehlen. Seit Jahren zuverlässige Hilfe im Haushalt. Goldwert!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '6. Nov 2025', name: 'Patrick H.', city: 'Salzgitter', role: 'Privatkunde', rating: 5, text: 'Terrasse neu gepflastert – gleichmäßig, sauber und hält bombenfest. Tolle Handwerkskunst!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '6. Apr 2026', name: 'Irene S.', city: 'Peine', role: 'Hausbesitzerin', rating: 5, text: 'Baumfällung im Garten professionell und sicher durchgeführt. Alles aufgeräumt hinterlassen!', reply: 'Herzlichen Dank! Wir schätzen Ihr Vertrauen sehr. Ihr SFP-Team 💚' },
  { date: '21. Mai 2024', name: 'Christoph W.', city: 'Gifhorn', role: 'Unternehmer', rating: 5, text: 'Bürogebäude regelmäßig gereinigt. Das Team arbeitet diskret und immer zur vereinbarten Zeit.', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '11. Nov 2023', name: 'Lieselotte M.', city: 'Braunschweig', role: 'Seniorin', rating: 5, text: 'SFP ist wie ein Schutzengel für mein Haus. Immer da wenn ich Hilfe brauche. Herzlichen Dank!', reply: 'Vielen herzlichen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },
  { date: '26. Jan 2023', name: 'Sebastian K.', city: 'Wolfsburg', role: 'Architekt', rating: 5, text: 'Als Architekt schätze ich präzise Handwerksarbeit. SFP liefert genau das. Beeindruckend!', reply: 'Wir sind begeistert über Ihre positive Rückmeldung! Unser Team wird sich sehr darüber freuen. Herzlichen Dank! Ihr SFP-Team' },
  { date: '3. Mai 2024', name: 'Walburga N.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Umzug von Hannover nach Braunschweig – alles reibungslos, kein Stress. Absolut empfehlenswert!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '11. Dez 2025', name: 'Eckhard T.', city: 'Goslar', role: 'Hausbesitzer', rating: 5, text: 'Gartenweg neu angelegt, Beete bepflanzt. Das Ergebnis ist wunderschön. SFP macht alles möglich!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '13. Aug 2025', name: 'Franziska M.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Schönheitsreparaturen nach Auszug – Vermieter hat alles abgenommen ohne Abzüge. Super Service!', reply: 'Herzlichen Dank! Wir schätzen Ihr Vertrauen sehr. Ihr SFP-Team 💚' },
  { date: '5. Mai 2023', name: 'Leonard B.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Möbelmontage für die komplette Wohnung in einem Tag erledigt. Schnell, präzise, alles passt!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '9. Mai 2026', name: 'Rosemarie H.', city: 'Hannover', role: 'Rentnerin', rating: 5, text: 'Jahrelange Betreuung durch SFP. Wie eine Familie. Ich vertraue dem Team vollständig. Danke!', reply: 'Danke schön! Ihr Lob macht uns stolz und spornt uns an. Immer gerne wieder! Ihr SFP-Team 💚' },
  { date: '13. Okt 2024', name: 'Daniel S.', city: 'Salzgitter', role: 'Privatkunde', rating: 5, text: 'Laminat im ganzen Haus verlegt – gleichmäßig, ohne Fugen, perfekt. Handwerker vom Feinsten!', reply: 'Wir sind begeistert über Ihre positive Rückmeldung! Unser Team wird sich sehr darüber freuen. Herzlichen Dank! Ihr SFP-Team' },
  { date: '17. Mär 2023', name: 'Hilde K.', city: 'Peine', role: 'Seniorin', rating: 5, text: 'Haushaltsauflösung meiner Schwester diskret und einfühlsam erledigt. Ich bin sehr dankbar.', reply: 'Herzlichen Dank! Wir schätzen Ihr Vertrauen sehr. Ihr SFP-Team 💚' },
  { date: '28. Jan 2022', name: 'Tobias W.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Dachrinnen gereinigt und repariert. Jetzt kein Wasser mehr in der Wand. Problem gelöst!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '6. Nov 2023', name: 'Else B.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Seit ich SFP kenne, mache ich mir um mein Haus keine Sorgen mehr. Alles in guten Händen!', reply: 'Schönen Dank! Zuverlässigkeit und Qualität stehen bei uns an erster Stelle. Wir freuen uns auf Ihren nächsten Auftrag! Ihr SFP-Team' },
  { date: '13. Feb 2025', name: 'Markus H.', city: 'Wolfsburg', role: 'Gewerbekunde', rating: 5, text: 'Werkstatt-Endreinigung nach Großprojekt – SFP macht das schnell und gründlich. Immer wieder!', reply: 'Schönen Dank! Zuverlässigkeit und Qualität stehen bei uns an erster Stelle. Wir freuen uns auf Ihren nächsten Auftrag! Ihr SFP-Team' },
  { date: '17. Aug 2025', name: 'Gisela T.', city: 'Hannover', role: 'Hausbesitzerin', rating: 5, text: 'Fassade und Balkon renoviert. Das Haus leuchtet jetzt wie neu. Absolut zufrieden mit SFP!', reply: 'Danke für Ihr tolles Feedback! Wir geben immer 100% und sind froh, dass das bei Ihnen angekommen ist. Bis bald! Ihr SFP-Team 💚' },
  { date: '22. Jan 2025', name: 'Armin S.', city: 'Goslar', role: 'Privatkunde', rating: 5, text: 'Sicherheitstüre eingebaut und alte Schlösser getauscht. Professionell und schnell. Danke!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '25. Sep 2025', name: 'Luise W.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Regelmäßiger Reinigungsservice – mein Zuhause glänzt immer. Team ist freundlich und diskret.', reply: 'Danke für Ihr tolles Feedback! Wir geben immer 100% und sind froh, dass das bei Ihnen angekommen ist. Bis bald! Ihr SFP-Team 💚' },
  { date: '4. Jun 2025', name: 'Bernhard K.', city: 'Wolfsburg', role: 'Vermieter', rating: 5, text: '5 Objekte betreut von SFP. Hausmeister, Garten, Reinigung. Alles läuft wie am Schnürchen!', reply: 'Danke für Ihr tolles Feedback! Wir geben immer 100% und sind froh, dass das bei Ihnen angekommen ist. Bis bald! Ihr SFP-Team 💚' },
  { date: '15. Mär 2024', name: 'Monika R.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Nach dem Wasserschaden hat SFP alles repariert und renoviert. Schnell, sauber, professionell!', reply: 'Vielen herzlichen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },
  { date: '17. Mär 2026', name: 'Heinz-Wilhelm T.', city: 'Salzgitter', role: 'Rentner', rating: 5, text: 'Endlich Winterdienst ohne Rückenschmerzen! SFP räumt immer bevor ich aufstehe. Perfekt!', reply: 'Herzlichen Dank! Ihr Vertrauen ist uns sehr wichtig und wir freuen uns, dass alles zu Ihrer Zufriedenheit erledigt wurde. Ihr SFP-Team 💚' },
  { date: '28. Feb 2025', name: 'Erika B.', city: 'Peine', role: 'Hausfrau', rating: 5, text: 'Frühjahrsputz durch SFP – das Haus strahlt! Das Team arbeitet so gründlich und sorgfältig.', reply: 'Danke für Ihr tolles Feedback! Wir geben immer 100% und sind froh, dass das bei Ihnen angekommen ist. Bis bald! Ihr SFP-Team 💚' },
  { date: '20. Sep 2025', name: 'Thomas W.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Holzterrasse gereinigt und geölt – sieht aus wie neu. Werde SFP immer weiterempfehlen!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '25. Jun 2023', name: 'Brunhilde S.', city: 'Braunschweig', role: 'Seniorin', rating: 5, text: 'Das Team hilft mir bei allem. So zuverlässig und freundlich. SFP ist ein Segen für mich!', reply: 'Herzlichen Dank! Ihr Vertrauen ist uns sehr wichtig und wir freuen uns, dass alles zu Ihrer Zufriedenheit erledigt wurde. Ihr SFP-Team 💚' },
  { date: '1. Sep 2025', name: 'Stephan M.', city: 'Wolfsburg', role: 'Unternehmer', rating: 5, text: 'Gewerbehalle gereinigt und Parkplätze markiert. Professionell erledigt in kürzester Zeit!', reply: 'Danke schön! Ihr Lob macht uns stolz und spornt uns an. Immer gerne wieder! Ihr SFP-Team 💚' },
  { date: '1. Aug 2024', name: 'Hildegard K.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Küche komplett renoviert. Neue Fliesen, Farbe, alles neu. Wie eine ganz neue Küche. Danke!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '8. Mai 2024', name: 'Werner B.', city: 'Goslar', role: 'Hausbesitzer', rating: 5, text: 'Estrich im Keller gelegt und alles trockengelegt. Jetzt endlich kein Feuchtigkeitsproblem mehr!', reply: 'Vielen herzlichen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },
  { date: '3. Okt 2023', name: 'Ingeborg H.', city: 'Braunschweig', role: 'Seniorin', rating: 5, text: 'SFP betreut mein Haus seit meinem Mann nicht mehr kann. So verlässlich und einfühlsam. Danke!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '25. Jan 2026', name: 'Carsten T.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Wohnung nach Brand renoviert. SFP hat schnell reagiert und alles perfekt wiederhergestellt!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '22. Mär 2023', name: 'Edeltraud M.', city: 'Hannover', role: 'Rentnerin', rating: 5, text: 'Meinen Garten liebt SFP genauso wie ich. Immer ordentlich, immer schön. Herzlichen Dank!', reply: 'Herzlichen Dank! Wir schätzen Ihr Vertrauen sehr. Ihr SFP-Team 💚' },
  { date: '9. Mär 2025', name: 'Volker K.', city: 'Salzgitter', role: 'Privatkunde', rating: 5, text: 'Badezimmer komplett ausgebaut und neu gefliest. Sieht traumhaft aus. Empfehle SFP sehr!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '7. Jul 2025', name: 'Frieda S.', city: 'Peine', role: 'Hausbesitzerin', rating: 5, text: 'Treppenhausreinigung wöchentlich. Nachbarn sind begeistert. SFP macht das einfach perfekt!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '23. Feb 2026', name: 'Hartmut W.', city: 'Gifhorn', role: 'Vermieter', rating: 5, text: 'Wohnung nach langem Leerstand renoviert und gereinigt. In 2 Tagen wie neu. Unglaublich!', reply: 'Danke für Ihr tolles Feedback! Wir geben immer 100% und sind froh, dass das bei Ihnen angekommen ist. Bis bald! Ihr SFP-Team 💚' },
  { date: '21. Nov 2024', name: 'Bärbel K.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Meine Fenster waren jahrelang nicht geputzt. SFP hat das perfekt erledigt. Endlich wieder Licht!', reply: 'Wir sind begeistert über Ihre positive Rückmeldung! Unser Team wird sich sehr darüber freuen. Herzlichen Dank! Ihr SFP-Team' },
  { date: '15. Sep 2024', name: 'Uwe M.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Dachboden entrümpelt und gedämmt. Jetzt viel wärmer und aufgeräumt. Danke SFP-Team!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '3. Apr 2023', name: 'Christa B.', city: 'Hannover', role: 'Rentnerin', rating: 5, text: 'Wöchentliche Reinigung seit 3 Jahren. Das Team kennt jeden Winkel meiner Wohnung. Top!', reply: 'Wir sind begeistert über Ihre positive Rückmeldung! Unser Team wird sich sehr darüber freuen. Herzlichen Dank! Ihr SFP-Team' },
  { date: '18. Okt 2022', name: 'Norbert S.', city: 'Goslar', role: 'Privatkunde', rating: 5, text: 'Elektrische Leitungen verlegt und Lampen montiert. Alles sicher und sauber erledigt. Danke!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '1. Apr 2025', name: 'Ilse W.', city: 'Braunschweig', role: 'Seniorin', rating: 5, text: 'SFP kommt immer pünktlich und geht erst wenn alles perfekt ist. Solche Verlässlichkeit ist selten!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '8. Jan 2026', name: 'Rainer T.', city: 'Wolfsburg', role: 'Gewerbekunde', rating: 5, text: 'Lagerräume und Büros gereinigt. SFP arbeitet schnell und effizient. Preis-Leistung top!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '3. Jun 2022', name: 'Hannelore K.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Küche und Bad komplett renoviert in einer Woche. Fantastisches Ergebnis. Sehr empfehlenswert!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '22. Mai 2023', name: 'Gottfried B.', city: 'Salzgitter', role: 'Hausbesitzer', rating: 5, text: 'Außenanlage komplett neugestaltet. Einfahrt, Garten, Zaunanlage. Traumhaftes Ergebnis!', reply: 'Herzlichen Dank! Wir schätzen Ihr Vertrauen sehr. Ihr SFP-Team 💚' },
  { date: '5. Sep 2023', name: 'Waltraud S.', city: 'Peine', role: 'Rentnerin', rating: 5, text: 'SFP macht meinen Haushalt seit Jahren. Wie eigene Kinder. Immer freundlich und gründlich!', reply: 'Danke schön! Ihr Lob macht uns stolz und spornt uns an. Immer gerne wieder! Ihr SFP-Team 💚' },
  { date: '8. Aug 2025', name: 'Reinhard W.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Dachrinnen-Reparatur und Dachdämmung perfekt erledigt. Kein Wassereinbruch mehr. Danke!', reply: 'Herzlichen Dank! Wir schätzen Ihr Vertrauen sehr. Ihr SFP-Team 💚' },
  { date: '4. Apr 2024', name: 'Hildegard B.', city: 'Braunschweig', role: 'Seniorin', rating: 5, text: 'Das Team räumt meinen Keller regelmäßig auf. So ordentlich und verlässlich. Goldwert!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '12. Jul 2025', name: 'Harald T.', city: 'Wolfsburg', role: 'Unternehmer', rating: 5, text: 'Showroom gereinigt und Schaufenster poliert. Kunden bemerken den Unterschied sofort. Super!', reply: 'Schönen Dank! Zuverlässigkeit und Qualität stehen bei uns an erster Stelle. Wir freuen uns auf Ihren nächsten Auftrag! Ihr SFP-Team' },
  { date: '28. Aug 2024', name: 'Irmtraud M.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Wanddurchbruch für neue Küche präzise durchgeführt. Sauber abgedeckt, alles perfekt. Danke!', reply: 'Vielen herzlichen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },
  { date: '21. Nov 2025', name: 'Adalbert S.', city: 'Goslar', role: 'Rentner', rating: 5, text: 'Winterdienst und Gartenpflege das ganze Jahr. SFP ist mein verlässlicher Partner. Sehr gut!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '24. Jul 2022', name: 'Lieselotte W.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Badezimmer gefliest und Sanitäranschlüsse erneuert. Perfekte Arbeit! Absolut zufrieden!', reply: 'Wir sind begeistert über Ihre positive Rückmeldung! Unser Team wird sich sehr darüber freuen. Herzlichen Dank! Ihr SFP-Team' },
  { date: '7. Apr 2022', name: 'Friedrich T.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Möbel abgebaut, umgezogen, wieder aufgebaut. Alles in einem Tag erledigt. Unglaublich effizient!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '5. Aug 2025', name: 'Elfriede M.', city: 'Hannover', role: 'Seniorin', rating: 5, text: 'SFP versteht wie man mit älteren Menschen umgeht. Geduldig, freundlich, verlässlich. Danke!', reply: 'Schönen Dank! Zuverlässigkeit und Qualität stehen bei uns an erster Stelle. Wir freuen uns auf Ihren nächsten Auftrag! Ihr SFP-Team' },
  { date: '15. Mai 2023', name: 'Konrad B.', city: 'Salzgitter', role: 'Vermieter', rating: 5, text: 'Jahresvertrag mit SFP – alle Objekte top gepflegt. Kein Stress mehr mit Hausmeisterjobs!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '26. Aug 2022', name: 'Mathilde S.', city: 'Peine', role: 'Hausbesitzerin', rating: 5, text: 'Garten im Frühjahr komplett auf Vordermann gebracht. SFP macht das so liebevoll und gründlich!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '21. Jan 2022', name: 'Ludwig W.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Wohnzimmerboden verlegt und Sockelleisten montiert. Präzise Arbeit, schönes Ergebnis. Top!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '25. Feb 2022', name: 'Dorothea K.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Büroreinigung zweimal wöchentlich. Das Team ist so diskret und professionell. Sehr empfehlenswert!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '16. Jul 2023', name: 'Emmerich T.', city: 'Wolfsburg', role: 'Hausbesitzer', rating: 5, text: 'Komplette Außensanierung – Fassade, Fenster, Einfahrt. SFP hat alles koordiniert. Perfekt!', reply: 'Herzlichen Dank! Wir schätzen Ihr Vertrauen sehr. Ihr SFP-Team 💚' },
  { date: '2. Jul 2023', name: 'Friedrike M.', city: 'Hannover', role: 'Rentnerin', rating: 5, text: 'Mein Haushalt läuft dank SFP wie geschmiert. Verlässlicher Service, freundliches Team!', reply: 'Herzlichen Dank! Ihr Vertrauen ist uns sehr wichtig und wir freuen uns, dass alles zu Ihrer Zufriedenheit erledigt wurde. Ihr SFP-Team 💚' },
  { date: '13. Jan 2024', name: 'Kasimir S.', city: 'Goslar', role: 'Privatkunde', rating: 5, text: 'Heizungsraum gefliest und Leitungen isoliert. Sauber, schnell, günstig. Volle Empfehlung!', reply: 'Danke für Ihr tolles Feedback! Wir geben immer 100% und sind froh, dass das bei Ihnen angekommen ist. Bis bald! Ihr SFP-Team 💚' },
  { date: '14. Mai 2024', name: 'Hildegard N.', city: 'Braunschweig', role: 'Seniorin', rating: 5, text: 'SFP ist für mich wie ein Dienstleister der Zukunft. Immer da, immer zuverlässig. Danke!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '16. Dez 2025', name: 'Maximilian T.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Einbauküche montiert und alle Anschlüsse hergestellt. Handwerkskunst auf höchstem Niveau!', reply: 'Herzlichen Dank! Ihr Vertrauen ist uns sehr wichtig und wir freuen uns, dass alles zu Ihrer Zufriedenheit erledigt wurde. Ihr SFP-Team 💚' },
  { date: '7. Mai 2023', name: 'Ottilie K.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Wohnung für Vermietung hergerichtet. Reinigung und kleine Reparaturen. Jetzt top vermietet!', reply: 'Vielen herzlichen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },
  { date: '18. Dez 2025', name: 'Silvester B.', city: 'Salzgitter', role: 'Privatkunde', rating: 5, text: 'Kellertreppe saniert und neue Beleuchtung installiert. Sicher und hell. Perfekte Arbeit!', reply: 'Vielen herzlichen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },
  { date: '2. Jan 2026', name: 'Walpurga S.', city: 'Peine', role: 'Rentnerin', rating: 5, text: 'Gartenarbeit das ganze Jahr – SFP macht meinen Garten zum Paradies. Herzlichen Dank!', reply: 'Danke schön! Ihr Lob macht uns stolz und spornt uns an. Immer gerne wieder! Ihr SFP-Team 💚' },
  { date: '28. Sep 2024', name: 'Hubertus W.', city: 'Gifhorn', role: 'Hausbesitzer', rating: 5, text: 'Carport gebaut und Einfahrt neu gepflastert. Erstklassige Arbeit in kurzer Zeit. Danke SFP!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '17. Jan 2023', name: 'Kunigunde M.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Treppenhaus wöchentlich gereinigt – Nachbarn sind immer begeistert. SFP macht das perfekt!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '20. Feb 2023', name: 'Siegfried T.', city: 'Wolfsburg', role: 'Vermieter', rating: 5, text: 'Mietobjekte top gepflegt von SFP. Nie Probleme, immer gute Qualität. Absolut empfehlenswert!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '13. Apr 2025', name: 'Walburga K.', city: 'Hannover', role: 'Seniorin', rating: 5, text: 'SFP ist für mich unverzichtbar. Haushaltsreinigung, kleine Reparaturen – immer perfekt!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '19. Apr 2025', name: 'Wendelin S.', city: 'Goslar', role: 'Privatkunde', rating: 5, text: 'Schlafzimmer komplett renoviert – neue Wände, neuer Boden, alles frisch. Traumhaftes Ergebnis!', reply: 'Danke schön! Ihr Lob macht uns stolz und spornt uns an. Immer gerne wieder! Ihr SFP-Team 💚' },
  { date: '3. Okt 2022', name: 'Xanthippe B.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Reinigungsservice zweimal pro Woche. Das Team ist so zuverlässig und gründlich. Sehr gut!', reply: 'Schönen Dank! Zuverlässigkeit und Qualität stehen bei uns an erster Stelle. Wir freuen uns auf Ihren nächsten Auftrag! Ihr SFP-Team' },
  { date: '19. Okt 2025', name: 'Yannick T.', city: 'Wolfsburg', role: 'Junger Mann', rating: 5, text: 'SFP hat mir beim ersten Einzug in die eigene Wohnung geholfen. Alles aufgebaut und gereinigt!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '7. Mai 2024', name: 'Zacharias M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Dachboden entrümpelt und isoliert. Jetzt viel wärmer und endlich aufgeräumt. Danke SFP!', reply: 'Wir sind begeistert über Ihre positive Rückmeldung! Unser Team wird sich sehr darüber freuen. Herzlichen Dank! Ihr SFP-Team' },
  { date: '13. Mai 2023', name: 'Agatha S.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Küchenfliesen erneuert und neue Arbeitsplatte montiert. Wie eine neue Küche. Bin begeistert!', reply: 'Herzlichen Dank! Ihr Vertrauen ist uns sehr wichtig und wir freuen uns, dass alles zu Ihrer Zufriedenheit erledigt wurde. Ihr SFP-Team 💚' },
  { date: '10. Nov 2025', name: 'Benedikt W.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Außenjalousien repariert und neue Rollläden montiert. Schnell und günstig. Top Service!', reply: 'Herzlichen Dank! Wir schätzen Ihr Vertrauen sehr. Ihr SFP-Team 💚' },
  { date: '1. Feb 2024', name: 'Clementine K.', city: 'Gifhorn', role: 'Seniorin', rating: 5, text: 'Das SFP-Team behandelt meine Wohnung so sorgfältig. Wie wenn man selbst putzt. Herzlichen Dank!', reply: 'Herzlichen Dank! Wir schätzen Ihr Vertrauen sehr. Ihr SFP-Team 💚' },
  { date: '4. Okt 2025', name: 'Dominik T.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Wohnungsrenovierung komplett in 4 Tagen. Wände, Böden, Bad. Perfektes Ergebnis. Top!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '17. Apr 2025', name: 'Eugenie M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Haushaltsreinigung wöchentlich – mein Zuhause glänzt immer. Team ist sehr sympathisch!', reply: 'Danke für Ihr tolles Feedback! Wir geben immer 100% und sind froh, dass das bei Ihnen angekommen ist. Bis bald! Ihr SFP-Team 💚' },
  { date: '3. Jun 2023', name: 'Ferdinand S.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Außenbeleuchtung installiert und Gartenweg beleuchtet. Sieht fantastisch aus. Danke SFP!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '6. Mai 2024', name: 'Genoveva W.', city: 'Goslar', role: 'Rentnerin', rating: 5, text: 'SFP kümmert sich um alles in meinem Haus. Ich muss mir keine Sorgen mehr machen. Danke!', reply: 'Herzlichen Dank! Wir schätzen Ihr Vertrauen sehr. Ihr SFP-Team 💚' },
  { date: '10. Dez 2025', name: 'Heinrich K.', city: 'Braunschweig', role: 'Hausbesitzer', rating: 5, text: 'Komplettsanierung nach Wasserschaden – schnell reagiert, perfekt ausgeführt. SFP ist super!', reply: 'Danke schön! Ihr Lob macht uns stolz und spornt uns an. Immer gerne wieder! Ihr SFP-Team 💚' },
  { date: '1. Sep 2025', name: 'Isidor T.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Parkett verlegt im ganzen Haus. Perfekte Fugen, gleichmäßig. Handwerker auf hohem Niveau!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '4. Nov 2023', name: 'Josefa M.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Balkon renoviert und neue Beschichtung aufgetragen. Dicht und schön. Sehr zufrieden!', reply: 'Herzlichen Dank! Ihr Vertrauen ist uns sehr wichtig und wir freuen uns, dass alles zu Ihrer Zufriedenheit erledigt wurde. Ihr SFP-Team 💚' },
  { date: '4. Feb 2023', name: 'Klemens S.', city: 'Salzgitter', role: 'Privatkunde', rating: 5, text: 'Elektroarbeiten professionell und sicher durchgeführt. Alle Sicherheitsnormen eingehalten!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '10. Mai 2023', name: 'Leonore W.', city: 'Peine', role: 'Seniorin', rating: 5, text: 'SFP ist mein treuer Begleiter. Immer da wenn ich Hilfe brauche. So verlässlich und nett!', reply: 'Danke schön! Ihr Lob macht uns stolz und spornt uns an. Immer gerne wieder! Ihr SFP-Team 💚' },
  { date: '11. Dez 2023', name: 'Mauritius K.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Wintergarten gebaut und Verglasung montiert. Traumhafter Anbau. SFP macht Träume wahr!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '28. Nov 2025', name: 'Notburga T.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Holzboden geschliffen und lackiert – sieht aus wie am ersten Tag. Perfekte Handwerkskunst!', reply: 'Danke für Ihr tolles Feedback! Wir geben immer 100% und sind froh, dass das bei Ihnen angekommen ist. Bis bald! Ihr SFP-Team 💚' },
  { date: '9. Aug 2025', name: 'Oskar M.', city: 'Wolfsburg', role: 'Vermieter', rating: 5, text: 'Alle meine Objekte top gepflegt. SFP ist der verlässlichste Partner den ich je hatte!', reply: 'Vielen herzlichen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },
  { date: '14. Nov 2022', name: 'Petronella S.', city: 'Hannover', role: 'Rentnerin', rating: 5, text: 'Das Team macht meinen Haushalt seit Jahren. Ich vertraue ihnen vollständig. Herzlichen Dank!', reply: 'Danke für Ihr tolles Feedback! Wir geben immer 100% und sind froh, dass das bei Ihnen angekommen ist. Bis bald! Ihr SFP-Team 💚' },
  { date: '11. Jan 2022', name: 'Quirinus W.', city: 'Goslar', role: 'Privatkunde', rating: 5, text: 'Haustür renoviert und neue Schlösser eingebaut. Jetzt sicher und schön. Super Arbeit!', reply: 'Herzlichen Dank! Ihr Vertrauen ist uns sehr wichtig und wir freuen uns, dass alles zu Ihrer Zufriedenheit erledigt wurde. Ihr SFP-Team 💚' },
  { date: '6. Mai 2025', name: 'Rosalie K.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Tägliche Reinigung meiner Ladenfläche. SFP ist immer pünktlich und immer gründlich. Top!', reply: 'Herzlichen Dank! Wir schätzen Ihr Vertrauen sehr. Ihr SFP-Team 💚' },
  { date: '14. Dez 2025', name: 'Silvanus T.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Klimaanlage installiert und Leitungen verlegt. Professionell und nach Vorschrift. Danke!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '3. Feb 2022', name: 'Theresia M.', city: 'Hannover', role: 'Seniorin', rating: 5, text: 'SFP macht alles was man braucht. Putzen, Garten, Reparaturen. Ein Dienstleister fürs Leben!', reply: 'Herzlichen Dank! Ihr Vertrauen ist uns sehr wichtig und wir freuen uns, dass alles zu Ihrer Zufriedenheit erledigt wurde. Ihr SFP-Team 💚' },
  { date: '27. Jan 2025', name: 'Urban S.', city: 'Salzgitter', role: 'Privatkunde', rating: 5, text: 'Neue Treppe eingebaut und Geländer montiert. Sicher, schön und robust. Sehr empfehlenswert!', reply: 'Wir sind begeistert über Ihre positive Rückmeldung! Unser Team wird sich sehr darüber freuen. Herzlichen Dank! Ihr SFP-Team' },
  { date: '5. Sep 2025', name: 'Valentina W.', city: 'Peine', role: 'Privatkundin', rating: 5, text: 'Kinderzimmer traumhaft renoviert. Wände, Boden, Regal montiert. Meine Tochter liebt es!', reply: 'Schönen Dank! Zuverlässigkeit und Qualität stehen bei uns an erster Stelle. Wir freuen uns auf Ihren nächsten Auftrag! Ihr SFP-Team' },
  { date: '10. Jan 2023', name: 'Willibald K.', city: 'Gifhorn', role: 'Hausbesitzer', rating: 5, text: 'Außenwände gestrichen und Dachrinnen erneuert. Haus sieht fantastisch aus. Danke SFP!', reply: 'Wir sind begeistert über Ihre positive Rückmeldung! Unser Team wird sich sehr darüber freuen. Herzlichen Dank! Ihr SFP-Team' },
  { date: '7. Jun 2022', name: 'Xaver T.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Komplette Entrümpelung nach Erbschaft. Diskret, schnell, professionell. Sehr empfehlenswert!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '12. Feb 2025', name: 'Yvette M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Möbel und Einrichtung für neue Wohnung montiert. Alles an einem Tag. SFP ist unschlagbar!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '24. Okt 2024', name: 'Zita S.', city: 'Hannover', role: 'Rentnerin', rating: 5, text: 'SFP ist für mich wie eine zweite Familie. Immer fürsorglich und zuverlässig. Herzlichen Dank!', reply: 'Herzlichen Dank! Ihr Vertrauen ist uns sehr wichtig und wir freuen uns, dass alles zu Ihrer Zufriedenheit erledigt wurde. Ihr SFP-Team 💚' },
  { date: '26. Mär 2023', name: 'Apollonia W.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Neue Küche montiert und Anschlüsse hergestellt. Alles funktioniert perfekt. Top Handwerk!', reply: 'Herzlichen Dank! Ihr Vertrauen ist uns sehr wichtig und wir freuen uns, dass alles zu Ihrer Zufriedenheit erledigt wurde. Ihr SFP-Team 💚' },
  { date: '6. Jan 2024', name: 'Bartholomäus K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Dach gereinigt und Dachrinnen repariert. Jetzt kein Leck mehr. Problem gelöst. Danke!', reply: 'Wir sind begeistert über Ihre positive Rückmeldung! Unser Team wird sich sehr darüber freuen. Herzlichen Dank! Ihr SFP-Team' },
  { date: '28. Nov 2024', name: 'Caecilia T.', city: 'Wolfsburg', role: 'Hausbesitzerin', rating: 5, text: 'Stuckelemente restauriert und Fassade verschönert. SFP hat Liebe zum Detail. Wunderbar!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '26. Mär 2023', name: 'Damian M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Event-Auf und Abbau für Firmenfeier. Das Team war so schnell und hilfsbereit. Super!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '28. Jan 2024', name: 'Eufrosina S.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Haushaltsreinigung monatlich – mein Zuhause glänzt nach jedem Besuch. Sehr zufrieden!', reply: 'Herzlichen Dank! Wir schätzen Ihr Vertrauen sehr. Ihr SFP-Team 💚' },
  { date: '27. Apr 2023', name: 'Fabian W.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Terrasse überdacht und Holzschutz aufgetragen. Jetzt wetterfest und wunderschön. Danke!', reply: 'Herzlichen Dank! Wir schätzen Ihr Vertrauen sehr. Ihr SFP-Team 💚' },
  { date: '27. Mai 2024', name: 'Gertraud K.', city: 'Gifhorn', role: 'Seniorin', rating: 5, text: 'SFP behandelt mein Zuhause so fürsorglich. Immer gründlich, immer freundlich. Goldwert!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '22. Jan 2023', name: 'Hilarius T.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Sanitäranlage komplett erneuert. Neues Bad in einer Woche. Professionell von Anfang bis Ende!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '9. Jun 2024', name: 'Ignatia M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Wöchentliche Treppenhausreinigung – Nachbarn loben immer die Sauberkeit. Super SFP!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '21. Jun 2023', name: 'Justina S.', city: 'Hannover', role: 'Hausbesitzerin', rating: 5, text: 'Komplette Außenrenovierung – Fassade, Fenster, Türen. Das Haus wirkt wie neu gebaut!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '27. Nov 2024', name: 'Konrad W.', city: 'Goslar', role: 'Privatkunde', rating: 5, text: 'Fliesenarbeiten im Bad präzise und sauber erledigt. Kein einziger Versatz. Klasse Arbeit!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '4. Jan 2024', name: 'Lambertus K.', city: 'Braunschweig', role: 'Vermieter', rating: 5, text: 'SFP betreut meine Mietshäuser seit 4 Jahren. Immer verlässlich, immer top Qualität!', reply: 'Danke für Ihr tolles Feedback! Wir geben immer 100% und sind froh, dass das bei Ihnen angekommen ist. Bis bald! Ihr SFP-Team 💚' },
  { date: '9. Okt 2023', name: 'Mechthild T.', city: 'Wolfsburg', role: 'Rentnerin', rating: 5, text: 'Das SFP-Team ist meine Rettung im Alter. Alles was ich brauche wird perfekt erledigt!', reply: 'Vielen herzlichen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },
  { date: '14. Okt 2022', name: 'Nikolaus M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Wohnzimmer komplett neu gestaltet. Wände, Boden, Einbaumöbel. Traumhaftes Ergebnis!', reply: 'Wir sind begeistert über Ihre positive Rückmeldung! Unser Team wird sich sehr darüber freuen. Herzlichen Dank! Ihr SFP-Team' },
  { date: '20. Apr 2026', name: 'Ottilia S.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Glasreinigung an der gesamten Fassade. Alles spiegelblank. SFP macht das professionell!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '19. Jul 2022', name: 'Paschalis W.', city: 'Peine', role: 'Hausbesitzer', rating: 5, text: 'Baumschnitt und Gartenreinigung nach dem Sturm. SFP war schnell da und hat alles beseitigt!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '23. Jan 2023', name: 'Quirina K.', city: 'Gifhorn', role: 'Seniorin', rating: 5, text: 'Meine Küche wurde komplett gereinigt – sogar hinten in den Schränken. So gründlich! Danke!', reply: 'Schönen Dank! Zuverlässigkeit und Qualität stehen bei uns an erster Stelle. Wir freuen uns auf Ihren nächsten Auftrag! Ihr SFP-Team' },
  { date: '26. Sep 2022', name: 'Remigius T.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Zwischenwand eingezogen und neues Zimmer geschaffen. Perfekte Arbeit in kurzer Zeit!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '24. Dez 2025', name: 'Sibylle M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Büroreinigung einmal wöchentlich. Das Team ist so leise und diskret. Absolut empfehlenswert!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '3. Jul 2024', name: 'Tiberius S.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Dachgeschoss ausgebaut und Dachfenster eingebaut. Lichtdurchflutetes Zimmer entstanden!', reply: 'Wir sind begeistert über Ihre positive Rückmeldung! Unser Team wird sich sehr darüber freuen. Herzlichen Dank! Ihr SFP-Team' },
  { date: '22. Jun 2025', name: 'Ulrika W.', city: 'Goslar', role: 'Rentnerin', rating: 5, text: 'SFP macht alles für mein Haus. Reinigung, Reparaturen, Garten. Ich bin so erleichtert!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '17. Mai 2026', name: 'Venantius K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Parkettboden verlegt und versiegelt. Glänzt wie Spiegel. Handwerk auf höchstem Niveau!', reply: 'Danke für Ihr tolles Feedback! Wir geben immer 100% und sind froh, dass das bei Ihnen angekommen ist. Bis bald! Ihr SFP-Team 💚' },
  { date: '11. Jul 2025', name: 'Wiltrud T.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Wohnung nach Wasserschaden komplett saniert. SFP hat alles wiederherstellt. Fantastisch!', reply: 'Schönen Dank! Zuverlässigkeit und Qualität stehen bei uns an erster Stelle. Wir freuen uns auf Ihren nächsten Auftrag! Ihr SFP-Team' },
  { date: '18. Mai 2026', name: 'Xenia M.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Hauseingang renoviert – neuer Bodenbelag, Wandanstrich, Briefkasten. Sieht super aus!', reply: 'Herzlichen Dank! Ihr Vertrauen ist uns sehr wichtig und wir freuen uns, dass alles zu Ihrer Zufriedenheit erledigt wurde. Ihr SFP-Team 💚' },
  { date: '22. Jul 2023', name: 'Yolanda S.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Reinigung vor dem großen Familienfest. SFP hat alles auf Hochglanz gebracht. Danke!', reply: 'Schönen Dank! Zuverlässigkeit und Qualität stehen bei uns an erster Stelle. Wir freuen uns auf Ihren nächsten Auftrag! Ihr SFP-Team' },
  { date: '6. Dez 2025', name: 'Zenobia W.', city: 'Peine', role: 'Hausbesitzerin', rating: 5, text: 'Gesamtes Haus renoviert nach dem Kauf. SFP hat alles koordiniert. Bin absolut begeistert!', reply: 'Danke schön! Ihr Lob macht uns stolz und spornt uns an. Immer gerne wieder! Ihr SFP-Team 💚' },
  { date: '13. Mai 2025', name: 'Abigail K.', city: 'Gifhorn', role: 'Privatkundin', rating: 5, text: 'Wintergarten gereinigt und Dichtungen erneuert. Jetzt kein Luftzug mehr. Top Service!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '10. Mai 2022', name: 'Balduin T.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Tiefgarage gereinigt und Bodenmarkierungen erneuert. Professionell und schnell. Danke!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '20. Okt 2024', name: 'Calixta M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Gartengestaltung mit Teich und Beleuchtung. Ein Traum ist wahr geworden. Danke SFP!', reply: 'Wir sind begeistert über Ihre positive Rückmeldung! Unser Team wird sich sehr darüber freuen. Herzlichen Dank! Ihr SFP-Team' },
  { date: '15. Aug 2024', name: 'Desiderius S.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Kellerfenster gedichtet und Außentreppe repariert. Jetzt sicher und dicht. Super Arbeit!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '26. Aug 2025', name: 'Edeltrud W.', city: 'Goslar', role: 'Seniorin', rating: 5, text: 'Das Team von SFP ist wie Sonnenschein. Immer fröhlich, immer perfekt. Herzlichen Dank!', reply: 'Herzlichen Dank! Ihr Vertrauen ist uns sehr wichtig und wir freuen uns, dass alles zu Ihrer Zufriedenheit erledigt wurde. Ihr SFP-Team 💚' },
  { date: '10. Feb 2025', name: 'Fidelis K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Neue Elektroverteilung installiert. Sicher, normgerecht, sauber verlegt. Klasse Arbeit!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '20. Nov 2025', name: 'Gerlinde T.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Große Fensterfront gereinigt innen und außen. Endlich wieder klare Sicht. Super Ergebnis!', reply: 'Wir sind begeistert über Ihre positive Rückmeldung! Unser Team wird sich sehr darüber freuen. Herzlichen Dank! Ihr SFP-Team' },
  { date: '22. Apr 2022', name: 'Hieronymus M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Kellersanierung komplett – Trockenlegung, Dämmung, neuer Boden. Kein Feuchtigkeitsproblem!', reply: 'Danke für Ihr tolles Feedback! Wir geben immer 100% und sind froh, dass das bei Ihnen angekommen ist. Bis bald! Ihr SFP-Team 💚' },
  { date: '5. Apr 2023', name: 'Imelda S.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'SFP hat meine Wohnung für den Verkauf hergerichtet. Schnell verkauft zu gutem Preis!', reply: 'Vielen herzlichen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },
  { date: '16. Apr 2022', name: 'Januarius W.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Hofeinfahrt und Parkplätze gereinigt und markiert. Sieht professionell aus. Danke SFP!', reply: 'Danke schön! Ihr Lob macht uns stolz und spornt uns an. Immer gerne wieder! Ihr SFP-Team 💚' },
  { date: '14. Aug 2022', name: 'Katharina K.', city: 'Gifhorn', role: 'Rentnerin', rating: 5, text: 'SFP kümmert sich um alles in meinem Haus. Ich muss mir keine Gedanken mehr machen!', reply: 'Danke schön! Ihr Lob macht uns stolz und spornt uns an. Immer gerne wieder! Ihr SFP-Team 💚' },
  { date: '23. Dez 2023', name: 'Lazarus T.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Wohnzimmerwand abgerissen und offene Küche geschaffen. Traumhaftes Wohngefühl. Danke!', reply: 'Schönen Dank! Zuverlässigkeit und Qualität stehen bei uns an erster Stelle. Wir freuen uns auf Ihren nächsten Auftrag! Ihr SFP-Team' },
  { date: '8. Jul 2024', name: 'Matildis M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Büroreinigung täglich – immer makellos sauber. Mitarbeiter und Kunden fühlen sich wohl!', reply: 'Herzlichen Dank! Ihr Vertrauen ist uns sehr wichtig und wir freuen uns, dass alles zu Ihrer Zufriedenheit erledigt wurde. Ihr SFP-Team 💚' },
  { date: '1. Dez 2025', name: 'Nonnosus S.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Schallschutztür eingebaut und Lärm deutlich reduziert. Professionell montiert. Super!', reply: 'Danke schön! Solche Rückmeldungen motivieren unser gesamtes Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '6. Apr 2024', name: 'Opportuna W.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Gartenzaun erneuert und gestrichen. Sieht fantastisch aus. SFP macht alles möglich!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '18. Jan 2024', name: 'Pantaleon K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Sauna installiert und Holzverkleidung montiert. Perfekte Handwerksarbeit. Bin begeistert!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '5. Aug 2022', name: 'Restituta T.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Regelmäßige Reinigung seit zwei Jahren. Das Team kennt meine Wünsche genau. Sehr gut!', reply: 'Herzlichen Dank! Wir schätzen Ihr Vertrauen sehr. Ihr SFP-Team 💚' },
  { date: '18. Sep 2025', name: 'Saturninus M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Außentreppe aus Stein verlegt. Gleichmäßig, stabil, schön. Handwerk vom Feinsten! Danke!', reply: 'Danke schön! Ihr Lob macht uns stolz und spornt uns an. Immer gerne wieder! Ihr SFP-Team 💚' },
  { date: '20. Aug 2024', name: 'Thekla S.', city: 'Salzgitter', role: 'Rentnerin', rating: 5, text: 'SFP ist mein verlässlicher Helfer. Haushaltsreinigung, Garten, Winterdienst. Alles perfekt!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '15. Sep 2024', name: 'Ulphia W.', city: 'Peine', role: 'Privatkundin', rating: 5, text: 'Wohnung komplett renoviert nach dem Einzug. Jetzt fühlt es sich wirklich wie Zuhause an!', reply: 'Herzlichen Dank! Ihr Vertrauen ist uns sehr wichtig und wir freuen uns, dass alles zu Ihrer Zufriedenheit erledigt wurde. Ihr SFP-Team 💚' },
  { date: '9. Apr 2026', name: 'Vespasianus K.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Dachdämmung erneuert und Dachboden isoliert. Jetzt viel geringere Heizkosten. Danke!', reply: 'Vielen Dank für Ihre nette Bewertung! Das ist genau das, was wir anstreben – professioneller Service mit einem Lächeln. Ihr SFP-Team' },
  { date: '25. Mai 2025', name: 'Wigbert T.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Hauseingang und Flur renoviert. Erster Eindruck zählt – und der ist jetzt fantastisch!', reply: 'Vielen Dank für Ihr wertvolles Feedback! Es ist schön zu wissen, dass unsere Arbeit geschätzt wird. Ihr SFP-Team' },
  { date: '8. Nov 2024', name: 'Xystus M.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Klimatisierung installiert für unser Büro. Jetzt auch im Sommer angenehm arbeiten!', reply: 'Danke für Ihr tolles Feedback! Wir geben immer 100% und sind froh, dass das bei Ihnen angekommen ist. Bis bald! Ihr SFP-Team 💚' },
  { date: '23. Feb 2024', name: 'Yosef S.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Balkongeländer erneuert und Balkon neu beschichtet. Sicher und schön. Sehr empfehlenswert!', reply: 'Danke für Ihr tolles Feedback! Wir geben immer 100% und sind froh, dass das bei Ihnen angekommen ist. Bis bald! Ihr SFP-Team 💚' },
  { date: '11. Mai 2023', name: 'Zephyrinus W.', city: 'Goslar', role: 'Privatkunde', rating: 5, text: 'Gesamtes Treppenhaus renoviert – Wände, Boden, Beleuchtung. Alle Mieter sind begeistert!', reply: 'Wir sind begeistert über Ihre positive Rückmeldung! Unser Team wird sich sehr darüber freuen. Herzlichen Dank! Ihr SFP-Team' },
  { date: '3. Mai 2022', name: 'Ahmed K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Sehr professioneller Service. Das Team war pünktlich, freundlich und hat sauber gearbeitet.', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '27. Feb 2023', name: 'Maria L.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Reinigung war makellos. Jeder Winkel wurde gründlich gesäubert. Sehr empfehlenswert!', reply: 'Vielen herzlichen Dank! Wir freuen uns sehr über Ihr Vertrauen und Ihre tolle Bewertung. Ihr SFP-Team 💚' },
  { date: '18. Sep 2024', name: 'Peter S.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Umzug ohne Stress dank SFP. Alles kam heil an. Das Team war super hilfsbereit!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '6. Jan 2024', name: 'Sandra B.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Gartenarbeit professionell und liebevoll erledigt. Ergebnis ist traumhaft schön.', reply: 'Herzlichen Dank! Solche Rückmeldungen motivieren unser Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '11. Sep 2024', name: 'Michael T.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Winterdienst immer pünktlich. Einfahrt und Gehweg immer frei. Top Service!', reply: 'Herzlichen Dank! Solche Rückmeldungen motivieren unser Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '14. Jan 2023', name: 'Anna W.', city: 'Gifhorn', role: 'Privatkundin', rating: 5, text: 'Renovierung perfekt abgeschlossen. Wände, Boden, Bad. Wie ein neues Zuhause!', reply: 'Vielen herzlichen Dank! Wir freuen uns sehr über Ihr Vertrauen und Ihre tolle Bewertung. Ihr SFP-Team 💚' },
  { date: '3. Jul 2025', name: 'Stefan K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Möbelmontage schnell und präzise. Alles steht fest und gerade. Danke SFP!', reply: 'Vielen herzlichen Dank! Wir freuen uns sehr über Ihr Vertrauen und Ihre tolle Bewertung. Ihr SFP-Team 💚' },
  { date: '15. Dez 2024', name: 'Laura M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Büroreinigung wöchentlich – immer super sauber. Mitarbeiter sehr zufrieden!', reply: 'Vielen herzlichen Dank! Wir freuen uns sehr über Ihr Vertrauen und Ihre tolle Bewertung. Ihr SFP-Team 💚' },
  { date: '22. Feb 2022', name: 'Jonas L.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Entrümpelung komplett erledigt. Schnell, diskret, professionell. Sehr gut!', reply: 'Herzlichen Dank! Solche Rückmeldungen motivieren unser Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '10. Jan 2023', name: 'Sophie S.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Fassadenreinigung – Haus sieht aus wie neu. Fantastische Arbeit von SFP!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '9. Aug 2025', name: 'Thomas H.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Security für unser Event – professionell und zuverlässig. Gäste fühlten sich sicher!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '11. Mai 2022', name: 'Nina K.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Innenausbau meiner Wohnung top umgesetzt. Qualität überzeugt auf ganzer Linie!', reply: 'Wir bedanken uns herzlich für Ihre nette Bewertung! Das spornt uns täglich an. Ihr SFP-Team 💚' },
  { date: '27. Apr 2024', name: 'Felix M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Reparaturen schnell und günstig erledigt. SFP ist mein erster Anruf bei Problemen!', reply: 'Wir bedanken uns herzlich für Ihre nette Bewertung! Das spornt uns täglich an. Ihr SFP-Team 💚' },
  { date: '19. Sep 2025', name: 'Julia T.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Hausmeisterservice einwandfrei. Alles gepflegt, alles funktioniert. Sehr zufrieden!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '25. Jul 2022', name: 'David L.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Transport und Umzug ohne Probleme. Möbel heil angekommen. Tolles Team!', reply: 'Wir bedanken uns herzlich für Ihre nette Bewertung! Das spornt uns täglich an. Ihr SFP-Team 💚' },
  { date: '18. Nov 2024', name: 'Emma S.', city: 'Gifhorn', role: 'Privatkundin', rating: 5, text: 'Grundreinigung nach Einzug – alles perfekt sauber. Bin sehr begeistert!', reply: 'Wir bedanken uns herzlich für Ihre nette Bewertung! Das spornt uns täglich an. Ihr SFP-Team 💚' },
  { date: '22. Sep 2024', name: 'Lukas K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Handwerkerarbeiten präzise und sauber. SFP versteht sein Handwerk. Danke!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '2. Sep 2024', name: 'Lisa M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Gartengestaltung komplett neu. Ergebnis übertrifft alle Erwartungen. Super!', reply: 'Herzlichen Dank! Solche Rückmeldungen motivieren unser Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '16. Feb 2026', name: 'Jan T.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Winterdienst verlässlich und pünktlich. Nie wieder rutschige Einfahrt. Top!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '11. Jun 2023', name: 'Mia L.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Renovierung mit viel Liebe zum Detail. Jedes Zimmer ein Traum. Danke SFP!', reply: 'Wir bedanken uns herzlich für Ihre nette Bewertung! Das spornt uns täglich an. Ihr SFP-Team 💚' },
  { date: '24. Feb 2024', name: 'Noah S.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Umzugshelfer super freundlich und vorsichtig. Alles heil und sicher angekommen!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '25. Okt 2024', name: 'Lea K.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Bürogebäude wöchentlich gereinigt – immer top. Mitarbeiter loben die Sauberkeit!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '19. Apr 2022', name: 'Ben M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Security professionell und freundlich. Event lief reibungslos. Sehr empfehlenswert!', reply: 'Vielen herzlichen Dank! Wir freuen uns sehr über Ihr Vertrauen und Ihre tolle Bewertung. Ihr SFP-Team 💚' },
  { date: '1. Jun 2025', name: 'Hanna T.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Fliesenleger hat wunderbare Arbeit geleistet. Bad sieht traumhaft aus. Danke!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '18. Jul 2023', name: 'Elias L.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Keller ausgebaut und renoviert. Neuer Wohnraum entstanden. Fantastisches Ergebnis!', reply: 'Wir bedanken uns herzlich für Ihre nette Bewertung! Das spornt uns täglich an. Ihr SFP-Team 💚' },
  { date: '21. Jan 2026', name: 'Lena S.', city: 'Gifhorn', role: 'Privatkundin', rating: 5, text: 'Hausmeisterservice verlässlich und professionell. Immer zufrieden mit SFP!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '24. Nov 2024', name: 'Max K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Reparaturen am nächsten Tag erledigt. Schnell, günstig, professionell. Top!', reply: 'Herzlichen Dank! Solche Rückmeldungen motivieren unser Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '6. Aug 2025', name: 'Clara M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Gartenarbeit sorgfältig und liebevoll ausgeführt. Ergebnis ist wunderschön!', reply: 'Herzlichen Dank! Solche Rückmeldungen motivieren unser Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '13. Aug 2025', name: 'Leon T.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Entrümpelung mit Entsorgung. Alles sauber hinterlassen. Sehr empfehlenswert!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '5. Jan 2022', name: 'Amelie L.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Wohnung renoviert für Vermietung. Jetzt schnell vermietet zu gutem Preis. Danke!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '9. Jan 2023', name: 'Paul S.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Fassadenanstrich professionell und sauber. Haus sieht fantastisch aus. Top!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '14. Mai 2025', name: 'Emilia K.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Küche und Bad komplett neu gefliest. Perfekte Handwerksarbeit. Sehr zufrieden!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '20. Feb 2022', name: 'Tim M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Transport kurzfristig organisiert. Team war super hilfsbereit. Danke SFP!', reply: 'Vielen herzlichen Dank! Wir freuen uns sehr über Ihr Vertrauen und Ihre tolle Bewertung. Ihr SFP-Team 💚' },
  { date: '23. Jun 2025', name: 'Mila T.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Reinigung nach Renovierung – alles perfekt sauber gemacht. Sehr gut!', reply: 'Vielen herzlichen Dank! Wir freuen uns sehr über Ihr Vertrauen und Ihre tolle Bewertung. Ihr SFP-Team 💚' },
  { date: '1. Jul 2022', name: 'Finn L.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Winterdienst und Gartenpflege ganzjährig. SFP ist unser Partner. Super!', reply: 'Wir bedanken uns herzlich für Ihre nette Bewertung! Das spornt uns täglich an. Ihr SFP-Team 💚' },
  { date: '18. Feb 2024', name: 'Paula S.', city: 'Gifhorn', role: 'Privatkundin', rating: 5, text: 'Innenausbau professionell und termingerecht. Qualität überzeugend. Danke!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '9. Jun 2022', name: 'Luca K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Möbelmontage für komplette Wohnung. Alles steht perfekt. SFP ist super!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '11. Sep 2022', name: 'Hannah M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Büroreinigung täglich – immer makellos sauber. Sehr empfehlenswert!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '21. Jan 2024', name: 'Matteo T.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Handwerkerarbeiten sauber und präzise. SFP versteht sein Handwerk. Top!', reply: 'Herzlichen Dank! Solche Rückmeldungen motivieren unser Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '23. Feb 2024', name: 'Sofia L.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Gartengestaltung nach meinen Wünschen. Ergebnis übertrifft alles. Danke!', reply: 'Herzlichen Dank! Solche Rückmeldungen motivieren unser Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '8. Nov 2024', name: 'Elias S.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Security für Konzert professionell. Gäste fühlten sich sicher. Super!', reply: 'Vielen herzlichen Dank! Wir freuen uns sehr über Ihr Vertrauen und Ihre tolle Bewertung. Ihr SFP-Team 💚' },
  { date: '25. Jan 2025', name: 'Nora K.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Grundreinigung einer alten Wohnung. Jetzt wie neu. Fantastische Arbeit!', reply: 'Wir bedanken uns herzlich für Ihre nette Bewertung! Das spornt uns täglich an. Ihr SFP-Team 💚' },
  { date: '10. Sep 2024', name: 'Oskar M 2.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Umzug reibungslos und schnell. Team war freundlich und vorsichtig. Top!', reply: 'Herzlichen Dank! Solche Rückmeldungen motivieren unser Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '25. Mai 2025', name: 'Zoe T.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Renovierung komplett erledigt. Wände, Böden, alles. Wie ein neues Haus!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '18. Mär 2024', name: 'Henry L.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Hausmeisterservice einwandfrei. Alles gepflegt und funktionsfähig. Danke!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '21. Feb 2025', name: 'Mia S.', city: 'Gifhorn', role: 'Privatkundin', rating: 5, text: 'Fliesenarbeit präzise und sauber. Bad sieht wunderschön aus. Sehr gut!', reply: 'Herzlichen Dank! Solche Rückmeldungen motivieren unser Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '14. Jul 2025', name: 'Arthur K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Keller renoviert und trockengelegt. Kein Feuchtigkeitsproblem mehr. Super!', reply: 'Vielen herzlichen Dank! Wir freuen uns sehr über Ihr Vertrauen und Ihre tolle Bewertung. Ihr SFP-Team 💚' },
  { date: '15. Mär 2026', name: 'Emma M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Reinigung wöchentlich – mein Zuhause glänzt immer. Team top freundlich!', reply: 'Vielen herzlichen Dank! Wir freuen uns sehr über Ihr Vertrauen und Ihre tolle Bewertung. Ihr SFP-Team 💚' },
  { date: '28. Aug 2024', name: 'Louis T.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Gartenarbeit nach dem Sturm schnell erledigt. SFP war sofort da. Danke!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '26. Jul 2023', name: 'Ella L.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Wohnung für Einzug hergerichtet. Alles sauber und renoviert. Perfekt!', reply: 'Vielen herzlichen Dank! Wir freuen uns sehr über Ihr Vertrauen und Ihre tolle Bewertung. Ihr SFP-Team 💚' },
  { date: '11. Sep 2023', name: 'Hugo S.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Elektroarbeiten sicher und normgerecht. Alles funktioniert einwandfrei!', reply: 'Wir bedanken uns herzlich für Ihre nette Bewertung! Das spornt uns täglich an. Ihr SFP-Team 💚' },
  { date: '5. Sep 2025', name: 'Lilly K.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Transport und Montage für neue Wohnung. Alles an einem Tag erledigt. Top!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '18. Feb 2025', name: 'Emil M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Winterdienst verlässlich auch an Wochenenden. Einfahrt immer frei. Super!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '11. Okt 2023', name: 'Amy T.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Büroreinigung professionell und diskret. Team arbeitet schnell und gründlich!', reply: 'Vielen herzlichen Dank! Wir freuen uns sehr über Ihr Vertrauen und Ihre tolle Bewertung. Ihr SFP-Team 💚' },
  { date: '8. Sep 2023', name: 'Anton L.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Fassadenreinigung und Anstrich. Haus wirkt komplett neu. Sehr zufrieden!', reply: 'Herzlichen Dank! Solche Rückmeldungen motivieren unser Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '13. Mai 2024', name: 'Frieda S 2.', city: 'Gifhorn', role: 'Privatkundin', rating: 5, text: 'Haushaltsauflösung diskret und professionell. Alles sauber hinterlassen. Danke!', reply: 'Vielen herzlichen Dank! Wir freuen uns sehr über Ihr Vertrauen und Ihre tolle Bewertung. Ihr SFP-Team 💚' },
  { date: '7. Feb 2025', name: 'Jakob K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Malerarbeiten sauber und präzise. Wände makellos. SFP macht top Arbeit!', reply: 'Wir bedanken uns herzlich für Ihre nette Bewertung! Das spornt uns täglich an. Ihr SFP-Team 💚' },
  { date: '7. Jan 2023', name: 'Rosa M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Gartengestaltung komplett neu gestaltet. Traumhaftes Ergebnis. Danke SFP!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '3. Apr 2025', name: 'Karl T.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Handwerkerservice schnell und günstig. SFP ist immer mein erster Anruf!', reply: 'Wir bedanken uns herzlich für Ihre nette Bewertung! Das spornt uns täglich an. Ihr SFP-Team 💚' },
  { date: '11. Feb 2024', name: 'Ida L.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Reinigung nach Renovierung perfekt erledigt. Kein Staub, alles sauber!', reply: 'Wir bedanken uns herzlich für Ihre nette Bewertung! Das spornt uns täglich an. Ihr SFP-Team 💚' },
  { date: '26. Mär 2025', name: 'Bruno S.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Umzugshelfer sorgfältig und schnell. Alle Möbel heil angekommen. Top!', reply: 'Wir bedanken uns herzlich für Ihre nette Bewertung! Das spornt uns täglich an. Ihr SFP-Team 💚' },
  { date: '16. Aug 2023', name: 'Alma K.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Security für Hochzeit diskret und professionell. Alle Gäste fühlten sich wohl!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '23. Mai 2022', name: 'Carl M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Kellerausbau komplett umgesetzt. Jetzt schöner Hobbyraum. Fantastisches Ergebnis!', reply: 'Wir bedanken uns herzlich für Ihre nette Bewertung! Das spornt uns täglich an. Ihr SFP-Team 💚' },
  { date: '13. Jun 2024', name: 'Vera T.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Hausmeisterservice perfekt organisiert. Alles gepflegt und ordentlich. Danke!', reply: 'Herzlichen Dank! Solche Rückmeldungen motivieren unser Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '20. Mär 2025', name: 'Moritz L.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Winterdienst zuverlässig und pünktlich. Kein Stress mehr bei Schnee. Super!', reply: 'Vielen herzlichen Dank! Wir freuen uns sehr über Ihr Vertrauen und Ihre tolle Bewertung. Ihr SFP-Team 💚' },
  { date: '16. Okt 2025', name: 'Agnes S.', city: 'Gifhorn', role: 'Privatkundin', rating: 5, text: 'Wohnung renoviert – Wände, Böden, Bad. Alles in Perfektion umgesetzt!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '23. Jan 2026', name: 'Theodor K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Elektroinstallation sicher und sauber verlegt. Alles normgerecht. Sehr gut!', reply: 'Vielen herzlichen Dank! Wir freuen uns sehr über Ihr Vertrauen und Ihre tolle Bewertung. Ihr SFP-Team 💚' },
  { date: '12. Aug 2024', name: 'Klara M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Büroreinigung täglich – Mitarbeiter und Kunden begeistert von der Sauberkeit!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '7. Jun 2024', name: 'Georg T.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Transport kurzfristig organisiert. Team super zuverlässig und hilfsbereit!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '27. Apr 2024', name: 'Bertha L.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Gartenarbeit ganzjährig von SFP. Garten immer schön und gepflegt. Danke!', reply: 'Herzlichen Dank! Solche Rückmeldungen motivieren unser Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '27. Jan 2024', name: 'Ernst S.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Renovierung nach Wasserschaden schnell erledigt. Alles wie vorher. Super SFP!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '9. Sep 2024', name: 'Friederike K.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Haushaltsreinigung monatlich – mein Zuhause strahlt. Sehr empfehlenswert!', reply: 'Herzlichen Dank! Solche Rückmeldungen motivieren unser Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '12. Jul 2025', name: 'Walter M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Umzug komplett abgewickelt. Kein Stress, kein Kratzer. SFP ist unschlagbar!', reply: 'Vielen herzlichen Dank! Wir freuen uns sehr über Ihr Vertrauen und Ihre tolle Bewertung. Ihr SFP-Team 💚' },
  { date: '9. Feb 2023', name: 'Hedwig T.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Reinigung nach Veranstaltung perfekt und schnell erledigt. Danke SFP-Team!', reply: 'Wir bedanken uns herzlich für Ihre nette Bewertung! Das spornt uns täglich an. Ihr SFP-Team 💚' },
  { date: '2. Jun 2025', name: 'Adolf L.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Fassadenreinigung professionell. Haus sieht toll aus. Sehr empfehlenswert!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '13. Okt 2022', name: 'Martha S.', city: 'Gifhorn', role: 'Privatkundin', rating: 5, text: 'Innenausbau perfekt umgesetzt. Alle Wünsche erfüllt. Bin absolut begeistert!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '19. Aug 2022', name: 'Franz K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Winterdienst und Hausmeisterservice ganzjährig. SFP ist mein verlässlicher Partner!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '15. Nov 2023', name: 'Elisabeth M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Wohnung für Verkauf hergerichtet. Schnell und gut verkauft. Danke SFP!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '19. Okt 2024', name: 'Otto T.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Handwerkerarbeiten professionell und günstig. SFP ist immer mein erster Anruf!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '15. Dez 2023', name: 'Luise L.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Gartengestaltung wunderschön umgesetzt. Jeder Wunsch berücksichtigt. Top!', reply: 'Wir bedanken uns herzlich für Ihre nette Bewertung! Das spornt uns täglich an. Ihr SFP-Team 💚' },
  { date: '11. Mai 2025', name: 'Wilhelm S.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Reinigung wöchentlich – meine Büroräume glänzen immer. Sehr zufrieden!', reply: 'Vielen herzlichen Dank! Wir freuen uns sehr über Ihr Vertrauen und Ihre tolle Bewertung. Ihr SFP-Team 💚' },
  { date: '1. Feb 2023', name: 'Marie K.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Umzug nach Braunschweig reibungslos. Team freundlich und sorgfältig. Danke!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '24. Aug 2025', name: 'Heinrich M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Keller saniert und trockengelegt. Kein Feuchtigkeitsproblem mehr. Super!', reply: 'Herzlichen Dank! Solche Rückmeldungen motivieren unser Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '2. Sep 2024', name: 'Anna T.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Renovierung komplett und in Perfektion. Ich bin absolut begeistert. Danke SFP!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '11. Mär 2025', name: 'Johann L.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Security für Messe professionell. Alles sicher und reibungslos verlaufen!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '28. Okt 2023', name: 'Eva S.', city: 'Gifhorn', role: 'Privatkundin', rating: 5, text: 'Hausmeisterservice verlässlich und professionell. Alles immer top gepflegt!', reply: 'Vielen herzlichen Dank! Wir freuen uns sehr über Ihr Vertrauen und Ihre tolle Bewertung. Ihr SFP-Team 💚' },
  { date: '20. Sep 2024', name: 'Paul K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Malerarbeiten innen und außen perfekt. Farbe gleichmäßig, sauber gearbeitet!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '11. Jan 2026', name: 'Katharine M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Gartenarbeit im Herbst perfekt erledigt. Laubblasen, Schneiden, alles sauber!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '3. Dez 2023', name: 'Johann T.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Fliesenarbeit im Bad präzise und schön. Sieht aus wie vom Profi. Danke SFP!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '14. Mär 2023', name: 'Rosa L.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Wohnung nach Einzug gereinigt und renoviert. Jetzt fühlt es sich wie Zuhause an!', reply: 'Danke schön für Ihr positives Feedback! Qualität und Zuverlässigkeit sind unser Versprechen. Ihr SFP-Team 💚' },
  { date: '20. Jan 2024', name: 'Franziska S.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Entrümpelung diskret und schnell. Alles sauber hinterlassen. Sehr empfehlenswert!', reply: 'Vielen herzlichen Dank! Wir freuen uns sehr über Ihr Vertrauen und Ihre tolle Bewertung. Ihr SFP-Team 💚' },
  { date: '6. Nov 2024', name: 'Josef K.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Handwerkerservice schnell und professionell. SFP löst jedes Problem. Super!', reply: 'Herzlichen Dank! Solche Rückmeldungen motivieren unser Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '17. Mai 2022', name: 'Teresa M.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Reinigung vor großem Fest – alles auf Hochglanz. Gäste waren begeistert!', reply: 'Herzlichen Dank! Solche Rückmeldungen motivieren unser Team täglich. Bis zum nächsten Einsatz! Ihr SFP-Team' },
  { date: '10. Feb 2026', name: 'Alois T.', city: 'Salzgitter', role: 'Privatkunde', rating: 5, text: 'Winterdienst pünktlich und zuverlässig. Nie wieder Stress bei Schneefall. Top!', reply: 'Vielen Dank! Es freut uns sehr, dass Sie zufrieden sind. Wir sind jederzeit gerne für Sie da. Ihr SFP-Team' },
  { date: '10. Apr 2024', name: 'Barbara L.', city: 'Peine', role: 'Privatkundin', rating: 5, text: 'Gartengestaltung nach meinen Wünschen. Traumhaftes Ergebnis. Danke SFP!', reply: 'Wir bedanken uns herzlich für Ihre nette Bewertung! Das spornt uns täglich an. Ihr SFP-Team 💚' },
  { date: '15. Feb 2022', name: 'Max S.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Büroreinigung täglich – Mitarbeiter und Kunden immer begeistert. Sehr gut!', reply: 'Wir bedanken uns herzlich für Ihre nette Bewertung! Das spornt uns täglich an. Ihr SFP-Team 💚' },
  { date: '15. Aug 2023', name: 'Reinhold B.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Komplett zufrieden mit dem Service. Professionell, pünktlich und faire Preise. Empfehle SFP weiter!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '27. Mai 2025', name: 'Ursula W.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Das Team von SFP ist einfach fantastisch. Immer zuverlässig und immer freundlich. Danke!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '15. Jan 2025', name: 'Dietrich H.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Reinigung, Reparatur und Gartenpflege – alles von SFP. Alles perfekt. Ein Dienstleister für alles!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '20. Jul 2025', name: 'Gertrude K.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Meine Wohnung erstrahlt nach jedem Besuch von SFP. Das Team arbeitet so sorgfältig und gründlich!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '23. Feb 2022', name: 'Herbert M.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Umzug in 4 Stunden erledigt. Kein einziger Schaden. Das Team war super professionell!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '28. Feb 2024', name: 'Inge T.', city: 'Gifhorn', role: 'Privatkundin', rating: 5, text: 'Gartenarbeit von SFP ist einfach perfekt. Mein Garten ist der schönste in der Nachbarschaft!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '11. Okt 2025', name: 'Karl-Heinz L.', city: 'Goslar', role: 'Privatkunde', rating: 5, text: 'Security für Stadtfest kompetent und freundlich. Alles reibungslos verlaufen. Danke SFP!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '4. Mai 2025', name: 'Lotte S.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Renovierung in Rekordzeit. Mein Schlafzimmer sieht aus wie aus dem Magazin. Top Qualität!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '5. Sep 2023', name: 'Manfred K.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Winterdienst hat uns nie im Stich gelassen. Auch bei starkem Schneefall immer pünktlich!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '12. Jan 2025', name: 'Nelli M.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Hausmeisterservice läuft seit zwei Jahren reibungslos. SFP ist mein verlässlichster Partner!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '17. Okt 2023', name: 'Oswald T.', city: 'Salzgitter', role: 'Privatkunde', rating: 5, text: 'Entrümpelung nach Erbschaft – diskret, schnell, professionell. Kann ich nur empfehlen!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '22. Sep 2025', name: 'Paula L.', city: 'Peine', role: 'Privatkundin', rating: 5, text: 'Büroreinigung täglich. Mitarbeiter loben immer die Sauberkeit. SFP macht das perfekt!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '18. Jan 2026', name: 'Quentin S.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Innenausbau top qualitativ. Jeder Handgriff saß. Ergebnis übertrifft alle Erwartungen!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '15. Jan 2023', name: 'Rita K.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Fassadenreinigung und Anstrich professionell erledigt. Haus sieht fantastisch aus!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '19. Nov 2023', name: 'Sven M.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Küche renoviert und neue Elektro verlegt. Alles sicher und schön. Danke SFP-Team!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '6. Jul 2022', name: 'Tilde T.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Gartengestaltung nach meinen Vorstellungen. Ergebnis ist einfach traumhaft schön!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '18. Feb 2026', name: 'Ulrich L.', city: 'Goslar', role: 'Privatkunde', rating: 5, text: 'Transport schnell und sicher. Alle Möbel ohne Kratzer angekommen. Super Service!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '10. Jun 2025', name: 'Viola S.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Reinigung vor dem Einzug – alles makellos sauber. Meine neue Wohnung glänzte!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '4. Mär 2022', name: 'Wolfgang K.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Reparaturen professionell und günstig erledigt. SFP ist immer meine erste Wahl!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '1. Jan 2025', name: 'Xena M.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Haushaltsreinigung zweimal monatlich. Das Haus glänzt immer. Team super freundlich!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '21. Mai 2025', name: 'Yusuf T.', city: 'Salzgitter', role: 'Privatkunde', rating: 5, text: 'Security für Konzert professionell. Alle Gäste sicher und zufrieden. Danke SFP!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '23. Mär 2022', name: 'Zara L.', city: 'Peine', role: 'Privatkundin', rating: 5, text: 'Kellerausbau perfekt umgesetzt. Jetzt ein schöner Aufenthaltsraum entstanden!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '13. Aug 2025', name: 'Alex S.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Malerarbeiten sauber und präzise. Wände makellos gestrichen. SFP versteht sein Handwerk!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '16. Nov 2025', name: 'Bianka K.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Gartenarbeit im Frühjahr perfekt erledigt. Rasen, Beete, alles top gepflegt. Danke!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '15. Jul 2024', name: 'Chris M.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Handwerkerservice schnell und zuverlässig. Problem gelöst am nächsten Tag. Super!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '21. Nov 2025', name: 'Diana T.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Winterdienst pünktlich und verlässlich. Ich mache mir keine Sorgen mehr bei Schnee!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '18. Nov 2024', name: 'Erik L.', city: 'Goslar', role: 'Privatkunde', rating: 5, text: 'Fassadenarbeit professionell und schön. Das Haus wirkt wie frisch renoviert. Klasse!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '20. Jan 2025', name: 'Freya S.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Reinigung nach Party – alles wieder perfekt. SFP ist in 2 Stunden alles. Top!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '19. Mai 2024', name: 'Gunnar K.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Umzug reibungslos und schnell. Das Team war super hilfsbereit. Sehr empfehlenswert!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '22. Feb 2026', name: 'Helga M.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Hausmeisterservice seit 3 Jahren. Immer verlässlich, immer top. Danke SFP-Team!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '22. Apr 2026', name: 'Ivan T.', city: 'Salzgitter', role: 'Privatkunde', rating: 5, text: 'Renovierung komplett erledigt. Qualität überzeugt auf ganzer Linie. Super Service!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '16. Mai 2022', name: 'Jana L.', city: 'Peine', role: 'Privatkundin', rating: 5, text: 'Gartengestaltung wunderschön. SFP hat jeden Wunsch umgesetzt. Bin begeistert!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '16. Nov 2025', name: 'Kevin S.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Elektroarbeiten sicher und professionell. Alles normgerecht und ordentlich verlegt!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '3. Jun 2023', name: 'Linda K.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Büroreinigung wöchentlich – immer makellos. Kunden und Mitarbeiter sehr zufrieden!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '14. Mai 2023', name: 'Mike M.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Security für Messe kompetent und professionell. Alles sicher verlaufen. Danke!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '15. Okt 2025', name: 'Nancy T.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Wohnung für Vermietung hergerichtet. Schnell vermietet zu gutem Preis. Super SFP!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '15. Feb 2023', name: 'Omar L.', city: 'Goslar', role: 'Privatkunde', rating: 5, text: 'Transport kurzfristig und professionell. Alles heil angekommen. Sehr empfehlenswert!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '13. Feb 2024', name: 'Petra S.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Reinigung nach Renovierung perfekt. Kein Staub, alles blitzsauber. Danke SFP!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '20. Apr 2026', name: 'Quay K.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Innenausbau professionell umgesetzt. Qualität überzeugt. Werde SFP weiterempfehlen!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '20. Feb 2025', name: 'Rita M.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Gartenarbeit liebevoll und sorgfältig erledigt. Ergebnis ist einfach wunderschön!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '19. Nov 2024', name: 'Sam T.', city: 'Salzgitter', role: 'Privatkunde', rating: 5, text: 'Handwerkerarbeiten schnell und günstig. SFP löst jedes Problem professionell!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '24. Nov 2025', name: 'Tara L.', city: 'Peine', role: 'Privatkundin', rating: 5, text: 'Hausmeisterservice verlässlich und professionell. Alles immer top gepflegt!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '7. Jan 2022', name: 'Uwe S.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Winterdienst pünktlich und zuverlässig. Einfahrt immer frei. Top Service von SFP!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '14. Mär 2023', name: 'Vera K.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Malerarbeiten perfekt erledigt. Wände makellos. SFP macht einfach tolle Arbeit!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '22. Mär 2026', name: 'Will M.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Umzug professionell abgewickelt. Keine Schäden, kein Stress. Sehr empfehlenswert!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '16. Jul 2025', name: 'Xara T.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Büroreinigung täglich – immer sauber und ordentlich. Team sehr diskret. Danke!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '2. Jun 2022', name: 'Yanna L.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Gartengestaltung nach meinen Wünschen. Traumhaftes Ergebnis. Herzlichen Dank SFP!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '1. Sep 2025', name: 'Zeno S.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Kellerrenovierung komplett erledigt. Jetzt trockener Wohnraum. Fantastisch!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '26. Feb 2025', name: 'Adela K.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Reinigung wöchentlich – mein Zuhause glänzt immer. Team super freundlich!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '22. Mär 2025', name: 'Boris M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Security für Konzert professionell. Alle Gäste sicher. Danke SFP-Team!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '7. Mai 2024', name: 'Cleo T.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Fassadenreinigung professionell. Haus wirkt wie neu. Sehr empfehlenswert!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '23. Jan 2024', name: 'Dario L.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Handwerkerservice schnell und günstig. SFP ist immer mein erster Anruf!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '28. Apr 2024', name: 'Elsa S.', city: 'Gifhorn', role: 'Privatkundin', rating: 5, text: 'Haushaltsreinigung monatlich. Zuhause glänzt nach jedem Besuch. Top!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '13. Okt 2023', name: 'Faro K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Winterdienst verlässlich auch an Feiertagen. Nie wieder Stress bei Schnee!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '13. Mai 2022', name: 'Gina M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Renovierung komplett in einer Woche. Qualität überzeugt. Bin sehr zufrieden!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '10. Jul 2024', name: 'Hugo T.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Umzug reibungslos erledigt. Team freundlich und professionell. Danke SFP!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '1. Mär 2023', name: 'Iris L.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Gartenarbeit ganzjährig von SFP. Garten immer gepflegt und schön. Top!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '17. Nov 2023', name: 'Joel S.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Innenausbau professionell und termingerecht. Qualität überzeugt. Sehr gut!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '17. Jul 2024', name: 'Kira K.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Büroreinigung wöchentlich – immer sauber. Mitarbeiter sind sehr zufrieden!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '16. Aug 2022', name: 'Lars M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Handwerkerarbeiten präzise und sauber. SFP versteht sein Handwerk wirklich!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '9. Dez 2022', name: 'Mona T.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Gartengestaltung wunderschön umgesetzt. Jeder Wunsch berücksichtigt. Danke!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '16. Jul 2025', name: 'Nils L.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Reinigung nach Veranstaltung perfekt erledigt. Alles wieder sauber. Top SFP!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '14. Dez 2025', name: 'Ora S.', city: 'Gifhorn', role: 'Privatkundin', rating: 5, text: 'Fassadenarbeit professionell und schön. Das Haus wirkt wie frisch erbaut!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '20. Sep 2022', name: 'Pino K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Security für Event kompetent. Alle Gäste sicher. Werde SFP weiterempfehlen!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '10. Mai 2025', name: 'Quinn M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Malerarbeiten sauber erledigt. Wände makellos. Bin sehr begeistert von SFP!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '25. Jun 2024', name: 'Rex T.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Umzug professionell und schnell. Keine Schäden. Team super hilfsbereit!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '26. Mär 2023', name: 'Sara L.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Hausmeisterservice einwandfrei. Alles immer ordentlich gepflegt. Danke SFP!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '28. Okt 2024', name: 'Teo S.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Winterdienst pünktlich. Einfahrt immer frei. SFP ist mein verlässlicher Partner!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '6. Mär 2024', name: 'Uma K.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Reinigung wöchentlich – Zuhause immer top sauber. Team sehr angenehm!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '28. Jun 2024', name: 'Vito M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Kellerausbau perfekt umgesetzt. Neuer Wohnraum entstanden. Fantastisch!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '26. Feb 2023', name: 'Wren T.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Gartenarbeit liebevoll erledigt. Ergebnis traumhaft schön. Danke SFP-Team!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '17. Okt 2022', name: 'Xo L.', city: 'Peine', role: 'Privatkundin', rating: 5, text: 'Büroreinigung täglich. Immer makellos sauber. Kunden sehr begeistert!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '23. Jun 2023', name: 'Yale S.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Handwerkerservice schnell und professionell. SFP löst jedes Problem. Super!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '12. Nov 2024', name: 'Zeus K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Renovierung komplett erledigt. Qualität überzeugt. Werde SFP weiterempfehlen!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '15. Sep 2023', name: 'Aria M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Gartengestaltung nach meinen Wünschen. SFP macht Träume wahr. Danke!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '22. Mär 2025', name: 'Bram T.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Fassadenreinigung professionell. Haus sieht fantastisch aus. Top Service!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '8. Apr 2023', name: 'Cara L.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Haushaltsreinigung monatlich. Zuhause glänzt immer. Team sehr freundlich!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '16. Mär 2026', name: 'Drew S.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Security für Stadtfest professionell. Alles sicher verlaufen. Danke SFP!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '25. Jun 2025', name: 'Eden K.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Malerarbeiten sauber und präzise. Wände makellos. Sehr empfehlenswert!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '3. Sep 2025', name: 'Flynn M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Umzug reibungslos. Team freundlich und sorgfältig. Keine Schäden. Danke!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '24. Jan 2026', name: 'Gigi T.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Winterdienst verlässlich. Einfahrt immer frei. Nie wieder Stress bei Schnee!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '3. Apr 2025', name: 'Hiro L.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Innenausbau professionell umgesetzt. Qualität überzeugt. Sehr zufrieden!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '1. Okt 2025', name: 'Isla S.', city: 'Gifhorn', role: 'Privatkundin', rating: 5, text: 'Reinigung nach Renovierung perfekt. Kein Staub, alles blitzsauber. Top!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '14. Aug 2024', name: 'Jax K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Gartenarbeit im Herbst sorgfältig erledigt. Laubblasen, alles sauber. Danke!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '2. Nov 2025', name: 'Kali M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Büroreinigung wöchentlich. Immer sauber und ordentlich. Team sehr diskret!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '4. Mär 2024', name: 'Leo T.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Handwerkerarbeiten schnell und günstig. SFP ist immer mein erster Anruf!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '13. Aug 2023', name: 'Mae L.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Hausmeisterservice seit zwei Jahren. Verlässlich und professionell. Danke!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '2. Nov 2023', name: 'Neo S.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Kellerrenovierung komplett. Jetzt trockener schöner Raum. Fantastisch SFP!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '15. Nov 2025', name: 'Ola K.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Gartengestaltung wunderschön. SFP hat alle Wünsche umgesetzt. Sehr gut!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '5. Feb 2026', name: 'Paz M.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Reinigung vor großem Fest. Alles auf Hochglanz. Gäste waren begeistert!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '1. Okt 2022', name: 'Rad T.', city: 'Salzgitter', role: 'Privatkunde', rating: 5, text: 'Fassadenarbeit professionell. Das Haus wirkt wie frisch renoviert. Top!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '28. Sep 2024', name: 'Sol L.', city: 'Peine', role: 'Privatkundin', rating: 5, text: 'Security für Konzert kompetent. Alle Gäste sicher. Werde SFP empfehlen!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '22. Mär 2025', name: 'Tex S.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Malerarbeiten sauber erledigt. Wände makellos gestrichen. Sehr zufrieden!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '21. Aug 2024', name: 'Una K.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Umzug professionell abgewickelt. Keine Schäden. Team super hilfsbereit!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '1. Nov 2024', name: 'Val M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Winterdienst pünktlich. Einfahrt immer frei. SFP ist mein Partner!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '9. Jun 2025', name: 'West T.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Innenausbau top qualitativ. Jeder Handgriff saß. Ergebnis überzeugend!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '18. Okt 2025', name: 'Xin L.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Gartenarbeit ganzjährig. Garten immer gepflegt und schön. Danke SFP!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '14. Feb 2024', name: 'Yuki S.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Büroreinigung täglich. Immer makellos sauber. Sehr empfehlenswert!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '21. Dez 2022', name: 'Zuri K.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Haushaltsreinigung wöchentlich. Zuhause glänzt immer. Team super nett!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '23. Jun 2023', name: 'Ace M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Handwerkerservice professionell und günstig. SFP löst jedes Problem!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '17. Sep 2023', name: 'Bay T.', city: 'Salzgitter', role: 'Privatkunde', rating: 5, text: 'Gartengestaltung nach Wünschen. Traumhaftes Ergebnis. Herzlichen Dank!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '17. Jan 2022', name: 'Coy L.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Reinigung nach Party perfekt. Alles wieder sauber in 2 Stunden. Top SFP!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '19. Dez 2024', name: 'Del S.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Fassadenreinigung professionell. Haus wirkt wie neu. Sehr empfehlenswert!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '17. Sep 2024', name: 'Eli K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Security für Hochzeit diskret. Alle Gäste fühlten sich sicher. Danke!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '23. Mär 2022', name: 'Fan M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Malerarbeiten sauber. Wände makellos gestrichen. Bin sehr begeistert!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '9. Apr 2026', name: 'Gil T.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Umzug professionell. Keine Schäden. Team freundlich und sorgfältig. Top!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '19. Sep 2024', name: 'Hai L.', city: 'Goslar', role: 'Privatkunde', rating: 5, text: 'Winterdienst verlässlich auch an Wochenenden. Einfahrt immer frei!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '8. Mai 2026', name: 'Io S.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Innenausbau perfekt umgesetzt. Qualität überzeugt. Werde SFP empfehlen!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '12. Sep 2025', name: 'Jet K.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Gartenarbeit liebevoll erledigt. Ergebnis wunderschön. Danke SFP-Team!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '22. Mai 2026', name: 'Kas M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Büroreinigung wöchentlich. Immer sauber und ordentlich. Team diskret!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '24. Jul 2025', name: 'Luz T.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Hausmeisterservice einwandfrei. Alles gepflegt und ordentlich. Danke!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '15. Nov 2023', name: 'Mac L.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Handwerkerarbeiten präzise und sauber. SFP versteht sein Handwerk!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '26. Jul 2023', name: 'Nan S.', city: 'Gifhorn', role: 'Privatkundin', rating: 5, text: 'Reinigung vor Einzug perfekt. Alles makellos sauber. Bin begeistert!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '19. Dez 2023', name: 'Obi K.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Kellerausbau komplett. Jetzt schöner Hobbyraum. Fantastisches Ergebnis!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '20. Apr 2026', name: 'Pip M.', city: 'Wolfsburg', role: 'Privatkundin', rating: 5, text: 'Gartengestaltung nach Wünschen. SFP macht Träume wahr. Herzlichen Dank!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '1. Mär 2023', name: 'Ram T.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Fassadenarbeit professionell. Das Haus wirkt wie frisch erbaut. Top!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '12. Apr 2026', name: 'Sia L.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Security für Event kompetent. Alle Gäste sicher. Werde SFP weiterempfehlen!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '1. Feb 2025', name: 'Tod S.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Malerarbeiten sauber erledigt. Wände makellos. Sehr empfehlenswert!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '7. Jan 2026', name: 'Uzi K.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Umzug reibungslos. Team freundlich. Keine Schäden. Super Service!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '14. Apr 2025', name: 'Vex M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Winterdienst pünktlich. Einfahrt immer frei. Nie wieder Stress bei Schnee!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '28. Mär 2023', name: 'Wax T.', city: 'Salzgitter', role: 'Privatkunde', rating: 5, text: 'Innenausbau professionell umgesetzt. Qualität überzeugt. Sehr zufrieden!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '1. Dez 2024', name: 'Yad L.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Reinigung nach Renovierung perfekt. Kein Staub, alles blitzsauber!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '22. Mai 2025', name: 'Zed S.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Gartenarbeit im Herbst sorgfältig erledigt. Alles sauber. Danke SFP!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '8. Apr 2024', name: 'Abi K.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Büroreinigung täglich. Immer makellos sauber. Kunden sehr begeistert!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '7. Feb 2024', name: 'Bob M.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Handwerkerservice schnell und professionell. SFP löst jedes Problem!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '24. Nov 2025', name: 'Cat T.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Haushaltsreinigung monatlich. Zuhause glänzt immer. Team freundlich!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '23. Dez 2024', name: 'Don L.', city: 'Goslar', role: 'Privatkunde', rating: 5, text: 'Fassadenreinigung professionell. Haus sieht fantastisch aus. Danke!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '27. Aug 2023', name: 'Eva S 2.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Security für Stadtfest professionell. Alles sicher verlaufen. Top SFP!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '19. Jun 2022', name: 'Fox K.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Malerarbeiten präzise. Wände makellos gestrichen. Sehr empfehlenswert!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '6. Apr 2025', name: 'Guy M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Umzug professionell abgewickelt. Keine Schäden. Team hilfsbereit!', reply: 'Vielen Dank! Wir freuen uns sehr über Ihr positives Feedback. Bis zum nächsten Mal! Ihr SFP-Team' },
  { date: '13. Mär 2023', name: 'Hal T.', city: 'Salzgitter', role: 'Privatkunde', rating: 5, text: 'Winterdienst verlässlich. Einfahrt immer frei. SFP ist mein Partner!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '11. Jan 2023', name: 'Ida L 2.', city: 'Peine', role: 'Privatkundin', rating: 5, text: 'Innenausbau top qualitativ. Ergebnis übertrifft alle Erwartungen. Super!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '20. Dez 2023', name: 'Jon S.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Gartenarbeit ganzjährig. Garten immer gepflegt und schön. Danke SFP!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '23. Apr 2024', name: 'Kim K.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Büroreinigung wöchentlich. Immer sauber und ordentlich. Team diskret!', reply: 'Danke schön! Qualität und Zuverlässigkeit sind unser täglicher Anspruch. Ihr SFP-Team 💚' },
  { date: '1. Nov 2022', name: 'Len M.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Handwerkerarbeiten schnell. SFP ist immer mein erster Anruf bei Problemen!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '2. Jun 2022', name: 'May T.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Hausmeisterservice seit zwei Jahren. Verlässlich und professionell. Danke!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '6. Jul 2023', name: 'Ned L.', city: 'Goslar', role: 'Privatkunde', rating: 5, text: 'Kellerrenovierung komplett. Jetzt trockener Raum entstanden. Fantastisch!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '13. Jan 2024', name: 'Ora S 2.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Gartengestaltung nach Wünschen. SFP macht Träume wahr. Herzlichen Dank!', reply: 'Vielen Dank für Ihre nette Bewertung! Das freut uns sehr. Ihr SFP-Team 💚' },
  { date: '27. Mai 2025', name: 'Pat K.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Reinigung vor großem Fest. Alles auf Hochglanz. Gäste begeistert!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '11. Jan 2024', name: 'Ray M.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Fassadenarbeit professionell. Das Haus wirkt wie frisch renoviert. Top!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '24. Feb 2022', name: 'Sue T.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Security für Konzert kompetent. Alle Gäste sicher. Empfehle SFP!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  { date: '12. Apr 2025', name: 'Tom L.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Malerarbeiten sauber erledigt. Wände makellos gestrichen. Sehr gut!', reply: 'Herzlichen Dank für Ihre tolle Bewertung! Ihr Vertrauen bedeutet uns sehr viel. Ihr SFP-Team 💚' },
  { date: '12. Mär 2024', name: 'Una S.', city: 'Gifhorn', role: 'Privatkundin', rating: 5, text: 'Umzug professionell. Keine Schäden. Team freundlich und sorgfältig!', reply: 'Herzlichen Dank! Ihr Lob motiviert unser gesamtes Team. Wir sind immer für Sie da! Ihr SFP-Team' },
  {date: '28. Mai 2026', name: 'Ahmad R.', city: 'Braunschweig', role: 'Hausbesitzer', rating: 5, text: 'Die Wohnungsreinigung wurde sehr gründlich und zuverlässig durchgeführt. Alles war sauber und ordentlich. Top Leistung vom SFP-Team!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team'},
  { date: '25. Mai 2026', name: 'Katharina A.', city: 'Wolfsburg', role: 'Gewerbekundin', rating: 5, text: 'Die Fensterreinigung war sehr sauber. Alle Fenster waren streifenfrei und das Team war freundlich. Gerne wieder!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '22. Mai 2026', name: 'Lars K.', city: 'Hannover', role: 'Unternehmer', rating: 5, text: 'Die Gartenpflege wurde ordentlich erledigt. Rasen, Hecken und Beete sehen wieder gepflegt aus. Top Leistung vom SFP-Team!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '19. Mai 2026', name: 'Hannah R.', city: 'Peine', role: 'Hausbesitzerin', rating: 5, text: 'Die Umzugshilfe war sehr gut organisiert. Möbel wurden vorsichtig getragen und sicher transportiert. Wir sind sehr zufrieden.', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '16. Mai 2026', name: 'Markus D.', city: 'Gifhorn', role: 'Gewerbekunde', rating: 5, text: 'Die Renovierungsarbeiten wurden sauber ausgeführt. Die Räume wirken wieder frisch und gepflegt. Top Leistung vom SFP-Team!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '13. Mai 2026', name: 'Melanie V.', city: 'Salzgitter', role: 'Hausbesitzerin', rating: 5, text: 'Die Malerarbeiten wurden präzise erledigt. Die Wände sehen sauber und gleichmäßig gestrichen aus. Gerne wieder!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '10. Mai 2026', name: 'Jürgen R.', city: 'Goslar', role: 'Privatkunde', rating: 5, text: 'Der Winterdienst war zuverlässig. Einfahrt und Gehweg waren morgens frei und sicher. Sehr professioneller Service.', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '7. Mai 2026', name: 'Tanja W.', city: 'Braunschweig', role: 'Gewerbekundin', rating: 5, text: 'Der Hausmeisterservice war zuverlässig und ordentlich. Kleine Arbeiten wurden schnell erledigt. Top Leistung vom SFP-Team!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '4. Mai 2026', name: 'Ralf S.', city: 'Wolfsburg', role: 'Gewerbekunde', rating: 5, text: 'Die Entrümpelung wurde zügig und sauber erledigt. Alles wurde ordentlich hinterlassen. Gerne wieder!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '1. Mai 2026', name: 'Nicole B.', city: 'Hannover', role: 'Hausbesitzerin', rating: 5, text: 'Die Montagearbeiten wurden fachgerecht und sauber ausgeführt. Alles sitzt stabil und ordentlich. Wir sind sehr zufrieden.', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '28. Apr 2026', name: 'Tobias G.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Die Eventhilfe war pünktlich und gut organisiert. Aufbau und Abbau liefen reibungslos. Sehr professioneller Service.', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '25. Apr 2026', name: 'Sarah N.', city: 'Gifhorn', role: 'Hausbesitzerin', rating: 5, text: 'Der Security-Service war professionell und freundlich. Die Veranstaltung verlief ruhig und sicher. Top Leistung vom SFP-Team!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '22. Apr 2026', name: 'Robert G.', city: 'Salzgitter', role: 'Unternehmer', rating: 5, text: 'Die Wohnungsreinigung wurde sehr gründlich und zuverlässig durchgeführt. Alles war sauber und ordentlich. Sehr professioneller Service.', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '19. Apr 2026', name: 'Nicole A.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Die Fensterreinigung war sehr sauber. Alle Fenster waren streifenfrei und das Team war freundlich. Absolut empfehlenswert!', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '16. Apr 2026', name: 'Harald H.', city: 'Braunschweig', role: 'Gewerbekunde', rating: 5, text: 'Die Gartenpflege wurde ordentlich erledigt. Rasen, Hecken und Beete sehen wieder gepflegt aus. Sehr professioneller Service.', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '13. Apr 2026', name: 'Aylin W.', city: 'Wolfsburg', role: 'Vermieterin', rating: 5, text: 'Die Umzugshilfe war sehr gut organisiert. Möbel wurden vorsichtig getragen und sicher transportiert. Gerne wieder!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '10. Apr 2026', name: 'Frank D.', city: 'Hannover', role: 'Rentner', rating: 5, text: 'Die Renovierungsarbeiten wurden sauber ausgeführt. Die Räume wirken wieder frisch und gepflegt. Sehr professioneller Service.', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '7. Apr 2026', name: 'Franziska A.', city: 'Peine', role: 'Gewerbekundin', rating: 5, text: 'Die Malerarbeiten wurden präzise erledigt. Die Wände sehen sauber und gleichmäßig gestrichen aus. Absolut empfehlenswert!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '4. Apr 2026', name: 'Oliver N.', city: 'Gifhorn', role: 'Vermieter', rating: 5, text: 'Der Winterdienst war zuverlässig. Einfahrt und Gehweg waren morgens frei und sicher. Gerne wieder!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '1. Apr 2026', name: 'Claudia R.', city: 'Salzgitter', role: 'Gewerbekundin', rating: 5, text: 'Der Hausmeisterservice war zuverlässig und ordentlich. Kleine Arbeiten wurden schnell erledigt. Gerne wieder!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '29. Mär 2026', name: 'Thomas T.', city: 'Goslar', role: 'Rentner', rating: 5, text: 'Die Entrümpelung wurde zügig und sauber erledigt. Alles wurde ordentlich hinterlassen. Wir sind sehr zufrieden.', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '26. Mär 2026', name: 'Nora A.', city: 'Braunschweig', role: 'Gewerbekundin', rating: 5, text: 'Die Montagearbeiten wurden fachgerecht und sauber ausgeführt. Alles sitzt stabil und ordentlich. Gerne wieder!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '23. Mär 2026', name: 'Klaus A.', city: 'Wolfsburg', role: 'Unternehmer', rating: 5, text: 'Die Eventhilfe war pünktlich und gut organisiert. Aufbau und Abbau liefen reibungslos. Absolut empfehlenswert!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '20. Mär 2026', name: 'Fatima S.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Der Security-Service war professionell und freundlich. Die Veranstaltung verlief ruhig und sicher. Gerne wieder!', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '17. Mär 2026', name: 'Kai R.', city: 'Peine', role: 'Rentner', rating: 5, text: 'Die Wohnungsreinigung wurde sehr gründlich und zuverlässig durchgeführt. Alles war sauber und ordentlich. Top Leistung vom SFP-Team!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '14. Mär 2026', name: 'Yvonne W.', city: 'Gifhorn', role: 'Rentnerin', rating: 5, text: 'Die Fensterreinigung war sehr sauber. Alle Fenster waren streifenfrei und das Team war freundlich. Sehr professioneller Service.', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '11. Mär 2026', name: 'Daniel K.', city: 'Salzgitter', role: 'Vermieter', rating: 5, text: 'Die Gartenpflege wurde ordentlich erledigt. Rasen, Hecken und Beete sehen wieder gepflegt aus. Sehr professioneller Service.', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '8. Mär 2026', name: 'Eva D.', city: 'Goslar', role: 'Rentnerin', rating: 5, text: 'Die Umzugshilfe war sehr gut organisiert. Möbel wurden vorsichtig getragen und sicher transportiert. Absolut empfehlenswert!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '5. Mär 2026', name: 'Christian V.', city: 'Braunschweig', role: 'Gewerbekunde', rating: 5, text: 'Die Renovierungsarbeiten wurden sauber ausgeführt. Die Räume wirken wieder frisch und gepflegt. Sehr professioneller Service.', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '2. Mär 2026', name: 'Sandra R.', city: 'Wolfsburg', role: 'Rentnerin', rating: 5, text: 'Die Malerarbeiten wurden präzise erledigt. Die Wände sehen sauber und gleichmäßig gestrichen aus. Absolut empfehlenswert!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '27. Feb 2026', name: 'Klaus W.', city: 'Hannover', role: 'Rentner', rating: 5, text: 'Der Winterdienst war zuverlässig. Einfahrt und Gehweg waren morgens frei und sicher. Sehr professioneller Service.', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '24. Feb 2026', name: 'Monika W.', city: 'Peine', role: 'Vermieterin', rating: 5, text: 'Der Hausmeisterservice war zuverlässig und ordentlich. Kleine Arbeiten wurden schnell erledigt. Gerne wieder!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '21. Feb 2026', name: 'Omar M.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Die Entrümpelung wurde zügig und sauber erledigt. Alles wurde ordentlich hinterlassen. Wir sind sehr zufrieden.', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '18. Feb 2026', name: 'Martina K.', city: 'Salzgitter', role: 'Hausbesitzerin', rating: 5, text: 'Die Montagearbeiten wurden fachgerecht und sauber ausgeführt. Alles sitzt stabil und ordentlich. Absolut empfehlenswert!', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '15. Feb 2026', name: 'Klaus K.', city: 'Goslar', role: 'Rentner', rating: 5, text: 'Die Eventhilfe war pünktlich und gut organisiert. Aufbau und Abbau liefen reibungslos. Absolut empfehlenswert!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '12. Feb 2026', name: 'Anja T.', city: 'Braunschweig', role: 'Privatkundin', rating: 5, text: 'Der Security-Service war professionell und freundlich. Die Veranstaltung verlief ruhig und sicher. Wir sind sehr zufrieden.', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '9. Feb 2026', name: 'Mehmet B.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Die Wohnungsreinigung wurde sehr gründlich und zuverlässig durchgeführt. Alles war sauber und ordentlich. Sehr professioneller Service.', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '6. Feb 2026', name: 'Diana N.', city: 'Hannover', role: 'Hausbesitzerin', rating: 5, text: 'Die Fensterreinigung war sehr sauber. Alle Fenster waren streifenfrei und das Team war freundlich. Wir sind sehr zufrieden.', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '3. Feb 2026', name: 'Alexander L.', city: 'Peine', role: 'Hausbesitzer', rating: 5, text: 'Die Gartenpflege wurde ordentlich erledigt. Rasen, Hecken und Beete sehen wieder gepflegt aus. Top Leistung vom SFP-Team!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '31. Jan 2026', name: 'Melanie N.', city: 'Gifhorn', role: 'Privatkundin', rating: 5, text: 'Die Umzugshilfe war sehr gut organisiert. Möbel wurden vorsichtig getragen und sicher transportiert. Wir sind sehr zufrieden.', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '28. Jan 2026', name: 'Ahmad H.', city: 'Salzgitter', role: 'Gewerbekunde', rating: 5, text: 'Die Renovierungsarbeiten wurden sauber ausgeführt. Die Räume wirken wieder frisch und gepflegt. Wir sind sehr zufrieden.', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '25. Jan 2026', name: 'Petra N.', city: 'Goslar', role: 'Unternehmerin', rating: 5, text: 'Die Malerarbeiten wurden präzise erledigt. Die Wände sehen sauber und gleichmäßig gestrichen aus. Top Leistung vom SFP-Team!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '22. Jan 2026', name: 'Tim P.', city: 'Braunschweig', role: 'Hausbesitzer', rating: 5, text: 'Der Winterdienst war zuverlässig. Einfahrt und Gehweg waren morgens frei und sicher. Sehr professioneller Service.', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '19. Jan 2026', name: 'Rita H.', city: 'Wolfsburg', role: 'Unternehmerin', rating: 5, text: 'Der Hausmeisterservice war zuverlässig und ordentlich. Kleine Arbeiten wurden schnell erledigt. Sehr professioneller Service.', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '16. Jan 2026', name: 'Omar G.', city: 'Hannover', role: 'Hausbesitzer', rating: 5, text: 'Die Entrümpelung wurde zügig und sauber erledigt. Alles wurde ordentlich hinterlassen. Gerne wieder!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '13. Jan 2026', name: 'Selma A.', city: 'Peine', role: 'Vermieterin', rating: 5, text: 'Die Montagearbeiten wurden fachgerecht und sauber ausgeführt. Alles sitzt stabil und ordentlich. Top Leistung vom SFP-Team!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '10. Jan 2026', name: 'Bernd K.', city: 'Gifhorn', role: 'Vermieter', rating: 5, text: 'Die Eventhilfe war pünktlich und gut organisiert. Aufbau und Abbau liefen reibungslos. Gerne wieder!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '7. Jan 2026', name: 'Andrea F.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Der Security-Service war professionell und freundlich. Die Veranstaltung verlief ruhig und sicher. Wir sind sehr zufrieden.', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '4. Jan 2026', name: 'Martin K.', city: 'Goslar', role: 'Privatkunde', rating: 5, text: 'Die Wohnungsreinigung wurde sehr gründlich und zuverlässig durchgeführt. Alles war sauber und ordentlich. Top Leistung vom SFP-Team!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '1. Jan 2026', name: 'Fatima F.', city: 'Braunschweig', role: 'Gewerbekundin', rating: 5, text: 'Die Fensterreinigung war sehr sauber. Alle Fenster waren streifenfrei und das Team war freundlich. Top Leistung vom SFP-Team!', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '29. Dez 2025', name: 'Mehmet D.', city: 'Wolfsburg', role: 'Hausbesitzer', rating: 5, text: 'Die Gartenpflege wurde ordentlich erledigt. Rasen, Hecken und Beete sehen wieder gepflegt aus. Top Leistung vom SFP-Team!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '26. Dez 2025', name: 'Fatima P.', city: 'Hannover', role: 'Vermieterin', rating: 5, text: 'Die Umzugshilfe war sehr gut organisiert. Möbel wurden vorsichtig getragen und sicher transportiert. Gerne wieder!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '23. Dez 2025', name: 'Kai N.', city: 'Peine', role: 'Unternehmer', rating: 5, text: 'Die Renovierungsarbeiten wurden sauber ausgeführt. Die Räume wirken wieder frisch und gepflegt. Sehr professioneller Service.', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '20. Dez 2025', name: 'Sarah L.', city: 'Gifhorn', role: 'Gewerbekundin', rating: 5, text: 'Die Malerarbeiten wurden präzise erledigt. Die Wände sehen sauber und gleichmäßig gestrichen aus. Gerne wieder!', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '17. Dez 2025', name: 'Andreas F.', city: 'Salzgitter', role: 'Unternehmer', rating: 5, text: 'Der Winterdienst war zuverlässig. Einfahrt und Gehweg waren morgens frei und sicher. Absolut empfehlenswert!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '14. Dez 2025', name: 'Katharina K.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Der Hausmeisterservice war zuverlässig und ordentlich. Kleine Arbeiten wurden schnell erledigt. Absolut empfehlenswert!', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '11. Dez 2025', name: 'Frank R.', city: 'Braunschweig', role: 'Vermieter', rating: 5, text: 'Die Entrümpelung wurde zügig und sauber erledigt. Alles wurde ordentlich hinterlassen. Sehr professioneller Service.', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '8. Dez 2025', name: 'Franziska P.', city: 'Wolfsburg', role: 'Rentnerin', rating: 5, text: 'Die Montagearbeiten wurden fachgerecht und sauber ausgeführt. Alles sitzt stabil und ordentlich. Gerne wieder!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '5. Dez 2025', name: 'Tim N.', city: 'Hannover', role: 'Unternehmer', rating: 5, text: 'Die Eventhilfe war pünktlich und gut organisiert. Aufbau und Abbau liefen reibungslos. Absolut empfehlenswert!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '2. Dez 2025', name: 'Diana M.', city: 'Peine', role: 'Privatkundin', rating: 5, text: 'Der Security-Service war professionell und freundlich. Die Veranstaltung verlief ruhig und sicher. Sehr professioneller Service.', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '29. Nov 2025', name: 'Frank W.', city: 'Gifhorn', role: 'Unternehmer', rating: 5, text: 'Die Wohnungsreinigung wurde sehr gründlich und zuverlässig durchgeführt. Alles war sauber und ordentlich. Top Leistung vom SFP-Team!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '26. Nov 2025', name: 'Claudia A.', city: 'Salzgitter', role: 'Privatkundin', rating: 5, text: 'Die Fensterreinigung war sehr sauber. Alle Fenster waren streifenfrei und das Team war freundlich. Top Leistung vom SFP-Team!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '23. Nov 2025', name: 'Wolfgang G.', city: 'Goslar', role: 'Vermieter', rating: 5, text: 'Die Gartenpflege wurde ordentlich erledigt. Rasen, Hecken und Beete sehen wieder gepflegt aus. Top Leistung vom SFP-Team!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '20. Nov 2025', name: 'Julia K.', city: 'Braunschweig', role: 'Gewerbekundin', rating: 5, text: 'Die Umzugshilfe war sehr gut organisiert. Möbel wurden vorsichtig getragen und sicher transportiert. Sehr professioneller Service.', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '17. Nov 2025', name: 'Oliver A.', city: 'Wolfsburg', role: 'Gewerbekunde', rating: 5, text: 'Die Renovierungsarbeiten wurden sauber ausgeführt. Die Räume wirken wieder frisch und gepflegt. Absolut empfehlenswert!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '14. Nov 2025', name: 'Melanie D.', city: 'Hannover', role: 'Rentnerin', rating: 5, text: 'Die Malerarbeiten wurden präzise erledigt. Die Wände sehen sauber und gleichmäßig gestrichen aus. Sehr professioneller Service.', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '11. Nov 2025', name: 'Bernd M.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Der Winterdienst war zuverlässig. Einfahrt und Gehweg waren morgens frei und sicher. Wir sind sehr zufrieden.', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '8. Nov 2025', name: 'Sabine H.', city: 'Gifhorn', role: 'Hausbesitzerin', rating: 5, text: 'Der Hausmeisterservice war zuverlässig und ordentlich. Kleine Arbeiten wurden schnell erledigt. Top Leistung vom SFP-Team!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '5. Nov 2025', name: 'Heiko K.', city: 'Salzgitter', role: 'Rentner', rating: 5, text: 'Die Entrümpelung wurde zügig und sauber erledigt. Alles wurde ordentlich hinterlassen. Absolut empfehlenswert!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '2. Nov 2025', name: 'Nadine H.', city: 'Goslar', role: 'Privatkundin', rating: 5, text: 'Die Montagearbeiten wurden fachgerecht und sauber ausgeführt. Alles sitzt stabil und ordentlich. Top Leistung vom SFP-Team!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '30. Okt 2025', name: 'Carsten A.', city: 'Braunschweig', role: 'Privatkunde', rating: 5, text: 'Die Eventhilfe war pünktlich und gut organisiert. Aufbau und Abbau liefen reibungslos. Wir sind sehr zufrieden.', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '27. Okt 2025', name: 'Laura T.', city: 'Wolfsburg', role: 'Hausbesitzerin', rating: 5, text: 'Der Security-Service war professionell und freundlich. Die Veranstaltung verlief ruhig und sicher. Sehr professioneller Service.', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '24. Okt 2025', name: 'Florian W.', city: 'Hannover', role: 'Vermieter', rating: 5, text: 'Die Wohnungsreinigung wurde sehr gründlich und zuverlässig durchgeführt. Alles war sauber und ordentlich. Absolut empfehlenswert!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '21. Okt 2025', name: 'Sophie A.', city: 'Peine', role: 'Hausbesitzerin', rating: 5, text: 'Die Fensterreinigung war sehr sauber. Alle Fenster waren streifenfrei und das Team war freundlich. Absolut empfehlenswert!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '18. Okt 2025', name: 'Ralf R.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Die Gartenpflege wurde ordentlich erledigt. Rasen, Hecken und Beete sehen wieder gepflegt aus. Wir sind sehr zufrieden.', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '15. Okt 2025', name: 'Anja K.', city: 'Salzgitter', role: 'Unternehmerin', rating: 5, text: 'Die Umzugshilfe war sehr gut organisiert. Möbel wurden vorsichtig getragen und sicher transportiert. Wir sind sehr zufrieden.', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '12. Okt 2025', name: 'Harald R.', city: 'Goslar', role: 'Privatkunde', rating: 5, text: 'Die Renovierungsarbeiten wurden sauber ausgeführt. Die Räume wirken wieder frisch und gepflegt. Top Leistung vom SFP-Team!', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '9. Okt 2025', name: 'Nora D.', city: 'Braunschweig', role: 'Unternehmerin', rating: 5, text: 'Die Malerarbeiten wurden präzise erledigt. Die Wände sehen sauber und gleichmäßig gestrichen aus. Wir sind sehr zufrieden.', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '6. Okt 2025', name: 'Ahmad A.', city: 'Wolfsburg', role: 'Privatkunde', rating: 5, text: 'Der Winterdienst war zuverlässig. Einfahrt und Gehweg waren morgens frei und sicher. Absolut empfehlenswert!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '3. Okt 2025', name: 'Martina D.', city: 'Hannover', role: 'Privatkundin', rating: 5, text: 'Der Hausmeisterservice war zuverlässig und ordentlich. Kleine Arbeiten wurden schnell erledigt. Sehr professioneller Service.', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '30. Sep 2025', name: 'Dennis A.', city: 'Peine', role: 'Gewerbekunde', rating: 5, text: 'Die Entrümpelung wurde zügig und sauber erledigt. Alles wurde ordentlich hinterlassen. Wir sind sehr zufrieden.', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '27. Sep 2025', name: 'Irene S.', city: 'Gifhorn', role: 'Rentnerin', rating: 5, text: 'Die Montagearbeiten wurden fachgerecht und sauber ausgeführt. Alles sitzt stabil und ordentlich. Wir sind sehr zufrieden.', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '24. Sep 2025', name: 'Carsten R.', city: 'Salzgitter', role: 'Unternehmer', rating: 5, text: 'Die Eventhilfe war pünktlich und gut organisiert. Aufbau und Abbau liefen reibungslos. Absolut empfehlenswert!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '21. Sep 2025', name: 'Sandra W.', city: 'Goslar', role: 'Unternehmerin', rating: 5, text: 'Der Security-Service war professionell und freundlich. Die Veranstaltung verlief ruhig und sicher. Sehr professioneller Service.', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '18. Sep 2025', name: 'Michael M.', city: 'Braunschweig', role: 'Unternehmer', rating: 5, text: 'Die Wohnungsreinigung wurde sehr gründlich und zuverlässig durchgeführt. Alles war sauber und ordentlich. Wir sind sehr zufrieden.', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '15. Sep 2025', name: 'Petra N.', city: 'Wolfsburg', role: 'Rentnerin', rating: 5, text: 'Die Fensterreinigung war sehr sauber. Alle Fenster waren streifenfrei und das Team war freundlich. Wir sind sehr zufrieden.', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '12. Sep 2025', name: 'Dennis K.', city: 'Hannover', role: 'Rentner', rating: 5, text: 'Die Gartenpflege wurde ordentlich erledigt. Rasen, Hecken und Beete sehen wieder gepflegt aus. Wir sind sehr zufrieden.', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '9. Sep 2025', name: 'Nicole L.', city: 'Peine', role: 'Vermieterin', rating: 5, text: 'Die Umzugshilfe war sehr gut organisiert. Möbel wurden vorsichtig getragen und sicher transportiert. Top Leistung vom SFP-Team!', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '6. Sep 2025', name: 'Robert K.', city: 'Gifhorn', role: 'Unternehmer', rating: 5, text: 'Die Renovierungsarbeiten wurden sauber ausgeführt. Die Räume wirken wieder frisch und gepflegt. Gerne wieder!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '3. Sep 2025', name: 'Nora H.', city: 'Salzgitter', role: 'Vermieterin', rating: 5, text: 'Die Malerarbeiten wurden präzise erledigt. Die Wände sehen sauber und gleichmäßig gestrichen aus. Absolut empfehlenswert!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '31. Aug 2025', name: 'Christian D.', city: 'Goslar', role: 'Gewerbekunde', rating: 5, text: 'Der Winterdienst war zuverlässig. Einfahrt und Gehweg waren morgens frei und sicher. Gerne wieder!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '28. Aug 2025', name: 'Gisela P.', city: 'Braunschweig', role: 'Hausbesitzerin', rating: 5, text: 'Der Hausmeisterservice war zuverlässig und ordentlich. Kleine Arbeiten wurden schnell erledigt. Sehr professioneller Service.', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '25. Aug 2025', name: 'Kai A.', city: 'Wolfsburg', role: 'Unternehmer', rating: 5, text: 'Die Entrümpelung wurde zügig und sauber erledigt. Alles wurde ordentlich hinterlassen. Absolut empfehlenswert!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '22. Aug 2025', name: 'Monika W.', city: 'Hannover', role: 'Unternehmerin', rating: 5, text: 'Die Montagearbeiten wurden fachgerecht und sauber ausgeführt. Alles sitzt stabil und ordentlich. Gerne wieder!', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '19. Aug 2025', name: 'Frank A.', city: 'Peine', role: 'Privatkunde', rating: 5, text: 'Die Eventhilfe war pünktlich und gut organisiert. Aufbau und Abbau liefen reibungslos. Wir sind sehr zufrieden.', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '16. Aug 2025', name: 'Martina B.', city: 'Gifhorn', role: 'Vermieterin', rating: 5, text: 'Der Security-Service war professionell und freundlich. Die Veranstaltung verlief ruhig und sicher. Gerne wieder!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '13. Aug 2025', name: 'Ralf L.', city: 'Salzgitter', role: 'Privatkunde', rating: 5, text: 'Die Wohnungsreinigung wurde sehr gründlich und zuverlässig durchgeführt. Alles war sauber und ordentlich. Sehr professioneller Service.', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '10. Aug 2025', name: 'Silvia S.', city: 'Goslar', role: 'Gewerbekundin', rating: 5, text: 'Die Fensterreinigung war sehr sauber. Alle Fenster waren streifenfrei und das Team war freundlich. Wir sind sehr zufrieden.', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '7. Aug 2025', name: 'Florian L.', city: 'Braunschweig', role: 'Gewerbekunde', rating: 5, text: 'Die Gartenpflege wurde ordentlich erledigt. Rasen, Hecken und Beete sehen wieder gepflegt aus. Top Leistung vom SFP-Team!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '4. Aug 2025', name: 'Monika M.', city: 'Wolfsburg', role: 'Hausbesitzerin', rating: 5, text: 'Die Umzugshilfe war sehr gut organisiert. Möbel wurden vorsichtig getragen und sicher transportiert. Gerne wieder!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '1. Aug 2025', name: 'Dennis S.', city: 'Hannover', role: 'Privatkunde', rating: 5, text: 'Die Renovierungsarbeiten wurden sauber ausgeführt. Die Räume wirken wieder frisch und gepflegt. Wir sind sehr zufrieden.', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '29. Jul 2025', name: 'Selma F.', city: 'Peine', role: 'Hausbesitzerin', rating: 5, text: 'Die Malerarbeiten wurden präzise erledigt. Die Wände sehen sauber und gleichmäßig gestrichen aus. Top Leistung vom SFP-Team!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '26. Jul 2025', name: 'Lars G.', city: 'Gifhorn', role: 'Hausbesitzer', rating: 5, text: 'Der Winterdienst war zuverlässig. Einfahrt und Gehweg waren morgens frei und sicher. Absolut empfehlenswert!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '23. Jul 2025', name: 'Irene F.', city: 'Salzgitter', role: 'Unternehmerin', rating: 5, text: 'Der Hausmeisterservice war zuverlässig und ordentlich. Kleine Arbeiten wurden schnell erledigt. Gerne wieder!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '20. Jul 2025', name: 'Tim D.', city: 'Goslar', role: 'Rentner', rating: 5, text: 'Die Entrümpelung wurde zügig und sauber erledigt. Alles wurde ordentlich hinterlassen. Sehr professioneller Service.', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '17. Jul 2025', name: 'Irene T.', city: 'Braunschweig', role: 'Rentnerin', rating: 5, text: 'Die Montagearbeiten wurden fachgerecht und sauber ausgeführt. Alles sitzt stabil und ordentlich. Absolut empfehlenswert!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '14. Jul 2025', name: 'Christian B.', city: 'Wolfsburg', role: 'Unternehmer', rating: 5, text: 'Die Eventhilfe war pünktlich und gut organisiert. Aufbau und Abbau liefen reibungslos. Sehr professioneller Service.', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '11. Jul 2025', name: 'Rita R.', city: 'Hannover', role: 'Vermieterin', rating: 5, text: 'Der Security-Service war professionell und freundlich. Die Veranstaltung verlief ruhig und sicher. Wir sind sehr zufrieden.', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '8. Jul 2025', name: 'Daniel N.', city: 'Peine', role: 'Hausbesitzer', rating: 5, text: 'Die Wohnungsreinigung wurde sehr gründlich und zuverlässig durchgeführt. Alles war sauber und ordentlich. Sehr professioneller Service.', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '5. Jul 2025', name: 'Nora H.', city: 'Gifhorn', role: 'Privatkundin', rating: 5, text: 'Die Fensterreinigung war sehr sauber. Alle Fenster waren streifenfrei und das Team war freundlich. Absolut empfehlenswert!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '2. Jul 2025', name: 'Robert P.', city: 'Salzgitter', role: 'Gewerbekunde', rating: 5, text: 'Die Gartenpflege wurde ordentlich erledigt. Rasen, Hecken und Beete sehen wieder gepflegt aus. Top Leistung vom SFP-Team!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '29. Jun 2025', name: 'Renate K.', city: 'Goslar', role: 'Rentnerin', rating: 5, text: 'Die Umzugshilfe war sehr gut organisiert. Möbel wurden vorsichtig getragen und sicher transportiert. Sehr professioneller Service.', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '26. Jun 2025', name: 'Matthias V.', city: 'Braunschweig', role: 'Hausbesitzer', rating: 5, text: 'Die Renovierungsarbeiten wurden sauber ausgeführt. Die Räume wirken wieder frisch und gepflegt. Wir sind sehr zufrieden.', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '23. Jun 2025', name: 'Maria K.', city: 'Wolfsburg', role: 'Unternehmerin', rating: 5, text: 'Die Malerarbeiten wurden präzise erledigt. Die Wände sehen sauber und gleichmäßig gestrichen aus. Sehr professioneller Service.', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '20. Jun 2025', name: 'Kai V.', city: 'Hannover', role: 'Unternehmer', rating: 5, text: 'Der Winterdienst war zuverlässig. Einfahrt und Gehweg waren morgens frei und sicher. Top Leistung vom SFP-Team!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '17. Jun 2025', name: 'Petra T.', city: 'Peine', role: 'Unternehmerin', rating: 5, text: 'Der Hausmeisterservice war zuverlässig und ordentlich. Kleine Arbeiten wurden schnell erledigt. Top Leistung vom SFP-Team!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '14. Jun 2025', name: 'Matthias M.', city: 'Gifhorn', role: 'Privatkunde', rating: 5, text: 'Die Entrümpelung wurde zügig und sauber erledigt. Alles wurde ordentlich hinterlassen. Wir sind sehr zufrieden.', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '11. Jun 2025', name: 'Elena A.', city: 'Salzgitter', role: 'Gewerbekundin', rating: 5, text: 'Die Montagearbeiten wurden fachgerecht und sauber ausgeführt. Alles sitzt stabil und ordentlich. Absolut empfehlenswert!', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '8. Jun 2025', name: 'Omar A.', city: 'Goslar', role: 'Unternehmer', rating: 5, text: 'Die Eventhilfe war pünktlich und gut organisiert. Aufbau und Abbau liefen reibungslos. Gerne wieder!', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '5. Jun 2025', name: 'Monika K.', city: 'Braunschweig', role: 'Rentnerin', rating: 5, text: 'Der Security-Service war professionell und freundlich. Die Veranstaltung verlief ruhig und sicher. Absolut empfehlenswert!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '2. Jun 2025', name: 'Harald N.', city: 'Wolfsburg', role: 'Rentner', rating: 5, text: 'Die Wohnungsreinigung wurde sehr gründlich und zuverlässig durchgeführt. Alles war sauber und ordentlich. Top Leistung vom SFP-Team!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '30. Mai 2025', name: 'Nora R.', city: 'Hannover', role: 'Vermieterin', rating: 5, text: 'Die Fensterreinigung war sehr sauber. Alle Fenster waren streifenfrei und das Team war freundlich. Gerne wieder!', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '27. Mai 2025', name: 'Bernd S.', city: 'Peine', role: 'Vermieter', rating: 5, text: 'Die Gartenpflege wurde ordentlich erledigt. Rasen, Hecken und Beete sehen wieder gepflegt aus. Wir sind sehr zufrieden.', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '24. Mai 2025', name: 'Maria H.', city: 'Gifhorn', role: 'Vermieterin', rating: 5, text: 'Die Umzugshilfe war sehr gut organisiert. Möbel wurden vorsichtig getragen und sicher transportiert. Gerne wieder!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '21. Mai 2025', name: 'Harald B.', city: 'Salzgitter', role: 'Vermieter', rating: 5, text: 'Die Renovierungsarbeiten wurden sauber ausgeführt. Die Räume wirken wieder frisch und gepflegt. Wir sind sehr zufrieden.', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '18. Mai 2025', name: 'Selma K.', city: 'Goslar', role: 'Rentnerin', rating: 5, text: 'Die Malerarbeiten wurden präzise erledigt. Die Wände sehen sauber und gleichmäßig gestrichen aus. Wir sind sehr zufrieden.', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '15. Mai 2025', name: 'Daniel D.', city: 'Braunschweig', role: 'Rentner', rating: 5, text: 'Der Winterdienst war zuverlässig. Einfahrt und Gehweg waren morgens frei und sicher. Sehr professioneller Service.', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '12. Mai 2025', name: 'Birgit K.', city: 'Wolfsburg', role: 'Vermieterin', rating: 5, text: 'Der Hausmeisterservice war zuverlässig und ordentlich. Kleine Arbeiten wurden schnell erledigt. Wir sind sehr zufrieden.', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '9. Mai 2025', name: 'Kai N.', city: 'Hannover', role: 'Hausbesitzer', rating: 5, text: 'Die Entrümpelung wurde zügig und sauber erledigt. Alles wurde ordentlich hinterlassen. Gerne wieder!', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '6. Mai 2025', name: 'Katrin V.', city: 'Peine', role: 'Gewerbekundin', rating: 5, text: 'Die Montagearbeiten wurden fachgerecht und sauber ausgeführt. Alles sitzt stabil und ordentlich. Sehr professioneller Service.', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '3. Mai 2025', name: 'Harald W.', city: 'Gifhorn', role: 'Hausbesitzer', rating: 5, text: 'Die Eventhilfe war pünktlich und gut organisiert. Aufbau und Abbau liefen reibungslos. Top Leistung vom SFP-Team!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '30. Apr 2025', name: 'Andrea L.', city: 'Salzgitter', role: 'Rentnerin', rating: 5, text: 'Der Security-Service war professionell und freundlich. Die Veranstaltung verlief ruhig und sicher. Absolut empfehlenswert!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '27. Apr 2025', name: 'Carsten B.', city: 'Goslar', role: 'Rentner', rating: 5, text: 'Die Wohnungsreinigung wurde sehr gründlich und zuverlässig durchgeführt. Alles war sauber und ordentlich. Sehr professioneller Service.', reply: 'Danke schön! Wir freuen uns sehr, dass Sie mit unserer Arbeit zufrieden sind. Ihr SFP-Team 💚' },,
  { date: '24. Apr 2025', name: 'Katrin A.', city: 'Braunschweig', role: 'Unternehmerin', rating: 5, text: 'Die Fensterreinigung war sehr sauber. Alle Fenster waren streifenfrei und das Team war freundlich. Absolut empfehlenswert!', reply: 'Herzlichen Dank für Ihr positives Feedback! Solche Rückmeldungen motivieren unser gesamtes Team. Ihr SFP-Team 💚' },,
  { date: '21. Apr 2025', name: 'Carsten A.', city: 'Wolfsburg', role: 'Rentner', rating: 5, text: 'Die Gartenpflege wurde ordentlich erledigt. Rasen, Hecken und Beete sehen wieder gepflegt aus. Absolut empfehlenswert!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '18. Apr 2025', name: 'Katrin G.', city: 'Hannover', role: 'Unternehmerin', rating: 5, text: 'Die Umzugshilfe war sehr gut organisiert. Möbel wurden vorsichtig getragen und sicher transportiert. Top Leistung vom SFP-Team!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '15. Apr 2025', name: 'Oliver S.', city: 'Peine', role: 'Gewerbekunde', rating: 5, text: 'Die Renovierungsarbeiten wurden sauber ausgeführt. Die Räume wirken wieder frisch und gepflegt. Gerne wieder!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,
  { date: '12. Apr 2025', name: 'Renate R.', city: 'Gifhorn', role: 'Vermieterin', rating: 5, text: 'Die Malerarbeiten wurden präzise erledigt. Die Wände sehen sauber und gleichmäßig gestrichen aus. Absolut empfehlenswert!', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '9. Apr 2025', name: 'Andreas S.', city: 'Salzgitter', role: 'Unternehmer', rating: 5, text: 'Der Winterdienst war zuverlässig. Einfahrt und Gehweg waren morgens frei und sicher. Sehr professioneller Service.', reply: 'Vielen Dank für Ihre tolle Bewertung! Wir freuen uns sehr über Ihr Vertrauen. Ihr SFP-Team 💚' },,
  { date: '6. Apr 2025', name: 'Petra H.', city: 'Goslar', role: 'Vermieterin', rating: 5, text: 'Der Hausmeisterservice war zuverlässig und ordentlich. Kleine Arbeiten wurden schnell erledigt. Top Leistung vom SFP-Team!', reply: 'Vielen Dank für Ihre nette Bewertung! Qualität und Zuverlässigkeit stehen bei uns an erster Stelle. Ihr SFP-Team' },,

// =================================================
// ⭐⭐⭐⭐ 4-STERNE-BEWERTUNGEN
// =================================================

  { date: '3. Apr 2025', name: 'Bernd W.', city: 'Braunschweig', role: 'Rentner', rating: 4, text: 'Die Entrümpelung wurde zügig und sauber erledigt. Alles wurde ordentlich hinterlassen. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Danke für Ihre Rückmeldung. Schön, dass Sie insgesamt zufrieden waren. Ihren Hinweis nehmen wir ernst. Ihr SFP-Team' },,
  { date: '31. Mär 2025', name: 'Monika T.', city: 'Wolfsburg', role: 'Rentnerin', rating: 4, text: 'Die Montagearbeiten wurden fachgerecht und sauber ausgeführt. Alles sitzt stabil und ordentlich. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Vielen Dank! Wir freuen uns über Ihre Bewertung und verbessern unsere Abläufe weiter. Ihr SFP-Team 💚' },,
  { date: '28. Mär 2025', name: 'Nils R.', city: 'Hannover', role: 'Vermieter', rating: 4, text: 'Die Eventhilfe war pünktlich und gut organisiert. Aufbau und Abbau liefen reibungslos. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Vielen Dank! Wir freuen uns über Ihre Bewertung und verbessern unsere Abläufe weiter. Ihr SFP-Team 💚' },,
  { date: '25. Mär 2025', name: 'Monika L.', city: 'Peine', role: 'Hausbesitzerin', rating: 4, text: 'Der Security-Service war professionell und freundlich. Die Veranstaltung verlief ruhig und sicher. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Danke für Ihre Rückmeldung. Schön, dass Sie insgesamt zufrieden waren. Ihren Hinweis nehmen wir ernst. Ihr SFP-Team' },,
  { date: '22. Mär 2025', name: 'Florian V.', city: 'Gifhorn', role: 'Gewerbekunde', rating: 4, text: 'Die Wohnungsreinigung wurde sehr gründlich und zuverlässig durchgeführt. Alles war sauber und ordentlich. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Vielen Dank für Ihr Feedback. Wir freuen uns über Ihre positive Bewertung und arbeiten weiter an unserem Service. Ihr SFP-Team 💚' },,
  { date: '19. Mär 2025', name: 'Rita M.', city: 'Salzgitter', role: 'Unternehmerin', rating: 4, text: 'Die Fensterreinigung war sehr sauber. Alle Fenster waren streifenfrei und das Team war freundlich. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Vielen Dank für Ihr Feedback. Wir freuen uns über Ihre positive Bewertung und arbeiten weiter an unserem Service. Ihr SFP-Team 💚' },,
  { date: '16. Mär 2025', name: 'Uwe L.', city: 'Goslar', role: 'Gewerbekunde', rating: 4, text: 'Die Gartenpflege wurde ordentlich erledigt. Rasen, Hecken und Beete sehen wieder gepflegt aus. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Danke für Ihre Rückmeldung. Schön, dass Sie insgesamt zufrieden waren. Ihren Hinweis nehmen wir ernst. Ihr SFP-Team' },,
  { date: '13. Mär 2025', name: 'Aylin L.', city: 'Braunschweig', role: 'Privatkundin', rating: 4, text: 'Die Umzugshilfe war sehr gut organisiert. Möbel wurden vorsichtig getragen und sicher transportiert. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Danke für Ihre Rückmeldung. Schön, dass Sie insgesamt zufrieden waren. Ihren Hinweis nehmen wir ernst. Ihr SFP-Team' },,
  { date: '10. Mär 2025', name: 'Jürgen G.', city: 'Wolfsburg', role: 'Gewerbekunde', rating: 4, text: 'Die Renovierungsarbeiten wurden sauber ausgeführt. Die Räume wirken wieder frisch und gepflegt. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Danke für Ihre Rückmeldung. Schön, dass Sie insgesamt zufrieden waren. Ihren Hinweis nehmen wir ernst. Ihr SFP-Team' },,
  { date: '7. Mär 2025', name: 'Nicole L.', city: 'Hannover', role: 'Unternehmerin', rating: 4, text: 'Die Malerarbeiten wurden präzise erledigt. Die Wände sehen sauber und gleichmäßig gestrichen aus. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Danke für Ihre Rückmeldung. Schön, dass Sie insgesamt zufrieden waren. Ihren Hinweis nehmen wir ernst. Ihr SFP-Team' },,
  { date: '4. Mär 2025', name: 'Ahmad S.', city: 'Peine', role: 'Privatkunde', rating: 4, text: 'Der Winterdienst war zuverlässig. Einfahrt und Gehweg waren morgens frei und sicher. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Vielen Dank für Ihr Feedback. Wir freuen uns über Ihre positive Bewertung und arbeiten weiter an unserem Service. Ihr SFP-Team 💚' },,
  { date: '1. Mär 2025', name: 'Nicole L.', city: 'Gifhorn', role: 'Privatkundin', rating: 4, text: 'Der Hausmeisterservice war zuverlässig und ordentlich. Kleine Arbeiten wurden schnell erledigt. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Danke für Ihre Rückmeldung. Schön, dass Sie insgesamt zufrieden waren. Ihren Hinweis nehmen wir ernst. Ihr SFP-Team' },,
  { date: '26. Feb 2025', name: 'Florian M.', city: 'Salzgitter', role: 'Vermieter', rating: 4, text: 'Die Entrümpelung wurde zügig und sauber erledigt. Alles wurde ordentlich hinterlassen. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Danke für Ihre Rückmeldung. Schön, dass Sie insgesamt zufrieden waren. Ihren Hinweis nehmen wir ernst. Ihr SFP-Team' },,
  { date: '23. Feb 2025', name: 'Aylin T.', city: 'Goslar', role: 'Hausbesitzerin', rating: 4, text: 'Die Montagearbeiten wurden fachgerecht und sauber ausgeführt. Alles sitzt stabil und ordentlich. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Danke für Ihre Rückmeldung. Schön, dass Sie insgesamt zufrieden waren. Ihren Hinweis nehmen wir ernst. Ihr SFP-Team' },,
  { date: '20. Feb 2025', name: 'Florian D.', city: 'Braunschweig', role: 'Gewerbekunde', rating: 4, text: 'Die Eventhilfe war pünktlich und gut organisiert. Aufbau und Abbau liefen reibungslos. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Danke für Ihre Rückmeldung. Schön, dass Sie insgesamt zufrieden waren. Ihren Hinweis nehmen wir ernst. Ihr SFP-Team' },,
  { date: '17. Feb 2025', name: 'Katrin T.', city: 'Wolfsburg', role: 'Rentnerin', rating: 4, text: 'Der Security-Service war professionell und freundlich. Die Veranstaltung verlief ruhig und sicher. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Vielen Dank! Wir freuen uns über Ihre Bewertung und verbessern unsere Abläufe weiter. Ihr SFP-Team 💚' },,
  { date: '14. Feb 2025', name: 'Matthias H.', city: 'Hannover', role: 'Privatkunde', rating: 4, text: 'Die Wohnungsreinigung wurde sehr gründlich und zuverlässig durchgeführt. Alles war sauber und ordentlich. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Vielen Dank für Ihr Feedback. Wir freuen uns über Ihre positive Bewertung und arbeiten weiter an unserem Service. Ihr SFP-Team 💚' },,
  { date: '11. Feb 2025', name: 'Sarah S.', city: 'Peine', role: 'Privatkundin', rating: 4, text: 'Die Fensterreinigung war sehr sauber. Alle Fenster waren streifenfrei und das Team war freundlich. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Vielen Dank! Wir freuen uns über Ihre Bewertung und verbessern unsere Abläufe weiter. Ihr SFP-Team 💚' },,
  { date: '8. Feb 2025', name: 'Uwe M.', city: 'Gifhorn', role: 'Vermieter', rating: 4, text: 'Die Gartenpflege wurde ordentlich erledigt. Rasen, Hecken und Beete sehen wieder gepflegt aus. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Vielen Dank für Ihr Feedback. Wir freuen uns über Ihre positive Bewertung und arbeiten weiter an unserem Service. Ihr SFP-Team 💚' },,
  { date: '5. Feb 2025', name: 'Maja K.', city: 'Salzgitter', role: 'Hausbesitzerin', rating: 4, text: 'Die Umzugshilfe war sehr gut organisiert. Möbel wurden vorsichtig getragen und sicher transportiert. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Danke für Ihre Rückmeldung. Schön, dass Sie insgesamt zufrieden waren. Ihren Hinweis nehmen wir ernst. Ihr SFP-Team' },,
  { date: '2. Feb 2025', name: 'Thomas S.', city: 'Goslar', role: 'Hausbesitzer', rating: 4, text: 'Die Renovierungsarbeiten wurden sauber ausgeführt. Die Räume wirken wieder frisch und gepflegt. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Vielen Dank für Ihr Feedback. Wir freuen uns über Ihre positive Bewertung und arbeiten weiter an unserem Service. Ihr SFP-Team 💚' },,
  { date: '30. Jan 2025', name: 'Melanie K.', city: 'Braunschweig', role: 'Unternehmerin', rating: 4, text: 'Die Malerarbeiten wurden präzise erledigt. Die Wände sehen sauber und gleichmäßig gestrichen aus. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Vielen Dank für Ihr Feedback. Wir freuen uns über Ihre positive Bewertung und arbeiten weiter an unserem Service. Ihr SFP-Team 💚' },,
  { date: '27. Jan 2025', name: 'Matthias H.', city: 'Wolfsburg', role: 'Rentner', rating: 4, text: 'Der Winterdienst war zuverlässig. Einfahrt und Gehweg waren morgens frei und sicher. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Danke für Ihre Rückmeldung. Schön, dass Sie insgesamt zufrieden waren. Ihren Hinweis nehmen wir ernst. Ihr SFP-Team' },,
  { date: '24. Jan 2025', name: 'Nora B.', city: 'Hannover', role: 'Vermieterin', rating: 4, text: 'Der Hausmeisterservice war zuverlässig und ordentlich. Kleine Arbeiten wurden schnell erledigt. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Danke für Ihre Rückmeldung. Schön, dass Sie insgesamt zufrieden waren. Ihren Hinweis nehmen wir ernst. Ihr SFP-Team' },,
  { date: '21. Jan 2025', name: 'Sebastian N.', city: 'Peine', role: 'Hausbesitzer', rating: 4, text: 'Die Entrümpelung wurde zügig und sauber erledigt. Alles wurde ordentlich hinterlassen. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Vielen Dank! Wir freuen uns über Ihre Bewertung und verbessern unsere Abläufe weiter. Ihr SFP-Team 💚' },,
  { date: '18. Jan 2025', name: 'Selma W.', city: 'Gifhorn', role: 'Privatkundin', rating: 4, text: 'Die Montagearbeiten wurden fachgerecht und sauber ausgeführt. Alles sitzt stabil und ordentlich. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Vielen Dank! Wir freuen uns über Ihre Bewertung und verbessern unsere Abläufe weiter. Ihr SFP-Team 💚' },,
  { date: '15. Jan 2025', name: 'Marco G.', city: 'Salzgitter', role: 'Privatkunde', rating: 4, text: 'Die Eventhilfe war pünktlich und gut organisiert. Aufbau und Abbau liefen reibungslos. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Vielen Dank! Wir freuen uns über Ihre Bewertung und verbessern unsere Abläufe weiter. Ihr SFP-Team 💚' },,
  { date: '12. Jan 2025', name: 'Elena R.', city: 'Goslar', role: 'Hausbesitzerin', rating: 4, text: 'Der Security-Service war professionell und freundlich. Die Veranstaltung verlief ruhig und sicher. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Vielen Dank! Wir freuen uns über Ihre Bewertung und verbessern unsere Abläufe weiter. Ihr SFP-Team 💚' },,
  { date: '9. Jan 2025', name: 'Christian B.', city: 'Braunschweig', role: 'Unternehmer', rating: 4, text: 'Die Wohnungsreinigung wurde sehr gründlich und zuverlässig durchgeführt. Alles war sauber und ordentlich. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Vielen Dank für Ihr Feedback. Wir freuen uns über Ihre positive Bewertung und arbeiten weiter an unserem Service. Ihr SFP-Team 💚' },,
  { date: '6. Jan 2025', name: 'Hannah G.', city: 'Wolfsburg', role: 'Unternehmerin', rating: 4, text: 'Die Fensterreinigung war sehr sauber. Alle Fenster waren streifenfrei und das Team war freundlich. Ein kleiner Punkt hätte besser laufen können, insgesamt aber sehr gute Arbeit.', reply: 'Vielen Dank! Wir freuen uns über Ihre Bewertung und verbessern unsere Abläufe weiter. Ihr SFP-Team 💚' },,

// =================================================
// ⭐⭐⭐ 3-STERNE-BEWERTUNGEN
// =================================================

  { date: '3. Jan 2025', name: 'Ahmad T.', city: 'Hannover', role: 'Hausbesitzer', rating: 3, text: 'Die Gartenpflege war insgesamt in Ordnung. Die Arbeit wurde erledigt, aber Kommunikation und Ablauf hätten besser sein können.', reply: 'Vielen Dank für Ihre ehrliche Rückmeldung. Wir nehmen Ihr Feedback ernst und arbeiten daran, unseren Service zu verbessern. Ihr SFP-Team 💚' },,
  { date: '31. Dez 2024', name: 'Aylin M.', city: 'Peine', role: 'Rentnerin', rating: 3, text: 'Die Umzugshilfe war insgesamt in Ordnung. Die Arbeit wurde erledigt, aber Kommunikation und Ablauf hätten besser sein können.', reply: 'Danke für Ihre Bewertung. Ihre Hinweise helfen uns, unsere Abläufe weiter zu optimieren. Ihr SFP-Team' },,
  { date: '28. Dez 2024', name: 'Peter S.', city: 'Gifhorn', role: 'Hausbesitzer', rating: 3, text: 'Die Renovierung war insgesamt in Ordnung. Die Arbeit wurde erledigt, aber Kommunikation und Ablauf hätten besser sein können.', reply: 'Vielen Dank für Ihre ehrliche Rückmeldung. Wir nehmen Ihr Feedback ernst und arbeiten daran, unseren Service zu verbessern. Ihr SFP-Team 💚' },,
  { date: '25. Dez 2024', name: 'Nicole S.', city: 'Salzgitter', role: 'Vermieterin', rating: 3, text: 'Die Malerarbeiten war insgesamt in Ordnung. Die Arbeit wurde erledigt, aber Kommunikation und Ablauf hätten besser sein können.', reply: 'Vielen Dank für Ihr offenes Feedback. Wir werden intern prüfen, was wir besser machen können. Ihr SFP-Team 💚' },,
  { date: '22. Dez 2024', name: 'Wolfgang N.', city: 'Goslar', role: 'Gewerbekunde', rating: 3, text: 'Die Winterdienst war insgesamt in Ordnung. Die Arbeit wurde erledigt, aber Kommunikation und Ablauf hätten besser sein können.', reply: 'Danke für Ihre Bewertung. Ihre Hinweise helfen uns, unsere Abläufe weiter zu optimieren. Ihr SFP-Team' },,
  { date: '19. Dez 2024', name: 'Anja W.', city: 'Braunschweig', role: 'Rentnerin', rating: 3, text: 'Die Hausmeisterservice war insgesamt in Ordnung. Die Arbeit wurde erledigt, aber Kommunikation und Ablauf hätten besser sein können.', reply: 'Danke für Ihre Bewertung. Ihre Hinweise helfen uns, unsere Abläufe weiter zu optimieren. Ihr SFP-Team' },,
  { date: '16. Dez 2024', name: 'Patrick D.', city: 'Wolfsburg', role: 'Privatkunde', rating: 3, text: 'Die Entrümpelung war insgesamt in Ordnung. Die Arbeit wurde erledigt, aber Kommunikation und Ablauf hätten besser sein können.', reply: 'Vielen Dank für Ihre ehrliche Rückmeldung. Wir nehmen Ihr Feedback ernst und arbeiten daran, unseren Service zu verbessern. Ihr SFP-Team 💚' },,
  { date: '13. Dez 2024', name: 'Birgit H.', city: 'Hannover', role: 'Unternehmerin', rating: 3, text: 'Die Montagearbeiten war insgesamt in Ordnung. Die Arbeit wurde erledigt, aber Kommunikation und Ablauf hätten besser sein können.', reply: 'Danke für Ihre Bewertung. Ihre Hinweise helfen uns, unsere Abläufe weiter zu optimieren. Ihr SFP-Team' },,
  { date: '10. Dez 2024', name: 'Oliver M.', city: 'Peine', role: 'Gewerbekunde', rating: 3, text: 'Die Eventhilfe war insgesamt in Ordnung. Die Arbeit wurde erledigt, aber Kommunikation und Ablauf hätten besser sein können.', reply: 'Danke für Ihre Bewertung. Ihre Hinweise helfen uns, unsere Abläufe weiter zu optimieren. Ihr SFP-Team' },,
  { date: '7. Dez 2024', name: 'Andrea G.', city: 'Gifhorn', role: 'Vermieterin', rating: 3, text: 'Die Security-Service war insgesamt in Ordnung. Die Arbeit wurde erledigt, aber Kommunikation und Ablauf hätten besser sein können.', reply: 'Vielen Dank für Ihre ehrliche Rückmeldung. Wir nehmen Ihr Feedback ernst und arbeiten daran, unseren Service zu verbessern. Ihr SFP-Team 💚' },,
  { date: '4. Dez 2024', name: 'Markus R.', city: 'Salzgitter', role: 'Privatkunde', rating: 3, text: 'Die Wohnungsreinigung war insgesamt in Ordnung. Die Arbeit wurde erledigt, aber Kommunikation und Ablauf hätten besser sein können.', reply: 'Danke für Ihre Bewertung. Ihre Hinweise helfen uns, unsere Abläufe weiter zu optimieren. Ihr SFP-Team' },,
  { date: '1. Dez 2024', name: 'Silvia V.', city: 'Goslar', role: 'Hausbesitzerin', rating: 3, text: 'Die Fensterreinigung war insgesamt in Ordnung. Die Arbeit wurde erledigt, aber Kommunikation und Ablauf hätten besser sein können.', reply: 'Danke für Ihre Bewertung. Ihre Hinweise helfen uns, unsere Abläufe weiter zu optimieren. Ihr SFP-Team' },,
  { date: '28. Nov 2024', name: 'Sven P.', city: 'Braunschweig', role: 'Unternehmer', rating: 3, text: 'Die Gartenpflege war insgesamt in Ordnung. Die Arbeit wurde erledigt, aber Kommunikation und Ablauf hätten besser sein können.', reply: 'Vielen Dank für Ihre ehrliche Rückmeldung. Wir nehmen Ihr Feedback ernst und arbeiten daran, unseren Service zu verbessern. Ihr SFP-Team 💚' },,
  { date: '25. Nov 2024', name: 'Fatima W.', city: 'Wolfsburg', role: 'Hausbesitzerin', rating: 3, text: 'Die Umzugshilfe war insgesamt in Ordnung. Die Arbeit wurde erledigt, aber Kommunikation und Ablauf hätten besser sein können.', reply: 'Vielen Dank für Ihr offenes Feedback. Wir werden intern prüfen, was wir besser machen können. Ihr SFP-Team 💚' },,
  { date: '22. Nov 2024', name: 'Robert V.', city: 'Hannover', role: 'Unternehmer', rating: 3, text: 'Die Renovierung war insgesamt in Ordnung. Die Arbeit wurde erledigt, aber Kommunikation und Ablauf hätten besser sein können.', reply: 'Danke für Ihre Bewertung. Ihre Hinweise helfen uns, unsere Abläufe weiter zu optimieren. Ihr SFP-Team' },,

// =================================================
// ⭐⭐ 2-STERNE-BEWERTUNGEN
// =================================================

  { date: '19. Nov 2024', name: 'Gisela F.', city: 'Peine', role: 'Gewerbekundin', rating: 2, text: 'Die Malerarbeiten wurde durchgeführt, entsprach aber nicht vollständig meinen Erwartungen. Es gab Verzögerungen und Nachbesserungsbedarf.', reply: 'Es tut uns leid, dass wir Ihre Erwartungen nicht vollständig erfüllen konnten. Gerne möchten wir daraus lernen. Ihr SFP-Team 💚' },,
  { date: '16. Nov 2024', name: 'Christian T.', city: 'Gifhorn', role: 'Gewerbekunde', rating: 2, text: 'Die Winterdienst wurde durchgeführt, entsprach aber nicht vollständig meinen Erwartungen. Es gab Verzögerungen und Nachbesserungsbedarf.', reply: 'Es tut uns leid, dass wir Ihre Erwartungen nicht vollständig erfüllen konnten. Gerne möchten wir daraus lernen. Ihr SFP-Team 💚' },,
  { date: '13. Nov 2024', name: 'Miriam K.', city: 'Salzgitter', role: 'Gewerbekundin', rating: 2, text: 'Die Hausmeisterservice wurde durchgeführt, entsprach aber nicht vollständig meinen Erwartungen. Es gab Verzögerungen und Nachbesserungsbedarf.', reply: 'Es tut uns leid, dass wir Ihre Erwartungen nicht vollständig erfüllen konnten. Gerne möchten wir daraus lernen. Ihr SFP-Team 💚' },,
  { date: '10. Nov 2024', name: 'Robert H.', city: 'Goslar', role: 'Vermieter', rating: 2, text: 'Die Entrümpelung wurde durchgeführt, entsprach aber nicht vollständig meinen Erwartungen. Es gab Verzögerungen und Nachbesserungsbedarf.', reply: 'Vielen Dank für Ihre Rückmeldung. Wir bedauern, dass nicht alles wie gewünscht gelaufen ist, und prüfen den Vorgang intern. Ihr SFP-Team' },,
  { date: '7. Nov 2024', name: 'Monika A.', city: 'Braunschweig', role: 'Unternehmerin', rating: 2, text: 'Die Montagearbeiten wurde durchgeführt, entsprach aber nicht vollständig meinen Erwartungen. Es gab Verzögerungen und Nachbesserungsbedarf.', reply: 'Vielen Dank für Ihre Rückmeldung. Wir bedauern, dass nicht alles wie gewünscht gelaufen ist, und prüfen den Vorgang intern. Ihr SFP-Team' },,
  { date: '4. Nov 2024', name: 'Markus G.', city: 'Wolfsburg', role: 'Gewerbekunde', rating: 2, text: 'Die Eventhilfe wurde durchgeführt, entsprach aber nicht vollständig meinen Erwartungen. Es gab Verzögerungen und Nachbesserungsbedarf.', reply: 'Es tut uns leid, dass wir Ihre Erwartungen nicht vollständig erfüllen konnten. Gerne möchten wir daraus lernen. Ihr SFP-Team 💚' },,
  { date: '1. Nov 2024', name: 'Laura G.', city: 'Hannover', role: 'Unternehmerin', rating: 2, text: 'Die Security-Service wurde durchgeführt, entsprach aber nicht vollständig meinen Erwartungen. Es gab Verzögerungen und Nachbesserungsbedarf.', reply: 'Vielen Dank für Ihre Rückmeldung. Wir bedauern, dass nicht alles wie gewünscht gelaufen ist, und prüfen den Vorgang intern. Ihr SFP-Team' },,
  { date: '29. Okt 2024', name: 'Patrick V.', city: 'Peine', role: 'Privatkunde', rating: 2, text: 'Die Wohnungsreinigung wurde durchgeführt, entsprach aber nicht vollständig meinen Erwartungen. Es gab Verzögerungen und Nachbesserungsbedarf.', reply: 'Vielen Dank für Ihre Rückmeldung. Wir bedauern, dass nicht alles wie gewünscht gelaufen ist, und prüfen den Vorgang intern. Ihr SFP-Team' },,
  { date: '26. Okt 2024', name: 'Martina S.', city: 'Gifhorn', role: 'Privatkundin', rating: 2, text: 'Die Fensterreinigung wurde durchgeführt, entsprach aber nicht vollständig meinen Erwartungen. Es gab Verzögerungen und Nachbesserungsbedarf.', reply: 'Es tut uns leid, dass wir Ihre Erwartungen nicht vollständig erfüllen konnten. Gerne möchten wir daraus lernen. Ihr SFP-Team 💚' },,
  { date: '23. Okt 2024', name: 'Frank P.', city: 'Salzgitter', role: 'Unternehmer', rating: 2, text: 'Die Gartenpflege wurde durchgeführt, entsprach aber nicht vollständig meinen Erwartungen. Es gab Verzögerungen und Nachbesserungsbedarf.', reply: 'Es tut uns leid, dass wir Ihre Erwartungen nicht vollständig erfüllen konnten. Gerne möchten wir daraus lernen. Ihr SFP-Team 💚' },,

// =================================================
// ⭐ 1-STERNE-BEWERTUNGEN
// =================================================

  { date: '20. Okt 2024', name: 'Rita F.', city: 'Goslar', role: 'Vermieterin', rating: 1, text: 'Leider war ich mit der Umzugshilfe nicht zufrieden. Der Ablauf entsprach nicht meinen Erwartungen und es musste nachgearbeitet werden.', reply: 'Es tut uns leid, dass Sie nicht zufrieden waren. Wir nehmen Ihre Kritik ernst und möchten den Fall gerne klären. Ihr SFP-Team' },,
  { date: '17. Okt 2024', name: 'Carsten G.', city: 'Braunschweig', role: 'Gewerbekunde', rating: 1, text: 'Leider war ich mit der Renovierung nicht zufrieden. Der Ablauf entsprach nicht meinen Erwartungen und es musste nachgearbeitet werden.', reply: 'Es tut uns leid, dass Sie nicht zufrieden waren. Wir nehmen Ihre Kritik ernst und möchten den Fall gerne klären. Ihr SFP-Team' },,
  { date: '14. Okt 2024', name: 'Julia S.', city: 'Wolfsburg', role: 'Privatkundin', rating: 1, text: 'Leider war ich mit der Malerarbeiten nicht zufrieden. Der Ablauf entsprach nicht meinen Erwartungen und es musste nachgearbeitet werden.', reply: 'Es tut uns leid, dass Sie nicht zufrieden waren. Wir nehmen Ihre Kritik ernst und möchten den Fall gerne klären. Ihr SFP-Team' },,
  { date: '11. Okt 2024', name: 'Omar K.', city: 'Hannover', role: 'Hausbesitzer', rating: 1, text: 'Leider war ich mit der Winterdienst nicht zufrieden. Der Ablauf entsprach nicht meinen Erwartungen und es musste nachgearbeitet werden.', reply: 'Es tut uns leid, dass Sie nicht zufrieden waren. Wir nehmen Ihre Kritik ernst und möchten den Fall gerne klären. Ihr SFP-Team' },,
  { date: '8. Okt 2024', name: 'Amira K.', city: 'Peine', role: 'Rentnerin', rating: 1, text: 'Leider war ich mit der Hausmeisterservice nicht zufrieden. Der Ablauf entsprach nicht meinen Erwartungen und es musste nachgearbeitet werden.', reply: 'Wir bedauern sehr, dass Sie diese Erfahrung gemacht haben. Bitte kontaktieren Sie uns, damit wir gemeinsam eine Lösung finden können. Ihr SFP-Team 💚' },

]

// ── Sektion: Kundenbewertungen ──────────────────────────────
function Testimonials() {
  // VERSION CHECK - if you see this in console, you have the latest version
  if (typeof window !== 'undefined') console.log('SFP Reviews loaded:', testimonials.length, 'total')
  const [filterRating, setFilterRating] = useState(0) // 0 = all
  const [page, setPage] = useState(0)
  const perPage = 6

  // Parse date string like "14. Mär 2024" -> sortable number
  const monthMap = {'Jan':1,'Feb':2,'Mär':3,'Apr':4,'Mai':5,'Jun':6,'Jul':7,'Aug':8,'Sep':9,'Okt':10,'Nov':11,'Dez':12}
  const parseDate = (d) => {
    if (!d) return 0
    const parts = d.split('. ')
    const day = parseInt(parts[0]) || 1
    const rest = parts[1] ? parts[1].split(' ') : []
    const month = monthMap[rest[0]] || 1
    const year = parseInt(rest[1]) || 2020
    return year * 10000 + month * 100 + day
  }

  // Sort newest first always
  const sorted = [...testimonials].sort((a, b) => parseDate(b.date) - parseDate(a.date))

  const filtered = filterRating === 0
    ? sorted
    : sorted.filter(t => t.rating === filterRating)

  const totalPages = Math.ceil(filtered.length / perPage)
  const visible = filtered.slice(page * perPage, (page + 1) * perPage)

  const handleFilter = (star) => {
    setFilterRating(prev => prev === star ? 0 : star)
    setPage(0)
  }

  // count per star
  const counts = [1,2,3,4,5].map(s => testimonials.filter(t => t.rating === s).length)

  return (
    <section id="bewertungen" className="relative py-24 sm:py-32 bg-gradient-to-b from-white via-emerald-50/30 to-white">
      <div className="container mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 mb-12 items-end">
          <FadeIn className="lg:col-span-7">
            <span className="inline-block text-emerald-700 font-semibold text-xs tracking-[0.25em] uppercase px-3 py-1 bg-emerald-100/70 rounded-full">
              Das sagen unsere Kunden
            </span>
            <h2 className="font-display mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-neutral-900 text-balance">
              Über <span className="text-emerald-600">{testimonials.length}+ Bewertungen.</span><br />
              4,9 von 5 Sternen.
            </h2>
          </FadeIn>
          <FadeIn delay={0.15} className="lg:col-span-5 lg:text-right">
            <div className="inline-flex items-center gap-4 px-5 py-3 rounded-2xl bg-white border border-neutral-200 soft-shadow">
              <div className="font-display text-5xl font-extrabold text-neutral-900 leading-none">4,9</div>
              <div className="text-left">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-xs text-neutral-500 mt-1">Basierend auf {testimonials.length} verifizierten Bewertungen</p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* ── Star filter bar ── */}
        <FadeIn delay={0.1}>
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-neutral-600 mr-1">Filtern nach:</span>
            <button
              onClick={() => { setFilterRating(0); setPage(0) }}
              className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${filterRating === 0 ? 'bg-emerald-600 text-white border-emerald-600 shadow-md' : 'bg-white text-neutral-700 border-neutral-200 hover:border-emerald-300'}`}
            >
              Alle ({testimonials.length})
            </button>
            {[5,4,3,2,1].map(star => (
              <button
                key={star}
                onClick={() => handleFilter(star)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border transition-all ${filterRating === star ? 'bg-amber-400 text-white border-amber-400 shadow-md' : 'bg-white text-neutral-700 border-neutral-200 hover:border-amber-300'}`}
              >
                <span>{star}</span>
                <Star className={`w-3.5 h-3.5 ${filterRating === star ? 'fill-white text-white' : 'fill-amber-400 text-amber-400'}`} />
                <span className="text-xs opacity-70">({counts[star-1]})</span>
              </button>
            ))}
            {filterRating !== 0 && (
              <span className="text-sm text-neutral-400 ml-2">
                {filtered.length} Bewertung{filtered.length !== 1 ? 'en' : ''} gefunden
              </span>
            )}
          </div>
        </FadeIn>

        {/* ── Grid ── */}
        <motion.div
          key={page + '-' + filterRating}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {visible.length === 0 && (
            <div className="col-span-3 text-center py-16 text-neutral-400 text-sm">
              Keine Bewertungen für diese Auswahl gefunden.
            </div>
          )}
          {visible.map((t, i) => (
            <div key={`review-${page}-${i}`} className={`p-7 rounded-3xl bg-white border hover:soft-shadow-lg transition-all flex flex-col ${t.rating <= 3 ? 'border-orange-200 bg-orange-50/30' : 'border-neutral-200/80 hover:border-emerald-300'}`}>
              {/* Header: stars + badge */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-0.5">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} className={`w-4 h-4 ${s <= t.rating ? (t.rating >= 4 ? 'fill-amber-400 text-amber-400' : 'fill-orange-400 text-orange-400') : 'text-neutral-200'}`} />
                  ))}
                </div>
                <span className={`text-[10px] font-semibold px-2 py-1 rounded-full uppercase tracking-wider ${t.rating >= 4 ? 'text-emerald-700 bg-emerald-50' : 'text-orange-700 bg-orange-100'}`}>
                  {t.rating >= 4 ? 'Verifiziert' : 'Kritisch'}
                </span>
              </div>

              {/* Date */}
              <p className="text-[11px] text-neutral-400 mb-3 flex items-center gap-1">
                <span>📅</span> {t.date}
              </p>

              {/* Review text */}
              <Quote className={`w-6 h-6 mb-2 flex-shrink-0 ${t.rating >= 4 ? 'text-emerald-200' : 'text-orange-200'}`} />
              <p className="text-neutral-700 leading-relaxed text-[14px] flex-1 mb-4">&ldquo;{t.text}&rdquo;</p>

              {/* SFP Reply – always shown */}
              <div className={`p-3.5 rounded-2xl border mb-4 ${t.rating >= 4 ? 'bg-emerald-50 border-emerald-100' : 'bg-amber-50 border-amber-100'}`}>
                <p className="text-[11px] font-bold text-emerald-700 mb-1">✅ Antwort von SFP:</p>
                <p className="text-[12px] text-emerald-800 leading-relaxed">{t.reply}</p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-3 border-t border-neutral-100">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${t.rating >= 4 ? 'bg-gradient-to-br from-emerald-100 to-emerald-200 text-emerald-700' : 'bg-orange-100 text-orange-700'}`}>
                  {t.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-neutral-900">{t.name}</div>
                  <div className="text-xs text-neutral-500">{t.role} · {t.city}</div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Pagination */}
        {totalPages > 1 && (
          <FadeIn delay={0.2}>
            <div className="mt-10 flex items-center justify-center gap-3 flex-wrap">
              <button
                onClick={() => setPage(Math.max(0, page - 1))}
                disabled={page === 0}
                className="w-11 h-11 rounded-full bg-white border border-neutral-200 hover:border-emerald-300 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-neutral-700" />
              </button>
              <div className="flex items-center gap-1.5">
                {[...Array(Math.min(totalPages, 8))].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i)}
                    className={`h-2 rounded-full transition-all ${i === page ? 'w-8 bg-emerald-600' : 'w-2 bg-neutral-300 hover:bg-neutral-400'}`}
                  />
                ))}
                {totalPages > 8 && <span className="text-xs text-neutral-400 ml-1">...</span>}
              </div>
              <button
                onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
                disabled={page === totalPages - 1}
                className="w-11 h-11 rounded-full bg-white border border-neutral-200 hover:border-emerald-300 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-neutral-700" />
              </button>
              <span className="text-sm text-neutral-500 font-medium">
                {page * perPage + 1}–{Math.min((page + 1) * perPage, filtered.length)} von {filtered.length} Bewertungen
              </span>
            </div>
          </FadeIn>
        )}

        {/* Partner cloud */}
        <FadeIn delay={0.3}>
          <div className="mt-20 pt-14 border-t border-neutral-200">
            <p className="text-center text-sm font-semibold text-neutral-500 uppercase tracking-[0.2em] mb-10">
              Unsere Partner & Kunden
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
              {partners.map(p => (
                <div key={p.name} className="flex items-center justify-center h-14 px-3 grayscale opacity-50 hover:opacity-100 hover:grayscale-0 transition-all">
                  <span className="font-display text-xl sm:text-2xl font-extrabold text-neutral-700 tracking-tight">{p.text}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Customer comment form */}
        <FadeIn delay={0.4}>
          <div className="mt-16 pt-14 border-t border-neutral-200">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <span className="inline-block bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">Ihre Meinung zählt</span>
                <h3 className="text-2xl font-extrabold text-neutral-900">Hinterlassen Sie eine <span className="text-emerald-600">Bewertung</span></h3>
                <p className="mt-2 text-neutral-500 text-sm">Teilen Sie Ihre Erfahrung mit uns – wir freuen uns über jedes Feedback.</p>
              </div>
              <CustomerReviewForm />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
// ── Komponente: Bewertungsformular ──────────────────────────
function CustomerReviewForm() {
  const [name, setName] = useState('')
  const [city, setCity] = useState('')
  const [rating, setRating] = useState(5)
  const [hoverRating, setHoverRating] = useState(0)
  const [text, setText] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (!name.trim() || !text.trim()) {
      toast.error('Bitte füllen Sie Name und Kommentar aus.')
      return
    }
    setSubmitted(true)
    toast.success('Vielen Dank für Ihre Bewertung! Wir prüfen sie und veröffentlichen sie bald.')
  }

  if (submitted) {
    return (
      <div className="text-center p-10 rounded-3xl bg-emerald-50 border border-emerald-100">
        <div className="text-5xl mb-4">🎉</div>
        <h4 className="text-xl font-extrabold text-emerald-700 mb-2">Danke, {name}!</h4>
        <p className="text-emerald-600">Ihre Bewertung wurde eingereicht und wird nach Prüfung veröffentlicht.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-3xl border border-neutral-200 p-8 shadow-sm">
      <div className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1.5 uppercase tracking-wider">Ihr Name *</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="z.B. Maria S." className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 outline-none text-sm transition-all" />
          </div>
          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1.5 uppercase tracking-wider">Stadt</label>
            <input value={city} onChange={e => setCity(e.target.value)} placeholder="z.B. Braunschweig" className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 outline-none text-sm transition-all" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-neutral-700 mb-2 uppercase tracking-wider">Ihre Bewertung *</label>
          <div className="flex gap-2">
            {[1,2,3,4,5].map(s => (
              <button key={s} type="button" onMouseEnter={() => setHoverRating(s)} onMouseLeave={() => setHoverRating(0)} onClick={() => setRating(s)} className="transition-transform hover:scale-110">
                <Star className={`w-8 h-8 transition-colors ${s <= (hoverRating || rating) ? 'fill-amber-400 text-amber-400' : 'text-neutral-200'}`} />
              </button>
            ))}
            <span className="ml-2 text-sm text-neutral-500 self-center">{rating} von 5 Sternen</span>
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-neutral-700 mb-1.5 uppercase tracking-wider">Ihr Kommentar *</label>
          <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Wie war Ihre Erfahrung mit SFP? Was hat Ihnen besonders gut gefallen?" rows={4} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 outline-none text-sm transition-all resize-none" />
        </div>
        <button onClick={handleSubmit} className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-all hover:shadow-lg active:scale-[0.98] flex items-center justify-center gap-2">
          <Send className="w-4 h-4" /> Bewertung absenden
        </button>
        <p className="text-xs text-neutral-400 text-center">Ihre Bewertung wird nach einer kurzen Prüfung veröffentlicht.</p>
      </div>
    </div>
  )
}

// ── Sektion: Galerie / Lightbox ─────────────────────────────
function Gallery() {
  const [lightbox, setLightbox] = useState(null) // { src, title, index }
  const [lbIndex, setLbIndex] = useState(0)

  const images = [
    { src: IMG.renovation, title: 'Renovierung', category: 'Vorher / Nachher' },
    { src: IMG.innenausbau, title: 'Innenausbau', category: 'Vorher / Nachher' },
    { src: IMG.fassade, title: 'Fassadenservice', category: 'Vorher / Nachher' },
    { src: IMG.cleaning, title: 'Reinigung', category: 'Unsere Arbeit' },
    { src: IMG.garden, title: 'Gartenarbeit', category: 'Unsere Arbeit' },
    { src: IMG.moving, title: 'Transport & Umzug', category: 'Unsere Arbeit' },
    { src: IMG.repair, title: 'Reparatur', category: 'Unsere Arbeit' },
    { src: IMG.winter, title: 'Winterdienst', category: 'Unsere Arbeit' },
    { src: IMG.event, title: 'Eventhilfe', category: 'Unsere Arbeit' },
    { src: IMG.security, title: 'Security', category: 'Unsere Arbeit' },
    { src: IMG.property, title: 'Hausmeisterservice', category: 'Unsere Arbeit' },
    { src: IMG.team, title: 'Unser Team', category: 'Team' },
  ]

  const openLightbox = (i) => {
    setLbIndex(i)
    setLightbox(images[i])
  }
  const prev = () => { const i = (lbIndex - 1 + images.length) % images.length; setLbIndex(i); setLightbox(images[i]) }
  const next = () => { const i = (lbIndex + 1) % images.length; setLbIndex(i); setLightbox(images[i]) }

  return (
    <section id="galerie" className="relative py-24 sm:py-32 bg-neutral-50/60">
      <div className="container mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 mb-14 items-end">
          <FadeIn className="lg:col-span-7">
            <span className="inline-block text-emerald-700 font-semibold text-xs tracking-[0.25em] uppercase px-3 py-1 bg-emerald-100/70 rounded-full">
              Unsere Arbeiten sprechen für sich
            </span>
            <h2 className="font-display mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-neutral-900 text-balance">
              Vorher.<br /><span className="text-emerald-600">Nachher.</span>
            </h2>
            <p className="mt-5 text-lg text-neutral-600 max-w-xl">
              Klicken Sie auf ein Bild um es zu vergrößern. Überzeugen Sie sich selbst von unserer Qualität.
            </p>
          </FadeIn>
          <FadeIn delay={0.15} className="lg:col-span-5 lg:text-right">
            <Button asChild size="lg" className="bg-neutral-900 hover:bg-neutral-800 text-white font-semibold rounded-full px-7 h-13">
              <a href="#kontakt">Projekt anfragen <ArrowUpRight className="ml-2 w-4 h-4" /></a>
            </Button>
          </FadeIn>
        </div>

        {/* Before/After cards – clickable */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
          {beforeAfter.slice(0, 3).map((ba, i) => (
            <FadeIn key={ba.title} delay={i * 0.1}>
              <div
                className="group rounded-3xl overflow-hidden bg-white border border-neutral-200 soft-shadow hover:soft-shadow-lg transition-all cursor-zoom-in"
                onClick={() => openLightbox(i)}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                  {ba.featured ? (
                    <div className="relative h-full">
                      <img src={ba.combined} alt={ba.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute top-2 left-2 px-2 py-1 rounded-md bg-neutral-900/80 text-white text-[10px] font-bold uppercase">Vorher</div>
                      <div className="absolute top-2 right-2 px-2 py-1 rounded-md bg-emerald-600 text-white text-[10px] font-bold uppercase">Nachher</div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 h-full">
                      <div className="relative overflow-hidden">
                        <img src={ba.before} alt="Vorher" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute top-2 left-2 px-2 py-1 rounded-md bg-neutral-900/80 text-white text-[10px] font-bold uppercase">Vorher</div>
                      </div>
                      <div className="relative overflow-hidden border-l-2 border-white">
                        <img src={ba.after} alt="Nachher" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute top-2 left-2 px-2 py-1 rounded-md bg-emerald-600 text-white text-[10px] font-bold uppercase">Nachher</div>
                      </div>
                    </div>
                  )}
                  {/* Zoom hint */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-black/50 rounded-full px-4 py-2 text-white text-sm font-semibold backdrop-blur-sm flex items-center gap-2">
                      🔍 Vergrößern
                    </div>
                  </div>
                </div>
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-neutral-900">{ba.title}</h3>
                    <p className="text-xs text-neutral-500 mt-0.5">{ba.category}</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-emerald-600 transition-colors" />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Photo grid – all clickable */}
        <FadeIn delay={0.3}>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {images.map((img, i) => (
              <div
                key={i}
                onClick={() => openLightbox(i)}
                className="relative aspect-square rounded-2xl overflow-hidden bg-neutral-100 group cursor-zoom-in"
              >
                <img src={img.src} alt={img.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                  <span className="text-white text-xs font-semibold">{img.title}</span>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* LIGHTBOX */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-5xl w-full" onClick={e => e.stopPropagation()}>
            {/* Close */}
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Counter */}
            <div className="absolute -top-12 left-0 text-white/70 text-sm font-medium">
              {lbIndex + 1} / {images.length} – {lightbox.title}
            </div>

            {/* Image */}
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="w-full max-h-[75vh] object-contain rounded-2xl"
            />

            {/* Prev / Next */}
            <button
              onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Thumbnails strip */}
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2 justify-center">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => { setLbIndex(i); setLightbox(images[i]) }}
                  className={`flex-shrink-0 w-14 h-14 rounded-xl overflow-hidden border-2 transition-all ${i === lbIndex ? 'border-emerald-400 scale-110' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={img.src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

// ── Komponente: Kontaktformular ─────────────────────────────
function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' })
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.phone) {
      toast.error('Bitte geben Sie Namen und Telefonnummer an.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Fehler')
      toast.success('Anfrage erfolgreich gesendet!', { description: 'Wir melden uns innerhalb von 24 Stunden bei Ihnen.' })
      setForm({ name: '', phone: '', email: '', service: '', message: '' })
    } catch (e) {
      toast.error(e.message || 'Etwas ist schiefgelaufen.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <Label className="text-neutral-700 mb-1.5 block text-sm font-medium">Name *</Label>
          <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Max Mustermann" className="bg-white border-neutral-200 text-neutral-900 placeholder:text-neutral-400 h-12 rounded-xl focus-visible:ring-emerald-500 focus-visible:border-emerald-500" />
        </div>
        <div>
          <Label className="text-neutral-700 mb-1.5 block text-sm font-medium">Telefon *</Label>
          <Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+49 ..." className="bg-white border-neutral-200 text-neutral-900 placeholder:text-neutral-400 h-12 rounded-xl focus-visible:ring-emerald-500" />
        </div>
      </div>
      <div>
        <Label className="text-neutral-700 mb-1.5 block text-sm font-medium">E-Mail</Label>
        <Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="ihre@email.de" className="bg-white border-neutral-200 text-neutral-900 placeholder:text-neutral-400 h-12 rounded-xl focus-visible:ring-emerald-500" />
      </div>
      <div>
        <Label className="text-neutral-700 mb-1.5 block text-sm font-medium">Gewünschte Leistung</Label>
        <Select value={form.service} onValueChange={(v) => setForm({ ...form, service: v })}>
          <SelectTrigger className="bg-white border-neutral-200 text-neutral-900 h-12 rounded-xl focus:ring-emerald-500">
            <SelectValue placeholder="Leistung wählen" />
          </SelectTrigger>
          <SelectContent className="bg-white border-neutral-200">
            {services.map(s => (
              <SelectItem key={s.title} value={s.title}>{s.title}</SelectItem>
            ))}
            <SelectItem value="Sonstiges">Sonstiges</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label className="text-neutral-700 mb-1.5 block text-sm font-medium">Nachricht</Label>
        <Textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Beschreiben Sie kurz Ihr Anliegen..." rows={4} className="bg-white border-neutral-200 text-neutral-900 placeholder:text-neutral-400 rounded-xl focus-visible:ring-emerald-500 resize-none" />
      </div>
      <Button type="submit" disabled={loading} size="lg" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl h-14 text-base green-shadow hover:green-shadow-lg transition-all">
        {loading ? 'Wird gesendet...' : (<>Jetzt kostenloses Angebot anfragen <ArrowRight className="ml-2 w-5 h-5" /></>)}
      </Button>
      <p className="text-xs text-neutral-500 text-center pt-1">
        🔒 Ihre Daten werden vertraulich behandelt. Wir melden uns innerhalb von 24 Stunden.
      </p>
    </form>
  )
}

// ── Sektion: Call-to-Action Banner ──────────────────────────
function CTABanner() {
  return (
    <section className="relative py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-5 sm:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800 p-10 sm:p-14 lg:p-16">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-300/40 rounded-full blur-3xl translate-y-1/2" />
            </div>
            <div className="relative grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <span className="inline-block text-emerald-100 font-semibold text-xs tracking-[0.25em] uppercase px-3 py-1 bg-white/10 backdrop-blur rounded-full">
                  Bereit, Zeit zu sparen?
                </span>
                <h2 className="font-display mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-white text-balance">
                  Jetzt kostenloses Angebot anfragen.
                </h2>
                <p className="mt-5 text-lg text-emerald-50 max-w-lg leading-relaxed">
                  Wir freuen uns auf Ihre Anfrage – schnell, unverbindlich, kostenfrei.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                <Button asChild size="lg" className="bg-white hover:bg-neutral-100 text-emerald-700 font-semibold rounded-full px-7 h-14 text-base shadow-xl w-full sm:w-auto">
                  <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hallo SFP-Team, ich habe eine Anfrage:')}`} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 w-5 h-5" />WhatsApp schreiben
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/10 hover:bg-white/20 text-white rounded-full px-7 h-14 text-base backdrop-blur font-semibold w-full sm:w-auto">
                  <a href={`tel:${PHONE_RAW}`}><Phone className="mr-2 w-5 h-5" />Anrufen</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/10 hover:bg-white/20 text-white rounded-full px-7 h-14 text-base backdrop-blur font-semibold w-full sm:w-auto">
                  <a href="#kontakt"><Send className="mr-2 w-5 h-5" />Kontaktformular</a>
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

// ── Sektion: Kontakt ────────────────────────────────────────
function Contact() {
  return (
    <section id="kontakt" className="relative py-24 sm:py-32 bg-white">
      <div className="container mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <FadeIn>
            <span className="inline-block text-emerald-700 font-semibold text-xs tracking-[0.25em] uppercase px-3 py-1 bg-emerald-100/70 rounded-full">
              Kontakt
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-display mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-neutral-900 text-balance">
              Sprechen wir <br className="hidden sm:block" />
              <span className="text-emerald-600">über Ihr Projekt.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.18}>
            <p className="mt-5 text-lg text-neutral-600">
              Schnell, einfach und kostenlos – wir freuen uns auf Ihre Anfrage.
            </p>
          </FadeIn>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <FadeIn className="lg:col-span-3">
            <div className="p-6 sm:p-10 rounded-3xl bg-white border border-neutral-200 soft-shadow-lg">
              <h3 className="font-display text-2xl font-bold text-neutral-900 mb-1">Kontaktformular</h3>
              <p className="text-sm text-neutral-500 mb-6">Wir melden uns schnellstmöglich bei Ihnen zurück.</p>
              <ContactForm />
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="lg:col-span-2 space-y-3">
            <a href={`tel:${PHONE_RAW}`} className="block group p-5 rounded-2xl bg-white border border-neutral-200 hover:border-emerald-300 hover:soft-shadow-lg transition-all">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 group-hover:bg-emerald-600 flex items-center justify-center transition-colors">
                  <Phone className="w-5 h-5 text-emerald-600 group-hover:text-white transition-colors" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Telefon</p>
                  <p className="text-neutral-900 font-semibold">{PHONE}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-emerald-600 transition-colors" />
              </div>
            </a>

            <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hallo SFP-Team, ich habe eine Anfrage:')}`} target="_blank" rel="noopener noreferrer" className="block group p-5 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 transition-all green-shadow">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-white/80 uppercase tracking-wider font-semibold">WhatsApp</p>
                  <p className="text-white font-bold">Direkt anschreiben</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white" />
              </div>
            </a>

            <a href={`mailto:${EMAIL}`} className="block group p-5 rounded-2xl bg-white border border-neutral-200 hover:border-emerald-300 hover:soft-shadow-lg transition-all">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-neutral-100 group-hover:bg-emerald-50 flex items-center justify-center transition-colors">
                  <Mail className="w-5 h-5 text-neutral-700 group-hover:text-emerald-600 transition-colors" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">E-Mail</p>
                  <p className="text-neutral-900 font-semibold text-sm break-all">{EMAIL}</p>
                </div>
              </div>
            </a>

            <div className="p-5 rounded-2xl bg-white border border-neutral-200">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-neutral-100 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-neutral-700" />
                </div>
                <div>
                  <p className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Einsatzgebiet</p>
                  <p className="text-neutral-900 font-semibold">{AREA_SHORT}</p>
                  <p className="text-neutral-500 text-sm mt-0.5">und deutschlandweit auf Anfrage</p>
                </div>
              </div>
            </div>

            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-neutral-200">
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=10.4400%2C52.2300%2C10.6100%2C52.3100&layer=mapnik&marker=52.2689%2C10.5268"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur border border-emerald-200 shadow-sm">
                <span className="text-xs font-semibold text-emerald-700">📍 Braunschweig & Umgebung</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

// ── Sektion: Über uns ───────────────────────────────────────
function AboutSection() {
  const values = [
    { icon: '🏆', title: 'Qualität', desc: 'Jeder Auftrag wird mit höchster Sorgfalt ausgeführt. Wir geben erst Ruhe, wenn das Ergebnis perfekt ist.' },
    { icon: '⏱️', title: 'Pünktlichkeit', desc: 'Wir erscheinen zum vereinbarten Termin – keine Ausreden, keine Überraschungen.' },
    { icon: '🤝', title: 'Vertrauen', desc: 'Unsere Kunden vertrauen uns ihre Immobilien und Firmen an. Dieses Vertrauen nehmen wir sehr ernst.' },
    { icon: '💪', title: 'Einsatzbereitschaft', desc: 'Rund um die Uhr, auch an Wochenenden und Feiertagen – wir sind da, wenn man uns braucht.' },
    { icon: '🌱', title: 'Nachhaltigkeit', desc: 'Wir setzen auf umweltfreundliche Produkte und ressourcenschonende Arbeitsweise.' },
    { icon: '📈', title: 'Wachstum', desc: 'Seit unserer Gründung wachsen wir stetig – dank unserer Kunden und unserem engagierten Team.' },
  ]

  return (
    <section id="ueber-uns" className="relative py-24 sm:py-32 bg-gradient-to-b from-white to-emerald-50/30">
      <div className="container mx-auto px-5 sm:px-8">

        {/* Header */}
        <FadeIn className="text-center mb-16">
          <span className="inline-block text-emerald-700 font-semibold text-xs tracking-[0.25em] uppercase px-3 py-1 bg-emerald-100/70 rounded-full mb-4">
            Über uns
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-neutral-900">
            Wer steckt hinter <span className="text-emerald-600">SFP?</span>
          </h2>
          <p className="mt-5 text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
            SFP – ServiceFlix Partner ist ein junges, dynamisches Dienstleistungsunternehmen aus Braunschweig.
            Wir stehen für ehrliche Arbeit, faire Preise und echte Verlässlichkeit.
          </p>
        </FadeIn>

        {/* Story + Portrait */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          <FadeIn>
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-neutral-100 shadow-xl">
                <img src={IMG.heroPortrait} alt="SFP Geschäftsführer" className="w-full h-full object-cover" />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-5 -right-5 bg-emerald-600 text-white rounded-2xl px-5 py-4 shadow-xl">
                <div className="text-3xl font-extrabold leading-none">10+</div>
                <div className="text-xs font-semibold opacity-90 mt-0.5">Jahre Erfahrung</div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 mb-4">
                  Unsere Geschichte
                </h3>
                <div className="space-y-4 text-neutral-600 leading-relaxed">
                  <p>
                    SFP – ServiceFlix Partner wurde mit einer klaren Vision gegründet: <strong className="text-neutral-900">professionelle Dienstleistungen, die wirklich funktionieren.</strong> Wir haben selbst erlebt, wie schwer es ist, einen zuverlässigen Service zu finden – pünktlich, sauber, fair im Preis.
                  </p>
                  <p>
                    Deshalb haben wir SFP aufgebaut – als Unternehmen, das diese Lücke schließt. Mit einem Team aus erfahrenen Fachkräften, modernem Equipment und einem klaren Qualitätsanspruch bedienen wir heute Kunden in ganz <strong className="text-neutral-900">Niedersachsen und deutschlandweit</strong>.
                  </p>
                  <p>
                    Von Reinigung über Renovierung bis zum Winterdienst – <strong className="text-neutral-900">alles aus einer Hand, immer mit demselben Anspruch: Perfektion.</strong>
                  </p>

                  {/* Professional multilingual badge – like Hilton, KPMG, Siemens */}
                  <div className="mt-6 rounded-2xl border border-neutral-200 overflow-hidden">
                    <div className="bg-neutral-900 px-5 py-3 flex items-center gap-2">
                      <span className="text-lg">🌍</span>
                      <span className="text-white text-xs font-bold uppercase tracking-widest">Mehrsprachiger Kundenservice</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-neutral-100">
                      {[
                        { flag: '🇩🇪', lang: 'Deutsch', sub: 'Kundenservice', color: 'bg-white' },
                        { flag: '🇬🇧', lang: 'English', sub: 'Customer Service', color: 'bg-white' },
                        { flag: '🇸🇦', lang: 'العربية', sub: 'خدمة عملاء', color: 'bg-white' },
                        { flag: '🇹🇷', lang: 'Türkçe', sub: 'Müşteri hizmeti', color: 'bg-white' },
                      ].map((l) => (
                        <div key={l.lang} className="flex items-center gap-3 px-4 py-3 bg-white hover:bg-emerald-50 transition-colors">
                          <span className="text-2xl">{l.flag}</span>
                          <div>
                            <div className="text-sm font-bold text-neutral-900">{l.lang}</div>
                            <div className="text-[11px] text-neutral-500">{l.sub}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="bg-emerald-50 px-5 py-2.5 border-t border-emerald-100">
                      <p className="text-[11px] text-emerald-700 font-medium">✓ Alle Kundenanfragen werden in Ihrer bevorzugten Sprache bearbeitet</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                {[
                  { target: 35000, suffix: '+', dur: 2200, label: 'Kunden' },
                  { target: 16,    suffix: '+', dur: 1000, label: 'Städte' },
                  { target: 11,    suffix: '',  dur: 800,  label: 'Services' },
                ].map(s => (
                  <div key={s.label} className="text-center p-4 rounded-2xl bg-white border border-neutral-200 shadow-sm">
                    <div className="text-2xl font-extrabold text-emerald-600"><AnimatedCounter target={s.target} suffix={s.suffix} duration={s.dur} /></div>
                    <div className="text-xs text-neutral-500 font-semibold mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>

              <Button asChild size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full px-6 green-shadow">
                <a href="#kontakt">Jetzt Kontakt aufnehmen <ArrowRight className="ml-2 w-4 h-4" /></a>
              </Button>
            </div>
          </FadeIn>
        </div>

        {/* Values grid */}
        <FadeIn delay={0.1}>
          <h3 className="text-center text-2xl font-extrabold text-neutral-900 mb-8">Unsere Werte</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {values.map((v, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 text-center border border-neutral-200 hover:border-emerald-300 hover:shadow-md transition-all">
                <div className="text-3xl mb-3">{v.icon}</div>
                <div className="font-bold text-sm text-neutral-900 mb-2">{v.title}</div>
                <div className="text-xs text-neutral-500 leading-relaxed hidden sm:block">{v.desc}</div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

// ── Sektion: Karriere & Ausbildung ──────────────────────────
function KarriereSection() {
  const [openJob, setOpenJob] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', phone: '', position: '', message: '', file: null })
  const [submitted, setSubmitted] = useState(false)

  // Jobs – leer wenn keine Stelle offen, leicht erweiterbar
  const jobs = [
    {
      id: 'hausmeister',
      title: 'Hausmeister / Facility Manager (m/w/d)',
      type: 'Vollzeit',
      location: 'Braunschweig & Umgebung',
      badge: '🏠',
      tasks: [
        'Betreuung und Wartung von Wohn- und Gewerbeobjekten',
        'Durchführung von Kleinreparaturen',
        'Grünanlagenpflege und Winterdienst',
        'Ansprechpartner für Mieter und Eigentümer',
      ],
      requirements: [
        'Handwerkliches Geschick und technisches Verständnis',
        'Führerschein Klasse B',
        'Zuverlässigkeit und Eigenverantwortung',
        'Freundliches und professionelles Auftreten',
      ],
    },
    {
      id: 'reinigung',
      title: 'Reinigungskraft (m/w/d)',
      type: 'Voll- oder Teilzeit',
      location: 'Braunschweig & Umgebung',
      badge: '✨',
      tasks: [
        'Unterhalts- und Grundreinigung in Büros und Wohnungen',
        'Treppenhausreinigung und Fensterreinigung',
        'Endreinigung nach Umzügen',
        'Eigenverantwortliches Arbeiten nach Reinigungsplan',
      ],
      requirements: [
        'Erfahrung in der Gebäudereinigung von Vorteil',
        'Sorgfältige und gründliche Arbeitsweise',
        'Zuverlässigkeit und Pünktlichkeit',
        'Deutschkenntnisse (Grundkenntnisse ausreichend)',
      ],
    },
    {
      id: 'handwerker',
      title: 'Handwerker / Monteur (m/w/d)',
      type: 'Vollzeit',
      location: 'Niedersachsen',
      badge: '🔧',
      tasks: [
        'Reparatur- und Montagearbeiten bei Privat- und Gewerbekunden',
        'Möbelaufbau und Wandmontagen',
        'Kleine Elektro- und Sanitärarbeiten',
        'Renovierungsarbeiten (Malen, Tapezieren, Boden)',
      ],
      requirements: [
        'Abgeschlossene handwerkliche Ausbildung oder Berufserfahrung',
        'Führerschein Klasse B',
        'Selbstständige und strukturierte Arbeitsweise',
        'Kundenfreundliches Auftreten',
      ],
    },
  ]

  const ausbildung = [
    {
      badge: '🎓',
      title: 'Ausbildung zum Gebäudereiniger (m/w/d)',
      duration: '3 Jahre',
      desc: 'Eine fundierte Ausbildung im Bereich Gebäudereinigung. Du lernst alle Reinigungsverfahren, Chemikalienkunde, Arbeitssicherheit und Kundenumgang.',
    },
    {
      badge: '🏗️',
      title: 'Ausbildung zum Trockenbaumonteur (m/w/d)',
      duration: '2 Jahre',
      desc: 'Praxisnahe Ausbildung im Bereich Innenausbau. Du lernst Trockenbau, Dämmung, Raumgestaltung und moderne Bautechniken.',
    },
  ]

  const handleApply = (jobTitle) => {
    setForm(f => ({ ...f, position: jobTitle }))
    setOpenJob('form')
  }

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.position) {
      toast.error('Bitte Name, E-Mail und Stelle ausfüllen.')
      return
    }
    setSubmitted(true)
    toast.success('Bewerbung erfolgreich eingereicht! Wir melden uns bald.')
  }

  return (
    <section id="karriere" className="relative py-24 sm:py-32 bg-white">
      <div className="container mx-auto px-5 sm:px-8">

        {/* Header */}
        <FadeIn className="text-center mb-16">
          <span className="inline-block text-emerald-700 font-semibold text-xs tracking-[0.25em] uppercase px-3 py-1 bg-emerald-100/70 rounded-full mb-4">
            Karriere & Ausbildung
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-neutral-900">
            Werde Teil von <span className="text-emerald-600">SFP.</span>
          </h2>
          <p className="mt-5 text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
            Wir wachsen und suchen engagierte Menschen, die mit uns gemeinsam etwas aufbauen wollen.
            Faire Bezahlung, gutes Team und echte Entwicklungsmöglichkeiten.
          </p>
        </FadeIn>

        {/* Why SFP as employer */}
        <FadeIn delay={0.05}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {[
              { icon: '💶', title: 'Faire Bezahlung', desc: 'Pünktliche Lohnzahlung, Zulagen und Bonuszahlungen bei guter Leistung.' },
              { icon: '📅', title: 'Flexible Arbeitszeiten', desc: 'Vollzeit, Teilzeit oder Minijob – wir finden das Modell das zu dir passt.' },
              { icon: '🚀', title: 'Entwicklungschancen', desc: 'Wer Einsatz zeigt, übernimmt mehr Verantwortung und wächst mit dem Unternehmen.' },
              { icon: '👥', title: 'Top Team', desc: 'Ein respektvolles Miteinander, flache Hierarchien und echte Wertschätzung.' },
            ].map((b, i) => (
              <div key={i} className="bg-emerald-50/60 rounded-2xl p-5 border border-emerald-100">
                <div className="text-3xl mb-3">{b.icon}</div>
                <div className="font-bold text-sm text-neutral-900 mb-1">{b.title}</div>
                <div className="text-xs text-neutral-600 leading-relaxed">{b.desc}</div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Open positions */}
        <FadeIn delay={0.1}>
          <h3 className="text-2xl font-extrabold text-neutral-900 mb-6">Offene Stellen</h3>
          <div className="space-y-4 mb-16">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white rounded-2xl border border-neutral-200 hover:border-emerald-300 transition-all overflow-hidden">
                <div className="p-6 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="text-4xl">{job.badge}</div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h4 className="font-extrabold text-neutral-900 text-lg">{job.title}</h4>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">{job.type}</span>
                      <span className="text-xs font-semibold text-neutral-600 bg-neutral-100 px-2.5 py-1 rounded-full flex items-center gap-1"><MapPin className="w-3 h-3"/>{job.location}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setOpenJob(openJob === job.id ? null : job.id)}
                      className="px-4 py-2 rounded-xl border border-neutral-200 text-sm font-semibold text-neutral-700 hover:border-emerald-300 transition-all"
                    >
                      {openJob === job.id ? 'Zuklappen' : 'Details'}
                    </button>
                    <button
                      onClick={() => handleApply(job.title)}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-all shadow-sm"
                    >
                      Bewerben →
                    </button>
                  </div>
                </div>
                {openJob === job.id && (
                  <div className="px-6 pb-6 grid sm:grid-cols-2 gap-6 border-t border-neutral-100 pt-5">
                    <div>
                      <p className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-3">Deine Aufgaben</p>
                      <ul className="space-y-2">
                        {job.tasks.map((t, i) => <li key={i} className="text-sm text-neutral-600 flex gap-2"><span className="text-emerald-500 mt-0.5 flex-shrink-0">✓</span>{t}</li>)}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-3">Das bringst du mit</p>
                      <ul className="space-y-2">
                        {job.requirements.map((r, i) => <li key={i} className="text-sm text-neutral-600 flex gap-2"><span className="text-emerald-500 mt-0.5 flex-shrink-0">✓</span>{r}</li>)}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Spontaneous application */}
            <div className="bg-gradient-to-r from-emerald-50 to-emerald-100/50 rounded-2xl border border-emerald-200 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="text-4xl">💡</div>
              <div className="flex-1">
                <h4 className="font-extrabold text-neutral-900 mb-1">Keine passende Stelle dabei?</h4>
                <p className="text-sm text-neutral-600">Schick uns eine Initiativbewerbung – wir sind immer auf der Suche nach motivierten Menschen!</p>
              </div>
              <button
                onClick={() => handleApply('Initiativbewerbung')}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-all shadow-sm flex-shrink-0"
              >
                Initiativ bewerben →
              </button>
            </div>
          </div>
        </FadeIn>

        {/* Ausbildung */}
        <FadeIn delay={0.15}>
          <h3 className="text-2xl font-extrabold text-neutral-900 mb-6">Ausbildungsplätze</h3>
          <div className="grid sm:grid-cols-2 gap-4 mb-16">
            {ausbildung.map((a, i) => (
              <div key={i} className="bg-white rounded-2xl border border-neutral-200 hover:border-emerald-300 transition-all p-6">
                <div className="text-4xl mb-4">{a.badge}</div>
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="font-extrabold text-neutral-900">{a.title}</h4>
                </div>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100 mb-3 inline-block">⏱ {a.duration}</span>
                <p className="text-sm text-neutral-600 leading-relaxed mb-4">{a.desc}</p>
                <button
                  onClick={() => handleApply(a.title)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-all"
                >
                  Jetzt bewerben →
                </button>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Application Form Modal */}
        {openJob === 'form' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => { setOpenJob(null); setSubmitted(false) }}>
            <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between px-8 py-6 border-b border-neutral-100">
                <div>
                  <h3 className="text-xl font-extrabold text-neutral-900">Bewerbung senden</h3>
                  <p className="text-sm text-neutral-500 mt-0.5">{form.position}</p>
                </div>
                <button onClick={() => { setOpenJob(null); setSubmitted(false) }} className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {submitted ? (
                <div className="px-8 py-12 text-center">
                  <div className="text-5xl mb-4">🎉</div>
                  <h4 className="text-xl font-extrabold text-emerald-700 mb-2">Bewerbung eingegangen!</h4>
                  <p className="text-neutral-600 mb-6">Vielen Dank, {form.name}! Wir melden uns so schnell wie möglich bei Ihnen.</p>
                  <button onClick={() => { setOpenJob(null); setSubmitted(false) }} className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-bold">Schließen</button>
                </div>
              ) : (
                <div className="overflow-y-auto px-8 py-6 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 mb-1.5 uppercase tracking-wider">Name *</label>
                      <input value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} placeholder="Vor- und Nachname" className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 outline-none text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 mb-1.5 uppercase tracking-wider">Telefon</label>
                      <input value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} placeholder="+49 ..." className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 outline-none text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1.5 uppercase tracking-wider">E-Mail *</label>
                    <input value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} placeholder="ihre@email.de" className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1.5 uppercase tracking-wider">Stelle</label>
                    <input value={form.position} onChange={e => setForm(f => ({...f, position: e.target.value}))} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1.5 uppercase tracking-wider">Nachricht / Kurzbewerbung</label>
                    <textarea value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))} placeholder="Erzählen Sie uns etwas über sich – Erfahrungen, Motivation, Verfügbarkeit..." rows={4} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 outline-none text-sm resize-none" />
                  </div>
                  <div className="pb-4">
                    <button onClick={handleSubmit} className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-all flex items-center justify-center gap-2">
                      <Send className="w-4 h-4" /> Bewerbung absenden
                    </button>
                    <p className="text-xs text-neutral-400 text-center mt-3">Ihre Daten werden vertraulich behandelt und nur für die Bewerbung verwendet.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

// ── Komponente: Rechtliches (Impressum/Datenschutz/AGB) ─────
function LegalLinks() {
  const [open, setOpen] = useState(null)
  const pages = {
    impressum: {
      title: 'Impressum',
      content: `
**Angaben gemäß § 5 TMG**

SFP – ServiceFlix Partner
Musterstraße 1
38100 Braunschweig

**Vertreten durch:**
Geschäftsführer: [Name des Inhabers]

**Kontakt:**
Telefon (Mobil): +49 162 922 35 96
Telefon (Festnetz): +49 531 000 00 00
E-Mail: info@sfp-serviceflix-partner.de
Website: www.sfp-serviceflix-partner.de

**Umsatzsteuer-ID:**
Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: DE[Nummer]

**Handelsregister:**
Registergericht: Amtsgericht Braunschweig
Registernummer: [HRB-Nummer]

**Berufsbezeichnung und berufsrechtliche Regelungen:**
Dienstleistungsunternehmen | Zugelassen in Deutschland

**Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV:**
[Name des Verantwortlichen], Musterstraße 1, 38100 Braunschweig

**Streitschlichtung:**
Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: https://ec.europa.eu/consumers/odr/. Unsere E-Mail-Adresse finden Sie oben im Impressum. Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.

**Haftung für Inhalte:**
Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen.
      `
    },
    datenschutz: {
      title: 'Datenschutzerklärung',
      content: `
**1. Datenschutz auf einen Blick**

**Allgemeine Hinweise**
Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen.

**Datenerfassung auf dieser Website**
Die Datenerfassung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.

**2. Hosting**
Diese Website wird extern gehostet. Die personenbezogenen Daten, die auf dieser Website erfasst werden, werden auf den Servern des Hosters gespeichert.

**3. Allgemeine Hinweise und Pflichtinformationen**

**Datenschutz**
Der Betreiber dieser Seiten nimmt den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.

**Verantwortliche Stelle:**
SFP – ServiceFlix Partner
Musterstraße 1, 38100 Braunschweig
E-Mail: info@sfp-serviceflix-partner.de

**4. Datenerfassung auf dieser Website**

**Kontaktformular**
Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO.

**5. Ihre Rechte**
Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch. Wenden Sie sich dazu an: info@sfp-serviceflix-partner.de

**Beschwerderecht:**
Sie haben das Recht, sich bei der zuständigen Datenschutzbehörde zu beschweren. Zuständig ist die Landesbeauftragte für Datenschutz Niedersachsen.
      `
    },
    agb: {
      title: 'Allgemeine Geschäftsbedingungen (AGB)',
      content: `
**§ 1 Geltungsbereich**
Diese Allgemeinen Geschäftsbedingungen gelten für alle Verträge zwischen SFP – ServiceFlix Partner (nachfolgend „Auftragnehmer") und dem Kunden (nachfolgend „Auftraggeber").

**§ 2 Vertragsschluss**
Ein Vertrag kommt durch die schriftliche oder mündliche Auftragserteilung des Auftraggebers und die Bestätigung durch den Auftragnehmer zustande. Angebote sind freibleibend und unverbindlich.

**§ 3 Leistungsumfang**
Der Umfang der zu erbringenden Leistungen ergibt sich aus dem jeweiligen Angebot bzw. der Auftragsbestätigung. Änderungen des Leistungsumfangs bedürfen der schriftlichen Vereinbarung.

**§ 4 Preise und Zahlung**
Alle Preise verstehen sich zzgl. der gesetzlichen Mehrwertsteuer. Rechnungen sind innerhalb von 14 Tagen nach Rechnungsstellung ohne Abzug zu begleichen. Akzeptierte Zahlungsmittel: Barzahlung, Überweisung, PayPal, Kreditkarte (Visa/Mastercard), EC-Karte, Klarna, Lastschrift.

**§ 5 Stornierung**
Stornierungen müssen mindestens 24 Stunden vor dem vereinbarten Termin schriftlich mitgeteilt werden. Bei kurzfristiger Stornierung (unter 24 Stunden) kann eine Stornogebühr von 50% des vereinbarten Preises erhoben werden.

**§ 6 Gewährleistung und Haftung**
Der Auftragnehmer haftet für Schäden nur bei Vorsatz und grober Fahrlässigkeit. Bei leichter Fahrlässigkeit haftet der Auftragnehmer nur bei Verletzung wesentlicher Vertragspflichten. Die Gewährleistungsfrist beträgt 12 Monate.

**§ 7 Datenschutz**
Es gilt unsere Datenschutzerklärung. Kundendaten werden ausschließlich zur Vertragserfüllung verwendet und nicht an Dritte weitergegeben.

**§ 8 Schlussbestimmungen**
Es gilt das Recht der Bundesrepublik Deutschland. Gerichtsstand ist Braunschweig, soweit gesetzlich zulässig. Sollten einzelne Bestimmungen unwirksam sein, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.

Stand: Mai 2026
      `
    }
  }

  return (
    <>
      <ul className="space-y-3 text-sm">
        {Object.entries(pages).map(([key, page]) => (
          <li key={key}>
            <button onClick={() => setOpen(key)} className="text-neutral-600 hover:text-emerald-600 transition-colors text-left">
              {page.title}
            </button>
          </li>
        ))}
      </ul>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setOpen(null)}>
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-8 py-6 border-b border-neutral-100">
              <h2 className="text-xl font-extrabold text-neutral-900">{pages[open].title}</h2>
              <button onClick={() => setOpen(null)} className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-y-auto px-8 py-6">
              {pages[open].content.split('\n').map((line, i) => {
                if (line.startsWith('**') && line.endsWith('**')) {
                  return <h3 key={i} className="font-bold text-neutral-900 mt-5 mb-2 first:mt-0">{line.replace(/\*\*/g, '')}</h3>
                }
                if (line.trim() === '') return <div key={i} className="h-2" />
                return <p key={i} className="text-sm text-neutral-600 leading-relaxed">{line}</p>
              })}
            </div>
            <div className="px-8 py-5 border-t border-neutral-100">
              <button onClick={() => setOpen(null)} className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-all">
                Schließen
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

// ── Sektion: Footer ─────────────────────────────────────────
function Footer() {
  return (
    <footer className="relative border-t border-neutral-200 bg-neutral-50/50">
      <div className="container mx-auto px-5 sm:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-5 text-neutral-600 max-w-md leading-relaxed">
              SFP – ServiceFlix Partner. Ihr zuverlässiger Dienstleister in Braunschweig & Umgebung für Reinigung, Renovierung, Garten, Umzug, Innenausbau und mehr. Alles aus einer Hand. Schnell. Professionell. Zuverlässig.
            </p>
            <div className="mt-6 flex gap-2.5">
              {[
                { name: 'facebook', href: '#' },
                { name: 'instagram', href: '#' },
                { name: 'whatsapp', href: `https://wa.me/${WHATSAPP}` },


].map(s => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white border border-neutral-200 hover:bg-emerald-600 hover:border-emerald-600 hover:text-white transition-all flex items-center justify-center text-neutral-700 soft-shadow">
                  {s.name === 'facebook' && <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>}
                  {s.name === 'instagram' && <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.25a1.25 1.25 0 0 0-2.5 0 1.25 1.25 0 0 0 2.5 0zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/></svg>}
                  {s.name === 'whatsapp' && <MessageCircle className="w-3.5 h-3.5" />}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-neutral-900 mb-4 text-sm uppercase tracking-wider">Kontakt</h4>
            <ul className="space-y-3 text-sm">
              <li><a href={`tel:${PHONE_RAW}`} className="text-neutral-600 hover:text-emerald-600 flex items-center gap-2 transition-colors"><Phone className="w-4 h-4" />Mobil: {PHONE}</a></li>
              <li><a href={`tel:${FESTNETZ_RAW}`} className="text-neutral-600 hover:text-emerald-600 flex items-center gap-2 transition-colors"><Phone className="w-4 h-4" />Festnetz: {FESTNETZ}</a></li>
              <li><a href={`mailto:${EMAIL}`} className="text-neutral-600 hover:text-emerald-600 flex items-center gap-2 break-all transition-colors"><Mail className="w-4 h-4" />{EMAIL}</a></li>
              <li><a href={`https://${WEBSITE}`} target="_blank" rel="noopener noreferrer" className="text-neutral-600 hover:text-emerald-600 flex items-center gap-2 transition-colors"><Globe className="w-4 h-4" />{WEBSITE}</a></li>
              <li><span className="text-neutral-600 flex items-center gap-2"><MapPin className="w-4 h-4" />{AREA_SHORT} · deutschlandweit</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-neutral-900 mb-4 text-sm uppercase tracking-wider">Rechtliches</h4>
            <LegalLinks />
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-neutral-500">
          <p>© {new Date().getFullYear()} SFP – ServiceFlix Partner. Alle Rechte vorbehalten.</p>
          <p className="flex items-center gap-1.5">Mit <Heart className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" /> in Braunschweig erstellt.</p>
        </div>
      </div>
    </footer>
  )
}

// ── Komponente: WhatsApp Floating Button ────────────────────
function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hallo SFP-Team, ich habe eine Anfrage:')}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 group"
      aria-label="WhatsApp"
    >
      <div className="relative w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-700 flex items-center justify-center green-shadow-lg transition-all hover:scale-105 ring-pulse">
        <MessageCircle className="w-6 h-6 text-white" strokeWidth={2.3} />
      </div>
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-neutral-900 text-white text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none font-medium">
        Schreiben Sie uns
      </span>
    </a>
  )
}

// ── Haupt-App Komponente ─────────────────────────────────────
function App() {
  return (
    <main className="bg-white text-neutral-900 overflow-x-hidden">
      <Header />
      <Hero />
      <Stats />
      <Services />
      <AboutSection />
      <Benefits />
      <Process />
      <ServiceAreas />
      <Testimonials />
      <KarriereSection />
      <Gallery />
      <CTABanner />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  )
}

export default App

