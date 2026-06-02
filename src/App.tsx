/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MapPin,
  Compass,
  Building,
  Menu,
  X,
  Sparkles,
  ArrowRight,
  Star,
  Clock,
  Globe,
  Camera,
  ChevronUp,
  ExternalLink,
  Map,
  Heart,
  BookOpen,
} from "lucide-react";

/* ════════════════════════════════════════════════════════════
   Types
   ════════════════════════════════════════════════════════════ */

interface LandmarkData {
  id: number;
  name: string;
  burmeseName: string;
  description: string;
  longDescription: string;
  yearBuilt: string;
  style: string;
  emoji: string;
  gradientFrom: string;
  gradientVia: string;
  gradientTo: string;
}

/* ════════════════════════════════════════════════════════════
   Landmark Data
   ════════════════════════════════════════════════════════════ */

const LANDMARKS: LandmarkData[] = [
  {
    id: 1,
    name: "Shwedagon Pagoda",
    burmeseName: "ရွှေတိဂုံဘုရား",
    description:
      "The crown jewel of Myanmar — a 99-metre gilded stupa encrusted with 4,531 diamonds and thousands of precious gems.",
    longDescription:
      "Rising 99 metres above the Singuttara Hill, the Shwedagon Pagoda is believed to be over 2,600 years old and enshrines relics of four Buddhas, including eight strands of Gautama Buddha's hair. The stupa is plated with genuine gold leaf and crowned with a 76-carat diamond-tipped hti (umbrella). Pilgrims and visitors circumambulate the marble-tiled platform at sunset, when the pagoda glows like a second sun against the Yangon skyline.",
    yearBuilt: "c. 600 BCE",
    style: "Mon–Burmese Stupa",
    emoji: "🏛️",
    gradientFrom: "#7a4d0a",
    gradientVia: "#d4a017",
    gradientTo: "#ffe066",
  },
  {
    id: 2,
    name: "Sule Pagoda",
    burmeseName: "ဆူးလေဘုရား",
    description:
      "Standing 48 metres tall at the heart of downtown, this octagonal pagoda anchors the city grid laid out around it.",
    longDescription:
      "Located at the centre of downtown Yangon, the Sule Pagoda has served as a civic landmark for over two millennia. British colonial urban planners in the 1850s used its distinctive octagonal form as the origin point for the city's street grid. The pagoda is believed to enshrine a hair relic of the Buddha and continues to function as both a Buddhist devotional site and a busy traffic roundabout surrounded by colonial-era buildings.",
    yearBuilt: "c. 230 BCE",
    style: "Mon Octagonal Stupa",
    emoji: "🕌",
    gradientFrom: "#5c4216",
    gradientVia: "#b8953a",
    gradientTo: "#e8d174",
  },
  {
    id: 3,
    name: "Secretariat Building",
    burmeseName: "အတွင်းဝန်များရုံး",
    description:
      "A monumental Victorian red-brick complex completed in 1902 — the site of General Aung San's 1947 assassination.",
    longDescription:
      "The Ministers' Office, commonly known as the Secretariat, is a sprawling Victorian-Edwardian complex covering an entire city block. Completed in 1902, it served as the administrative heart of British Burma and later housed the Executive Council of independent Burma. On 19 July 1947, General Aung San and six cabinet members were assassinated inside its chambers — an event that forever altered the nation's history. After decades of closure, the building is undergoing careful restoration.",
    yearBuilt: "1902",
    style: "Victorian–Edwardian",
    emoji: "🏰",
    gradientFrom: "#4a1509",
    gradientVia: "#8b3a1a",
    gradientTo: "#d46a40",
  },
  {
    id: 4,
    name: "The Strand Hotel",
    burmeseName: "စထရန်းဟိုတယ်",
    description:
      "Opened in 1901 by the Sarkies Brothers, this grand Edwardian hotel is one of Southeast Asia's most iconic luxury landmarks.",
    longDescription:
      "Situated along the Yangon River waterfront, The Strand Hotel was established by the Sarkies Brothers — the same family behind Raffles Hotel in Singapore and the Eastern & Oriental in Penang. Since 1901 it has welcomed writers, diplomats, and royalty within its teak-floored corridors and high-ceilinged suites. Meticulously restored in the 1990s, it remains the finest example of colonial-era hospitality in Myanmar, blending Edwardian elegance with Burmese warmth.",
    yearBuilt: "1901",
    style: "Edwardian Colonial",
    emoji: "🏨",
    gradientFrom: "#0f2630",
    gradientVia: "#2a5f6a",
    gradientTo: "#5aafbf",
  },
  {
    id: 5,
    name: "Bogyoke Aung San Market",
    burmeseName: "ဗိုလ်ချုပ်အောင်ဆန်းဈေး",
    description:
      "Originally Scott Market (1926), this Art Deco complex is Yangon's premier destination for crafts, gems, and local cuisine.",
    longDescription:
      "Built in 1926 during the British colonial period and originally named Scott Market after a municipal commissioner, this sprawling Art Deco marketplace was renamed in honour of independence hero General Aung San. Its over 2,000 shops sell everything from exquisite Shan lacquerware and hand-woven longyi textiles to rubies, jade, and sapphires from Myanmar's famous gem mines. The covered market is also a favourite gathering spot for locals and a vibrant window into Yangon's daily life.",
    yearBuilt: "1926",
    style: "Art Deco Colonial",
    emoji: "🏪",
    gradientFrom: "#223311",
    gradientVia: "#4a7030",
    gradientTo: "#8abf58",
  },
  {
    id: 6,
    name: "St. Mary's Cathedral",
    burmeseName: "စိန့်မေရီဘုရားရှိခိုးကျောင်း",
    description:
      "Completed in 1899, Myanmar's largest cathedral features dramatic Neo-Gothic arches, stained-glass windows, and twin spires.",
    longDescription:
      "The Cathedral of the Assumption, known locally as St. Mary's Cathedral, was designed by Dutch architect Jos Cuypers and completed in 1899. It is the largest Roman Catholic cathedral in Myanmar and serves as the seat of the Archdiocese of Yangon. The building's red-brick exterior, pointed arches, and slender twin spires exemplify the Neo-Gothic style, while the interior houses ornate stained-glass windows depicting biblical scenes. It remains an active parish church and a landmark of Yangon's religious diversity.",
    yearBuilt: "1899",
    style: "Neo-Gothic",
    emoji: "⛪",
    gradientFrom: "#2e0e1a",
    gradientVia: "#6a2a40",
    gradientTo: "#b85878",
  },
];

const NAV_ITEMS = [
  { label: "Home", href: "#hero" },
  { label: "Landmarks", href: "#landmarks" },
  { label: "About", href: "#about" },
];

/* ════════════════════════════════════════════════════════════
   App
   ════════════════════════════════════════════════════════════ */

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedLandmark, setSelectedLandmark] = useState<LandmarkData | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  /* ── scroll listener ── */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setShowScrollTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── smooth-scroll helper ── */
  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  /* ════════════════════════════════════════════════════════
     RENDER
     ════════════════════════════════════════════════════════ */
  return (
    <div className="min-h-screen bg-heritage-cream text-heritage-charcoal font-sans selection:bg-heritage-gold/30 selection:text-heritage-charcoal">

      {/* ─────────────────────────── NAVBAR ─────────────────────────── */}
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl shadow-lg shadow-heritage-charcoal/5 border-b border-heritage-gold/15"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">

          {/* Logo */}
          <button
            id="nav-logo"
            onClick={() => scrollTo("#hero")}
            className="flex items-center space-x-2.5 group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full bg-heritage-red flex items-center justify-center border border-heritage-gold/50 shadow-md group-hover:shadow-heritage-red/30 transition-shadow">
              <Compass className="w-5 h-5 text-heritage-gold group-hover:rotate-45 transition-transform duration-500" />
            </div>
            <span className="hidden sm:inline text-base font-bold text-heritage-red tracking-tight">
              Yangon Heritage
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center space-x-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                id={`nav-${item.label.toLowerCase()}`}
                onClick={() => scrollTo(item.href)}
                className="px-4 py-2 text-sm font-medium text-heritage-charcoal/70 hover:text-heritage-red rounded-lg hover:bg-heritage-red/5 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <a
              id="nav-storymap"
              href="https://storymap.knightlab.com"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-flex items-center space-x-1.5 px-4 py-2 bg-heritage-red text-white text-sm font-semibold rounded-lg hover:brightness-110 shadow-sm hover:shadow-md transition-all cursor-pointer border border-heritage-gold/30"
            >
              <Map className="w-4 h-4 text-heritage-gold" />
              <span>StoryMap</span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-heritage-charcoal/70 hover:text-heritage-red hover:bg-heritage-red/5 rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white/95 backdrop-blur-xl border-b border-heritage-gold/15 overflow-hidden"
            >
              <div className="px-4 py-3 space-y-1">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => scrollTo(item.href)}
                    className="block w-full text-left px-4 py-2.5 text-sm font-medium text-heritage-charcoal/70 hover:text-heritage-red hover:bg-heritage-red/5 rounded-lg transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
                <a
                  href="https://storymap.knightlab.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-4 py-2.5 text-sm font-medium text-heritage-red hover:bg-heritage-red/5 rounded-lg transition-colors"
                >
                  <Map className="w-4 h-4" />
                  <span>Open StoryMap</span>
                  <ExternalLink className="w-3 h-3 opacity-50" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ─────────────────────────── HERO ─────────────────────────── */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 pt-16"
        style={{
          background:
            "linear-gradient(135deg, #1a0a05 0%, #3a1510 30%, #5a1a10 55%, #2a0a05 100%)",
        }}
      >
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="heroGrid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#d4a017" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#heroGrid)" />
          </svg>
        </div>

        {/* Radial gold glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(212,160,23,0.10) 0%, transparent 70%)",
          }}
        />

        {/* Top gold accent line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-heritage-gold/50 to-transparent" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 text-center max-w-4xl mx-auto"
        >
          {/* Top badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center space-x-2 bg-white/5 border border-heritage-gold/20 px-4 py-1.5 rounded-full mb-8 backdrop-blur-sm"
          >
            <Star className="w-3.5 h-3.5 text-heritage-gold" />
            <span className="text-xs font-semibold text-heritage-gold/80 tracking-wider uppercase">
              Explore Myanmar's Golden City
            </span>
          </motion.div>

          {/* Compass emblem */}
          <motion.div
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-heritage-red/20 border border-heritage-gold/40 mb-6 relative"
          >
            <Compass className="w-10 h-10 sm:w-12 sm:h-12 text-heritage-gold" />
            <div className="absolute inset-0 rounded-full border border-heritage-gold/20 scale-[1.2] animate-pulse" />
          </motion.div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-4">
            <span className="text-heritage-cream">Yangon Heritage</span>
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #d4a017, #ffd700, #d4a017)",
              }}
            >
              Showcase
            </span>
          </h1>

          {/* Burmese subtitle */}
          <p className="font-burmese text-lg sm:text-xl text-heritage-gold/60 mb-2">
            ရန်ကုန်အမွေအနှစ်ပြခန်း
          </p>

          {/* Ornate divider */}
          <div className="flex items-center justify-center my-6 space-x-3">
            <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-r from-transparent to-heritage-gold/40" />
            <Sparkles className="w-4 h-4 text-heritage-gold/50" />
            <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-l from-transparent to-heritage-gold/40" />
          </div>

          {/* Tagline */}
          <p className="text-sm sm:text-base text-heritage-cream/50 max-w-xl mx-auto leading-relaxed mb-10">
            Discover the architectural treasures of one of Southeast Asia's most
            historically rich cities — from ancient gilded pagodas to
            colonial-era masterpieces.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="hero-explore-btn"
              onClick={() => scrollTo("#landmarks")}
              className="group inline-flex items-center space-x-2.5 bg-heritage-red hover:brightness-110 text-white px-7 py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-heritage-red/25 border border-heritage-gold/30 transition-all cursor-pointer active:scale-[0.97]"
            >
              <Building className="w-5 h-5 text-heritage-gold" />
              <span>Explore Landmarks</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              id="hero-learn-btn"
              onClick={() => scrollTo("#about")}
              className="inline-flex items-center space-x-2 bg-white/5 hover:bg-white/10 text-heritage-cream/80 hover:text-heritage-cream px-7 py-3.5 rounded-xl font-semibold text-sm border border-heritage-gold/15 hover:border-heritage-gold/30 backdrop-blur-sm transition-all cursor-pointer active:scale-[0.97]"
            >
              <BookOpen className="w-4 h-4" />
              <span>Learn More</span>
            </button>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-6 h-10 border border-heritage-gold/30 rounded-full flex items-start justify-center p-1.5"
          >
            <div className="w-1.5 h-2.5 bg-heritage-gold/50 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* ─────────────────────── LANDMARKS ─────────────────────── */}
      <section
        id="landmarks"
        className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-heritage-cream relative"
      >
        {/* Section header */}
        <div className="max-w-7xl mx-auto mb-14 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center space-x-1.5 bg-heritage-red/5 text-heritage-red text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full border border-heritage-red/15 mb-4">
              <MapPin className="w-3.5 h-3.5" />
              <span>Historic Landmarks</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-heritage-charcoal tracking-tight mb-4">
              Iconic Heritage Sites
            </h2>
            <p className="text-sm sm:text-base text-heritage-charcoal/55 max-w-xl mx-auto">
              Six architectural masterpieces that define Yangon's unique
              heritage landscape — spanning ancient Buddhist monuments to
              colonial-era landmarks.
            </p>
          </motion.div>
        </div>

        {/* Card grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {LANDMARKS.map((lm, i) => (
            <motion.article
              key={lm.id}
              id={`landmark-card-${lm.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => setSelectedLandmark(lm)}
              className="group bg-white rounded-2xl overflow-hidden shadow-md shadow-heritage-charcoal/5 hover:shadow-xl hover:shadow-heritage-charcoal/10 border border-heritage-gold/10 hover:border-heritage-gold/30 transition-all duration-500 cursor-pointer hover:-translate-y-1"
            >
              {/* Gradient image placeholder */}
              <div
                className="relative h-52 sm:h-56 overflow-hidden flex items-center justify-center"
                style={{
                  background: `linear-gradient(145deg, ${lm.gradientFrom}, ${lm.gradientVia}, ${lm.gradientTo})`,
                }}
              >
                <span className="text-6xl sm:text-7xl opacity-80 group-hover:scale-110 transition-transform duration-700 drop-shadow-lg select-none">
                  {lm.emoji}
                </span>

                {/* Hover camera overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 flex items-center justify-center">
                  <Camera className="w-8 h-8 text-white opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
                </div>

                {/* Year badge */}
                <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{lm.yearBuilt}</span>
                </div>

                {/* Style badge */}
                <div className="absolute bottom-3 right-3 bg-white/20 backdrop-blur-sm text-white text-[10px] font-semibold px-2.5 py-1 rounded-full">
                  {lm.style}
                </div>
              </div>

              {/* Card body */}
              <div className="p-5 sm:p-6 space-y-3">
                <div>
                  <h3 className="text-lg font-bold text-heritage-charcoal group-hover:text-heritage-red transition-colors">
                    {lm.name}
                  </h3>
                  <p className="font-burmese text-sm text-heritage-charcoal/50 mt-0.5">
                    {lm.burmeseName}
                  </p>
                </div>
                <p className="text-sm text-heritage-charcoal/65 leading-relaxed line-clamp-3">
                  {lm.description}
                </p>
                <div className="flex items-center text-heritage-red text-xs font-semibold pt-1 group-hover:translate-x-1 transition-transform">
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ──────────────────── ABOUT / CULTURE ──────────────────── */}
      <section
        id="about"
        className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #1a0a05 0%, #2a1510 100%)",
        }}
      >
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <span className="inline-flex items-center space-x-1.5 bg-heritage-gold/10 text-heritage-gold text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full border border-heritage-gold/20 mb-4">
              <Globe className="w-3.5 h-3.5" />
              <span>Cultural Heritage</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-heritage-cream tracking-tight mb-6">
              Preserving Yangon's Soul
            </h2>

            <p className="font-burmese text-base sm:text-lg text-heritage-gold/50 mb-4">
              ရန်ကုန်မြို့၏ စိတ်ဝိညာဉ်ကို ထိန်းသိမ်းခြင်း
            </p>

            <p className="text-sm sm:text-base text-heritage-cream/50 max-w-2xl mx-auto leading-relaxed mb-14">
              Yangon holds Southeast Asia's largest collection of
              colonial-era buildings alongside ancient Buddhist temples and
              vibrant local markets. This project documents and celebrates
              these irreplaceable treasures for future generations of
              conservationists, historians, and travellers.
            </p>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6"
          >
            {(
              [
                { value: "189", label: "Heritage Buildings", Icon: Building },
                { value: "2,600+", label: "Years of History", Icon: Clock },
                { value: "6", label: "Major Landmarks", Icon: MapPin },
                { value: "∞", label: "Stories to Tell", Icon: Heart },
              ] as const
            ).map((stat) => (
              <div
                key={stat.label}
                className="text-center bg-white/5 border border-heritage-gold/10 rounded-xl p-5 sm:p-6 backdrop-blur-sm hover:border-heritage-gold/25 transition-colors"
              >
                <stat.Icon className="w-5 h-5 text-heritage-gold mx-auto mb-2" />
                <div className="text-2xl sm:text-3xl font-extrabold text-heritage-gold mb-1">
                  {stat.value}
                </div>
                <div className="text-xs text-heritage-cream/45 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────── FOOTER ─────────────────────── */}
      <footer className="bg-heritage-charcoal border-t border-heritage-gold/10 px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 mb-10">

            {/* Brand column */}
            <div>
              <div className="flex items-center space-x-2.5 mb-3">
                <div className="w-8 h-8 rounded-full bg-heritage-red flex items-center justify-center border border-heritage-gold/40">
                  <Compass className="w-4 h-4 text-heritage-gold" />
                </div>
                <span className="text-sm font-bold text-heritage-cream">
                  Yangon Heritage
                </span>
              </div>
              <p className="text-xs text-heritage-cream/40 leading-relaxed max-w-xs">
                Documenting and preserving the architectural and cultural
                treasures of Myanmar's largest city for future generations.
              </p>
            </div>

            {/* Quick links */}
            <div>
              <h4 className="text-xs font-bold text-heritage-gold tracking-wider uppercase mb-3">
                Quick Links
              </h4>
              <div className="space-y-2">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => scrollTo(item.href)}
                    className="block text-xs text-heritage-cream/50 hover:text-heritage-gold transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-xs font-bold text-heritage-gold tracking-wider uppercase mb-3">
                Resources
              </h4>
              <div className="space-y-2">
                <a
                  href="https://www.yangonheritagetrust.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 text-xs text-heritage-cream/50 hover:text-heritage-gold transition-colors"
                >
                  <span>Yangon Heritage Trust</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href="https://storymap.knightlab.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 text-xs text-heritage-cream/50 hover:text-heritage-gold transition-colors"
                >
                  <span>Knight Lab StoryMap</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-heritage-gold/10 pt-6 flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
            <p className="text-[11px] text-heritage-cream/35">
              © 2026 Yangon Heritage Showcase · All rights reserved.
            </p>
            <p className="text-[11px] text-heritage-cream/25">
              Built with React · Vite · Motion
            </p>
          </div>
        </div>
      </footer>

      {/* ────────────────── LANDMARK DETAIL MODAL ────────────────── */}
      <AnimatePresence>
        {selectedLandmark && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLandmark(null)}
              className="absolute inset-0 bg-heritage-charcoal/70 backdrop-blur-sm"
            />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: "spring", damping: 22 }}
              className="relative z-10 bg-white border-2 border-heritage-gold/30 rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              {/* Header gradient */}
              <div
                className="relative h-44 sm:h-52 flex items-center justify-center shrink-0"
                style={{
                  background: `linear-gradient(145deg, ${selectedLandmark.gradientFrom}, ${selectedLandmark.gradientVia}, ${selectedLandmark.gradientTo})`,
                }}
              >
                <span className="text-7xl sm:text-8xl opacity-80 drop-shadow-lg select-none">
                  {selectedLandmark.emoji}
                </span>

                <button
                  id="modal-close-btn"
                  onClick={() => setSelectedLandmark(null)}
                  className="absolute top-3 right-3 p-2 bg-black/30 hover:bg-black/50 backdrop-blur-sm text-white rounded-full transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-heritage-charcoal">
                    {selectedLandmark.name}
                  </h3>
                  <p className="font-burmese text-base text-heritage-charcoal/50 mt-1">
                    {selectedLandmark.burmeseName}
                  </p>
                </div>

                {/* Meta badges */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-heritage-charcoal/60">
                  <span className="inline-flex items-center space-x-1 bg-heritage-cream px-2.5 py-1 rounded-full border border-heritage-gold/20">
                    <Clock className="w-3 h-3 text-heritage-gold" />
                    <span className="font-semibold">
                      {selectedLandmark.yearBuilt}
                    </span>
                  </span>
                  <span className="inline-flex items-center space-x-1 bg-heritage-cream px-2.5 py-1 rounded-full border border-heritage-gold/20">
                    <Building className="w-3 h-3 text-heritage-gold" />
                    <span className="font-semibold">
                      {selectedLandmark.style}
                    </span>
                  </span>
                </div>

                <p className="text-sm text-heritage-charcoal/70 leading-relaxed">
                  {selectedLandmark.longDescription}
                </p>

                {/* Footer */}
                <div className="pt-4 border-t border-heritage-gold/15 flex items-center justify-end">
                  <button
                    id="modal-done-btn"
                    onClick={() => setSelectedLandmark(null)}
                    className="bg-heritage-red hover:brightness-110 text-white px-5 py-2.5 rounded-lg text-sm font-bold border border-heritage-gold/30 transition-all cursor-pointer active:scale-[0.97]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ────────────────── SCROLL-TO-TOP FAB ────────────────── */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            id="scroll-to-top-btn"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-40 w-11 h-11 bg-heritage-red text-white rounded-full shadow-lg shadow-heritage-red/25 border border-heritage-gold/30 flex items-center justify-center hover:brightness-110 transition-all cursor-pointer active:scale-90"
            aria-label="Scroll to top"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
