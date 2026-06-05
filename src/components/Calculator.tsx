/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Users, Calendar, ArrowRight, MessageSquare, 
  Sparkles, AlertCircle, HelpCircle, CheckCircle2 
} from 'lucide-react';

export function Calculator() {
  const [checkIn, setCheckIn] = useState('2026-06-05');
  const [checkOut, setCheckOut] = useState('2026-06-07');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  const [dateWarning, setDateWarning] = useState<string | null>(null);

  // Offer criteria
  const pricePerNight = 3500;
  const extraAdultPrice = 700;
  const extraChildPrice = 600;
  const maxOccupancy = 4;

  const validStart = new Date('2026-06-01');
  const validEnd = new Date('2026-08-31');

  // Auto-adjust date helpers for elegant fluid mobile UX
  const handleCheckInChange = (newInDate: string) => {
    setCheckIn(newInDate);
    
    const startObj = new Date(newInDate);
    const endObj = new Date(checkOut);
    
    if (isNaN(startObj.getTime())) return;
    
    // If check-out is on or before new check-in, set check-out to check-in + 1 day
    if (isNaN(endObj.getTime()) || endObj <= startObj) {
      const nextDay = new Date(startObj);
      nextDay.setDate(startObj.getDate() + 1);
      
      const yyyy = nextDay.getFullYear();
      const mm = String(nextDay.getMonth() + 1).padStart(2, '0');
      const dd = String(nextDay.getDate()).padStart(2, '0');
      setCheckOut(`${yyyy}-${mm}-${dd}`);
    }
  };

  const handleCheckOutChange = (newOutDate: string) => {
    setCheckOut(newOutDate);
    
    const startObj = new Date(checkIn);
    const endObj = new Date(newOutDate);
    
    if (isNaN(endObj.getTime())) return;
    
    // If check-out is on or before check-in, set check-in to check-out - 1 day
    if (isNaN(startObj.getTime()) || startObj >= endObj) {
      const prevDay = new Date(endObj);
      prevDay.setDate(endObj.getDate() - 1);
      
      // Ensure we don't go before the minimum date limit of June 1st
      const minLimit = new Date('2026-06-01');
      const activePrevDay = prevDay < minLimit ? minLimit : prevDay;
      
      const yyyy = activePrevDay.getFullYear();
      const mm = String(activePrevDay.getMonth() + 1).padStart(2, '0');
      const dd = String(activePrevDay.getDate()).padStart(2, '0');
      setCheckIn(`${yyyy}-${mm}-${dd}`);
      
      // If we adjusted check-in to match June 1st and check-out is still on or before it, push check-out forward
      if (endObj <= minLimit) {
        setCheckOut('2026-06-02');
      }
    }
  };

  // Compute stay duration
  const getDaysCount = (inDate: string, outDate: string) => {
    const start = new Date(inDate);
    const end = new Date(outDate);
    if (!inDate || !outDate || isNaN(start.getTime()) || isNaN(end.getTime())) return 0;
    const diffTime = end.getTime() - start.getTime();
    return Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
  };

  const nights = getDaysCount(checkIn, checkOut);
  const totalGuests = adults + children;

  // Real-time constraints check
  useEffect(() => {
    if (nights <= 0) {
      setErrorStatus("Please select a check-out date after your check-in date.");
      return;
    }
    setErrorStatus(null);

    const start = new Date(checkIn);
    const end = new Date(checkOut);
    if (start < validStart || end > validEnd) {
      setDateWarning("Important Note: The Special Summer Monsoon rate is valid between 01 June and 31 August 2026.");
    } else {
      setDateWarning(null);
    }
  }, [checkIn, checkOut, nights]);

  // Enforce Max Occupancy of 4 guests
  const handleAdultsChange = (val: number) => {
    if (val < 1) return;
    if (val + children > maxOccupancy) {
      const safeChildren = Math.max(0, maxOccupancy - val);
      setChildren(safeChildren);
    }
    setAdults(val);
  };

  const handleChildrenChange = (val: number) => {
    if (val < 0) return;
    if (val + adults > maxOccupancy) {
      const safeChildren = Math.max(0, maxOccupancy - adults);
      setChildren(safeChildren);
    } else {
      setChildren(val);
    }
  };

  // Base rate calculation
  const baseRatesTotal = pricePerNight * nights;
  const extraAdultsCount = Math.max(0, adults - 2);
  const extraAdultsTotal = extraAdultsCount * extraAdultPrice * nights;
  const childrenTotal = children * extraChildPrice * nights;
  const grandTotal = baseRatesTotal + extraAdultsTotal + childrenTotal;

  // WhatsApp link helper with detailed professional query format
  const buildWhatsAppLink = () => {
    const formattedIn = new Date(checkIn).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
    const formattedOut = new Date(checkOut).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
    
    const message = `Hello Beehive Resort Wayanad! 🌧️\n\nI would love to book a Monsoon Special Package stay:\n\n` +
      `- *Check-In Date:* ${formattedIn}\n` +
      `- *Check-Out Date:* ${formattedOut}\n` +
      `- *Total Nights:* ${nights} Night(s)\n` +
      `- *Travelers:* ${adults} Adult(s) ${children > 0 ? `, ${children} Child(ren)` : ''}\n` +
      `- *Estimated Total Quote:* ₹${grandTotal.toLocaleString('en-IN')}\n\n` +
      `Please let me know if these stay dates are available. Thank you!`;

    return `https://wa.me/919656359111?text=${encodeURIComponent(message)}`;
  };

  return (
    <section className="bg-stone-100 py-24 px-4 sm:px-6 lg:px-8 scroll-mt-12" id="booking-calculator">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Simple modern heading */}
        <div className="text-center space-y-6">
          <span className="text-[11px] font-medium text-emerald-800 uppercase tracking-widest font-mono block">
            Reservation Planning
          </span>
          <h2 className="text-[28px] md:text-[32px] lg:text-[42px] font-serif text-stone-900 font-[500] tracking-normal leading-[1.2]">
            Plan Your Retreat
          </h2>
          <p className="text-stone-600 max-w-xl mx-auto text-[16px] lg:text-[18px] font-[400] leading-relaxed">
            Select your travel dates and occupancy. Our planner guarantees absolute rate transparency, high speed, and immediate WhatsApp confirmation.
          </p>
        </div>

        {/* Outer Grid card: beautiful, balanced, high-fidelity border & shadows */}
        <div className="bg-white rounded-3xl overflow-hidden border border-stone-200/90 shadow-xl grid grid-cols-1 md:grid-cols-12 max-w-4xl mx-auto">
          
          {/* CONFIGURATION PANEL (Left side) */}
          <div className="p-6 sm:p-10 md:col-span-7 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <h4 className="font-serif font-[600] text-stone-900 text-[18px] border-b border-stone-100 pb-3 flex items-center gap-2">
                <Sparkles size={16} className="text-emerald-750" />
                <span>Stay Settings</span>
              </h4>

              {errorStatus && (
                <div role="alert" className="p-3 bg-red-50 text-red-950 border border-red-150 rounded-xl text-xs flex gap-2.5 items-center">
                  <AlertCircle size={15} className="shrink-0 text-red-700" />
                  <span className="font-medium">{errorStatus}</span>
                </div>
              )}

              {dateWarning && (
                <div role="alert" className="p-3 bg-amber-50 text-amber-950 border border-amber-200 rounded-xl text-xs flex gap-2.5 items-start">
                  <AlertCircle size={15} className="shrink-0 mt-0.5 text-amber-700" />
                  <span className="font-light leading-snug">{dateWarning}</span>
                </div>
              )}

              {/* Date Selection Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label htmlFor="input-checkin" className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">
                    Check-In Date
                  </label>
                  <div className="relative">
                    <input
                      id="input-checkin"
                      type="date"
                      value={checkIn}
                      onChange={(e) => handleCheckInChange(e.target.value)}
                      min="2026-06-01"
                      max="2026-08-31"
                      style={{ colorScheme: 'light' }}
                      className="w-full min-h-[48px] bg-stone-50 hover:bg-stone-100/60 border border-stone-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 rounded-xl px-3 py-2 text-xs font-semibold text-stone-800 outline-hidden transition-all block"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 text-left">
                  <label htmlFor="input-checkout" className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">
                    Check-Out Date
                  </label>
                  <div className="relative">
                    <input
                      id="input-checkout"
                      type="date"
                      value={checkOut}
                      onChange={(e) => handleCheckOutChange(e.target.value)}
                      min={checkIn || "2026-06-01"}
                      max="2026-08-31"
                      style={{ colorScheme: 'light' }}
                      className="w-full min-h-[48px] bg-stone-50 hover:bg-stone-100/60 border border-stone-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 rounded-xl px-3 py-2 text-xs font-semibold text-stone-800 outline-hidden transition-all block"
                    />
                  </div>
                </div>
              </div>

              {/* Occupants management */}
              <div className="space-y-4 pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">
                    Accompanied Guests
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full font-mono border border-emerald-100">
                    {totalGuests} / {maxOccupancy} Suite Limit
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {/* Adults Selector */}
                  <div className="bg-stone-50/70 p-4 rounded-xl border border-stone-150 flex items-center justify-between">
                    <div className="text-left">
                      <span className="text-xs font-bold text-stone-800 block">Adults</span>
                      <span className="text-[10px] text-stone-400 font-light">Age 13 and above</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleAdultsChange(adults - 1)}
                        disabled={adults <= 1}
                        className="w-8 h-8 rounded-lg bg-white border border-stone-200 hover:border-stone-300 font-bold text-stone-700 hover:bg-stone-50 disabled:opacity-40 flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-emerald-605"
                        aria-label="Decrease adults"
                      >
                        &ndash;
                      </button>
                      <span className="w-6 text-center font-mono font-bold text-xs text-stone-800 select-none">{adults}</span>
                      <button
                        onClick={() => handleAdultsChange(adults + 1)}
                        disabled={totalGuests >= maxOccupancy}
                        className="w-8 h-8 rounded-lg bg-white border border-stone-200 hover:border-stone-300 font-bold text-stone-700 hover:bg-stone-50 disabled:opacity-40 flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-emerald-605"
                        aria-label="Increase adults"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Children Selector */}
                  <div className="bg-stone-50/70 p-4 rounded-xl border border-stone-150 flex items-center justify-between">
                    <div className="text-left">
                      <span className="text-xs font-bold text-stone-800 block">Children</span>
                      <span className="text-[10px] text-stone-400 font-light">Age 12 & under</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleChildrenChange(children - 1)}
                        disabled={children <= 0}
                        className="w-8 h-8 rounded-lg bg-white border border-stone-200 hover:border-stone-300 font-bold text-stone-700 hover:bg-stone-50 disabled:opacity-40 flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-emerald-605"
                        aria-label="Decrease children"
                      >
                        &ndash;
                      </button>
                      <span className="w-6 text-center font-mono font-bold text-xs text-stone-800 select-none">{children}</span>
                      <button
                        onClick={() => handleChildrenChange(children + 1)}
                        disabled={totalGuests >= maxOccupancy}
                        className="w-8 h-8 rounded-lg bg-white border border-stone-200 hover:border-stone-300 font-bold text-stone-700 hover:bg-stone-50 disabled:opacity-40 flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-emerald-605"
                        aria-label="Increase children"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-[10px] text-stone-400 mt-6 leading-relaxed flex items-center gap-1.5 justify-start">
              <CheckCircle2 size={11} className="text-emerald-700 shrink-0" />
              <span>Includes premium rainforest estate access, complimentary outdoor gear, and hot morning catering.</span>
            </p>
          </div>

          {/* DYNAMIC RECEIPT SUMMARY (Right half) */}
          <div className="p-6 sm:p-10 bg-emerald-950 text-stone-50 md:col-span-5 flex flex-col justify-between border-t md:border-t-0 md:border-l border-emerald-900/40">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-emerald-350 uppercase tracking-widest font-mono">
                  Stay Invoice Summary
                </span>
                <span className="text-[9px] uppercase px-2 py-0.5 rounded-full bg-emerald-900 border border-emerald-800 text-emerald-300 font-bold font-mono">
                  Est. Base Quote
                </span>
              </div>

              {/* Package breakdowns */}
              <div className="space-y-3.5 text-xs text-stone-200 border-b border-white/10 pb-4.5">
                <div className="flex justify-between items-center">
                  <span className="font-light text-stone-300">Room Base Price</span>
                  <span className="text-white font-semibold">₹3,500 <span className="text-[10px] text-stone-400 font-light">/ Night</span></span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-light text-stone-300">Resort Stay Term</span>
                  <span className="text-white font-mono font-semibold">{nights} Night(s)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-light text-stone-300">Selected Occupancy</span>
                  <span className="text-white font-semibold">{adults} Adult(s) {children > 0 ? `, ${children} Child` : ''}</span>
                </div>
              </div>

              {/* Exact Line Breakdown details */}
              <div className="space-y-2.5 text-[11px] text-stone-400 font-sans border-b border-white/10 pb-4.5">
                <div className="flex justify-between items-center">
                  <span className="font-light">Base stay total:</span>
                  <span className="font-mono text-stone-250">₹{(3500 * nights).toLocaleString('en-IN')}</span>
                </div>

                {adults > 2 && (
                  <div className="flex justify-between items-center">
                    <span className="font-light">Extra Adult (₹700 &times; {adults - 2}):</span>
                    <span className="font-mono text-emerald-300">+₹{((adults - 2) * extraAdultPrice * nights).toLocaleString('en-IN')}</span>
                  </div>
                )}

                {children > 0 && (
                  <div className="flex justify-between items-center">
                    <span className="font-light">Child guest fee (₹600 &times; {children}):</span>
                    <span className="font-mono text-emerald-300">+₹{(children * extraChildPrice * nights).toLocaleString('en-IN')}</span>
                  </div>
                )}
              </div>

              {/* Grand total query */}
              <div className="pt-2 flex justify-between items-baseline">
                <span className="text-xs font-semibold text-emerald-300">Total Estimated Quote:</span>
                <span className="text-3xl font-mono font-bold text-white tracking-tight" id="receipt-grand-total">
                  ₹{grandTotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Direct Instant Confirmation elements */}
            <div className="pt-8">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-emerald-400 hover:bg-emerald-300 active:scale-[0.99] text-emerald-950 font-bold py-4 px-4 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300 text-xs sm:text-sm uppercase tracking-wider cursor-pointer pointer-events-auto select-none focus-visible:ring-2 focus-visible:ring-white/80 outline-hidden font-sans"
                id="btn-whatsapp-booking"
              >
                <MessageSquare size={15} className="stroke-[2.5]" />
                <span>Confirm Live Booking</span>
              </a>
              <span className="block text-[10px] text-stone-450 text-center mt-2.5 font-light">
                Secure immediate dates and coordinate customized plans instantly.
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
