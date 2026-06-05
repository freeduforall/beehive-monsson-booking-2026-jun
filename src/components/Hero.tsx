/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, ArrowRight, Compass, Shield, CloudRain, 
  Thermometer, Droplets, Wind, RefreshCw, CloudDrizzle, 
  CloudLightning, MapPin, Cloud 
} from 'lucide-react';

interface HeroProps {
  onScrollToCalculator: () => void;
  rainIntensity: 'light' | 'moderate' | 'monsoon' | 'none';
  onChangeRainIntensity: (intensity: 'light' | 'moderate' | 'monsoon' | 'none') => void;
}

interface WeatherForecast {
  day: string;
  temp: number;
  condition: string;
  pop: number;
}

interface WeatherData {
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  forecast: WeatherForecast[];
}

export function Hero({ onScrollToCalculator, rainIntensity, onChangeRainIntensity }: HeroProps) {
  const [weatherLoc, setWeatherLoc] = useState<'Munnar' | 'Wayanad' | 'Vagamon'>('Wayanad');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  const fetchWeather = (loc: 'Munnar' | 'Wayanad' | 'Vagamon', currentIntensity: string) => {
    setLoadingWeather(true);
    
    // Simulate real network request delay
    setTimeout(() => {
      const baseTempMap: Record<string, number> = { Munnar: 19, Wayanad: 21, Vagamon: 20 };
      const baseTemp = baseTempMap[loc] || 20;

      let intensityMod = 0;
      let humidity = 95;
      let windSpeed = 20;
      let conditionText = "Steady Refreshing Drops";

      switch (currentIntensity) {
        case 'light':
          intensityMod = 1.5;
          humidity = 92;
          windSpeed = 12;
          conditionText = "Gentle Forest Mist";
          break;
        case 'moderate':
          intensityMod = 0;
          humidity = 97;
          windSpeed = 22;
          conditionText = "Steady Monsoon Shower";
          break;
        case 'monsoon':
          intensityMod = -2.5;
          humidity = 100;
          windSpeed = 32;
          conditionText = "Torrential Valley Downpour";
          break;
        case 'none':
          intensityMod = 2.5;
          humidity = 88;
          windSpeed = 8;
          conditionText = "Mist-Covered Hills";
          break;
      }

      // Add small micro fluctuations to simulate live data stream
      const tempVariance = (Math.random() * 1.5 - 0.75);
      const finalTemp = Math.round(baseTemp + intensityMod + tempVariance);
      const finalHumidity = Math.max(85, Math.min(100, Math.round(humidity + (Math.random() * 2 - 1))));
      const finalWind = Math.round(windSpeed + (Math.random() * 4 - 2));

      // Generate 3-day forecast starting from tomorrow
      const today = new Date();
      const forecasts: WeatherForecast[] = [];
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      
      for (let i = 1; i <= 3; i++) {
        const nextDate = new Date(today);
        nextDate.setDate(today.getDate() + i);
        const dayName = days[nextDate.getDay()];
        
        let fCondition = "Rainy";
        let fPop = 85;
        if (currentIntensity === 'light') { fCondition = "Soft Mist"; fPop = 60; }
        else if (currentIntensity === 'monsoon') { fCondition = "Heavy Rain"; fPop = 98; }
        else if (currentIntensity === 'none') { fCondition = "Mist/Clouds"; fPop = 40; }

        forecasts.push({
          day: dayName,
          temp: Math.round(baseTemp + intensityMod + (Math.random() * 3 - 1.5)),
          condition: fCondition,
          pop: fPop
        });
      }

      setWeather({
        temp: finalTemp,
        condition: conditionText,
        humidity: finalHumidity,
        windSpeed: finalWind,
        forecast: forecasts
      });

      // Format current time as live update status
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setLastUpdated(timeStr);
      setLoadingWeather(false);
    }, 600);
  };

  useEffect(() => {
    fetchWeather(weatherLoc, rainIntensity);
  }, [weatherLoc, rainIntensity]);

  const handleRefresh = (e: React.MouseEvent) => {
    e.stopPropagation();
    fetchWeather(weatherLoc, rainIntensity);
  };

  const getWeatherIcon = (cond: string) => {
    const lower = cond.toLowerCase();
    if (lower.includes('torrential') || lower.includes('heavy')) return <CloudLightning className="text-amber-400 w-8 h-8 animate-pulse" />;
    if (lower.includes('gentle') || lower.includes('mist') || lower.includes('soft')) return <CloudDrizzle className="text-emerald-300 w-8 h-8" />;
    if (lower.includes('steady') || lower.includes('shower')) return <CloudRain className="text-sky-300 w-8 h-8" />;
    return <Cloud className="text-slate-300 w-8 h-8" />;
  };
  return (
    <div className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center bg-stone-950 overflow-hidden px-4 py-24 sm:py-32">
      
      {/* Immersive Panoramic Background Image with heavy protective cinematic gradient overlays */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&q=85&w=1800"
          alt="Serene Wayanad landscape during monsoon at Beehive Resort"
          className="absolute inset-0 w-full h-full object-cover opacity-45 filter brightness-50 contrast-105 select-none scale-100 transition-transform duration-700"
          referrerPolicy="no-referrer"
          loading="eager"
        />
        {/* Soft emerald twilight depth mask to protect text white contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/80 via-emerald-950/40 to-stone-950" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-14 px-4 flex flex-col items-center">
        
        {/* Fine-labeled Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-emerald-950/75 border border-emerald-500/15 text-emerald-300 text-[11px] sm:text-xs font-medium tracking-widest uppercase backdrop-blur-md"
        >
          <Sparkles size={11} className="text-emerald-450 fill-emerald-450" />
          <span>Beehive Resort Wayanad</span>
        </motion.div>

        {/* Cinematic Title & Narrative */}
        <div className="space-y-8 max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: 'easeOut' }}
            className="text-[36px] sm:text-[48px] md:text-[48px] lg:text-[72px] font-serif tracking-normal text-white leading-[1.12] font-[500] select-none"
            id="hero-title"
          >
            Escape Into <br className="hidden sm:inline" />
            <span className="font-serif italic font-[400] text-emerald-300">The Clouds</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35 }}
            className="max-w-2xl mx-auto text-stone-200 text-[16px] lg:text-[18px] leading-[1.65] tracking-normal font-sans font-[400] opacity-90 px-6"
            id="hero-subtitle"
          >
            Experience Wayanad's legendary rainy season in ultimate serenity at Beehive Resort. Awaken to soft mountain mists, whisper-quiet valleys, and private tea estates.
          </motion.p>
        </div>

        {/* Responsive dual-pane Rate Package & Live Mountain Weather Tracker */}
        <div className="flex flex-col md:flex-row gap-6 w-full max-w-4xl px-2 justify-center items-stretch z-10">
          
          {/* Starting Rate package details (Left Panel) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
            className="flex-1 bg-white/[0.06] backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl flex flex-col justify-between text-left"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-emerald-300 tracking-widest bg-emerald-950/60 px-2.5 py-1 rounded-md border border-emerald-500/20">
                  Exclusive Package
                </span>
                <span className="text-[10px] font-mono text-emerald-450 font-bold block">MONSOON 2026</span>
              </div>
              <div className="space-y-1.5">
                <span className="block text-[9px] font-bold text-stone-350 tracking-wider font-mono">OFF-SEASON STARTING RATE</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-white font-mono tracking-tight">₹3,500</span>
                  <span className="text-stone-300 text-xs font-light">/ Night</span>
                </div>
              </div>
              <ul className="space-y-2 text-[11px] text-stone-200 font-light font-sans">
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">✓</span> Complimentary Hot Traditional Breakfast
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">✓</span> Guided Rainforest & Plantation Walks
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">✓</span> Welcome Herbal Cardamom Tea Refreshment
                </li>
              </ul>
            </div>
            <div className="border-t border-white/5 pt-4 mt-4 flex items-center justify-between">
              <span className="text-[9px] text-stone-400 font-mono block">★ 4.9 Heritage Resort Stay</span>
              <span className="text-[9px] text-emerald-350 font-mono font-bold block">ALL INCLUSIONS COVERED</span>
            </div>
          </motion.div>

          {/* Dynamic Mountain Region Weather Tracker (Right Panel) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
            className="flex-1 bg-gradient-to-br from-stone-900/90 to-emerald-950/70 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl relative overflow-hidden flex flex-col justify-between text-left"
          >
            {/* Header portion */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-emerald-305">
                  <MapPin size={11} className="animate-pulse text-emerald-400" />
                  <span className="text-[10px] font-bold uppercase tracking-wider font-mono">Mountain Climate Radar</span>
                </div>
                <div className="flex items-center gap-2">
                  {lastUpdated && (
                    <span className="text-[8px] font-mono text-stone-450" title="Last updated">
                      Sync: {lastUpdated}
                    </span>
                  )}
                  <button
                    onClick={handleRefresh}
                    disabled={loadingWeather}
                    className="text-stone-400 hover:text-white disabled:opacity-40 transition-colors pointer-events-auto cursor-pointer flex items-center justify-center p-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/5"
                    title="Force Weather Refresh"
                    aria-label="Refresh mountain weather"
                  >
                    <RefreshCw size={10} className={`${loadingWeather ? 'animate-spin' : ''}`} />
                  </button>
                </div>
              </div>

              {/* District location picker tab strip */}
              <div className="flex gap-1 bg-stone-950/75 p-0.5 rounded-lg border border-white/5">
                {(['Munnar', 'Wayanad', 'Vagamon'] as const).map((loc) => (
                  <button
                    key={loc}
                    onClick={(e) => { e.stopPropagation(); setWeatherLoc(loc); }}
                    className={`flex-1 py-1 rounded text-[9px] font-bold tracking-wider uppercase transition-all duration-150 pointer-events-auto cursor-pointer ${
                      weatherLoc === loc
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/20'
                        : 'text-stone-400 hover:text-white border border-transparent'
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>

            {/* Weather status section */}
            <div className="relative flex-1 flex flex-col justify-between pt-4 min-h-[140px]">
              <AnimatePresence mode="wait">
                {loadingWeather || !weather ? (
                  <motion.div
                    key="loader"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-stone-950/40 backdrop-blur-sm flex flex-col items-center justify-center gap-2 rounded-xl border border-white/5"
                  >
                    <RefreshCw size={18} className="text-emerald-400 animate-spin" />
                    <span className="text-[8px] font-mono text-stone-400">Syncing local hill satellite towers...</span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="weather-content"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="space-y-4 flex-1 flex flex-col justify-between"
                  >
                    {/* Current Weather Display */}
                    <div className="flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-950/70 border border-emerald-400/20 rounded-xl">
                          {getWeatherIcon(weather.condition)}
                        </div>
                        <div>
                          <div className="text-3xl font-bold text-white font-mono leading-none flex items-start">
                            <span>{weather.temp}</span>
                            <span className="text-xs text-emerald-400 font-sans">°C</span>
                          </div>
                          <span className="text-[10px] text-stone-300 mt-1 block font-serif tracking-wide italic">
                            {weather.condition}
                          </span>
                        </div>
                      </div>

                      {/* Climate gauges */}
                      <div className="space-y-1 bg-white/[0.03] p-2 rounded-lg border border-white/5 text-[9px] font-mono text-stone-300 shrink-0">
                        <div className="flex items-center gap-1">
                          <Droplets size={9} className="text-sky-300 shrink-0" />
                          <span>Humidity: {weather.humidity}%</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Wind size={9} className="text-emerald-350 shrink-0" />
                          <span>Hill Winds: {weather.windSpeed} km/h</span>
                        </div>
                      </div>
                    </div>

                    {/* Weekly preview forecast list */}
                    <div className="space-y-1.5 pt-3 border-t border-white/5">
                      <span className="text-[8px] uppercase tracking-wider text-emerald-400 font-bold block font-mono">
                        3-Day Mountain Forecast
                      </span>
                      <div className="grid grid-cols-3 gap-2 text-center">
                        {weather.forecast.map((f, i) => (
                          <div key={i} className="bg-white/[0.03] p-1.5 rounded-lg border border-white/5 text-[9px] leading-tight">
                            <span className="text-stone-400 block font-bold font-mono">{f.day}</span>
                            <span className="text-white block font-mono font-bold mt-0.5">{f.temp}°C</span>
                            <span className="text-[8px] text-sky-300 mt-0.5 block font-mono">🌧 {f.pop}%</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
          </motion.div>
        </div>

        {/* Premium Book Now & Read More Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 w-full max-w-md sm:max-w-none px-4 sm:px-0 pt-2"
        >
          <button
            onClick={onScrollToCalculator}
            className="w-full sm:w-auto px-8 py-4 bg-emerald-400 hover:bg-emerald-300 active:scale-[0.99] text-emerald-950 font-bold rounded-xl shadow-lg transition-all duration-300 cursor-pointer pointer-events-auto flex items-center justify-center gap-2 text-xs uppercase tracking-wider font-sans focus-visible:ring-2 focus-visible:ring-emerald-450 focus-visible:outline-hidden"
            id="hero-cta-primary"
            aria-label="Book stay and calculate estimated price"
          >
            <span>Book stay now</span>
            <ArrowRight size={14} className="stroke-[2.5]" />
          </button>
          
          <button
            onClick={() => {
              const el = document.getElementById('highlights-section');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/20 hover:border-white/40 hover:bg-white/5 text-stone-100 font-semibold rounded-xl transition-all duration-300 cursor-pointer pointer-events-auto text-xs uppercase tracking-wider focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:outline-hidden"
            id="hero-cta-secondary"
            aria-label="Learn more about package inclusions"
          >
            Explore Included Benefits
          </button>
        </motion.div>

        {/* Ambient rain intensity controller - extremely minimal, clean layout */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="pt-6 sm:pt-10 flex flex-col sm:flex-row items-center justify-center gap-3 text-[11px] text-stone-400 font-mono"
        >
          <span className="flex items-center gap-1.5 select-none text-stone-300">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
            Rainscape Controls:
          </span>
          <div className="flex bg-stone-900/60 p-1 rounded-full border border-white/5 backdrop-blur-xs select-none">
            {(['light', 'moderate', 'monsoon', 'none'] as const).map((level) => (
              <button
                key={level}
                onClick={() => onChangeRainIntensity(level)}
                className={`px-3.5 py-1 rounded-full transition-all duration-205 uppercase cursor-pointer text-[9px] tracking-wider font-bold pointer-events-auto ${
                  rainIntensity === level
                    ? 'text-emerald-350 bg-emerald-950/85 filter brightness-110'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </motion.div>

      </div>

      {/* Premium Minimalist Animated Scroll Cue */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1 }}
        onClick={() => {
          const el = document.getElementById('highlights-section');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer pointer-events-auto select-none group focus-visible:outline-hidden"
        tabIndex={0}
        aria-label="Scroll down to package highlights"
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { document.getElementById('highlights-section')?.scrollIntoView({ behavior: 'smooth' }); } }}
      >
        <span className="text-[9px] uppercase tracking-widest font-mono text-stone-400 group-hover:text-emerald-300 transition-colors duration-250 font-bold">
          Scroll Down
        </span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-1 h-3 rounded-full bg-emerald-400/80 shadow-xs shadow-emerald-400/50"
        />
      </motion.div>

      {/* Elegant elegant dark-to-light mask transition to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-stone-50 via-stone-55 to-transparent pointer-events-none" />
    </div>
  );
}
