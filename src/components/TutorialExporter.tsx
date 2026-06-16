import React, { useState } from 'react';
import { BookOpen, Copy, Download, Check, Sparkles, FileCode, Code, Info, ArrowRight } from 'lucide-react';

interface ComponentCode {
  title: string;
  filename: string;
  description: string;
  code: string;
}

export default function TutorialExporter() {
  const [activeTab, setActiveTab] = useState<'learn' | 'code'>('learn');
  const [selectedPage, setSelectedPage] = useState<string>('full');
  const [copied, setCopied] = useState<boolean>(false);

  // Raw HTML segments for teaching vanilla JS and downloadable templates
  const pagesCode: Record<string, ComponentCode> = {
    full: {
      title: 'Vollständige Website (Einzelseite + JS)',
      filename: 'index.html',
      description: 'Eine voll funktionsfähige, responsive HTML-Datei mit Tailwind CSS über CDN, einem interaktiven Navigations-Menü, Tab-Umschalter für alle Seiten und funktionierendem Kontakt-Formular in Vanilla JS.',
      code: `<!DOCTYPE html>
<html lang="de" class="scroll-smooth bg-[#fbf9f4]">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Haar-Atelier Schrozberg | Tatjana Zlojutro</title>
    <!-- Google Fonts: Cormorant Garamond für Überschriften, Inter für Text -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <!-- Tailwind CSS v4 CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
                        sans: ['Inter', 'sans-serif'],
                    },
                    colors: {
                        gold: {
                            50: '#fbf9f4',
                            100: '#f5eedc',
                            200: '#ebddbd',
                            300: '#dbca9c',
                            400: '#caad71',
                            500: '#b6914c',
                            600: '#9d763c',
                            700: '#7f5c2f',
                        }
                    }
                }
            }
        }
    </script>
</head>
<body class="text-zinc-800 antialiased font-sans bg-gold-50 min-h-screen flex flex-col">

    <!-- HEADER / NAVIGATION -->
    <header class="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gold-100 shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            
            <!-- Logo Bereich -->
            <a href="#" class="flex items-center space-x-2" onclick="switchPage('home'); return false;">
                <div class="flex flex-col">
                    <span class="text-2xl font-serif tracking-widest font-semibold text-zinc-900">HAAR ATELIER</span>
                    <span class="text-[9px] uppercase tracking-[0.25em] text-gold-600 -mt-1">Tatjana Zlojutro • Schrozberg</span>
                </div>
            </a>

            <!-- Desktop Navigation -->
            <nav class="hidden md:flex items-center space-x-8 text-sm font-medium">
                <a href="#home" data-tab="home" class="nav-link text-gold-600 border-b-2 border-gold-500 pb-1" onclick="switchPage('home')">Startseite</a>
                <a href="#leistungen" data-tab="leistungen" class="nav-link text-zinc-600 hover:text-gold-600 transition-colors pb-1" onclick="switchPage('leistungen')">Leistungen & Preise</a>
                <a href="#produkte" data-tab="produkte" class="nav-link text-zinc-600 hover:text-gold-600 transition-colors pb-1" onclick="switchPage('produkte')">Newsha Produkte</a>
                <a href="#ueber-uns" data-tab="ueber-uns" class="nav-link text-zinc-600 hover:text-gold-600 transition-colors pb-1" onclick="switchPage('ueber-uns')">Über Uns</a>
                <a href="#kontakt" data-tab="kontakt" class="nav-link text-zinc-600 hover:text-gold-600 transition-colors pb-1" onclick="switchPage('kontakt')">Kontakt</a>
                <a href="#termin" class="bg-zinc-900 text-white px-5 py-2.5 rounded hover:bg-gold-600 transition-all text-sm font-medium tracking-wide" onclick="switchPage('kontakt')">Termin Anfragen</a>
            </nav>

            <!-- Mobile Menu Burger Button -->
            <button id="mobile-menu-btn" class="md:hidden p-2 text-zinc-600 hover:text-zinc-900 focus:outline-none">
                <svg class="h-6 w-6" id="burger-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>
        </div>

        <!-- Mobile Drawer Menu -->
        <div id="mobile-menu" class="hidden md:hidden bg-white border-b border-gold-100 transition-all">
            <div class="px-4 pt-2 pb-6 space-y-3 font-medium flex flex-col text-center">
                <a href="#home" class="mobile-nav-link block py-2.5 px-3 rounded text-gold-600 bg-gold-50" onclick="switchPage('home', true)">Startseite</a>
                <a href="#leistungen" class="mobile-nav-link block py-2.5 px-3 rounded text-zinc-600 hover:bg-gold-50/50" onclick="switchPage('leistungen', true)">Leistungen & Preise</a>
                <a href="#produkte" class="mobile-nav-link block py-2.5 px-3 rounded text-zinc-600 hover:bg-gold-50/50" onclick="switchPage('produkte', true)">Newsha Produkte</a>
                <a href="#ueber-uns" class="mobile-nav-link block py-2.5 px-3 rounded text-zinc-600 hover:bg-gold-50/50" onclick="switchPage('ueber-uns', true)">Über Uns</a>
                <a href="#kontakt" class="mobile-nav-link block py-2.5 px-3 rounded text-zinc-600 hover:bg-gold-50/50" onclick="switchPage('kontakt', true)">Kontakt</a>
                <a href="#termin" class="bg-gold-600 text-white block py-3 px-3 rounded font-medium hover:bg-zinc-900 transition-all" onclick="switchPage('kontakt', true)">Termin vereinbaren</a>
            </div>
        </div>
    </header>

    <!-- MAIN BODY AREA WITH CLIENT-SIDE PAGES -->
    <main class="flex-grow">

        <!-- 1. STARTSEITE (HOME) -->
        <section id="page-home" class="page-section opacity-100 transition-all duration-300">
            <!-- Hero Sektion -->
            <div class="relative bg-zinc-900 text-white overflow-hidden py-24 sm:py-32">
                <div class="absolute inset-0 opacity-40 mix-blend-multiply">
                    <img src="https://picsum.photos/seed/salon/1600/900" alt="Haar Atelier Salon" class="w-full h-full object-cover">
                </div>
                <div class="relative max-w-4xl mx-auto px-4 text-center sm:px-6">
                    <p class="text-xs uppercase tracking-[0.3em] text-gold-300 font-semibold mb-3">Meisterbetrieb in Schrozberg</p>
                    <h1 class="text-5xl sm:text-7xl font-serif font-light tracking-wide mb-6">Haar Atelier</h1>
                    <p class="text-lg sm:text-xl font-light text-zinc-200 max-w-2xl mx-auto leading-relaxed mb-10">
                        Wo Haarpflege zur Kunst wird. Entspannen Sie sich in unserem exklusiven Salon in Schrozberg und erleben Sie maßgeschneiderte Schnitte, glänzende Farben und luxuriöse Pflege.
                    </p>
                    <div class="flex flex-col sm:flex-row justify-center items-center gap-4">
                        <button onclick="switchPage('leistungen')" class="bg-gold-500 hover:bg-gold-600 text-white px-8 py-3 rounded font-medium tracking-wide transition-all shadow-md w-full sm:w-auto">Leistungen ansehen</button>
                        <button onclick="switchPage('kontakt')" class="border border-white/60 hover:border-white hover:bg-white/10 text-white px-8 py-3 rounded font-medium tracking-wide transition-all w-full sm:w-auto">Termin anfragen</button>
                    </div>
                </div>
            </div>

            <!-- Aktuelle Information (Aus dem Logo-Bild) -->
            <div class="max-w-4xl mx-auto my-12 px-4">
                <div class="bg-white border-l-4 border-gold-400 p-8 rounded-lg shadow-sm border border-gold-100">
                    <div class="flex items-center space-x-3 mb-4">
                        <div class="bg-gold-100 p-2.5 rounded-full text-gold-600">
                            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                            </svg>
                        </div>
                        <h3 class="text-xl font-serif text-zinc-900 font-medium">Liebe Kundinnen und Kunden</h3>
                    </div>
                    <p class="text-zinc-600 leading-relaxed mb-4">
                        "Die Ansätze werden sichtbarer, der Schnitt passt bald nicht mehr. Trotz der schwierigen Zeiten können wir uns gegenseitig unterstützen, indem wir erstklassige Produkte für Sie zur Abholung bereitstellen."
                    </p>
                    <p class="text-zinc-600 leading-relaxed mb-4">
                        Sie können uns gerne eine Nachricht per <strong>Instagram</strong>, <strong>Facebook</strong> oder hier über das <strong>Kontaktformular</strong> hinterlassen. Wir freuen uns darauf, Sie bald wieder persönlich im Salon zu verwöhnen!
                    </p>
                    <div class="flex flex-wrap gap-3 mt-4 text-xs font-semibold text-gold-700">
                        <span class="bg-gold-100/50 px-3 py-1.5 rounded-full">#HaarAtelierSchrozberg</span>
                        <span class="bg-gold-100/50 px-3 py-1.5 rounded-full">#PremiumPartnerNewsha</span>
                        <span class="bg-gold-100/50 px-3 py-1.5 rounded-full">#TatjanaZlojutro</span>
                    </div>
                </div>
            </div>
        </section>

        <!-- 2. LEISTUNGEN & PREISE (SERVICES) -->
        <section id="page-leistungen" class="page-section hidden opacity-0 transition-all duration-300 max-w-5xl mx-auto px-4 py-12">
            <div class="text-center mb-12">
                <span class="text-xs uppercase tracking-[0.25em] text-gold-600 font-semibold">Preise & Services</span>
                <h2 class="text-4xl font-serif font-light text-zinc-900 mt-2 mb-4">Unsere Leistungen</h2>
                <div class="w-16 h-0.5 bg-gold-400 mx-auto"></div>
                <p class="text-zinc-500 max-w-lg mx-auto mt-4 text-sm">Präzise Haarschnitte, abgestimmte Farbnuancen und exklusive Haarspa-Rituale für Ihren einzigartigen Look.</p>
            </div>

            <!-- Preistabellen Grid -->
            <div class="grid md:grid-cols-2 gap-8">
                <!-- Damen -->
                <div class="bg-white p-8 rounded-xl shadow-sm border border-gold-100">
                    <h3 class="text-2xl font-serif text-gold-700 mb-6 flex items-center justify-between border-b border-gold-100 pb-3 font-semibold">
                        <span>Damen</span>
                        <span class="text-xs font-sans text-zinc-400">inkl. Beratung & Styling</span>
                    </h3>
                    <div class="space-y-4">
                        <div class="flex justify-between items-end">
                            <div>
                                <p class="font-medium text-zinc-800">Waschen, Schneiden, Föhnen</p>
                                <p class="text-xs text-zinc-400">Inkl. entspannender Kopfmassage</p>
                            </div>
                            <span class="font-serif text-zinc-900 whitespace-nowrap">ab 49,00 €</span>
                        </div>
                        <div class="flex justify-between items-end">
                            <div>
                                <p class="font-medium text-zinc-800">Ansatzfarbe / Coloration</p>
                                <p class="text-xs text-zinc-400">Brillante Farben mit Farbschutz</p>
                            </div>
                            <span class="font-serif text-zinc-900 whitespace-nowrap">ab 42,00 €</span>
                        </div>
                        <div class="flex justify-between items-end">
                            <div>
                                <p class="font-medium text-zinc-800">Balayage & Highlights</p>
                                <p class="text-xs text-zinc-400">Natürliche Sonnenreflexe</p>
                            </div>
                            <span class="font-serif text-zinc-900 whitespace-nowrap">ab 85,00 €</span>
                        </div>
                        <div class="flex justify-between items-end">
                            <div>
                                <p class="font-medium text-zinc-800">Exklusive Newsha Haarkur</p>
                                <p class="text-xs text-zinc-400">Intensive Tiefenpflege</p>
                            </div>
                            <span class="font-serif text-zinc-900 whitespace-nowrap">ab 15,00 €</span>
                        </div>
                    </div>
                </div>

                <!-- Herren -->
                <div class="bg-white p-8 rounded-xl shadow-sm border border-gold-100">
                    <h3 class="text-2xl font-serif text-zinc-800 mb-6 flex items-center justify-between border-b border-gold-100 pb-3 font-semibold">
                        <span>Herren</span>
                        <span class="text-xs font-sans text-zinc-400">Waschen, Schnitt & Pflege</span>
                    </h3>
                    <div class="space-y-4">
                        <div class="flex justify-between items-end">
                            <div>
                                <p class="font-medium text-zinc-800">Trockenhaarschnitt</p>
                                <p class="text-xs text-zinc-400">Schnell & Präzise</p>
                            </div>
                            <span class="font-serif text-zinc-900 whitespace-nowrap">22,00 €</span>
                        </div>
                        <div class="flex justify-between items-end">
                            <div>
                                <p class="font-medium text-zinc-800">Waschen, Schneiden, Stylen</p>
                                <p class="text-xs text-zinc-400">Premium Haarwäsche mit Stylingpflege</p>
                            </div>
                            <span class="font-serif text-zinc-900 whitespace-nowrap">29,00 €</span>
                        </div>
                        <div class="flex justify-between items-end">
                            <div>
                                <p class="font-medium text-zinc-800">Bart-Trimm & Pflege</p>
                                <p class="text-xs text-zinc-400">Konturenschnitt & Bartöl-Finish</p>
                            </div>
                            <span class="font-serif text-zinc-900 whitespace-nowrap">14,00 €</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- 3. NEWSHA PRODUKTE (PRODUCTS) -->
        <section id="page-produkte" class="page-section hidden opacity-0 transition-all duration-300 max-w-5xl mx-auto px-4 py-12">
            <div class="text-center mb-12">
                <span class="text-xs uppercase tracking-[0.25em] text-zinc-400">Exklusiver Markenpartner</span>
                <h2 class="text-4xl font-serif font-light text-zinc-900 mt-2 mb-4">the new Newsha</h2>
                <div class="w-16 h-0.5 bg-zinc-900 mx-auto"></div>
                <p class="text-zinc-500 max-w-xl mx-auto mt-4 text-sm leading-relaxed">
                    Wir stehen für höchste Qualität. Deshalb verwenden wir die luxuriösen Care- und Styling-Produkte von <strong>Newsha - Private Haircare</strong>. Vegane Formulierungen, wertvolle natürliche Extrakte und herausragende Ergebnisse.
                </p>
            </div>

            <!-- Produkt-Showcase Grid -->
            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Produkt 1 -->
                <div class="bg-white rounded-lg border border-gold-100 p-6 flex flex-col items-center text-center shadow-sm">
                    <div class="h-48 flex items-center justify-center mb-6">
                        <img src="https://picsum.photos/seed/shampoo/200/200" alt="Newsha Shampoo" class="max-h-full object-contain">
                    </div>
                    <span class="text-xs font-semibold uppercase tracking-wider text-gold-600 bg-gold-50 px-2 py-1 rounded">Daily Care</span>
                    <h4 class="text-lg font-serif font-semibold text-zinc-900 mt-3">Daily Ritual Shampoo</h4>
                    <p class="text-zinc-500 text-xs mt-2 leading-relaxed">Mildes Reinigungsshampoo für jeden Haartyp, angereichert mit pflegenden Extrakten des Rosmarins.</p>
                </div>

                <!-- Produkt 2 -->
                <div class="bg-white rounded-lg border border-gold-100 p-6 flex flex-col items-center text-center shadow-sm">
                    <div class="h-48 flex items-center justify-center mb-6">
                        <img src="https://picsum.photos/seed/conditioner/200/200" alt="Newsha Treatment" class="max-h-full object-contain">
                    </div>
                    <span class="text-xs font-semibold uppercase tracking-wider text-gold-600 bg-gold-50 px-2 py-1 rounded">Intensive Treatment</span>
                    <h4 class="text-lg font-serif font-semibold text-zinc-900 mt-3">Deep Treatment Masque</h4>
                    <p class="text-zinc-500 text-xs mt-2 leading-relaxed">Intensiv reparierende Haarmaske mit Sheabutter für tiefenwirksame Strukturbehandlung von strapaziertem Haar.</p>
                </div>

                <!-- Produkt 3 -->
                <div class="bg-white rounded-lg border border-gold-100 p-6 flex flex-col items-center text-center shadow-sm">
                    <div class="h-48 flex items-center justify-center mb-6">
                        <img src="https://picsum.photos/seed/oil/200/200" alt="Newsha Oil" class="max-h-full object-contain">
                    </div>
                    <span class="text-xs font-semibold uppercase tracking-wider text-gold-600 bg-gold-50 px-2 py-1 rounded">Luxury Oil</span>
                    <h4 class="text-lg font-serif font-semibold text-zinc-900 mt-3">Luxe Treatment Oil</h4>
                    <p class="text-zinc-500 text-xs mt-2 leading-relaxed">Federleichtes Arganöl für perfekten Glanz, Schutz vor Föhnhitze und samtige Geschmeidigkeit.</p>
                </div>
            </div>
        </section>

        <!-- 4. ÜBER UNS (ABOUT) -->
        <section id="page-ueber-uns" class="page-section hidden opacity-0 transition-all duration-300 max-w-5xl mx-auto px-4 py-12">
            <div class="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <span class="text-xs uppercase tracking-[0.25em] text-gold-600 font-semibold block mb-2">Unser Atelier</span>
                    <h2 class="text-3xl sm:text-4xl font-serif font-light text-zinc-900 mb-6">Tatjana Zlojutro</h2>
                    <p class="text-zinc-600 leading-relaxed mb-4">
                        Willkommen im Haar Atelier! Als erfahrene Friseurmeisterin habe ich hier in Schrozberg eine Oase zum Wohlfühlen geschaffen. Bei mir stehen die individuelle Schönheit und Gesundheit Ihres Haares im Mittelpunkt.
                    </p>
                    <p class="text-zinc-600 leading-relaxed mb-4">
                        Jeder Mensch ist individuell – und genau so behandle ich Ihr Haar. In entspannter Atmosphäre nehme ich mir viel Zeit für Ihre persönliche Beratung, um einen perfekten Schnitt oder eine atemberaubende Haarfarbe zu erarbeiten, die perfekt zu Ihnen passt.
                    </p>
                    <p class="text-zinc-600 leading-relaxed font-serif italic text-gold-700">
                        "Haardesign ist Leidenschaft, Exzellenz und Stil." - Tatjana Zlojutro
                    </p>
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <img src="https://picsum.photos/seed/face1/300/400" alt="Creative styling work" class="rounded-lg shadow-sm w-full h-64 object-cover">
                    <img src="https://picsum.photos/seed/salon-mirror/300/400" alt="Salon interior corner" class="rounded-lg shadow-sm w-full h-64 object-cover mt-8">
                </div>
            </div>
        </section>

        <!-- 5. KONTAKT (CONTACT) -->
        <section id="page-kontakt" class="page-section hidden opacity-0 transition-all duration-300 max-w-5xl mx-auto px-4 py-12">
            <div class="text-center mb-12">
                <span class="text-xs uppercase tracking-[0.25em] text-gold-600 font-semibold">Wir sind für Sie da</span>
                <h2 class="text-4xl font-serif font-light text-zinc-900 mt-2 mb-4">Kontakt & Öffnungszeiten</h2>
                <div class="w-16 h-0.5 bg-gold-400 mx-auto"></div>
            </div>

            <div class="grid lg:grid-cols-12 gap-12">
                <!-- Kontaktdaten & Zeiten -->
                <div class="lg:col-span-5 space-y-8">
                    <div class="bg-white p-8 rounded-xl border border-gold-100 shadow-sm">
                        <h3 class="text-xl font-serif text-zinc-950 mb-6 font-semibold border-b border-gold-50 pb-2">Öffnungszeiten</h3>
                        <div class="space-y-3 text-sm text-zinc-600">
                            <div class="flex justify-between">
                                <span class="font-medium">Dienstag - Freitag</span>
                                <span>08:30 - 18:00 Uhr</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="font-medium">Samstag</span>
                                <span>08:00 - 13:00 Uhr</span>
                            </div>
                            <div class="flex justify-between text-zinc-400 pt-2 border-t border-zinc-100">
                                <span>Montag & Sonntag</span>
                                <i>Geschlossen</i>
                            </div>
                        </div>
                    </div>

                    <div class="bg-white p-8 rounded-xl border border-gold-100 shadow-sm space-y-6">
                        <h3 class="text-xl font-serif text-zinc-950 mb-4 font-semibold border-b border-gold-50 pb-2">Salon Adresse</h3>
                        <div class="flex items-start space-x-3 text-sm text-zinc-600">
                            <svg class="h-5 w-5 text-gold-600 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                            </svg>
                            <div>
                                <p class="font-semibold text-zinc-900">Haar-Atelier</p>
                                <p>Inh. Tatjana Zlojutro</p>
                                <p>Brunnenstraße 3</p>
                                <p>74575 Schrozberg</p>
                            </div>
                        </div>

                        <div class="flex items-center space-x-3 text-sm text-zinc-600">
                            <svg class="h-5 w-5 text-gold-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                            </svg>
                            <div>
                                <p class="text-zinc-400 text-xs">Rufen Sie uns an</p>
                                <p class="font-semibold text-zinc-900">07935 72233</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Interaktives Kontakt- und Terminformular -->
                <div class="lg:col-span-7 bg-white p-8 rounded-xl border border-gold-100 shadow-sm">
                    <h3 class="text-2xl font-serif text-zinc-900 mb-2 font-semibold">Terminanfrage online</h3>
                    <p class="text-zinc-500 text-xs mb-6">Tragen Sie Ihre Daten ein und wir melden uns umgehend bei Ihnen zurück, um Ihren Wunschtermin zu vereinbaren.</p>
                    
                    <form id="appointment-form" class="space-y-4">
                        <div class="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1" for="name">Ihr Name *</label>
                                <input class="w-full bg-zinc-50 border border-zinc-200 rounded px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 focus:bg-white transition-all" type="text" id="name" required placeholder="z.B. Sabine Müller">
                            </div>
                            <div>
                                <label class="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1" for="phone">Telefonnummer *</label>
                                <input class="w-full bg-zinc-50 border border-zinc-200 rounded px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 focus:bg-white transition-all" type="tel" id="phone" required placeholder="z.B. 0172 / 1234567">
                            </div>
                        </div>

                        <div>
                            <label class="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1" for="email">E-Mail-Adresse</label>
                            <input class="w-full bg-zinc-50 border border-zinc-200 rounded px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 focus:bg-white transition-all" type="email" id="email" placeholder="ihre.adresse@beispiel.de">
                        </div>

                        <div class="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1" for="service">Wunschleistung</label>
                                <select class="w-full bg-zinc-50 border border-zinc-200 rounded px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 focus:bg-white transition-all" id="service">
                                    <option value="waschen-schnitt">Damen: Waschen + Schnitt + Styling</option>
                                    <option value="coloration">Damen: Balayage / Strähnen</option>
                                    <option value="herren">Herren: Waschen + Schnitt</option>
                                    <option value="pflege">Exklusive Newsha Behandlung</option>
                                    <option value="andere">Andere Leistung / Beratung</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1" for="time">Wunschzeitraum</label>
                                <select class="w-full bg-zinc-50 border border-zinc-200 rounded px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 focus:bg-white transition-all" id="time">
                                    <option value="vormittags">Vormittags (08:30 Uhr - 12:00 Uhr)</option>
                                    <option value="nachmittags">Nachmittags (12:00 Uhr - 15:00 Uhr)</option>
                                    <option value="spaet">Spätnachmittag (15:00 Uhr - 18:00 Uhr)</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label class="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1" for="message">Ihre Nachricht / Wunsch-Datum</label>
                            <textarea class="w-full bg-zinc-50 border border-zinc-200 rounded px-4 py-2.5 text-sm h-24 focus:outline-none focus:border-gold-500 focus:bg-white transition-all resize-none" id="message" placeholder="Haben Sie ein Wunsch-Datum oder gibt es Besonderheiten?"></textarea>
                        </div>

                        <button type="submit" class="w-full bg-zinc-900 hover:bg-gold-500 text-white font-medium py-3 rounded tracking-wide transition-all shadow-md">
                            Terminanfrage jetzt absenden
                        </button>
                    </form>
                    
                    <!-- Formular Erfolgsmeldung -->
                    <div id="form-success-alert" class="hidden mt-4 p-4 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded text-sm text-center">
                        ✓ <strong>Vielen Dank!</strong> Ihre Terminanfrage wurde verarbeitet. Wir rufen Sie an, um den Termin zu bestätigen.
                    </div>
                </div>
            </div>
        </section>

    </main>

    <!-- FOOTER -->
    <footer class="bg-zinc-900 text-zinc-400 text-sm border-t border-zinc-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div>
                <h4 class="text-white font-serif uppercase tracking-widest mb-4">Haar Atelier</h4>
                <p class="text-xs leading-relaxed max-w-xs text-zinc-450">
                    Exklusive Haarpflege in entspannter Atmosphäre in Schrozberg. Als Meisterbetrieb setzen wir auf nachhaltige Pflege der Premium-Marke Newsha.
                </p>
            </div>
            <div>
                <h4 class="text-white font-serif uppercase tracking-widest mb-4">Adresse & Telefon</h4>
                <p class="text-xs">Brunnenstraße 3</p>
                <p class="text-xs">74575 Schrozberg (Baden-Württemberg)</p>
                <p class="text-xs mt-2 text-gold-400 font-semibold">Telefon: 07935 72233</p>
            </div>
            <div>
                <h4 class="text-white font-serif uppercase tracking-widest mb-4">Social Media</h4>
                <p class="text-xs leading-relaxed mb-4">Besuchen und abonnieren Sie uns, um aktuelle Trends und Styles zu sehen.</p>
                <div class="flex space-x-4">
                    <a href="https://instagram.com" target="_blank" class="hover:text-gold-400 font-medium">Instagram</a>
                    <a href="https://facebook.com" target="_blank" class="hover:text-gold-400 font-medium font-semibold">•</a>
                    <a href="https://facebook.com" target="_blank" class="hover:text-gold-400 font-medium">Facebook</a>
                </div>
            </div>
        </div>
        <div class="max-w-7xl mx-auto px-4 py-4 border-t border-zinc-850 flex items-center justify-between text-xs text-zinc-500">
            <p>&copy; 2026 Haar-Atelier Schrozberg. Alle Rechte vorbehalten.</p>
            <p>Inh. Tatjana Zlojutro</p>
        </div>
    </footer>

    <!-- INTERAKTIVES JAVASCRIPT LERNEN FÜR DICH -->
    <script>
        // 1. VARIABLE SPEICHERUNG DER AKTIVEN SEITE
        let currentPageId = 'home';

        // 2. FUNKTION FÜR DEN SEITENWECHSEL-TAB (TABS-SYSTEM IN VANILLA JS)
        function switchPage(pageId, closeMobile = false) {
            // Finde alle Seitenabschnitte im Dokument
            const sections = document.querySelectorAll('.page-section');
            
            // Verstecke alle Seiten
            sections.forEach(sec => {
                sec.classList.add('hidden');
                sec.classList.add('opacity-0');
            });

            // Zeige die ausgewählte Seite mit einer weichen CSS-Überblendung an
            const activePage = document.getElementById('page-' + pageId);
            if (activePage) {
                activePage.classList.remove('hidden');
                // Timeout wird genutzt, um die CSS Overlap transition zu erlauben
                setTimeout(() => {
                    activePage.classList.remove('opacity-0');
                }, 50);
            }

            // Aktualisiere das Desktop-Navigationsmenü farbliche Markierung
            const desktopLinks = document.querySelectorAll('.nav-link');
            desktopLinks.forEach(link => {
                const isThis = link.getAttribute('data-tab') === pageId;
                if (isThis) {
                    link.classList.add('text-gold-600', 'border-b-2', 'border-gold-500');
                    link.classList.remove('text-zinc-600');
                } else {
                    link.classList.remove('text-gold-600', 'border-b-2', 'border-gold-500');
                    link.classList.add('text-zinc-600');
                }
            });

            // Falls das Mobil-Handymenü geöffnet ist, schließe es
            if (closeMobile) {
                const mobileMenu = document.getElementById('mobile-menu');
                mobileMenu.classList.add('hidden');
            }

            // Scrolle an den Anfang der Seite
            window.scrollTo({ top: 0, behavior: 'smooth' });
            currentPageId = pageId;
        }

        // 3. EVENT LISTENERS NACH ELEMENTEN-AUFBAU REGISTRIEREN (DOM CONTENT LOADED)
        document.addEventListener('DOMContentLoaded', () => {
            
            // A. MOBILE MENU TOGGLE (Burgermenü)
            const burgerBtn = document.getElementById('mobile-menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');

            burgerBtn.addEventListener('click', () => {
                const isHidden = mobileMenu.classList.contains('hidden');
                if (isHidden) {
                    mobileMenu.classList.remove('hidden');
                } else {
                    mobileMenu.classList.add('hidden');
                }
            });

            // B. FORMULAR ABSENDUNG VERARBEITEN (Verhindern des Neuladens & Feedback)
            const form = document.getElementById('appointment-form');
            const successAlert = document.getElementById('form-success-alert');

            form.addEventListener('submit', (event) => {
                // Verhindert das standardmäßige Neuladen der Seite bei <form submit>
                event.preventDefault();

                // Hole die Daten aus dem Formular (kannst du für deine Datenbank nutzen!)
                const inputName = document.getElementById('name').value;
                const inputPhone = document.getElementById('phone').value;
                const inputEmail = document.getElementById('email').value;
                const selectedService = document.getElementById('service').value;

                console.log('Terminanfrage empfangen:', {
                    name: inputName,
                    telefon: inputPhone,
                    email: inputEmail,
                    leistung: selectedService
                });

                // Zeige die grüne Bestätigungsbox an
                successAlert.classList.remove('hidden');

                // Leere alle Eingabefelder im Formular
                form.reset();

                // Blende die Bestätigung nach 6 Sekunden automatisch aus
                setTimeout(() => {
                    successAlert.classList.add('hidden');
                }, 6000);
            });
        });
    </script>
</body>
</html>`,
    },
    styles: {
      title: 'Globales Stylesheet (CSS)',
      filename: 'styles.css',
      description: 'Zusätzliche feine CSS-Klassen für weichen Verlauf, goldene Übergänge und Bild-Überblendung.',
      code: `/* Google Fonts im CSS-Dokument einbinden */
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600;700&display=swap');

/* Animations-Klassen für weichen Seiten-Übergang */
.page-section {
    transition: opacity 0.4s ease-in-out, transform 0.4s ease-in-out;
}

.opacity-0 {
    opacity: 0;
    transform: translateY(10px);
}

.opacity-100 {
    opacity: 1;
    transform: translateY(0);
}

/* Anpassung der Bild-Verhältnisse in der Gallerie */
.aspect-photo {
    aspect-ratio: 4 / 3;
}

/* Hübsche Umrandungs-Hintergründe für Premium Newsha-Produkte */
.premium-gradient {
    background: linear-gradient(135deg, rgba(235,221,189,0.15) 0%, rgba(251,249,244,0.6) 100%);
}

/* Touchtarget-Mindestgröße für iOS und Android */
@media (max-width: 640px) {
    input, select, button, a {
        min-height: 44px;
    }
}
`,
    },
    js: {
      title: 'JavaScript Logik (app.js)',
      filename: 'app.js',
      description: 'Der pure JavaScript Code, reichhaltig kommentiert zur Erklärung von DOM-Ereignissen, Event-Listenern und der Abfangtechnik für HTML-Formulare.',
      code: `/**
 * Haar Atelier Schrozberg - Interaktive Clientlogik
 * Erstellt für Deinen Einstieg in die Welt des JavaScripts!
 */

// 1. GLOBALE VARIABLEN
// Hier wird der aktuelle Zustand der App im Speicher gehalten (State-Management)
let activeTab = 'home';

// 2. SEITEN-SWITCHER FUNKTION (TABS SYSTEM)
// Diese Funktion wird aufgerufen, wenn jemand auf Links in der Navigation klickt
function switchPage(pageId, closeMobileMenu = false) {
    console.log("Wechsle zur Seite: " + pageId);

    // Schritt A: Finde alle Element-Sektionen mit der Klasse ".page-section"
    const allSections = document.querySelectorAll('.page-section');

    // Schritt B: Verberge jede einzelne Seite mit Tailwind-Klassen
    allSections.forEach(section => {
        section.classList.add('hidden');
        section.classList.add('opacity-0');
    });

    // Schritt C: Zeige die gewünschte Seite an und entferne das Verstecken ('hidden')
    const destinationPage = document.getElementById('page-' + pageId);
    if (destinationPage) {
        destinationPage.classList.remove('hidden');
        
        // Nutze ein kurzes Timeout für weichen Einblendeffekt (Fade-In)
        setTimeout(() => {
            destinationPage.classList.remove('opacity-0');
        }, 50);
    }

    // Schritt D: Aktualisiere das Desktop-Navigationsmenü (Aktive Markierung)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        // liest das benutzerdefinierte Attribut 'data-tab' aus
        const targetTab = link.getAttribute('data-tab');
        
        if (targetTab === pageId) {
            // Aktiver Link: bekommt goldene Farbe und Unterstreichung
            link.classList.add('text-gold-600', 'border-b-2', 'border-gold-500');
            link.classList.remove('text-zinc-600');
        } else {
            // Inaktiver Link: Standardfarbe restaurieren
            link.classList.remove('text-gold-600', 'border-b-2', 'border-gold-500');
            link.classList.add('text-zinc-600');
        }
    });

    // Schritt E: Schließe das Mobil-Handymenü, falls nötig (z.B. auf dem Smartphone)
    if (closeMobileMenu) {
        const mobileDrawer = document.getElementById('mobile-menu');
        if (mobileDrawer) {
            mobileDrawer.classList.add('hidden');
        }
    }

    // Schritt F: Scrolle sanft nach oben
    window.scrollTo({ top: 0, behavior: 'smooth' });
    activeTab = pageId;
}

// 3. WARTEN BIS DAS HTML VOLLSTÄNDIG GELADEN IST (DOMContentLoaded Event)
// Das verhindert Fehler, bei denen das Skript nach HTML-Elementen sucht, die noch gar nicht existieren!
document.addEventListener('DOMContentLoaded', function() {
    console.log("HTML erfolgreich analysiert. Starte interaktives JS!");

    // ==========================================
    // INTERAKTIVES HANDY-MENÜ (BURGER BUTTON)
    // ==========================================
    const burgerButton = document.getElementById('mobile-menu-btn');
    const mobileMenuArea = document.getElementById('mobile-menu');

    if (burgerButton && mobileMenuArea) {
        burgerButton.addEventListener('click', function() {
            // Toggle-Technik: Wenn 'hidden' da ist, löschen. Wenn nicht, adden.
            const isCurrentlyHidden = mobileMenuArea.classList.contains('hidden');
            
            if (isCurrentlyHidden) {
                mobileMenuArea.classList.remove('hidden');
            } else {
                mobileMenuArea.classList.add('hidden');
            }
        });
    }

    // ==========================================
    // FORMULARABSENDUNG ABFANGEN (EVENT PREVENT)
    // ==========================================
    const appointmentForm = document.getElementById('appointment-form');
    const alertBox = document.getElementById('form-success-alert');

    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(event) {
            // Wichtigster JS-Befehl bei Formularen: preventDefault()
            // Verhindert, dass der Browser die Seite neu lädt oder eine neue URL ansteuert!
            event.preventDefault();

            // Hole die Werte vom Benutzer aus den Input-Feldern
            const userName = document.getElementById('name').value;
            const userPhone = document.getElementById('phone').value;
            const userEmail = document.getElementById('email').value;
            const userSelection = document.getElementById('service').value;
            const userMsg = document.getElementById('message').value;

            // Hier kannst du später deine Fetch-API einbauen, um z.B. eine E-Mail zu senden:
            /*
            fetch('/api/send-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: userName, phone: userPhone })
            }).then(res => res.json())
            */

            console.log("Erfolgreich abgefangen! Daten für deine Integration:", {
                kunde: userName,
                telefon: userPhone,
                email: userEmail,
                leistung: userSelection,
                nachricht: userMsg
            });

            // Zeige die wunderschöne Erfolgsmeldung
            if (alertBox) {
                alertBox.classList.remove('hidden');

                // Leere alle Formularfelder, damit der Kunde sieht, dass es geklappt hat
                appointmentForm.reset();

                // Blende die Meldung nach 7 Sekunden automatisch wieder aus
                setTimeout(function() {
                    alertBox.classList.add('hidden');
                }, 7000);
            }
        });
    }
});`,
    },
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadFile = (codeObj: ComponentCode) => {
    const blob = new Blob([codeObj.code], { type: 'text/html;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', codeObj.filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-zinc-900 text-zinc-100 rounded-2xl border border-zinc-800 overflow-hidden shadow-2xl" id="learning-exporter-hub">
      {/* Header Panel */}
      <div className="p-6 border-b border-zinc-800 bg-zinc-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-gold-400 font-serif text-sm uppercase tracking-widest">
            <Sparkles className="h-4 w-4" />
            <span>Kostenloses Lern-Atelier & Code-Export</span>
          </div>
          <h3 className="text-xl font-serif text-white font-semibold mt-1">Lerne JavaScript mit Deinem Webseit-Entwurf!</h3>
          <p className="text-xs text-zinc-400 mt-1 max-w-xl">
            Du möchtest JavaScript lernen? Wir haben für dich den gesamten Entwurf als sauberes, pures HTML, CSS und JavaScript aufbereitet, damit du es herunterladen und studieren kannst.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex bg-zinc-900 border border-zinc-800 p-1 rounded-lg self-end sm:self-center">
          <button
            onClick={() => setActiveTab('learn')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-xs font-semibold tracking-wide transition-all ${
              activeTab === 'learn'
                ? 'bg-gold-500 text-white shadow-sm'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Erklärung (Deutsch)</span>
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-xs font-semibold tracking-wide transition-all ${
              activeTab === 'code'
                ? 'bg-gold-500 text-white shadow-sm'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Code className="h-3.5 w-3.5" />
            <span>Code ansehen & laden</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-6">
        {activeTab === 'learn' ? (
          <div className="space-y-6" id="tutorial-text-content">
            <div className="grid md:grid-cols-3 gap-6">
              {/* Lektion 1 */}
              <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-850">
                <div className="w-8 h-8 rounded-full bg-gold-500/10 text-gold-400 flex items-center justify-center font-bold text-sm mb-3">
                  1
                </div>
                <h4 className="font-serif text-white text-base font-semibold mb-2">Wie funktionieren die Tabs?</h4>
                <p className="text-zinc-400 text-xs leading-relaxed">
                  Damit der Kunde nicht für jede Seite das ganze Dokument neu laden muss, nutzen wir ein <strong>Tabs-System</strong>. Wir vergeben IDs für die Abschnitte (z.B. <code className="bg-zinc-900 px-1 py-0.5 rounded text-gold-300">page-home</code>) und nutzen <code className="bg-zinc-900 px-1 py-0.5 rounded text-gold-300">classList.add('hidden')</code>, um sie per Klick ein- oder auszublenden.
                </p>
                <div className="mt-4 flex items-center text-xs font-semibold text-gold-400">
                  <span>Siehe app.js Zeile 10</span>
                  <ArrowRight className="h-3 w-3 ml-1" />
                </div>
              </div>

              {/* Lektion 2 */}
              <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-850">
                <div className="w-8 h-8 rounded-full bg-gold-500/10 text-gold-400 flex items-center justify-center font-bold text-sm mb-3">
                  2
                </div>
                <h4 className="font-serif text-white text-base font-semibold mb-2">Formulare abfangen</h4>
                <p className="text-zinc-400 text-xs leading-relaxed">
                  Standardmäßig lädt ein Formular bei Klick auf "Absenden" die Seite neu. Mit dem Befehl <code className="bg-zinc-900 px-1 py-0.5 rounded text-gold-300">event.preventDefault()</code> halten wir diesen Ablauf an! Dann lesen wir die Felder mit <code className="bg-zinc-900 px-1 py-0.5 rounded text-gold-300">.value</code> ein und zeigen eine Erfolgsmeldung an.
                </p>
                <div className="mt-4 flex items-center text-xs font-semibold text-gold-400">
                  <span>Siehe app.js Zeile 85</span>
                  <ArrowRight className="h-3 w-3 ml-1" />
                </div>
              </div>

              {/* Lektion 3 */}
              <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-850">
                <div className="w-8 h-8 rounded-full bg-gold-500/10 text-gold-400 flex items-center justify-center font-bold text-sm mb-3">
                  3
                </div>
                <h4 className="font-serif text-white text-base font-semibold mb-2">Das DOM & Handymenü</h4>
                <p className="text-zinc-400 text-xs leading-relaxed">
                  Das "DOM" ist der Baum Deines HTMLs in JavaScript. Wir hängen uns an den Burger-Button via <code className="bg-zinc-900 px-1 py-0.5 rounded text-gold-300">addEventListener('click')</code>. Sobald geklickt wird, "toggelt" das Skript die Sichtbarkeit des mobilen Menüs an Deinem Smartphone.
                </p>
                <div className="mt-4 flex items-center text-xs font-semibold text-gold-400">
                  <span>Siehe app.js Zeile 68</span>
                  <ArrowRight className="h-3 w-3 ml-1" />
                </div>
              </div>
            </div>

            <div className="p-4 bg-gold-950/20 rounded-xl border border-gold-900/40 flex items-start space-x-3">
              <Info className="h-5 w-5 text-gold-400 mt-0.5 flex-shrink-0" />
              <div className="text-xs text-gold-200 leading-relaxed">
                <strong>Dein nächster Lernschritt:</strong> Wenn du JavaScript tiefer lernen willst, kannst du den Programmcode herunterladen, ihn in VS Code öffnen und beginnen, eigene kleine Funktionen (wie z.B. einen Farbschemata-Umschalter oder eine Feiertags-Prüfung) hinzuzufügen. Der gesamte Entwurf steht dir auf der rechten Seite zum Download bereits!
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4" id="code-viewer-panel">
            {/* Quick selector bar */}
            <div className="flex flex-wrap gap-2 pb-2">
              {Object.entries(pagesCode).map(([key, page]) => (
                <button
                  key={key}
                  onClick={() => setSelectedPage(key)}
                  className={`px-3 py-1.5 rounded text-xs font-semibold tracking-wide transition-all flex items-center space-x-1.5 border ${
                    selectedPage === key
                      ? 'bg-zinc-100 text-zinc-900 border-white font-bold shadow-md'
                      : 'bg-zinc-950 text-zinc-400 border-zinc-850 hover:text-white'
                  }`}
                >
                  <FileCode className="h-3.5 w-3.5" />
                  <span>{page.title}</span>
                </button>
              ))}
            </div>

            {/* Description & actions */}
            <div className="p-4 bg-zinc-950 rounded-lg border border-zinc-850 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="max-w-xl">
                <span className="text-zinc-500 text-[10px] font-mono tracking-widest block uppercase">Datei: {pagesCode[selectedPage].filename}</span>
                <p className="text-xs text-zinc-300 leading-relaxed mt-1">
                  {pagesCode[selectedPage].description}
                </p>
              </div>

              {/* Buttons */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => copyToClipboard(pagesCode[selectedPage].code)}
                  className="bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2 rounded text-xs font-semibold tracking-wide transition-all flex items-center space-x-1.5"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Kopiert!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Code kopieren</span>
                    </>
                  )}
                </button>
                <button
                  onClick={() => downloadFile(pagesCode[selectedPage])}
                  className="bg-gold-500 hover:bg-gold-600 text-white px-4 py-2 rounded text-xs font-semibold tracking-wide transition-all flex items-center space-x-1.5 font-bold"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Herunterladen</span>
                </button>
              </div>
            </div>

            {/* Code Highlight box */}
            <div className="relative bg-zinc-950 rounded-xl border border-zinc-850 overflow-hidden max-h-[420px] overflow-y-auto">
              <pre className="p-5 font-mono text-[11px] text-zinc-300 leading-relaxed whitespace-pre Scrollbar-thin">
                {pagesCode[selectedPage].code}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
