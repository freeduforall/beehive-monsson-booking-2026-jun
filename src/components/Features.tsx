/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, Gift, Coffee, Flame, CloudRain, 
  Wifi, Car, Gamepad2, Heart, Trees, Anchor, Sparkles, CheckCircle2 
} from 'lucide-react';

interface InclusionItem {
  name: string;
  desc: string;
  icon: React.ReactNode;
}

export function Features() {
  const whyVisit = [
    { 
      title: "Mist-Covered Valleys", 
      desc: "Watch rolling emerald valleys drape silently under soft blankets of mountain fog." 
    },
    { 
      title: "Waterfalls in Full Flow", 
      desc: "Witness magnificent cascades roaring down ancient gorges with cooling natural mist." 
    },
    { 
      title: "Vivid Green Tea Hills", 
      desc: "Every organic garden and hill turns into the richest, most vibrant shade of natural green." 
    },
    { 
      title: "Peaceful Serenity", 
      desc: "Avoid peak season noise. Experience solitary vantage points and absolute silence." 
    },
    { 
      title: "Perfect Wind-down Weather", 
      desc: "Drizzly days and cool winds offer the ultimate backdrop for hot tea, books, and absolute relaxation." 
    }
  ];

  // Grouped inclusions to prevent overwhelming clutter
  const accommodationAndDining: InclusionItem[] = [
    { name: "1 Night Stay", desc: "Spacious private estate accommodation facing rain-kissed mountain valleys.", icon: <Compass className="w-5 h-5 text-emerald-700" /> },
    { name: "Complimentary Breakfast", desc: "Delectable fresh traditional Kerala delicacies served piping hot daily.", icon: <Coffee className="w-5 h-5 text-emerald-700" /> },
    { name: "Welcome Drink", desc: "Refreshing signature tender coconut and wild cardamom infusion on arrival.", icon: <Gift className="w-5 h-5 text-emerald-700" /> },
    { name: "Evening Tea & Snacks", desc: "Freshly-fried estate banana fritters (pazham pori) with single-origin hot tea.", icon: <Coffee className="w-5 h-5 text-emerald-700" /> }
  ];

  const outdoorAdventures: InclusionItem[] = [
    { name: "Guided Rain Walk", desc: "Supervised plantation treks walking softly across drizzle-soaked organic gardens.", icon: <CloudRain className="w-5 h-5 text-emerald-750" /> },
    { name: "Horse Riding", desc: "Peaceful guided horse treks traversing wet forest paths with premium safety gear.", icon: <Trees className="w-5 h-5 text-emerald-750" /> },
    { name: "Lake Angling", desc: "Tranquil lake-edge fishing catching native tilapia with standard rods provided.", icon: <Heart className="w-5 h-5 text-emerald-750" /> },
    { name: "霧 Row Boating", desc: "Scenic rowing in classic property stream paddleboats surrounded by thin fog.", icon: <Anchor className="w-5 h-5 text-emerald-750" /> }
  ];

  const resortComforts: InclusionItem[] = [
    { name: "Sheltered Campfire", desc: "Gather around safe, sheltered evening wood fires under cool mountain wind.", icon: <Flame className="w-5 h-5 text-emerald-700" /> },
    { name: "Indoor Gaming Lounge", desc: "Enjoy pool tables, carrom sets, and traditional tabletop games inside our cozy hearth room.", icon: <Gamepad2 className="w-5 h-5 text-emerald-700" /> },
    { name: "High-Speed Wi-Fi", desc: "Broadband network connection in all villas to share misty views instantly.", icon: <Wifi className="w-5 h-5 text-emerald-700" /> },
    { name: "Private Valet Parking", desc: "Secure, monitored parking on resort premises with round-the-clock guards.", icon: <Car className="w-5 h-5 text-emerald-700" /> }
  ];

  const categories = [
    { id: 'all', label: 'All Inclusions' },
    { id: 'stay', label: 'Stay & Dining' },
    { id: 'adventure', label: 'Guided Adventures' },
    { id: 'comforts', label: 'Resort Amenities' }
  ];

  const [activeTab, setActiveTab ] = useState('all');

  const getFilteredItems = () => {
    switch (activeTab) {
      case 'stay':
        return accommodationAndDining;
      case 'adventure':
        return outdoorAdventures;
      case 'comforts':
        return resortComforts;
      case 'all':
      default:
        return [...accommodationAndDining, ...outdoorAdventures, ...resortComforts];
    }
  };

  const filteredInclusions = getFilteredItems();

  return (
    <section className="bg-stone-50 py-24 px-4 sm:px-6 lg:px-8 scroll-mt-12" id="highlights-section">
      <div className="max-w-6xl mx-auto space-y-28">
        
        {/* On-Scroll Why Visit Section */}
        <div className="space-y-16">
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-6"
          >
            <span className="text-[11px] font-medium text-emerald-800 uppercase tracking-widest font-mono">
              The Rain Season Appeal
            </span>
            <h2 className="text-[28px] md:text-[32px] lg:text-[42px] font-serif text-stone-900 font-[500] tracking-normal leading-[1.2]">
              Why Experience Monsoon?
            </h2>
            <div className="h-[1px] w-12 bg-emerald-700/35 mx-auto" />
          </motion.div>

          {/* Clean, horizontally-scrollable-safe flexible card loop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {whyVisit.map((item, idx) => (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-white p-7 rounded-2xl border border-stone-200/75 hover:border-emerald-350/55 transition-all duration-350 shadow-xs flex flex-col justify-start"
              >
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mb-5 shrink-0 shadow-xs shadow-emerald-400" />
                <h4 className="font-serif font-[600] text-stone-900 text-[16px] tracking-normal mb-3 leading-[1.3]">
                  {item.title}
                </h4>
                <p className="text-stone-600 text-[14px] leading-relaxed font-[400] mt-auto">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3-Column Premium Package Inclusions Grid */}
        <div className="space-y-16">
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-6"
          >
            <span className="text-[11px] font-medium text-emerald-800 uppercase tracking-widest font-mono">
              Complete Privileges
            </span>
            <h2 className="text-[28px] md:text-[32px] lg:text-[42px] font-serif text-stone-900 font-[500] tracking-normal leading-[1.2]">
              Curated Package Inclusions
            </h2>
            <p className="text-stone-600 max-w-xl mx-auto text-[16px] lg:text-[18px] font-[400] leading-relaxed">
              We cover all outdoor safety gear and delicious estate meals so you can focus entirely on the tranquility of Kerala's skies.
            </p>
          </motion.div>

          {/* Premium Filter Tabs to permit fast exploration on both mobile and desktop */}
          <div className="flex flex-wrap justify-center items-center gap-2 max-w-md mx-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all duration-200 focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-emerald-600 border ${
                  activeTab === cat.id
                    ? 'bg-emerald-900 border-emerald-950 text-white font-semibold'
                    : 'bg-white border-stone-200 text-stone-600 hover:text-stone-900 hover:border-stone-300'
                }`}
                aria-label={`Filter by ${cat.label}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredInclusions.map((item, idx) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  key={item.name}
                  className="bg-white p-6 rounded-2xl border border-stone-200/75 hover:border-emerald-250 transition-all duration-300 shadow-xs group flex items-start gap-4 min-h-[110px]"
                >
                  <div className="p-3 rounded-xl bg-stone-50 group-hover:bg-emerald-50 text-emerald-800 transition-colors duration-300 shrink-0 border border-stone-105/30 group-hover:border-emerald-100">
                    {item.icon}
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-serif font-[600] text-stone-900 text-[16px] leading-[1.3] group-hover:text-emerald-950 transition-colors duration-200 flex items-center gap-1.5">
                      <span>{item.name}</span>
                    </h4>
                    <p className="text-stone-600 text-[14px] font-[400] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
