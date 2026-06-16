import React, { useState } from 'react';
import { 
  Scissors, 
  MapPin, 
  Phone, 
  Clock, 
  Sparkles, 
  Check, 
  Menu, 
  X, 
  Info, 
  Instagram, 
  Facebook, 
  Heart, 
  Award,
  ChevronRight,
  BookOpen,
  ArrowRight,
  MessageSquare
} from 'lucide-react';

import HaarAtelierLogo from './components/HaarAtelierLogo';

// Image assets generated via standard tools
const IMAGE_INTERNAL = '/src/assets/images/salon_interior_1781636919471.jpg';
const IMAGE_PRODUCTS = '/src/assets/images/haircare_products_1781636934513.jpg';
const IMAGE_MODEL = '/src/assets/images/model_haircare_1781636948215.jpg';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'leistungen' | 'produkte' | 'ueber-uns' | 'kontakt'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Contact Form States
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'waschen-schnitt',
    time: 'vormittags',
    message: ''
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Terminanfrage übergeben:', formData);
    setFormSubmitted(true);
    // Reset Form
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: 'waschen-schnitt',
      time: 'vormittags',
      message: ''
    });
    setTimeout(() => {
      setFormSubmitted(false);
    }, 6000);
  };

  const navItems = [
    { id: 'home', label: 'Startseite' },
    { id: 'leistungen', label: 'Leistungen & Preise' },
    { id: 'produkte', label: 'Newsha Produkte' },
    { id: 'ueber-uns', label: 'Über Uns' },
    { id: 'kontakt', label: 'Kontakt & Termine' }
  ] as const;  return (
    <div className="min-h-screen flex flex-col bg-gold-50/30 selection:bg-gold-200 selection:text-gold-900" id="app-root">

      {/* 2. BEAUTIFUL SALON HEADER */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-gold-100/50 shadow-sm transition-all" id="main-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          
          {/* Custom vector reconstructed logo area */}
          <button 
            onClick={() => setActiveTab('home')} 
            className="flex items-center group focus:outline-none text-left"
            id="logo-button"
          >
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-serif tracking-widest font-semibold text-zinc-900 group-hover:text-gold-600 transition-colors">
                HAAR ATELIER
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-gold-600 -mt-1 font-medium">
                Tatjana Zlojutro • Schrozberg
              </span>
            </div>
          </button>

          {/* Desktop Navigation Link-Bar */}
          <nav className="hidden md:flex items-center space-x-8 text-xs sm:text-sm font-medium" id="desktop-nav">
            <ul className="flex items-center space-x-8">
              {navItems.map((item) => (
                <li key={item.id} id={`nav-item-${item.id}`}>
                  <button
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`nav-link pb-1 transition-all relative ${
                      activeTab === item.id
                        ? 'text-gold-600 border-b-2 border-gold-500 font-semibold'
                        : 'text-zinc-650 hover:text-gold-500'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <button
              onClick={() => setActiveTab('kontakt')}
              className="ml-4 bg-zinc-900 hover:bg-gold-500 text-white px-5 py-2.5 rounded text-xs font-semibold tracking-wide uppercase transition-all shadow-sm"
              id="cta-nav-button"
            >
              Termin Buchen
            </button>
          </nav>

          {/* Mobile Menu Toggle button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-zinc-600 hover:text-zinc-950 focus:outline-none"
            id="burger-toggle"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Header Drawer */}
        {mobileMenuOpen && (
          <nav className="md:hidden bg-white border-b border-gold-100 py-4 px-4 transition-all" id="mobile-menu-drawer">
            <ul className="space-y-2 flex flex-col text-center">
              {navItems.map((item) => (
                <li key={item.id} id={`mobile-nav-item-${item.id}`}>
                  <button
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`block w-full py-3 px-4 rounded text-sm font-medium ${
                      activeTab === item.id
                        ? 'bg-gold-50 text-gold-600 font-semibold border-l-4 border-gold-500'
                        : 'text-zinc-650 hover:bg-zinc-55'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li id="mobile-nav-item-cta">
                <button
                  onClick={() => {
                    setActiveTab('kontakt');
                    setMobileMenuOpen(false);
                  }}
                  className="bg-gold-600 text-white block w-full py-3.5 px-4 rounded text-sm font-bold tracking-wide uppercase hover:bg-zinc-900 transition-all mt-4"
                >
                  Termin vereinbaren
                </button>
              </li>
            </ul>
          </nav>
        )}
      </header>

      {/* 3. DYNAMIC CONTENT SECTION (PAGES) */}
      <main className="flex-grow">
        
        {/* ======================= STARTSEITE (HOME) ======================= */}
        {activeTab === 'home' && (
          <section className="fade-in animate-slide-up" id="home-view">
            {/* Elegant Hero Slider Banner */}
            <section className="relative bg-zinc-950 text-white py-24 sm:py-36 overflow-hidden" id="hero-section">
              {/* Dark Ambient Photo Mask overlay */}
              <div className="absolute inset-0 opacity-45 mix-blend-multiply transition-opacity duration-700">
                <img 
                  src={IMAGE_INTERNAL} 
                  alt="Elegantes Interieur des Haar Atelier Schrozberg" 
                  className="w-full h-full object-cover transform scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Gold gradient fog effect on background */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>

              <div className="relative max-w-4xl mx-auto px-4 text-center sm:px-6">
                <div className="flex justify-center mb-6">
                  <span className="rounded-full bg-gold-400/10 border border-gold-300/30 px-4 py-1 flex items-center gap-1.5 backdrop-blur-sm">
                    <Sparkles className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
                    <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-gold-200 font-semibold">Exklusiver Meisterbetrieb</span>
                  </span>
                </div>
                
                <h1 className="text-5xl sm:text-7xl font-serif font-light tracking-wide text-white leading-tight mb-6">
                  Dein Haar in besten Händen
                </h1>
                
                <p className="text-base sm:text-xl font-light text-zinc-200 max-w-xl sm:max-w-2xl mx-auto leading-relaxed mb-10">
                  Willkommen im <strong>Haar Atelier</strong> in Schrozberg. Als Meisterbetrieb von Tatjana Zlojutro verbinden wir präzise Friseurkunst mit verwöhnenden Wellness-Ritualen und hochwertigen Newsha Premiumprodukten.
                </p>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                  <button 
                    onClick={() => setActiveTab('leistungen')}
                    className="w-full sm:w-auto bg-gold-500 hover:bg-gold-600 text-white px-8 py-3.5 rounded text-sm font-semibold uppercase tracking-wider transition-all shadow-md active:scale-95"
                  >
                    Services entdecken
                  </button>
                  <button 
                    onClick={() => setActiveTab('kontakt')}
                    className="w-full sm:w-auto border border-white/40 hover:border-white hover:bg-white/10 text-white px-8 py-3.5 rounded text-sm font-semibold uppercase tracking-wider transition-all active:scale-95"
                  >
                    Wunschtermin anfragen
                  </button>
                </div>
              </div>
            </section>

            {/* Reconstructed exact "Liebe Kunden" flyer block from the uploaded image */}
            <section className="max-w-4xl mx-auto px-4 py-16" id="announcement-section">
              <article className="bg-white border border-gold-150 rounded-2xl p-8 sm:p-12 shadow-md relative overflow-hidden" id="customer-flyer-article">
                {/* Visual Decorative lines */}
                <span className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-gold-100 via-gold-400 to-gold-100" aria-hidden="true"></span>
                
                {/* SVG Logo Integration (matches the layout exactly) */}
                <div className="flex flex-col items-center justify-center text-center pb-8 border-b border-gold-100/50">
                  <HaarAtelierLogo size="lg" className="text-zinc-900" />
                  <span className="text-[11px] uppercase tracking-[0.3em] text-gold-600 font-semibold mt-2">
                    Premium-Haarschnitt & Salon-Pflege
                  </span>
                </div>

                {/* Exact Text from Logo Image, styled to be highly readable & gorgeous */}
                <div className="mt-8 text-center max-w-2xl mx-auto space-y-6">
                  <h2 className="text-2xl font-serif text-zinc-900 font-normal">Liebe Kundinnen und Kunden,</h2>
                  
                  <blockquote className="text-lg text-zinc-700 font-serif italic py-2 leading-relaxed border-l-2 border-gold-200 pl-4 md:pl-0 md:border-l-0">
                    "Die Ansätze werden sichtbarer, der Schnitt passt bald nicht mehr."
                  </blockquote>

                  <p className="text-zinc-650 text-sm leading-relaxed">
                    Trotz schwieriger Zeiten sind wir leidenschaftlich für Dich da und können uns gegenseitig unterstützen, indem wir die professionellen Pflege- und Stylingprodukte für Dich zur Abholung bereitstellen.
                  </p>

                  <p className="text-zinc-700 text-sm font-medium">
                    Du kannst uns jederzeit eine Nachricht per <strong>Instagram</strong>, <strong>Facebook</strong> oder direkt hier auf der Homepage hinterlassen. Wir freuen uns über Deinen Kontakt!
                  </p>

                  <div className="pt-6 border-t border-gold-50 max-w-xs mx-auto flex flex-col items-center">
                    <span className="text-xs text-zinc-400 uppercase tracking-widest block mb-2">Unsere Empfehlung</span>
                    <strong className="text-lg font-serif tracking-widest text-zinc-800 font-semibold block">the new Newsha</strong>
                  </div>
                </div>
              </article>
            </section>

            {/* Beautiful Bento Grid Promo section holding generated images */}
            <section className="bg-gold-50/50 py-16 border-t border-b border-gold-100" id="salon-features-section">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                  <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold">Inspiration & Handwerk</span>
                  <h2 className="text-3xl font-serif font-light text-zinc-900 mt-2">Willkommen im Wohlfühl-Atelier</h2>
                </div>

                <div className="grid md:grid-cols-12 gap-8 items-center">
                  <ul className="md:col-span-6 space-y-6" id="features-highlights-list">
                    <li>
                      <article className="flex gap-4">
                        <div className="bg-white p-3 rounded-xl shadow-sm border border-gold-100/40 text-gold-600 flex-shrink-0 self-start">
                          <Scissors className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="text-lg font-serif text-zinc-950 font-semibold">Präzisionshaarschnitte</h3>
                          <p className="text-zinc-500 text-xs mt-1 leading-relaxed">Perfekt auf Deine Haarstruktur und Deine Gesichtsform abgestimmte Haarschnitte. Stilvoll, alltagstauglich und langanhaltend in Perfektion.</p>
                        </div>
                      </article>
                    </li>

                    <li>
                      <article className="flex gap-4">
                        <div className="bg-white p-3 rounded-xl shadow-sm border border-gold-100/40 text-gold-600 flex-shrink-0 self-start">
                          <Award className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="text-lg font-serif text-zinc-950 font-semibold">Farb- und Strähnentechniken</h3>
                          <p className="text-zinc-500 text-xs mt-1 leading-relaxed">Balayage, strahlende Highlights oder komplette Farbveränderung. Wir färben haarschonend mit brillanten Farbmolekülen.</p>
                        </div>
                      </article>
                    </li>

                    <li>
                      <article className="flex gap-4">
                        <div className="bg-white p-3 rounded-xl shadow-sm border border-gold-100/40 text-gold-600 flex-shrink-0 self-start">
                          <Heart className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="text-lg font-serif text-zinc-950 font-semibold">Verwöhnpflege</h3>
                          <p className="text-zinc-500 text-xs mt-1 leading-relaxed">Individuelle Kopfhaut- und Haarkuren. Genieße eine beruhigende Reinigung und spüre die reichhaltige Pflege unserer Newsha Luxusserie.</p>
                        </div>
                      </article>
                    </li>
                  </ul>

                  {/* Generated asset showing model wave hair styling using semantic figure & figcaption */}
                  <figure className="md:col-span-6 relative" id="model-hair-showcase">
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border-4 border-white bg-zinc-100">
                      <img 
                        src={IMAGE_MODEL} 
                        alt="Elegante Damenfrisur gestylt im Haar Atelier" 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {/* Tiny info card overlay styled as figcaption */}
                    <figcaption className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl border border-gold-150 shadow-md">
                      <span className="flex items-center space-x-2 text-xs font-semibold text-zinc-800">
                        <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                        <span>Meister-Styling Tatjana Zlojutro</span>
                      </span>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </section>
          </section>
        )}

        {/* ======================= LEISTUNGEN & PREISE ======================= */}
        {activeTab === 'leistungen' && (
          <section className="max-w-5xl mx-auto px-4 py-16 fade-in animate-slide-up" id="leistungen-view">
            <header className="text-center mb-16">
              <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold">Unser Menü</span>
              <h2 className="text-4xl font-serif font-light text-zinc-900 mt-1 mb-4">Leistungen & Preise</h2>
              <div className="w-16 h-0.5 bg-gold-400 mx-auto"></div>
              <p className="text-zinc-500 text-sm mt-4 max-w-lg mx-auto leading-relaxed">
                Als Meisterbetrieb legen wir besonderen Wert auf Qualität. Alle Preise verstehen sich als Orientierungswerte und richten sich nach Haarlänge, gewünschtem Aufwand und Produktverbrauch.
              </p>
            </header>

            <div className="grid md:grid-cols-2 gap-10">
              {/* DAMENSEKTION */}
              <article className="bg-white rounded-2xl border border-gold-100 p-8 shadow-sm" id="damen-service-card">
                <div className="flex items-center justify-between border-b border-gold-100 pb-4 mb-6">
                  <h3 className="text-2xl font-serif text-zinc-900 font-semibold">Damen-Service</h3>
                  <span className="text-xs text-gold-600 bg-gold-50 px-2.5 py-1 rounded-full font-semibold">Inkl. Wellnesswäsche & Kopfmassage</span>
                </div>

                <dl className="space-y-6">
                  <div className="flex justify-between items-end border-b border-dotted border-zinc-200 pb-3">
                    <dt className="pr-4">
                      <span className="font-medium text-zinc-900 block">Waschen, Schneiden, Föhnen</span>
                      <span className="text-xs text-zinc-400 mt-0.5 block">Komplettes Verwöhnprogramm für Deinen Schnitt.</span>
                    </dt>
                    <dd className="font-serif text-zinc-900 font-medium whitespace-nowrap">ab 49,00 €</dd>
                  </div>

                  <div className="flex justify-between items-end border-b border-dotted border-zinc-200 pb-3">
                    <dt className="pr-4">
                      <span className="font-medium text-zinc-900 block">Waschen & Föhnen / Styling</span>
                      <span className="text-xs text-zinc-400 mt-0.5 block">Glätten, Locken oder klassische Föhnfrisur.</span>
                    </dt>
                    <dd className="font-serif text-zinc-900 font-medium whitespace-nowrap">ab 29,00 €</dd>
                  </div>

                  <div className="flex justify-between items-end border-b border-dotted border-zinc-200 pb-3">
                    <dt className="pr-4">
                      <span className="font-medium text-zinc-900 block">Ansatzcoloration</span>
                      <span className="text-xs text-zinc-400 mt-0.5 block">Professionelle Abdeckung und brillanter Glanz.</span>
                    </dt>
                    <dd className="font-serif text-zinc-900 font-medium whitespace-nowrap">ab 42,00 €</dd>
                  </div>

                  <div className="flex justify-between items-end border-b border-dotted border-zinc-200 pb-3">
                    <dt className="pr-4">
                      <span className="font-medium text-zinc-900 block">Strähnen-Techniken & Highlights</span>
                      <span className="text-xs text-zinc-400 mt-0.5 block">Feine, natürliche Übergänge (Folien- oder Freihandtechnik).</span>
                    </dt>
                    <dd className="font-serif text-zinc-900 font-medium whitespace-nowrap">ab 68,00 €</dd>
                  </div>

                  <div className="flex justify-between items-end border-b border-dotted border-zinc-200 pb-3">
                    <dt className="pr-4">
                      <span className="font-medium text-zinc-900 block">Balayage Premium Farbgestaltung</span>
                      <span className="text-xs text-zinc-400 mt-0.5 block">Individueller Farbspiel-Verlauf für Deinen Naturlook.</span>
                    </dt>
                    <dd className="font-serif text-zinc-900 font-medium whitespace-nowrap">ab 95,00 €</dd>
                  </div>
                </dl>
              </article>

              {/* HERREN UND KINDER SEKTION */}
              <div className="space-y-10">
                <article className="bg-white rounded-2xl border border-gold-100 p-8 shadow-sm" id="herren-service-card">
                  <div className="flex items-center justify-between border-b border-gold-100 pb-4 mb-6">
                    <h3 className="text-2xl font-serif text-zinc-900 font-semibold">Herren-Service</h3>
                    <span className="text-xs text-zinc-450">Waschen, Föhnen & Styling</span>
                  </div>

                  <dl className="space-y-6">
                    <div className="flex justify-between items-end border-b border-dotted border-zinc-200 pb-3">
                      <dt>
                        <span className="font-medium text-zinc-900 block">Trockenhaarschnitt</span>
                        <span className="text-xs text-zinc-400 mt-0.5 block">Maschinen- oder Schereschnitt trocken.</span>
                      </dt>
                      <dd className="font-serif text-zinc-900 font-medium whitespace-nowrap">22,00 €</dd>
                    </div>

                    <div className="flex justify-between items-end border-b border-dotted border-zinc-200 pb-3">
                      <dt>
                        <span className="font-medium text-zinc-900 block">Waschen, Schneiden, Föhnen & Gel</span>
                        <span className="text-xs text-zinc-400 mt-0.5 block">Inklusive erfrischender Haarwäsche und Maske.</span>
                      </dt>
                      <dd className="font-serif text-zinc-900 font-medium whitespace-nowrap">29,00 €</dd>
                    </div>

                    <div className="flex justify-between items-end border-b border-dotted border-zinc-200 pb-3">
                      <dt>
                        <span className="font-medium text-zinc-900 block">Bart-Korrektur</span>
                        <span className="text-xs text-zinc-400 mt-0.5 block">Bartkonturen trimmen und reichhaltige Pflege.</span>
                      </dt>
                      <dd className="font-serif text-zinc-900 font-medium whitespace-nowrap">14,00 €</dd>
                    </div>
                  </dl>
                </article>

                <article className="bg-white rounded-2xl border border-gold-100 p-8 shadow-sm" id="kinder-service-card">
                  <h3 className="text-xl font-serif text-zinc-900 font-semibold border-b border-gold-100 pb-4 mb-4">Kinder & Teens</h3>
                  <dl className="space-y-4">
                    <div className="flex justify-between items-end">
                      <dt>
                        <span className="font-medium text-neutral-800 text-sm block">Maschinenschnitt (bis 12 Jahre)</span>
                      </dt>
                      <dd className="font-serif text-zinc-900 text-sm whitespace-nowrap">16,00 €</dd>
                    </div>
                    <div className="flex justify-between items-end">
                      <dt>
                        <span className="font-medium text-neutral-800 text-sm block">Spitzen schneiden / Teens-Schnitt</span>
                      </dt>
                      <dd className="font-serif text-zinc-900 text-sm whitespace-nowrap">ab 22,00 €</dd>
                    </div>
                  </dl>
                </article>
              </div>
            </div>

            {/* Quality Hint as aside */}
            <aside className="mt-12 p-6 bg-gold-50 border border-gold-100 rounded-xl flex items-start gap-4" id="hairworks-aside">
              <Info className="h-5 w-5 text-gold-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h4 className="text-zinc-900 font-medium text-sm">Haar-Integrität & Pflegegarantie:</h4>
                <p className="text-zinc-500 text-xs mt-1 leading-relaxed">
                  Bei all unseren Farbdienstleistungen und Wellen verwenden wir schützende Haarstrukturpflegen. So bleibt Dein Haar reißfest, behält maximale Elastizität und glänzt atemberaubend im Licht des Alltags.
                </p>
              </div>
            </aside>
          </section>
        )}

        {/* ======================= EXKLUSIVER PARTNER NEWSHA ======================= */}
        {activeTab === 'produkte' && (
          <section className="fade-in animate-slide-up" id="produkte-view">
            {/* Split Screen Showcase */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold block mb-2">Pflege aus Leidenschaft</span>
                <h2 className="text-4xl font-serif font-light text-zinc-900 leading-tight mb-6">
                  the new Newsha – Private Haircare
                </h2>
                <div className="w-16 h-0.5 bg-gold-400 mb-6" aria-hidden="true"></div>
                
                <p className="text-zinc-650 text-sm leading-relaxed mb-4">
                  Haarpflege ist für uns keine Routine, sondern ein Ritual. Aus diesem Grund kooperieren im Haar Atelier exklusiv mit der Premiummarke <strong>Newsha - Private Haircare</strong>.
                </p>
                <p className="text-zinc-600 text-sm leading-relaxed mb-6">
                  Newsha verbindet hochwirksame, natürliche Inhaltsstoffe mit veganen Rezepturen in luxuriöser Aufmachung. Von nährenden Ölen bis hin zu reichhaltigen Systemshampoos – erleben Sie spürbar gesundes Haar direkt ab der ersten Wäsche.
                </p>

                <ul className="space-y-3" id="brand-proof-list">
                  <li className="flex items-center gap-3 text-sm text-zinc-750">
                    <span className="rounded-full bg-emerald-50 text-emerald-600 p-1 flex-shrink-0" aria-hidden="true"><Check className="h-4 w-4" /></span>
                    <span>100% Tierversuchsfreie Luxusformulierungen</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm text-zinc-750">
                    <span className="rounded-full bg-emerald-50 text-emerald-600 p-1 flex-shrink-0" aria-hidden="true"><Check className="h-4 w-4" /></span>
                    <span>Kostbare, natürliche Essenzen und Öle</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm text-zinc-750">
                    <span className="rounded-full bg-emerald-50 text-emerald-600 p-1 flex-shrink-0" aria-hidden="true"><Check className="h-4 w-4" /></span>
                    <span>Im Salon für Dich zur Abholung bereitgestellt</span>
                  </li>
                </ul>
              </div>

              {/* Generated image showing high-end haircare products on display */}
              <figure className="relative" id="product-showcase-figure">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-gold-150">
                  <img 
                    src={IMAGE_PRODUCTS} 
                    alt="Exklusive Newsha Private Haircare Flaschen im Friseur-Salon" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <figcaption className="absolute top-4 right-4 bg-zinc-950/80 backdrop-blur-sm text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded">
                  Salon-Verkaufspakete
                </figcaption>
              </figure>
            </div>

            {/* Products Grid */}
            <div className="bg-gold-50/50 border-t border-b border-gold-100 py-16">
              <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <header className="text-center mb-12">
                  <h3 className="text-2xl font-serif text-zinc-900 font-semibold">Unsere exklusiven Produkttipps</h3>
                  <p className="text-zinc-550 text-xs mt-1">Hol dir das Salon-Lounge-Gefühl auch zu dir nach Hause</p>
                </header>

                <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8" id="product-recommendations-list">
                  <li>
                    <article className="bg-white rounded-xl border border-gold-100/50 p-6 flex flex-col items-center text-center shadow-sm h-full">
                      <div className="h-40 flex items-center justify-center mb-6" aria-hidden="true">
                        <span className="text-5xl">🧴</span>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500 bg-rose-50 px-2 py-1 rounded">Feuchtigkeit</span>
                      <h4 className="text-lg font-serif font-semibold text-zinc-900 mt-3">Daily Ritual Shampoo</h4>
                      <p className="text-zinc-500 text-xs mt-2 leading-relaxed">Perfekt für die tägliche, milde Reinigung Deiner Kopfhaut. Schenkt dem Haar Feuchtigkeit und beruhigt nachhaltig mit Rosmarin-Extrakten.</p>
                    </article>
                  </li>

                  <li>
                    <article className="bg-white rounded-xl border border-gold-100/50 p-6 flex flex-col items-center text-center shadow-sm h-full">
                      <div className="h-40 flex items-center justify-center mb-6" aria-hidden="true">
                        <span className="text-5xl">✨</span>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500 bg-amber-50 px-2 py-1 rounded">Struktur-Reparatur</span>
                      <h4 className="text-lg font-serif font-semibold text-zinc-900 mt-3">Deep Treatment Masque</h4>
                      <p className="text-zinc-500 text-xs mt-2 leading-relaxed">Intensivpflege für chemisch behandeltes oder trockenes Haar. Reichhaltige Sheabutter baut trockenes Haar langanhaltend wieder auf.</p>
                    </article>
                  </li>

                  <li>
                    <article className="bg-white rounded-xl border border-gold-100/50 p-6 flex flex-col items-center text-center shadow-sm h-full">
                      <div className="h-40 flex items-center justify-center mb-6" aria-hidden="true">
                        <span className="text-5xl">💧</span>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-teal-500 bg-teal-50 px-2 py-1 rounded">High Gloss Glow</span>
                      <h4 className="text-lg font-serif font-semibold text-zinc-900 mt-3">Luxe Treatment Oil</h4>
                      <p className="text-zinc-500 text-xs mt-2 leading-relaxed">Federleichtes, weich pflegendes Haaröl mit Argan-Extrakt. Ideal als Hitzeschutz vor dem Föhnen oder glänzendes Spitzen-Finish.</p>
                    </article>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* ======================= ÜBER UNS ======================= */}
        {activeTab === 'ueber-uns' && (
          <section className="max-w-5xl mx-auto px-4 py-16 fade-in animate-slide-up" id="ueberuns-view">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <article>
                <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold block mb-1">Deine Friseurmeisterin</span>
                <h2 className="text-4xl font-serif font-light text-zinc-900 mb-6">Tatjana Zlojutro</h2>
                <div className="w-16 h-0.5 bg-gold-400 mb-6" aria-hidden="true"></div>
                
                <p className="text-zinc-650 text-sm leading-relaxed mb-4">
                  Haardesign bedeutet für mich mehr, als nur Spitzen zu kürzen. Es ist die Kunst, das äußere Erscheinungsbild mit der Persönlichkeit eines Menschen in Einklang zu bringen.
                </p>
                <p className="text-zinc-600 text-sm leading-relaxed mb-4">
                  Nach meiner Ausbildung und der erfolgreich bestandenen Friseurmeisterprüfung habe ich meinen Traum verwirklicht und das <strong>Haar Atelier</strong> in der Brunnenstraße in Schrozberg eröffnet. Ein moderner Rückzugsort, an dem Du den Trubel des Alltags für einen Moment vergessen kannst.
                </p>
                <p className="text-zinc-600 text-sm leading-relaxed mb-6">
                  Wir bilden uns kontinuierlich über neuste Schnittechniken und Colorations-Strömungen weiter, um Dir immer die feinste Beratung für Deinen Style zu garantieren.
                </p>

                <blockquote className="p-4 bg-white border border-gold-100 rounded-xl">
                  <p className="text-gold-700 italic font-serif text-lg text-center">
                    "Perfektion entsteht, wenn Präzision auf Leidenschaft und erstklassige Pflege trifft."
                  </p>
                </blockquote>
              </article>

              {/* Gallery Grid of Generated salon aspects */}
              <div className="space-y-6">
                <figure className="rounded-2xl overflow-hidden shadow-md border border-gold-150 h-72">
                  <img 
                    src={IMAGE_INTERNAL} 
                    alt="Stilvolles und gemütliches Interieur des Haar Atelier Salons in Schrozberg" 
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </figure>
                <div className="grid grid-cols-2 gap-6" role="group" aria-label="Salon Qualitätsmerkmale">
                  <article className="bg-zinc-800 text-white rounded-xl p-5 flex flex-col justify-between border border-zinc-700 h-36">
                    <span className="text-2xl text-gold-300" aria-hidden="true">✂</span>
                    <div>
                      <h3 className="text-white text-sm font-semibold">100% Fokus</h3>
                      <p className="text-zinc-400 text-2xs">Nur ein Gast zeitgleich in der Intensivbehandlung.</p>
                    </div>
                  </article>
                  <article className="bg-gold-500 text-white rounded-xl p-5 flex flex-col justify-between h-36 shadow-sm">
                    <span className="text-2xl text-white" aria-hidden="true">🏆</span>
                    <div>
                      <h3 className="text-white text-sm font-semibold">Meisterbetrieb</h3>
                      <p className="text-gold-100 text-2xs">Geprüfte, höchste Handwerkskompetenz.</p>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ======================= KONTAKT & TERMINMELDUNG ======================= */}
        {activeTab === 'kontakt' && (
          <section className="max-w-6xl mx-auto px-4 py-16 fade-in animate-slide-up" id="kontakt-view">
            <header className="text-center mb-16">
              <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold">Wir freuen uns auf Dich</span>
              <h2 className="text-4xl font-serif font-light text-zinc-900 mt-1 mb-4">Kontakt & Terminvereinbarung</h2>
              <div className="w-16 h-0.5 bg-gold-400 mx-auto" aria-hidden="true"></div>
            </header>

            <div className="grid lg:grid-cols-12 gap-10">
              {/* Sidebar: Details/Hours */}
              <div className="lg:col-span-5 space-y-8">
                {/* Öffnungszeiten */}
                <article className="bg-white p-8 rounded-2xl border border-gold-100 shadow-sm" id="opening-hours-card">
                  <div className="flex items-center space-x-3 mb-6 border-b border-gold-100 pb-3">
                    <Clock className="h-5 w-5 text-gold-500" aria-hidden="true" />
                    <h3 className="text-xl font-serif text-zinc-955 font-semibold">Öffnungszeiten</h3>
                  </div>
                  <dl className="space-y-3.5 text-sm text-zinc-650">
                    <div className="flex justify-between">
                      <dt className="font-semibold">Dienstag - Freitag</dt>
                      <dd>08:30 - 18:00 Uhr</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="font-semibold">Samstag</dt>
                      <dd>08:00 - 13:00 Uhr</dd>
                    </div>
                    <div className="flex justify-between text-zinc-400 pt-3 border-t border-zinc-100">
                      <dt>Montag & Sonntag</dt>
                      <dd><i className="not-italic font-medium text-xs bg-zinc-50 px-2 py-0.5 rounded">Zlojutro Ruhetag</i></dd>
                    </div>
                  </dl>
                </article>

                {/* Adresse & Telefon */}
                <article className="bg-white p-8 rounded-2xl border border-gold-100 shadow-sm space-y-6" id="address-contact-card">
                  <div className="flex items-center space-x-3 border-b border-gold-100 pb-3">
                    <MapPin className="h-5 w-5 text-gold-500" aria-hidden="true" />
                    <h3 className="text-xl font-serif text-zinc-950 font-semibold">Anschrift & Kontakt</h3>
                  </div>
                  
                  <div className="text-sm text-zinc-600 space-y-1">
                    <p className="font-bold text-zinc-900">Haar-Atelier</p>
                    <p>Inhaberin: Tatjana Zlojutro</p>
                    <p>Brunnenstraße 3</p>
                    <p>74575 Schrozberg</p>
                  </div>

                  <div className="pt-4 border-t border-zinc-100 flex items-center space-x-3 text-sm">
                    <div className="p-2.5 rounded-lg bg-gold-400/10 text-gold-600">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-zinc-400 text-xs uppercase font-medium tracking-wide">Rufen Sie uns direkt an</p>
                      <a href="tel:0793572233" className="font-semibold text-zinc-900 text-base hover:text-gold-600 transition-colors">
                        07935 72233
                      </a>
                    </div>
                  </div>
                </article>
              </div>

              {/* Formular-Eingabebereich */}
              <article className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-2xl border border-gold-100 shadow-sm relative" id="booking-request-card">
                <h3 className="text-2xl font-serif text-zinc-950 mb-2 font-semibold">Terminanfrage stellen</h3>
                <p className="text-zinc-550 text-xs mb-8">Trage einfach Deine Wünsche ein. Wir stimmen den Termin mit Dir telefonisch ab.</p>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-2xs font-semibold text-zinc-400 uppercase tracking-widest mb-1.5" htmlFor="form-name">Name *</label>
                      <input 
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 focus:bg-white transition-all"
                        type="text" 
                        id="form-name" 
                        required 
                        placeholder="Dein Vor- & Nachname"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-2xs font-semibold text-zinc-400 uppercase tracking-widest mb-1.5" htmlFor="form-phone">Telefonnummer für Rückruf *</label>
                      <input 
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 focus:bg-white transition-all"
                        type="tel" 
                        id="form-phone" 
                        required 
                        placeholder="z.B. 0172 / 1234567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-2xs font-semibold text-zinc-400 uppercase tracking-widest mb-1.5" htmlFor="form-email">E-Mail Adresse (Optional)</label>
                    <input 
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 focus:bg-white transition-all"
                      type="email" 
                      id="form-email" 
                      placeholder="Deine E-Mail Adresse"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-2xs font-semibold text-zinc-400 uppercase tracking-widest mb-1.5" htmlFor="form-service">Gewünschter Service</label>
                      <select 
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 focus:bg-white transition-all"
                        id="form-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      >
                        <option value="waschen-schnitt">Damen: Komplettstyling</option>
                        <option value="strähnen">Damen: Strähnen / Balayage</option>
                        <option value="herren">Herren: Waschen & Haarschnitt</option>
                        <option value="treatment">Exklusives Newsha Pflege-Ritual</option>
                        <option value="beratung">Individuelle Typ-Beratung</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-2xs font-semibold text-zinc-400 uppercase tracking-widest mb-1.5" htmlFor="form-time">Lieblings-Tageszeit</label>
                      <select 
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 focus:bg-white transition-all"
                        id="form-time"
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      >
                        <option value="vormittags">Vormittags (08:30 - 12:00 Uhr)</option>
                        <option value="nachmittags">Nachmittags (12:00 - 15:00 Uhr)</option>
                        <option value="spät">Spätnachmittags (15:00 - 18:00 Uhr)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-2xs font-semibold text-zinc-400 uppercase tracking-widest mb-1.5" htmlFor="form-message">Nachricht / Wunschdatum</label>
                    <textarea 
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-3 text-sm h-28 focus:outline-none focus:border-gold-500 focus:bg-white transition-all resize-none"
                      id="form-message" 
                      placeholder="Gibt es ein bestimmtes Datum oder besondere Hair-Wünsche?"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-zinc-900 hover:bg-gold-500 text-white font-bold py-3.5 rounded-lg text-xs uppercase tracking-widest transition-all shadow-md active:scale-95"
                  >
                    Anfrage kostenlos absenden
                  </button>
                </form>

                {/* Success alert with fade-in */}
                {formSubmitted && (
                  <div className="mt-4 p-4 bg-emerald-50 text-emerald-800 border-l-4 border-emerald-500 rounded text-sm text-center flex items-center justify-center gap-2 animate-bounce">
                    <span>✓</span>
                    <span><strong>Terminanfrage empfangen!</strong> Wir prüfen Deine Angaben und rufen Dich zeitnah zurück.</span>
                  </div>
                )}
              </article>
            </div>
          </section>
        )}

      </main>

      {/* 5. GORGEOUS FOOTER */}
      <footer className="bg-zinc-950 text-zinc-400 text-sm border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <div>
            <span className="text-white font-serif tracking-widest uppercase text-base block mb-4">Haar Atelier</span>
            <p className="text-zinc-550 text-xs leading-relaxed max-w-xs">
              Ein liebevoll geführter Meisterbetrieb von Tatjana Zlojutro in der Brunnenstraße in Schrozberg. Wir behandeln Dein Haar mit professionellen, veganen Pflegeprodukten der Qualitätsmarke Newsha.
            </p>
          </div>
          <div>
            <span className="text-white font-serif tracking-widest uppercase text-base block mb-4">Kontakt & Anfahrt</span>
            <address className="text-xs not-italic space-y-1">
              <p>Brunnenstraße 3</p>
              <p>74575 Schrozberg</p>
              <p>
                <a href="mailto:tatjana.zlojutro@haar-atelier-schrozberg.de" className="hover:text-white transition-colors">
                  tatjana.zlojutro@haar-atelier-schrozberg.de
                </a>
              </p>
              <p className="pt-3 text-gold-400 font-bold">
                Telefon: <a href="tel:0793572233" className="hover:text-white transition-colors">07935 72233</a>
              </p>
            </address>
          </div>
          <div>
            <span className="text-white font-serif tracking-widest uppercase text-base block mb-4">Medien & Kanäle</span>
            <p className="text-zinc-550 text-xs leading-relaxed mb-4">Hier findest du Vorher-Nachher Bilder, aktuelle News und Stylingtrends:</p>
            <div className="flex space-x-6">
              <a href="https://www.instagram.com/haar_atelier/" target="_blank" rel="noreferrer" className="hover:text-gold-400 transition-colors flex items-center gap-1.5 text-xs font-semibold">
                <Instagram className="h-4 w-4" /> <span>Instagram</span>
              </a>
              <a href="https://www.facebook.com/p/Haar-Atelier-Schrozberg-100063629167515/?locale=de_DE" target="_blank" rel="noreferrer" className="hover:text-gold-400 transition-colors flex items-center gap-1.5 text-xs font-semibold">
                <Facebook className="h-4 w-4" /> <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-t border-zinc-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-650">
          <p>&copy; 2026 Haar-Atelier Tatjana Zlojutro Schrozberg. Alle Rechte vorbehalten.</p>
          <div className="flex space-x-6">
            <span>Inh. Tatjana Zlojutro</span>
            <span>•</span>
            <span>Umsatzsteuer-ID vorhanden</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
