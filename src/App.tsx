/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CloudRain, MapPin, MessageSquare, Compass, 
  ChevronDown, Check, ArrowRight, ExternalLink, Menu, X 
} from 'lucide-react';
import { RainCanvas } from './components/RainCanvas';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Calculator } from './components/Calculator';

export default function App() {
  const [rainIntensity, setRainIntensity] = useState<'light' | 'moderate' | 'monsoon' | 'none'>('moderate');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);



  const atmosphericExperiences = [
    {
      url: "https://images.pexels.com/photos/9420479/pexels-photo-9420479.jpeg",
      title: "Misty Mountain Slopes",
      desc: "Watch the dense rainclouds swirl softly around the lush, tea-covered highlands."
    },
    {
      url: "https://images.pexels.com/photos/36874293/pexels-photo-36874293.jpeg",
      title: "Tropical Rainforest Drizzle",
      desc: "Experience the cool, soothing touch of morning mist sweeping over ancient canopy foliage."
    },
    {
      url: "https://images.pexels.com/photos/32665746/pexels-photo-32665746.jpeg",
      title: "Serene Lake Ripples",
      desc: "Listen to the peaceful rhythm of gentle raindrops dancing across pristine mountain waters."
    },
    {
      url: "https://images.pexels.com/photos/36964491/pexels-photo-36964491.jpeg",
      title: "Whispering Woods",
      desc: "Stroll down pathways covered with moss and majestic ferns, fresh from heavy rain showers."
    },
    {
      url: "https://images.pexels.com/photos/15403495/pexels-photo-15403495.jpeg",
      title: "Majestic Valley Cascades",
      desc: "Observe the majestic roaring waterfalls plunging into deep limestone canyons."
    }
  ];

  const faqs = [
    {
      q: "Is Wayanad and Beehive Resort fully secure for travel during the June–August monsoon period?",
      a: "Yes, entirely. The Southwest monsoon provides daily cleansing showers in Wayanad. Local transport runs smoothly, and our secure private cabins at Beehive Resort are designed with direct architectural drainage and heating. High-quality umbrellas and waterproof trekking gear are complimentary and ready at reception."
    },
    {
      q: "What packing items should be carried?",
      a: "We suggest lightweight, quick-drying athletic clothes and high-grip rain sandals. Complimentary heavy umbrellas, emergency rain gear, and trekking sticks are provided directly by the resort desk."
    },
    {
      q: "Can stay dates be adjusted under changes in travel schedule?",
      a: "Absolutely. Under our Monsoon Guarantee program, guests can reschedule stay dates up to 48 hours prior to check-in with zero processing charges, subject to date availability."
    }
  ];

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="relative font-sans text-stone-800 antialiased min-h-screen bg-stone-50 selection:bg-emerald-100 selection:text-emerald-950">
      
      {/* Immersive Audio/Visual Rain Environment */}
      <RainCanvas intensity={rainIntensity} onChangeIntensity={setRainIntensity} />

      {/* Absolute Not-Sticky Top Navigation Bar (Transparent & Overlapped for Desktop, Cloud-Shaped for Mobile) */}
      <header className="absolute top-0 left-0 right-0 z-40 bg-transparent border-0">
        {/* Desktop Header Content (md+) */}
        <div className="hidden md:flex max-w-6xl mx-auto px-6 py-6 items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-emerald-450/10 text-emerald-300 rounded-lg border border-emerald-400/20 backdrop-blur-xs">
              <CloudRain size={16} />
            </div>
            <div>
              <span className="font-serif font-[505] text-white tracking-wide block text-base">
                Beehive Resort
              </span>
              <span className="text-[9px] font-mono uppercase tracking-widest text-emerald-300 font-semibold leading-none block">
                Wayanad Monsoon
              </span>
            </div>
          </div>

          <nav className="flex items-center gap-8">
            <button
              onClick={() => handleScrollToSection('highlights-section')}
              className="text-xs font-bold text-stone-200 hover:text-white transition-all pointer-events-auto cursor-pointer uppercase tracking-wider focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-emerald-400 rounded-xs"
            >
              Why Visit
            </button>
            <button
              onClick={() => handleScrollToSection('experience-section')}
              className="text-xs font-bold text-stone-200 hover:text-white transition-all pointer-events-auto cursor-pointer uppercase tracking-wider focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-emerald-400 rounded-xs"
            >
              Atmosphere
            </button>
            <button
              onClick={() => handleScrollToSection('booking-calculator')}
              className="text-xs font-bold text-stone-200 hover:text-white transition-all pointer-events-auto cursor-pointer uppercase tracking-wider focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-emerald-400 rounded-xs"
            >
              Estimate Price
            </button>
            <button
              onClick={() => handleScrollToSection('faq-section')}
              className="text-xs font-bold text-stone-200 hover:text-white transition-all pointer-events-auto cursor-pointer uppercase tracking-wider focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-emerald-400 rounded-xs"
            >
              FAQ
            </button>
          </nav>

          <button
            onClick={() => handleScrollToSection('booking-calculator')}
            className="px-5 py-2.5 bg-emerald-400 hover:bg-emerald-350 active:scale-95 text-emerald-950 rounded-xl text-xs font-bold transition-all duration-200 pointer-events-auto cursor-pointer tracking-wider focus-visible:ring-2 focus-visible:ring-emerald-300"
            id="nav-btn-reserve"
          >
            Check Price
          </button>
        </div>

        {/* Mobile Creative Cloud-Shaped Header (under md) */}
        <div className="md:hidden relative mx-4 mt-6">
          
          {/* Fluffy physical circle overlays to form a perfect translucent cloud structure over the dark background */}
          <div className="absolute -top-1.5 left-8 w-10 h-10 rounded-full bg-white/95 -z-10 pointer-events-none shadow-xs" />
          <div className="absolute -top-3 left-16 w-12 h-12 rounded-full bg-white/95 -z-10 pointer-events-none shadow-xs" />
          <div className="absolute -top-1 left-26 w-8 h-8 rounded-full bg-white/95 -z-10 pointer-events-none shadow-xs" />
          
          {/* Main cloud deck pill bar */}
          <div className="relative bg-white/95 flex items-center justify-between px-5 py-3 rounded-full shadow-lg border border-stone-200/30 z-10">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-emerald-950 text-emerald-400 rounded-full">
                <CloudRain size={14} className="animate-bounce" />
              </div>
              <div>
                <span className="font-serif font-[505] text-stone-900 tracking-wide block text-sm">
                  Beehive Resort Wayanad
                </span>
                <span className="text-[8px] font-mono uppercase tracking-widest text-emerald-800 font-bold leading-none block">
                  Wayanad Stay
                </span>
              </div>
            </div>

            {/* Mobile Menu Action Trigger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-700 hover:text-emerald-950 hover:scale-105 active:scale-95 transition-all focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-full bg-stone-50 pointer-events-auto cursor-pointer flex items-center justify-center border border-stone-100"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X size={15} /> : <Menu size={15} />}
            </button>
          </div>

          {/* Expanded Cloud Menu Panel decoration */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: -8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -8 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="absolute top-14 left-0 right-0 z-40 bg-white/98 rounded-3xl shadow-xl border border-stone-200/40 p-4 space-y-2 text-left"
              >
                <span className="text-[10px] text-emerald-800 font-bold uppercase tracking-widest block font-mono pl-3 mb-2 flex items-center gap-1 select-none">
                  <span>☁️</span>
                  <span>Explore Retreat</span>
                </span>
                
                <button
                  onClick={() => handleScrollToSection('highlights-section')}
                  className="w-full text-left py-2 px-3 text-xs font-bold text-stone-700 hover:text-emerald-950 hover:bg-emerald-50 rounded-xl transition-all pointer-events-auto cursor-pointer"
                >
                  Highlights
                </button>
                <button
                  onClick={() => handleScrollToSection('experience-section')}
                  className="w-full text-left py-2 px-3 text-xs font-bold text-stone-700 hover:text-emerald-950 hover:bg-emerald-50 rounded-xl transition-all pointer-events-auto cursor-pointer"
                >
                  Atmosphere
                </button>
                <button
                  onClick={() => handleScrollToSection('booking-calculator')}
                  className="w-full text-left py-2 px-3 text-xs font-bold text-stone-700 hover:text-emerald-950 hover:bg-emerald-50 rounded-xl transition-all pointer-events-auto cursor-pointer"
                >
                  Calculate Stay Rate
                </button>
                <button
                  onClick={() => handleScrollToSection('faq-section')}
                  className="w-full text-left py-2 px-3 text-xs font-bold text-stone-700 hover:text-emerald-950 hover:bg-emerald-50 rounded-xl transition-all pointer-events-auto cursor-pointer"
                >
                  FAQ Help Desk
                </button>
                
                <div className="border-t border-stone-105 pt-3 mt-1.5">
                  <button
                    onClick={() => handleScrollToSection('booking-calculator')}
                    className="w-full py-3 bg-emerald-900 hover:bg-emerald-950 active:scale-98 text-white rounded-xl text-xs font-bold transition-all pointer-events-auto cursor-pointer tracking-wider uppercase font-sans shadow-md"
                  >
                    Check Rate
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </header>

      {/* Main Hero View */}
      <Hero 
        onScrollToCalculator={() => handleScrollToSection('booking-calculator')} 
        rainIntensity={rainIntensity}
        onChangeRainIntensity={setRainIntensity}
      />

      {/* Package Highlight Features */}
      <Features />

      {/* Experience Section (Immersive large images, minimal text, focuses entirely on atmospheric calm) */}
      <section className="bg-stone-105 py-28 px-4 sm:px-6 lg:px-8 scroll-mt-12" id="experience-section">
        <div className="max-w-5xl mx-auto space-y-16">
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-6"
          >
            <span className="block text-[11px] font-medium text-emerald-800 uppercase tracking-widest font-mono">
              Live Atmosphere
            </span>
            <h2 className="text-[28px] md:text-[32px] lg:text-[42px] font-serif text-stone-900 font-[500] tracking-normal leading-[1.2]">
              Quiet Moments of Kerala
            </h2>
            <div className="h-[1px] w-12 bg-emerald-700/35 mx-auto" />
          </motion.div>

          {/* Dynamic grid with scrolling scroll-triggered entry effect */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {atmosphericExperiences.map((exp, idx) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, delay: idx * 0.12 }}
                className="bg-white rounded-2xl overflow-hidden border border-stone-200/60 shadow-xs hover:shadow-md transition-all duration-350"
              >
                <div className="aspect-[4/3] relative overflow-hidden bg-stone-200">
                  <img
                    src={exp.url}
                    alt={exp.title}
                    className="w-full h-full object-cover select-none filter brightness-90 saturate-[0.85] hover:scale-102 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/45 to-transparent pointer-events-none" />
                </div>
                <div className="p-7 space-y-3.5 text-left">
                  <h4 className="font-serif font-[600] text-stone-900 text-[18px] leading-[1.3]">{exp.title}</h4>
                  <p className="text-stone-600 text-[14px] font-[400] leading-relaxed">{exp.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interlinked Stay Calculator & Quote Booking */}
      <Calculator />

      {/* Traveler Helper FAQs */}
      <section className="bg-stone-50 py-28 px-4 sm:px-6 lg:px-8 scroll-mt-12" id="faq-section">
        <div className="max-w-3xl mx-auto space-y-16">
          
          <div className="text-center space-y-6">
            <span className="text-[11px] font-medium text-emerald-800 uppercase tracking-widest font-mono block">
              Travel Helper
            </span>
            <h2 className="text-[28px] md:text-[32px] lg:text-[42px] font-serif text-stone-900 font-[500] tracking-normal leading-[1.2]">
              Pre-Arrival Information
            </h2>
            <p className="text-stone-600 text-[16px] lg:text-[18px] font-[400] leading-relaxed max-w-xl mx-auto">
              Essential questions to ensure convenience, safety, and comfort during your seasonal mountain stay.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => {
              const isOpen = activeFaq === i;
              return (
                <div 
                  key={i}
                  className="bg-white rounded-2xl border border-stone-251 overflow-hidden shadow-xs hover:border-stone-300 transition-colors"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : i)}
                    className="w-full p-6 text-left font-serif font-[600] text-stone-900 hover:text-emerald-950 transition-colors flex justify-between items-center gap-4 cursor-pointer text-[15px] md:text-[16px] pointer-events-auto focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-emerald-600 rounded-lg"
                    id={`btn-faq-toggle-${i}`}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown size={16} className={`transform transition-transform duration-300 text-emerald-700 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeInOut" }}
                      >
                        <div className="border-t border-stone-100 px-6 pb-6 pt-4">
                          <p className="text-stone-600 text-[14px] font-[400] leading-relaxed">
                            {faq.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Double-layered Final Call-to-Action banner */}
      <section className="bg-emerald-950 text-white py-28 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-stone-950/20 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <span className="font-mono text-emerald-400 text-xs uppercase tracking-widest block font-[500]">
              Unplug & Refresh
            </span>
            <blockquote className="font-serif italic text-[24px] sm:text-[32px] md:text-[36px] text-stone-200 max-w-2xl mx-auto leading-[1.35]">
              &ldquo;Wake up to clouds, rain-kissed hills, and the true beauty of Kerala.&rdquo;
            </blockquote>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-6 text-stone-300 text-[11px] sm:text-xs">
            <div className="flex items-center gap-2">
              <Check size={14} className="text-emerald-400 shrink-0" />
              <span>Complimentary Breakfast Included</span>
            </div>
            <div className="flex items-center gap-2">
              <Check size={14} className="text-emerald-400 shrink-0" />
              <span>All 12 Resort Inclusions Covered</span>
            </div>
            <div className="flex items-center gap-2">
              <Check size={14} className="text-emerald-400 shrink-0" />
              <span>Flexible Reschedule Available</span>
            </div>
          </div>

          <div className="pt-4 flex justify-center px-4">
            <a
              href="https://wa.me/919656359111"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-emerald-400 hover:bg-emerald-300 active:scale-95 text-emerald-950 font-bold rounded-xl transition-all duration-300 shadow-xl cursor-pointer pointer-events-auto text-xs uppercase tracking-wider hover:shadow-emerald-500/10 focus-visible:ring-2 focus-visible:ring-white outline-hidden font-sans"
              id="footer-whats-reserve"
            >
              <MessageSquare size={14} />
              <span>Direct WhatsApp Desk (+91 9656)</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* Mobile Sticky Booking Dock element at the bottom (Optimized & touch targets) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-stone-205 py-3.5 px-5 flex justify-between items-center md:hidden shadow-[0_-10px_25px-rgba(0,0,0,0.1)]">
        <div>
          <span className="text-[9px] text-stone-400 uppercase tracking-wider block font-bold leading-none mb-1">MONSOON PACKAGE</span>
          <span className="text-base font-extrabold text-stone-900 leading-none block">₹3,500 <span className="text-[10px] text-stone-500 font-light">/ Night</span></span>
        </div>
        <button
          onClick={() => handleScrollToSection('booking-calculator')}
          className="bg-emerald-900 hover:bg-emerald-950 text-white font-bold py-3 px-5 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald-700 outline-hidden pointer-events-auto"
          aria-label="Proceed to booking stay check price"
        >
          <span>Calculate stay</span>
          <ArrowRight size={12} />
        </button>
      </div>

      {/* Humble Elegant Footer bottom section */}
      <footer className="bg-stone-900 text-stone-500 py-12 px-4 text-center text-[10px] font-mono tracking-wider border-t border-stone-800 space-y-2.5">
        <p>&copy; 2026 Beehive Resort Wayanad. Authentic mountain retreat packages.</p>
        <p className="text-stone-400">
          Created with care by{' '}
          <a
            href="https://realamericantechnologies.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 hover:text-emerald-300 hover:underline transition-all duration-200"
          >
            Real American Technologies
          </a>
        </p>
        <p className="text-stone-605">Offer validity period: 01 June 2026 &ndash; 31 August 2026</p>
      </footer>

    </div>
  );
}
